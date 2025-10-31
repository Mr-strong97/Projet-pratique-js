let error = document.querySelector('.error_message');
let longLink = document.querySelector('.long_link');
let short = document.querySelector('.result');


function  shortLinkFunct(){
   //verification  input

   if(longLink.value == ""){
       error.innerHTML = "Veuillez remplir le champ !";
 
   }
   else{

    //vider  l'erreur
         error.innerHTML = "";
         //contection API
         let url = `https://api.shrtco.de/v2/shorten?url=${longLink.value}`;//lien API 
         fetch(url)
         .then(response => response.json())
         .then(data => short.innerHTML = data.result.short_link);
         //afficher

         short.style.display = "block";

         if(short.innerHTML.length == 0){
            short.innerHTML ="lien Non Valide!";
            short.style.display = "none";
    
         }
     
   }

};