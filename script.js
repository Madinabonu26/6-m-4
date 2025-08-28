let form = document.getElementById('form');
let number = document.getElementById('number');
let inputValue = document.getElementById('inputValue');
let minus = document.getElementById('minus');
let plus = document.getElementById('plus');
let color = document.getElementById('color');


document.body.style.background = "black";
document.body.style.color = "white";
document.body.style.textAlign = "center";
document.body.style.fontFamily = "sans-serif";


form.style.margin = "20px";
number.style.padding = "8px";
number.style.borderRadius = "8px";
form.querySelector('input[type="submit"]').style.padding = "8px 16px";


let math = document.querySelector('.math');
math.style.display = "flex";
math.style.justifyContent = "center";
math.style.alignItems = "center";
math.style.gap = "15px";
math.style.background = "#222";
math.style.padding = "10px";
math.style.borderRadius = "10px";
math.style.margin = "20px auto";
math.style.width = "200px";


minus.style.padding =  "10px";
minus.style.background = "red";
plus.style.background = "green";
plus.style.width = "40px";
minus.style.width = "40px";
minus.style.color = "white";
minus.style.border ="none";
plus.style.border ="none";
plus.style.color = "white";
plus.style.padding = "10px";


inputValue.style.fontSize = "22px";
inputValue.style.minWidth = "40px";


form.addEventListener('submit', (event)=>{
    event.preventDefault();
    console.log(number.value);
    inputValue.textContent = number.value;
    })

minus.addEventListener('click', ()=>{
    inputValue.textContent--;
    
})
plus.addEventListener('click', ()=>{
    inputValue.textContent++;
})


color.addEventListener('input', ()=>{
    inputValue.style.color = color.value;
})
