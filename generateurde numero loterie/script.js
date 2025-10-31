
    // Afficher l'heure actuelle en continu
    setInterval(function () {
      document.getElementById('dataNow').innerHTML = new Date().toLocaleString();
    }, 500);

    // Générer les numéros
    function generateNumber() {
      for (let i = 1; i <= 5; i++) {
        document.getElementById(`nb${i}`).value = Math.floor(Math.random() * 49);
      }
      document.getElementById('nb6').value = Math.floor(Math.random() * 10);
    }

    // Générer le PDF
    function generatePDF() {
      const numbers = document.querySelector('.box__6-nb');
      const nb1El = document.getElementById('nb1');

      if (!numbers) {
        alert("Élément .box__6-nb introuvable.");
        return;
      }
      if (!nb1El) {
        alert("Élément #nb1 introuvable.");
        return;
      }

      if (nb1El.value === "" || nb1El.value === "-") {
        alert("Veuillez générer des numéros avant de créer le PDF.");
        return;
      }

      const opt = {
        margin: 1,
        filename: 'numeros_loto.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'landscape' }
      };

      html2pdf()
        .set(opt)
        .from(numbers)
        .save()
        .then(() => console.log("✅ PDF généré avec succès"))
        .catch(err => console.error("❌ Erreur PDF :", err));
    }
