// Écrire le JavaScript ici.
document.querySelector("#theme").classList.toggle("light");
document.querySelector("#theme").classList.remove("light");
const bouton = document.querySelector("#theme");

if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light");
}

bouton.addEventListener("click", () => {
    const clair = document.body.classList.toggle("light");
    localStorage.setItem("theme", clair ? "light" : "dark");
});

    document.querySelector("#menu").classList.toggle("ouverte");
    document.querySelector("#menu").classList.remove("ouverte");
    const bouton_menu = document.querySelector("#bouton_menu");
    const menu = document.querySelector("#menu");
    bouton_menu.addEventListener("click", () => menu.classList.toggle("ouverte"));