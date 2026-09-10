const textElement = document.getElementById("typingtext"),
  cursorElement = document.getElementById("cursor"),
  words = [
    "Logo Design",
    "Packaging Design",
    "Brand Identity",
    "UI/UX Design",
    "Web Design",
    "Graphic Design",
    "Illustration",
    "Motion Graphics",
    "3D Design",
  ];
let wordIndex = 0,
  charIndex = 0,
  isDeleting = !1;
function type() {
  const e = words[wordIndex];
  (isDeleting
    ? ((textElement.textContent = e.substring(0, charIndex - 1)), charIndex--)
    : ((textElement.textContent = e.substring(0, charIndex + 1)), charIndex++),
    isDeleting || charIndex !== e.length
      ? isDeleting && 0 === charIndex
        ? ((isDeleting = !1),
          (wordIndex = (wordIndex + 1) % words.length),
          setTimeout(type, 500))
        : setTimeout(type, isDeleting ? 100 : 150)
      : ((isDeleting = !0), setTimeout(type, 1e3)));
}
textElement && cursorElement && type();
