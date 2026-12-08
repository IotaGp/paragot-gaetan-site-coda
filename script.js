// Écrire le JavaScript ici.
document.querySelector("#theme").classList.toggle("dark");
document.querySelector("#theme").classList.remove("dark");
const bouton = document.querySelector("#theme");
bouton.addEventListener("click", () => document.body.classList.toggle("dark"));
bouton.addEventListener("click", () => document.body.contentEditable.toggle("☀️"));