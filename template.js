const images = document.querySelectorAll('.fade-in');

const observerOptions = {
  threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if(entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

images.forEach(img => {
  observer.observe(img);
});



const backToTopBtn = document.getElementById("backToTopBtn");

    backToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth" 
    });
  });


// document.addEventListener("DOMContentLoaded", function () {
//     const bttn_id = document.getElementById("bttn_id");

//     bttn_id.addEventListener("click", function () {
//         const heart = document.createElement("div");
//         heart.textContent = "❤️";
//         heart.style.position = "fixed";
//         heart.style.left = "50%";
//         heart.style.bottom = "20px"; 
//         heart.style.transform = "translateX(-50%)";
//         heart.style.fontSize = "60px";
//         heart.style.zIndex = "9999";
//         heart.style.opacity = "1";
//         heart.style.transition = "all 2s ease-out";

//         document.body.appendChild(heart);

        
//         setTimeout(() => {
//             heart.style.bottom = "200px"; 
//             heart.style.opacity = "0";    
//         }, 50);

        
//         setTimeout(() => heart.remove(), 2050);
//     });
// });




