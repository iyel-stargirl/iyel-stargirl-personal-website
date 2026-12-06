/* Runs in <head>, before first paint.
   1. Applies the saved theme (no flash).
   2. Marks the page as scripted (.js) so entrance animations can start hidden.
   3. Decides whether the loader plays: on the first page of a visit and on
      every reload, but not when moving between pages of the site. */
(function () {
  var root = document.documentElement;

  var saved = null;
  try { saved = localStorage.getItem("iyel-theme"); } catch (e) {}
  var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = saved || (prefersDark ? "dark" : "light");
  root.classList.add("js");

  var navigation = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
  var isReload = navigation && navigation.type === "reload";

  var alreadySeen = false;
  try { alreadySeen = sessionStorage.getItem("iyel-seen") === "1"; } catch (e) {}

  if (isReload || !alreadySeen) {
    root.classList.add("is-loading");
    // A reload must start from the top of the page, not the restored scroll position.
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  }

  try { sessionStorage.setItem("iyel-seen", "1"); } catch (e) {}
})();
