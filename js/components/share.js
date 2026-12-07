/* ============================================================
   "Share this page" (09 How to become a part).
   Phones open their own share sheet; elsewhere the link is copied
   and the button says so for a moment.
   ============================================================ */
window.YL = window.YL || {};

YL.share = (function () {
  "use strict";

  const TEXT = "Young Life Armenia: every kid in Armenia needs Jesus.";

  function share(button) {
    const url = location.origin + location.pathname;
    if (navigator.share) {
      navigator.share({ title: document.title, text: TEXT, url: url }).catch(() => {});
      return;
    }
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url).then(() => {
        const label = button.textContent;
        button.textContent = "Link copied";
        setTimeout(() => { button.textContent = label; }, 2000);
      }).catch(() => {});
    }
  }

  function init() {
    YL.dom.$$(".js-share").forEach(b => b.addEventListener("click", () => share(b)));
  }

  return { init };
})();
