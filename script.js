const cart = document.querySelector(".cart");

cart.addEventListener('click', () => {
    alert("Add something you like");
});

const setting = document.querySelector(".setting");
const mode = document.querySelector(".mode");


setting.addEventListener('click', () => {
    mode.style.display = mode.style.display === "flex" ? "none" : "flex";
});


// dark/light mode

const body = document.querySelector("body");
const light = document.getElementById("light");
const dark = document.getElementById("dark");
const product = document.querySelector(".product");
const title = document.querySelector(".heroInfo");

light.addEventListener('click', () => {
    body.style.backgroundColor = "#ffffff"
    product.style.backgroundColor= "#818181"
    body.style.color = "#0000"
});
dark.addEventListener('click', () => {
    body.style.backgroundColor = "#1c1c1c"
})


// typeAnimation
var typed = new Typed('#type', {
  // Waits 1000ms after typing "First"
  strings: ['Laptop For The Future'],
  typeSpeed: 100,
   loop: true,

});


// Add to cart

const addToCart = document.querySelectorAll(".add-cart");
const icon = document.createElement("i");
icon.className = "fa-solid fa-cart-shopping";

addToCart.forEach(addToCart => {
    addToCart.addEventListener('click', () => {
    addToCart.innerHTML = 'Added <i class="fa-solid fa-cart-shopping">'
    addToCart.style.backgroundColor= "#fff"
})
})


const hamIcon = document.getElementById('ham-icon');
const hamMenu = document.getElementById('ham-menu');

hamIcon.addEventListener('click', () => {
  hamIcon.classList.toggle("change"); // icon animation
  hamMenu.classList.toggle("show");   // menu show/hide
});