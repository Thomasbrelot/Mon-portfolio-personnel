const offcanvasBtn = document.getElementById("offcanvasBtn"),
  offcanvasMenu = document.getElementById("offcanvasMenu"),
  offcanvasOverlay = document.getElementById("offcanvasOverlay"),
  closeOffcanvas = document.getElementById("closeOffcanvas");
function toggleOffcanvas() {
  if (offcanvasMenu && offcanvasOverlay) {
    offcanvasMenu.classList.contains("translate-x-0")
      ? (offcanvasMenu.classList.remove("translate-x-0"),
        offcanvasMenu.classList.add("translate-x-full"),
        offcanvasOverlay.classList.remove("opacity-100", "visible"),
        offcanvasOverlay.classList.add("opacity-0", "invisible"))
      : (offcanvasMenu.classList.remove("translate-x-full"),
        offcanvasMenu.classList.add("translate-x-0"),
        offcanvasOverlay.classList.remove("opacity-0", "invisible"),
        offcanvasOverlay.classList.add("opacity-100", "visible"));
  }
}
(offcanvasBtn && offcanvasBtn.addEventListener("click", toggleOffcanvas),
  closeOffcanvas && closeOffcanvas.addEventListener("click", toggleOffcanvas),
  offcanvasOverlay &&
    offcanvasOverlay.addEventListener("click", toggleOffcanvas));
