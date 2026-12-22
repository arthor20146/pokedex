// Regle la largeur des barres a partir des stats ecrites dans la page.
// Une stat de 255 remplit toute la barre.
const STAT_MAX = 255;

document.querySelectorAll(".stat").forEach(function (stat) {
    const nombre = stat.querySelector(".stat-label span:last-child");
    const barre = stat.querySelector(".progress");

    if (!nombre || !barre) return;

    const valeur = parseFloat(nombre.textContent) || 0;
    const pourcentage = Math.min(valeur / STAT_MAX * 100, 100);

    barre.style.width = pourcentage + "%";
});
