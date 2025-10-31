let button = document.querySelector('.btn');
let image = document.querySelector('.image');

button.onclick = function () {

    let url = "https://dog.ceo/api/breeds/image/random";
    fetch(url).then((reponse) =>
        reponse.json().then((data) => 
        image.innerHTML = `<img src = "${data.message}">`
))
}