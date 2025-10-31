// Sélection des éléments HTML
let addToDoButton = document.getElementById("addToDo");
let toDoContainer = document.getElementById("toDoContainer");
let inputField = document.getElementById("inputField");

// Quand on clique sur le bouton "Ajouter"
addToDoButton.onclick = function() {

    // Vérifie que le champ de saisie n'est pas vide
    if (inputField.value != "") {

        // Crée un paragraphe (<p>) pour la nouvelle tâche
        let paragraphe = document.createElement("p");

        // Met le texte du champ dans le paragraphe
        paragraphe.innerText = inputField.value;

        // Ajoute le paragraphe dans le conteneur
        toDoContainer.appendChild(paragraphe);

        // Applique une classe CSS pour le style de base
        paragraphe.classList.add('ParagrapheStyle');

        // ➤ Quand on clique une fois sur la tâche : on la marque comme "faite"
        paragraphe.addEventListener('click', function() {
            paragraphe.classList.add('paragrapheClick');
        });

        // ➤ Quand on double-clique dessus : on la supprime
        paragraphe.addEventListener('dblclick', function() {
            paragraphe.remove(); // ✅ Supprime la tâche
        });
    }

    // Vide le champ après ajout
    inputField.value = "";
};
