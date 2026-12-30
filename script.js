let result = document.getElementById("result");
let increment = document.getElementById("increment");
let decrement = document.getElementById("decrement");

let number = 0;

increment.addEventListener("click", () => {
    if (number <= 10) {
        result.innerText = number++;
    }
});

decrement.addEventListener("click", () => {
    if (number >= 0) {
      result.innerText = number--;
    } else {
        alert("not less than zero");
    }
});
  
// //delte part//

// let dltText = document.getElementById("dltText");
// let dltinputBox = document.getElementById("dltinputBox");
// let btn = document.getElementById("btn");

// dltinputBox.addEventListener('keyup', () => {
//     let inputValue = dltinputBox.Value

//     if (inputValue == "Delete") {
//         btn.removeAttribute("disabled")
//     }
//     else {
//         btn.setAttribute("disabled",true)
//     }
   
// })

// btn.addEventListener("click", () => {
//     dltText.style.display = "none"
//     dltinputBox.value=''
    
// })