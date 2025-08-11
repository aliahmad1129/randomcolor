console.log("Ali Ahmad")
// let boxes = document.getElementsByClassName("box") 
// console.log(boxes)
// boxes[2].style.backgroundColor = "#D0D0D0";
// document.getElementById("1").style.backgroundColor = "#A2B2C2";
// document.querySelectorAll(".box").forEach(e => {
//   e.style.backgroundColor = "blue";
// });
let a = document.querySelectorAll(".box")
for (let i = 0; i < a.length; i++) {
  const element = a[i];
  element.style.backgroundColor = "#a1a1a1";
}