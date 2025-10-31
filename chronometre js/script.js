// --- Variables globales utilisées par le chronomètre ---
// 'span' contiendra la collection des <span> affichant heures / minutes / secondes / ms
// btnStart et btnStop sont les boutons de contrôle
// temps servira à stocker l'identifiant retourné par setInterval
// miniSeconde, second, minute, heure sont les compteurs temporels
let span, btnStart, btnStop, temps, miniSeconde, second, minute, heure;

// --- Initialisation quand la page est chargée ---
window.onload = function() {
    // Récupère tous les éléments <span> de la page (doivent être dans l'ordre heure/minute/seconde/ms)
    span = document.getElementsByTagName("span");

    // Récupère les boutons par leur id (assure-toi que les boutons existent dans le HTML)
    btnStart = document.getElementById("start");
    btnStop = document.getElementById("stop");

    // Initialisation des compteurs à 0
    miniSeconde = 0;
    second = 0;
    minute = 0;
    heure = 0;
}

// --- Fonction qui met à jour le chronomètre à chaque "tick" ---
function updateChono() {
    // Incrémentation du compteur des "mini-secondes"
    // Ici chaque tick est prévu pour être de 100 ms (voir setInterval plus bas)
    miniSeconde += 1;

    // Si on atteint 10 ticks de 100 ms => 1 seconde
    if (miniSeconde == 10) {
        // On remet à zéro les mini-secondes (0..9)
        miniSeconde = 0;
        // On ajoute 1 seconde complète
        second += 1;
    }

    // Si on atteint 60 secondes => 1 minute
    if (second == 60) {
        second = 0;
        minute += 1;
    }

    // Si on atteint 60 minutes => 1 heure
    if (minute == 60) {
        minute = 0;
        heure += 1;
    }

    // --- Affichage dans les spans ---
    // span[0] : heures, span[1] : minutes, span[2] : secondes, span[3] : mini-secondes (centi-units de 100ms)
    // On concatène l'unité (h, min, s, ms) pour affichage lisible
    span[0].innerHTML = heure + "h";
    span[1].innerHTML = minute + " min";
    span[2].innerHTML = second + "s";
    span[3].innerHTML = miniSeconde + "ms";
}

// --- Démarrer le chronomètre ---
function start() {
    // setInterval prend une référence à la fonction (sans parenthèses) et le délai en ms
    // Ici on appelle updateChono toutes les 100 ms
    temps = setInterval(updateChono, 100);

    // Désactive le bouton Start pour éviter plusieurs setInterval simultanés
    btnStart.disabled = true;
}

// --- Arrêter le chronomètre (pause) ---
function stop() {
    // clearInterval stoppe l'exécution périodique créée par setInterval
    clearInterval(temps);

    // Réactive le bouton Start pour pouvoir relancer
    btnStart.disabled = false;
}

// --- Remise à zéro du chronomètre ---
function reset() {
    // On arrête le setInterval s'il est actif
    clearInterval(temps);

    // Réactive le bouton Start
    btnStart.disabled = false;

    // Remettre toutes les valeurs à zéro
    miniSeconde = 0;
    second = 0;
    minute = 0;
    heure = 0;

    // Mettre à jour l'affichage immédiatement
    span[0].innerHTML = heure + "h";
    span[1].innerHTML = minute + " min";
    span[2].innerHTML = second + "s";
    span[3].innerHTML = miniSeconde + "ms";
}
