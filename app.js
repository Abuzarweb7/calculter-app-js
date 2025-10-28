const btn = document.querySelector(".buttons");
const display  = document.querySelector(".display")
let previousNumber = "";
let currentNumber = "";
let operator = "";
let result = "";
btn.addEventListener("click" ,(eve)=>{

    console.log(eve);
let btns = eve.target.innerHTML

if(btns === "C"){
    display.innerHTML = "";
}
 else if(btns === "+" || btns === "-" || btns === "/" || btns === "*"){
   operator = btns
//    console.log(operator);
previousNumber = currentNumber
currentNumber = "";
 }
 else if(btns === parseInt("=")){
   result = btns
   console.log(result);
   previousNumber = currentNumber = result
   previousNumber = ""
 }
else{
    currentNumber += btns
    display.innerHTML = currentNumber
    console.log(currentNumber);
}


})



