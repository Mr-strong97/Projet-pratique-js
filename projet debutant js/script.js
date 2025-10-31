function search(){  
    // Déclaration de la fonction "search" — appelée lorsqu'on clique sur un bouton ou qu'on lance une recherche.
    
    let word = document.getElementById("text").value;
    // Récupère la valeur saisie par l'utilisateur dans l'élément ayant l'id "text" (par exemple un champ <input>).

    let resultat = document.getElementById("resultat");
    // Sélectionne l’élément HTML avec l’id "resultat", où la définition ou les messages seront affichés.

    if(word.length != 0){
        // Vérifie que le champ n’est pas vide (longueur du mot différente de 0).

        let url = "https://api.dictionaryapi.dev/api/v2/entries/en/" + word ;
        // Construit l’URL de l’API du dictionnaire en ajoutant le mot recherché à la fin.

        fetch(url).then(response => 
            // Envoie une requête HTTP à l’API et récupère la réponse.
            
            response.json().then(data => {
            // Convertit la réponse reçue en format JSON (tableau ou objet JavaScript).

            try{
                // Bloc "try" : on essaie d’exécuter le code ci-dessous.  
                // Si une erreur survient (par exemple mot introuvable), on passe dans le "catch".

                for(let words of data){
                    // Parcourt chaque élément du tableau "data" renvoyé par l’API.
                    // (Chaque élément représente une entrée possible du dictionnaire.)

                    let definition = words.meanings[0].definitions[0].definition;
                    // Accède à la première signification (meaning) et à la première définition du mot.
                    // Exemple : data[0].meanings[0].definitions[0].definition → "A greeting or expression of goodwill"

                    resultat.innerHTML = "<p> <span>Definition</span> <br>"+ definition+"</p>"
                    // Affiche la définition dans l’élément HTML "resultat".
                    // "<span>Definition</span>" sert de titre stylisé, suivi du texte de la définition.
                }
            }
            catch(err){
                // Si une erreur se produit (par exemple structure inattendue ou mot non trouvé),
                // on affiche un message d’erreur à l’utilisateur.

                resultat.innerHTML = "<p class='res'>Aucun Definition Trouvee!</p>"
                // Message affiché en rouge ou stylisé (selon le CSS) pour indiquer que le mot est introuvable.
            }

            })
        )
        // Fin du traitement de la promesse JSON.
    }
    else{
        // Si le champ de recherche est vide, on affiche un message d’avertissement.

        resultat.innerHTML = "<p class='res'>Veuillez remplir ce champ!</p>"
        // Indique à l’utilisateur qu’il doit entrer un mot avant de lancer la recherche.
    }
}
