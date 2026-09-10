document.addEventListener("DOMContentLoaded", () => {
  const o = (function () {
    function o(o) {
      const e = document.getElementById(`modal${o}`);
      e
        ? (e.classList.remove("show"),
          setTimeout(() => {
            e.style.display = "none";
          }, 300))
        : console.error(`Modal with ID "modal${o}" not found.`);
    }
    return (
      document.addEventListener("click", (e) => {
        if (e.target.classList.contains("modal")) {
          o(e.target.id.replace("modal", ""));
        }
      }),
      {
        openModal: function (o) {
          const e = document.getElementById(`modal${o}`);
          e
            ? ((e.style.display = "block"),
              setTimeout(() => {
                e.classList.add("show");
              }, 10))
            : console.error(`Modal with ID "modal${o}" not found.`);
        },
        closeModal: o,
      }
    );
  })();
  window.PortfolioModule = o;
  document.querySelectorAll(".group").forEach((o, e) => {
    o.onclick || console.warn(`Portfolio card ${e} has no onclick handler.`);
  });
});
