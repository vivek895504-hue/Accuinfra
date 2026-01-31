// Future animations / interactions ke liye ready
console.log("Accuinfra NCC-style website loaded");
window.addEventListener("scroll", () => {
  const header = document.querySelector(".header");
  header.classList.toggle("scrolled", window.scrollY > 50);
});
const reveals = document.querySelectorAll(".section");

window.addEventListener("scroll", () => {
  reveals.forEach(section => {
    const top = section.getBoundingClientRect().top;
    const screen = window.innerHeight;

    if (top < screen - 100) {
      section.classList.add("reveal", "active");
    }
  });
});
