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