let nb1 = document.querySelector('.nb1');
let nb2 = document.querySelector('.nb2');
let op = document.querySelector('.op');
let message = document.querySelector('.message');
let score = document.querySelector('.score');
let link = document.querySelector('.link');
let section = document.querySelector('section');
let compteur = 0;

let random1 = Math.random() * 11 << 0;
let random2 = Math.random() * 11 << 0;

console.log(random1);
console.log(random2);

nb1.innerHTML = random1;
nb2.innerHTML = random2;


function verifier() {
    let reponse = Number(document.querySelector(".res").value);

    if (random1 + random2 === reponse) {
        message.style.backgroundColor = "green";
        message.innerHTML = "Correcte.";


         random1 = Math.random() * 11 << 0;
         random2 = Math.random() * 11 << 0;

        console.log(random1);
        console.log(random2);

        nb1.innerHTML = random1;
        nb2.innerHTML = random2;

        compteur = compteur + 1
    }

    else {
        message.style.backgroundColor = "red";
        message.innerHTML = "Vous avez perdu."; 
        section.innerHTML =" ";
        score.innerHTML = `<span>${compteur}</span> </br> Score`;
        link.style.display = "block";
    }
}

