let incrementbtn = document.getElementById("increment")
let count = document.getElementById("count")
let decrement = document.getElementById("decrement")

let timer = 0;

function setNumber() {
    timer++;

    count.innerHTML = timer
}

incrementbtn.addEventListener("click", setNumber)

function btnNumber() {
    if (timer > 0) {
        timer--;

        count.innerHTML = timer
    }
}
decrement.addEventListener("click", btnNumber)

let item = document.getElementById("item");
let container = document.getElementById("container");

let topPos = 0;
let leftPos = 0;
const step = 10; 

document.addEventListener("keydown", function(event) {
let maxWidth = container.clientWidth - item.clientWidth;
let maxHeight = container.clientHeight - item.clientHeight;

  if (event.key === "ArrowUp") {
    topPos = Math.max(0, topPos - step);
  } else if (event.key === "ArrowDown") {
    topPos = Math.min(maxHeight, topPos + step);
  } else if (event.key === "ArrowLeft") {
    leftPos = Math.max(0, leftPos - step);
  } else if (event.key === "ArrowRight") {
    leftPos = Math.min(maxWidth, leftPos + step);
  }

  item.style.top = topPos + "px";
  item.style.left = leftPos + "px";
}); 