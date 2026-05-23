console.log("website loaded successfully");

function sayHello() {
    alert("Thanks for ordering with us.");
}


function thanks(){
    alert("please fill out the form for reservation in the KM Restaurant.");
}


window.addEventListener('load', function () {
      console.log("Welcome to KM Restaurant!");
  alert("Welcome to KM Restaurant!.............Enjoy your meal! 🍔🍟");
});

const specials = {
  0: "Sunday Special: Tandoori Chicken!",
  1: "Monday Madness: 20% off all pizzas!",
  2: "Taco Tuesday: Buy 1 Get 1 Free Tacos!",
  3: "Wings Wednesday: Spicy deals all day!",
  4: "Thirsty Thursday: Free drink with any meal!",
  5: "Friday Fiesta: Live music at 7PM!",
  6: "Saturday Surprise: Chef’s secret dish!"
};

const today = new Date().getDay();
const specialBanner = document.createElement("div");
specialBanner.className = "daily-special";
specialBanner.innerText = specials[today];
document.body.prepend(specialBanner);




const scrollBtn = document.getElementById("scrollTopBtn");

window.onscroll = function () {
  if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
    scrollBtn.style.display = "block";
  } else {
    scrollBtn.style.display = "none";
  }
};

scrollBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});



const toggleBtn = document.getElementById("themeToggle");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});




const images = document.querySelectorAll(".gallery img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector(".close");

images.forEach(img => {
  img.addEventListener("click", () => {
    lightbox.style.display = "block";
    lightboxImg.src = img.src;
  });
});

closeBtn.onclick = () => {
  lightbox.style.display = "none";
};

