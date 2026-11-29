"use strict";
/* Progressive enhancement: no cookies, storage or external requests. */
(() => {
  function revealDeepLink() {
    if (!location.hash) return;
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
    const section = document.getElementById(id);
    if (section?.tagName === "DETAILS") section.open = true;
  }
  window.addEventListener("hashchange", revealDeepLink);
  revealDeepLink();
  if (!document.getElementById("main")) return;
  const back = document.createElement("a");
  back.className = "he-back-to-top";
  back.href = "#main";
  back.textContent = "↑ Nach oben";
  back.setAttribute("aria-label", "Zurück zum Seitenanfang");
  back.hidden = true;
  document.body.appendChild(back);
  function refreshBackLink() {
    back.hidden = window.scrollY < 700 || document.documentElement.scrollHeight < window.innerHeight * 1.65;
  }
  window.addEventListener("scroll", refreshBackLink, {passive: true});
  window.addEventListener("resize", refreshBackLink, {passive: true});
  refreshBackLink();
})();