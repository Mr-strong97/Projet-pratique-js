let buttonCodeBar = document.getElementById("buttonCodeBar");
let text = document.getElementById("text");
let box = document.getElementById("box");
let boxPdf = document.getElementById("pdfBox");

buttonCodeBar.onclick = function () {
    // Vérifie que le champ n’est pas vide
    if (text.value.trim().length > 0) {

        // Vérifie que le texte n’est pas trop long
        if (text.value.length < 50) {

            // Génère le code-barres dans un élément SVG
            box.innerHTML = "<svg id='barcode'></svg>";
            JsBarcode("#barcode", text.value, {
                format: "CODE128",
                lineColor: "#000",
                width: 2,
                height: 80,
                displayValue: true
            });

            // Crée le bouton PDF
            boxPdf.innerHTML = "<button id='buttonPdf'>Générer le PDF</button>";
            boxPdf.style.marginTop = "10px";
            boxPdf.style.display = "flex";
            boxPdf.style.justifyContent = "center";

            // Ajoute un événement au bouton PDF
            document.getElementById("buttonPdf").onclick = genererPDF;

        } else {
            box.innerHTML = "<p class='error'>Le texte est trop long !</p>";
            boxPdf.style.display = "none";
        }
    } else {
        box.innerHTML = "<p class='error'>Veuillez remplir le champ !</p>";
        boxPdf.style.display = "none";
    }
};


// Fonction pour générer le PDF avec conversion SVG → PNG
function genererPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    let svg = document.getElementById("barcode");
    if (!svg) {
        alert("Aucun code-barres trouvé !");
        return;
    }

    // Sérialise le SVG
    let svgData = new XMLSerializer().serializeToString(svg);
    let svgBlob = new Blob([svgData], { type: "image/svg+xml;charset=utf-8" });
    let url = URL.createObjectURL(svgBlob);

    let img = new Image();
    img.onload = function () {
        // Crée un canvas pour convertir le SVG en PNG
        const canvas = document.createElement("canvas");
        canvas.width = img.width || 400;
        canvas.height = img.height || 100;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0);

        // Convertit le canvas en DataURL PNG
        const imgData = canvas.toDataURL("image/png");

        // Ajoute du texte et l'image au PDF
        doc.setFontSize(14);
        doc.text("Code-barres généré pour :", 20, 15);
        doc.text(text.value, 20, 25);
        doc.addImage(imgData, "PNG", 20, 35, 170, 50);

        // Télécharge le fichier PDF
        doc.save("code-barres.pdf");
        URL.revokeObjectURL(url);
    };
    img.src = url;
}
