// Explicit theme choice, remembered per browser; absent key = the light campaign default.
(() => {
  const KEY = "proteus_theme";
  const btn = document.getElementById("theme-btn");
  function paint() {
    const set = localStorage.getItem(KEY);
    if (set) document.documentElement.setAttribute("data-theme", set);
    else document.documentElement.setAttribute("data-theme", "light");
    if (btn) btn.textContent = (set || "light") === "dark" ? "light" : "dark";
  }
  btn?.addEventListener("click", () => {
    const dark = (localStorage.getItem(KEY) || "light") === "dark";
    localStorage.setItem(KEY, dark ? "light" : "dark");
    paint();
  });
  // Keep the report's embedded replay in lockstep with the parent page. The iframe is
  // the exact homepage player, so it receives the same-origin storage event when the
  // report toggle changes the shared preference.
  addEventListener("storage", event => { if (event.key === KEY) paint(); });
  paint();
})();
