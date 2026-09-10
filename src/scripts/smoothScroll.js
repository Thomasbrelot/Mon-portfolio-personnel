document.querySelectorAll('[data-scroll="smooth"]').forEach((t) => {
  t.addEventListener("click", function (t) {
    t.preventDefault();
    const e = this.getAttribute("href"),
      o = document.querySelector(e);
    o && o.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});
