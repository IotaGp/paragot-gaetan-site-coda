// Écrire le JavaScript ici.
document.querySelector("#theme").classList.toggle("light");
document.querySelector("#theme").classList.remove("light");
const bouton = document.querySelector("#theme");
if (localStorage.getItem('theme') === 'light'){
    document.body.classList.remove("light");
}
bouton.addEventListener("click", () => document.body.classList.toggle("light"));
const root = document.documentElement;
const storageKey = "theme";
const themeEnregistre = localStorage.getItem(storageKey);
root.dataset.theme = themeEnregistre === "light" ? "light" : document.body.classList.toggle("light");

document.querySelector("#menu").classList.toggle("ouverte");
document.querySelector("#menu").classList.remove("ouverte");
const bouton_menu = document.querySelector("#bouton_menu");
const menu = document.querySelector("#menu");
bouton_menu.addEventListener("click", () => menu.classList.toggle("ouverte"));