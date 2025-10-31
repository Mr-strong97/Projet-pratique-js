// Définition de la fonction MyFunction, qui reçoit en paramètre l'image cliquée (imgs)
function MyFunction(imgs) {

    // Récupère l'élément HTML ayant pour id "expandedImg"
    // Cet élément servira à afficher l'image en grand format
    let expandedImg = document.getElementById('expandedImg');

    // Récupère l'élément HTML ayant pour id "imgText"
    // Cet élément servira à afficher le texte descriptif de l'image
    let imgText = document.getElementById('imgText');

    // Change la source de l'image agrandie pour qu'elle corresponde à celle de l'image cliquée
    expandedImg.src = imgs.src;

    // Remplace le contenu texte (innerHTML) par le texte alternatif (alt) de l'image cliquée
    // Cela permet d'afficher une légende ou description sous l'image agrandie
    imgText.innerHTML = imgs.alt;

    // Rend visible le conteneur parent de l'image agrandie (souvent une div)
    // Cela permet d'afficher la zone contenant l'image et son texte
    expandedImg.parentElement.style.display = "block";
}
