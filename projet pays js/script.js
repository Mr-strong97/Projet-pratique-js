// Sélection du conteneur principal où les informations sur le pays seront affichées
let infos = document.querySelector('.infos');

// Création à l’avance de plusieurs divs pour stocker différentes informations
let capitalDiv = document.createElement('div');     // Pour afficher la capitale
let flagDiv = document.createElement('div');        // Pour afficher le drapeau
let countryDiv = document.createElement('div');     // Pour afficher le nom du pays
let continentDiv = document.createElement('div');   // Pour afficher le continent


// Fonction appelée lorsqu’on veut chercher un pays
function search() {

    // Récupère la valeur entrée par l’utilisateur dans l’input ayant la classe "text"
    let textCountry = document.querySelector('.text').value;

    // Ajoute le nom du pays dans la div correspondante
    countryDiv.innerHTML = `<span>Pays :</span><br><p>${textCountry}</p>`;

    // URL de l’API RestCountries avec le nom du pays saisi
    let url = "https://restcountries.com/v3.1/name/" + textCountry;

    // Requête HTTP pour récupérer les informations du pays
    fetch(url)
        .then(reponse =>
            // Convertit la réponse en JSON
            reponse.json()
                .then(data => {

                    // Récupère le premier pays trouvé dans le tableau de résultats
                    const country = data[0];

                    // Extraction des informations principales
                    const capital = country.capital;           // Nom de la capitale (tableau)
                    const continent = country.continents;      // Nom du continent (tableau)
                    const flag = country.flags.svg;            // Lien vers le drapeau (format SVG)

                    // Remplit chaque div avec les données correspondantes
                    capitalDiv.innerHTML = `<span>Capitale :</span><br><p>${capital}</p>`;
                    continentDiv.innerHTML = `<span>Continent :</span><br><p>${continent}</p>`;
                    flagDiv.innerHTML = `<span>Drapeau :</span><br><img src ="${flag}" width="150">`;

                    // Ajoute toutes les divs dans le conteneur principal "infos"
                    infos.appendChild(capitalDiv);
                    infos.appendChild(flagDiv);
                    infos.appendChild(countryDiv);
                    infos.appendChild(continentDiv);
                })
        )
}
