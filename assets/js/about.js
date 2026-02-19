import { initEmailCapture, track } from "./app.js";

document.addEventListener("DOMContentLoaded", () => {
  initEmailCapture();

  document.querySelectorAll('a[rel~="sponsored"]').forEach((link) => {
    link.addEventListener("click", () => {
      track("affiliate_click", {
        source: "about",
        href: link.getAttribute("href") || ""
      });
    });
  });
});
