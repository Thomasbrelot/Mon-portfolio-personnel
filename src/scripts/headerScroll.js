const header = document.getElementById("header-navbar");
header &&
  window.addEventListener("scroll", () => {
    window.scrollY > 50
      ? header.classList.add(
          "bg-white/70",
          "backdrop-blur-md",
          "border-b",
          "border-black/10",
        )
      : header.classList.remove(
          "bg-white/70",
          "backdrop-blur-md",
          "border-b",
          "border-black/10",
        );
  });
