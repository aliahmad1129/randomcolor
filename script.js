console.log("Ali Ahmad")

function RndmClr () {
  let r = Math.floor(Math.random() * 256); //0 - 255
  let g = Math.floor(Math.random() * 256); //0 - 255
  let b = Math.floor(Math.random() * 256); //0 - 255
  
  let rgb = `rgb(${r}, ${g}, ${b})`;
  console.log(rgb)
  return rgb;
}

RndmClr();

document.querySelectorAll(".box").forEach(element => {
  element.style.backgroundColor = RndmClr();
  element.style.color = RndmClr();

});