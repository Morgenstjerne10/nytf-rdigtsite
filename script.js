const burger = document.querySelector(".burger");
const nav = document.querySelector(".nav-links");

burger.addEventListener("click", () => {
  nav.classList.toggle("show");
});

const farveskala = document.querySelector(".farveskala");

farveskala.addEventListener("click", () => {
  farveskala.classList.add("spin");

  setTimeout(() => {
    farveskala.classList.remove("spin");
  }, 1000);
});
