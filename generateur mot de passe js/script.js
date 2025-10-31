// On récupère le bouton "Copier" grâce à son id 'copy'
let copyBtn = document.getElementById('copy');


// Fonction pour générer un mot de passe aléatoire
function getPassWord() {

    // Chaîne de caractères contenant tous les symboles possibles du mot de passe
    let chars = "0123456789abcdefghijklmnopqrstuvwxyz!@#%^&*()ABCDEFGHIJKLMNOPQRSTUVWYZ";

    // Longueur du mot de passe à générer (ici 16 caractères)
    let passWordLength = 16;

    // Variable vide qui va contenir le mot de passe final
    let passWord = "";

    // === Générer le mot de passe ===
    // Boucle qui s'exécute 16 fois (une fois par caractère)
    for (let i = 0; i < passWordLength; i++) {

        // Génère un nombre aléatoire entre 0 et la longueur totale de "chars"
        let randomNumber = Math.floor(Math.random() * chars.length);

        // Récupère le caractère correspondant à ce nombre aléatoire
        // et l’ajoute à la variable "passWord"
        passWord += chars.substring(randomNumber, randomNumber + 1);

        // Met à jour le champ d’entrée (input) avec le mot de passe généré jusqu’à présent
        // ⚠️ Cette ligne peut être mise après la boucle pour être plus efficace
        document.getElementById('password').value = passWord;
    }

    // === Modifier le style du bouton "Copier" ===
    // Change la couleur de fond du bouton pour indiquer que le mot de passe est prêt
    copyBtn.style.background = "#6c757d";

    // Change la couleur du texte du bouton
    copyBtn.style.color = "#fff";
}



// Fonction pour copier le mot de passe généré dans le presse-papiers
function copyMdp() {

    // Récupère l’élément input où se trouve le mot de passe
    let inputPassWord = document.getElementById("password");

    // Vérifie si la longueur du mot de passe est bien de 16 caractères
    if (inputPassWord.value.length == 16) {

        // === Copier le mot de passe ===
        // Sélectionne le texte à l’intérieur du champ input
        inputPassWord.select();

        // Copie le texte sélectionné dans le presse-papiers
        document.execCommand("copy");

        // === Changer le style du bouton "Copier" ===
        // Met le fond transparent
        copyBtn.style.background = "transparent";

        // Remet la couleur du texte en noir
        copyBtn.style.color = "#000";

        // Affiche un message de confirmation
        alert("Mot de passe copié !");
    }

    // Si aucun mot de passe valide n’a été généré
    else {
        alert("Veuillez générer un mot de passe");
    }

}
