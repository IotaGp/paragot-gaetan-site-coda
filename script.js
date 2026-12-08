// Écrire le JavaScript ici.
document.querySelector("#theme").classList.toggle("dark");
document.querySelector("#theme").classList.remove("dark");
const bouton = document.querySelector("#theme");
bouton.addEventListener("click", () => document.body.classList.toggle("dark"));
bouton.addEventListener("click", () => document.body.contentEditable.toggle("☀️"));
localStorage.setItem("theme", theme);

document.querySelector("#menu").classList.toggle("ouverte");
document.querySelector("#menu").classList.remove("ouverte");
const bouton_menu = document.querySelector("#bouton_menu");
const menu = document.querySelector("#menu");
bouton_menu.addEventListener("click", () => menu.classList.toggle("ouverte"));