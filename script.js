const slides = [
  { img: "soat3.png", price: "$430.00", bg: "bg-1" },
  { img: "soat2.png", price: "$430.00", bg: "bg-2" },
  { img: "soat1.png", price: "$430.00", bg: "bg-3" },
  { img: "soat4.png", price: "$430.00", bg: "bg-4" },
];

let i = 0;

const watch = document.getElementById("watch");
const price = document.getElementById("price");
const page  = document.getElementById("page");

function render(){
  watch.style.opacity = 0;
  watch.style.transform = "scale(.96)";

  setTimeout(() => {
    watch.src = slides[i].img;
    price.textContent = slides[i].price;
    page.className = "page " + slides[i].bg;

    watch.style.opacity = 1;
    watch.style.transform = "scale(1)";
  }, 180);
}

document.getElementById("next").onclick = () => {
  i = (i + 1) % slides.length;
  render();
};

document.getElementById("prev").onclick = () => {
  i = (i - 1 + slides.length) % slides.length;
  render();
};
