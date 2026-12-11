// Language switching, theme toggle and mobile menu.
(function () {
  const LANGS = ["kk", "ru", "en"];

  function get(obj, path) {
    return path.split(".").reduce((o, k) => (o ? o[k] : undefined), obj);
  }

  function save(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* storage blocked: ignore */ }
  }
  function load(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }

  function setLang(lang) {
    if (!LANGS.includes(lang)) lang = "kk";
    const dict = TRANSLATIONS[lang];
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const text = get(dict, el.dataset.i18n);
      if (text) el.textContent = text;
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(el => {
      const text = get(dict, el.dataset.i18nAlt);
      if (text) el.alt = text;
    });
    document.querySelectorAll("[data-lang]").forEach(b => {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    });
    save("lang", lang);
  }

  document.querySelectorAll("[data-lang]").forEach(b => {
    b.addEventListener("click", () => setLang(b.dataset.lang));
  });

  // Theme
  const themeBtn = document.getElementById("theme");
  function setTheme(t) {
    document.body.classList.toggle("dark", t === "dark");
    save("theme", t);
  }
  themeBtn.addEventListener("click", () => {
    setTheme(document.body.classList.contains("dark") ? "light" : "dark");
  });

  // Mobile menu
  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");
  burger.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    nav.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  }));

  setTheme(load("theme") || "light");
  setLang(load("lang") || "kk");
})();
