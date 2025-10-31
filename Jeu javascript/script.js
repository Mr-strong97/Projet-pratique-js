// ===========================
// 🎮 JEU DU SAUT D’OBSTACLE
// ===========================

// On récupère les éléments HTML grâce à leur classe
let perso = document.querySelector(".perso");       // le personnage principal
let obstacle = document.querySelector(".obstacle"); // l’obstacle à éviter


// ===========================
// 🦘 Fonction pour faire sauter le personnage
// ===========================
function sauter() {

    // Vérifie si le personnage n’est pas déjà en train de sauter
    // (évite que le joueur spamme la touche et bloque l’animation)
    if (perso.classList != "animation") {
        perso.classList.add('animation'); // ajoute la classe "animation" (définit le saut en CSS)
    }

    // Après 500 millisecondes (durée du saut),
    // on retire la classe pour permettre un nouveau saut
    setTimeout(function() {
        perso.classList.remove('animation');
    }, 500);
}


// ===========================
// ⏱️ Vérification de la collision à intervalle régulier
// ===========================

// La fonction s’exécute toutes les 1 milliseconde (très rapide)
let verification = setInterval(function() {

    // Récupère la position verticale actuelle du personnage (propriété CSS "top")
    let persoTop = parseInt(window.getComputedStyle(perso).getPropertyValue("top"));

    // Récupère la position horizontale de l’obstacle (propriété CSS "left")
    let obstacleLeft = parseInt(window.getComputedStyle(obstacle).getPropertyValue("left"));

    // ===========================
    // 💥 Détection de collision
    // ===========================
    // Si l’obstacle est très proche du personnage (entre 0 et 20 px)
    // ET que le personnage est en bas (top >= 130), alors il y a collision
    if (obstacleLeft < 20 && obstacleLeft > 0 && persoTop >= 130) {
        obstacle.style.animation = "none"; // stoppe le mouvement de l’obstacle
        alert("💥 Vous avez perdu !");     // affiche une alerte de défaite
    }

}, 1); // répète la vérification toutes les 1 milliseconde
