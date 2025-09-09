// Navbar menu

const navbar = document.querySelector(".header_navbar");
const humburger = document.querySelector(".humburger");
const close = document.querySelector(".close_menu");

humburger.addEventListener("click", function () {
  navbar.classList.add("active");
});
close.addEventListener("click", function () {
  navbar.classList.remove("active");
});

// scroll header navigation
window.addEventListener('scroll', function () {
  const header = document.querySelector('.header');
  if (window.scrollY > 80) {
    header.classList.add('shadow');
  } else {
    header.classList.remove('shadow');
  }
});

// show content
const btnReadmore = document.querySelectorAll(".read_more");
const desContent = document.querySelectorAll(".hotel_btmSec");

btnReadmore.forEach((btnReadmore, index) => {
  btnReadmore.addEventListener("click", function () {
    const content = desContent[index];

    if (!content.classList.contains("active")) {
      content.style.height = content.scrollHeight + "px";
      content.classList.add("active");

      setTimeout(() => {
        content.style.height = "auto"; 
      }, 300);
      btnReadmore.firstChild.textContent = "Read less ";
    } else {
      content.style.height = content.scrollHeight + "px"; 
      setTimeout(() => {
        content.style.height = "0"; 
      }, 10); 
      content.classList.remove("active");
      btnReadmore.firstChild.textContent = "Read more ";
    }
  });
});





