let button = document.querySelector(".generer");
let boite = document.querySelector('.boite');


button.onclick = function(){
  
    
    let url = "	https://api.adviceslip.com/advice";

    fetch (url).then((renpose) =>
    renpose.json().then((data)=> {


          console.log(data),
            boite.innerHTML = `<span>"</span> ${data.slip.advice} <span>"</span>`
    }
    )); 
}
