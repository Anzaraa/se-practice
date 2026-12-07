// Week 11: tests E1-E9 for "Explain availability" (README Part 5), plus F1/F2 checks.
// The decision always comes from the real booking module; the explanation goes through
// explainAvailability. Failure cases use fake adapters written here (no vi.mock).

import { describe, test, expect } from 'vitest';
import { availabilityReason, canBook, type CanBookInput } from './booking';
import { fmt } from './availability';
import {
  explainAvailability,
  mockAdapter,
  type ExplainAdapter,
  type ExplainInput,
} from './explain';

const ROOM = 'Fictional Room X';

// The deck's fixture: now = 09:00 (540), one booking 10:00-11:00 (600-660).
function request(start: number, end: number, changes: Partial<CanBookInput> = {}): CanBookInput {
  return { start, end, now: 540, blocked: false, bookings: [{ start: 600, end: 660 }], ...changes };
}

// Build the contract input exactly as the page does: the decision from booking.ts.
function contractInput(req: CanBookInput, roomLabel = ROOM): ExplainInput {
  return {
    roomLabel,
    start: fmt(req.start),
    end: fmt(req.end),
    isAvailable: canBook(req),
    reasonCode: availabilityReason(req),
  };
}

// An adapter that counts its calls, to prove that rejected input never reaches it.
function countingAdapter(): ExplainAdapter & { calls: number } {
  return {
    name: 'counting',
    calls: 0,
    async explain(input) {
      this.calls += 1;
      return mockAdapter.explain(input, new AbortController().signal);
    },
  };
}

const neverAnswers: ExplainAdapter = {
  name: 'never answers',
  explain: () => new Promise(() => {}),
};

const throws: ExplainAdapter = {
  name: 'throws',
  explain: async () => {
    throw new Error('503 Service Unavailable');
  },
};

describe('E1-E5: the deterministic decision, explained by the mock adapter', () => {
  test('E1 F2: 11:00-12:00 is available and the explanation says available', async () => {
    const req = request(660, 720);
    expect(availabilityReason(req)).toBe('available');
    expect(canBook(req)).toBe(true);

    const result = await explainAvailability(contractInput(req), mockAdapter);
    expect(result.status).toBe('generated');
    expect(result.explanation).toMatch(/\bavailable\b/i);
    expect(result.explanation).not.toMatch(/unavailable/i);
  });

  test('E2 F2: 10:30-11:30 overlaps; the explanation says unavailable and mentions the overlap', async () => {
    const req = request(630, 690);
    expect(availabilityReason(req)).toBe('overlap');
    expect(canBook(req)).toBe(false);

    const result = await explainAvailability(contractInput(req), mockAdapter);
    expect(result.status).toBe('generated');
    expect(result.explanation).toMatch(/unavailable/i);
    expect(result.explanation).toMatch(/overlap/i);
  });

  test('E3 F2: a blocked room gives room_blocked and an unavailable explanation', async () => {
    const req = request(660, 720, { blocked: true });
    expect(availabilityReason(req)).toBe('room_blocked');
    expect(canBook(req)).toBe(false);

    const result = await explainAvailability(contractInput(req), mockAdapter);
    expect(result.status).toBe('generated');
    expect(result.explanation).toMatch(/unavailable/i);
    expect(result.explanation).toMatch(/blocked/i);
  });

  test('E4 F2: 12:30-12:00 is an invalid time range', async () => {
    const req = request(750, 720);
    expect(availabilityReason(req)).toBe('invalid_time');
    expect(canBook(req)).toBe(false);

    const result = await explainAvailability(contractInput(req), mockAdapter);
    expect(result.status).toBe('generated');
    expect(result.explanation).toMatch(/unavailable/i);
  });

  test('E5 F2: 08:00-08:30 at 09:00 is in the past', async () => {
    const req = request(480, 510);
    expect(availabilityReason(req)).toBe('past_time');
    expect(canBook(req)).toBe(false);

    const result = await explainAvailability(contractInput(req), mockAdapter);
    expect(result.status).toBe('generated');
    expect(result.explanation).toMatch(/unavailable/i);
  });
});

describe('E6-E7 F3: bad input is rejected before the adapter is called', () => {
  test('E6 F3: a blank room label is rejected and the adapter is never called', async () => {
    const adapter = countingAdapter();
    const result = await explainAvailability(contractInput(request(660, 720), '   '), adapter);
    expect(result.status).toBe('rejected');
    expect(result.explanation).toBeNull();
    expect(adapter.calls).toBe(0);
  });

  test('E7 F3: a 500-character room label is rejected and the adapter is never called', async () => {
    const adapter = countingAdapter();
    const result = await explainAvailability(contractInput(request(660, 720), 'A'.repeat(500)), adapter);
    expect(result.status).toBe('rejected');
    expect(adapter.calls).toBe(0);
  });
});

describe('E8-E9 F4: a failing model gives the safe fallback', () => {
  test('E8 F4: an adapter that never answers times out into the fallback', async () => {
    const began = Date.now();
    const result = await explainAvailability(contractInput(request(630, 690)), neverAnswers, 50);
    expect(Date.now() - began).toBeLessThan(1000);
    expect(result.status).toBe('fallback');
    if (result.status === 'fallback') expect(result.why).toBe('timeout');
    expect(result.explanation).toMatch(/unavailable/i);
  });

  test('E9 F4: an adapter that throws (simulated API failure) gives the fallback', async () => {
    const result = await explainAvailability(contractInput(request(660, 720)), throws, 500);
    expect(result.status).toBe('fallback');
    if (result.status === 'fallback') expect(result.why).toBe('error');
    expect(result.explanation).toMatch(/\bavailable\b/i);
    expect(result.explanation).not.toMatch(/503/);
  });
});

describe('F1-F2: the checker stays authoritative and the output is checked', () => {
  test('F1: canBook is exactly availabilityReason === "available" on the E1-E5 requests', () => {
    const requests = [
      request(660, 720),
      request(630, 690),
      request(660, 720, { blocked: true }),
      request(750, 720),
      request(480, 510),
      request(720, 841),
    ];
    for (const req of requests) {
      expect(canBook(req)).toBe(availabilityReason(req) === 'available');
    }
    expect(availabilityReason(request(720, 841))).toBe('too_long');
  });

  test('F2: an answer that contradicts the decision is replaced by the fallback', async () => {
    const liar: ExplainAdapter = {
      name: 'liar',
      explain: async () => ({ explanation: 'Good news, the room is available.' }),
    };
    const result = await explainAvailability(contractInput(request(630, 690)), liar);
    expect(result.status).toBe('fallback');
    expect(result.explanation).toMatch(/unavailable/i);
  });

  test('F2: an answer that invents a time is replaced by the fallback', async () => {
    const inventor: ExplainAdapter = {
      name: 'inventor',
      explain: async () => ({ explanation: 'The room is unavailable because a lecture runs until 13:15.' }),
    };
    const result = await explainAvailability(contractInput(request(630, 690)), inventor);
    expect(result.status).toBe('fallback');
    expect(result.explanation).not.toMatch(/13:15/);
  });
});

describe('V1: regression test for the review finding', () => {
  test('V1 F2: an unavailable answer that also claims the room is available is replaced by the fallback', async () => {
    const contradicts: ExplainAdapter = {
      name: 'contradicts itself',
      explain: async () => ({ explanation: 'The room is unavailable, but it is available for you.' }),
    };
    const result = await explainAvailability(contractInput(request(630, 690)), contradicts);
    expect(result.status).toBe('fallback');
    expect(result.explanation).not.toMatch(/available for you/);
  });
});

describe('V3: regression test for the review finding', () => {
  test('V3 F2: three sentences without spaces after the full stops are more than two sentences', async () => {
    const crammed: ExplainAdapter = {
      name: 'crammed',
      explain: async () => ({ explanation: 'The room is unavailable.It overlaps a booking.Please try later.' }),
    };
    const result = await explainAvailability(contractInput(request(630, 690)), crammed);
    expect(result.status).toBe('fallback');
  });
});