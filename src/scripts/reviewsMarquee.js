function initMarquee() {
  const e = document.getElementById("reviewsMarquee");
  let t, n, a;
  const s = 0.5;
  function o() {
    t &&
      ((n = n.map((e) => e + s)),
      t.forEach((e, a) => {
        const s = e.offsetWidth;
        if (parseFloat(e.style.left) + n[a] >= window.innerWidth) {
          const o = Math.min(
            ...t.map((e, t) => parseFloat(e.style.left) + n[t]),
          );
          ((e.style.left = o - s + "px"), (n[a] = 0));
        } else e.style.transform = `translateX(${n[a]}px) translateY(-50%)`;
      }),
      (a = requestAnimationFrame(o)));
  }
  (e &&
    ((t = Array.from(e.children)),
    (n = t.map(() => 0)),
    t.forEach((e, t) => {
      ((e.style.position = "absolute"),
        (e.style.left = t * e.offsetWidth + "px"),
        (e.style.transform = "translateY(-50%)"));
    })),
    e &&
      (o(),
      e.addEventListener("mouseenter", () => {
        cancelAnimationFrame(a);
      }),
      e.addEventListener("mouseleave", o)));
}
"loading" === document.readyState
  ? document.addEventListener("DOMContentLoaded", initMarquee)
  : initMarquee();
