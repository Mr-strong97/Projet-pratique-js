fetch("liste.txt")
  .then(reponse => {
    if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
    return reponse.text();
  })
  .then(data => {
    // split en gérant CRLF et en nettoyant les lignes vides
    let wordList = data.split(/\r?\n/).map(s => s.trim()).filter(s => s.length > 0);

    if (wordList.length === 0) throw new Error("liste vide");

    // mot aléatoire à deviner (on trim pour enlever espaces/retours éventuels)
    let randomIndex = Math.floor(Math.random() * wordList.length);
    const wordToGuess = wordList[randomIndex].trim().toLowerCase(); // minuscules pour comparer

    // Pour debug : alert du mot (retire l'alert en production)
    alert(wordToGuess);

    // construction du mot masqué (____)
    let wordLength = wordToGuess.length;
    let hiddenWord = "";
    for (let i = 0; i < wordLength; i++) {
      hiddenWord += "_";
    }

    document.getElementById("word").innerHTML = hiddenWord;

    // éléments DOM
    let guessInput = document.getElementById("guess");
    let submitButton = document.getElementById("submit");
    let result = document.getElementById("result");
    let link = document.getElementById("link");

    submitButton.onclick = function () {
      let guess = guessInput.value.trim().toLowerCase(); // normaliser

      // validation saisie (une seule lettre)
      if (guess.length > 1 || guess.length === 0) {
        result.innerHTML = "Entrez une seule lettre";
        guessInput.value = "";
        return;
      }

      // lettre absente dans le mot
      if (wordToGuess.indexOf(guess) === -1) {
        result.innerHTML = "Mauvaise lettre";
      } else {
        // lettre présente : reconstruire hiddenWord en remplaçant les _ par la lettre correcte
        for (let i = 0; i < wordLength; i++) {
          if (wordToGuess[i] === guess) {
            // partie avant i + lettre + partie après i
            hiddenWord = hiddenWord.substr(0, i) + guess + hiddenWord.substr(i + 1);
          }
        }

        // mettre à jour l'affichage et message
        document.getElementById("word").innerHTML = hiddenWord;
        result.innerHTML = "Bonne lettre !";
      }

      // vérifier victoire : si le mot masqué correspond au mot à deviner
      if (hiddenWord === wordToGuess) {
        result.innerHTML = "Bravo ! Tu as trouvé le mot !";
        guessInput.style.display = "none";
        submitButton.style.display = "none";
        if (link) link.style.display = "block";
      }
      else{
        result.innerHTML = "Bonne lettre !"
      }

      // vider le champ
      guessInput.value = "";
    };
  })
