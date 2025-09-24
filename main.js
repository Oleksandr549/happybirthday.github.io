const parallax = document.getElementById("home-img-lg");
const parallax1 = document.getElementById("parallax1");


window.addEventListener("scroll", function()
{
    let offset = window.pageYOffset;
    parallax.style.backgroundPositionX = offset*(-0.3)-100 + "px";
})


window.addEventListener("scroll", function()
{
    let offset = window.pageYOffset;
    offset-=3100;
    parallax1.style.backgroundPositionY = offset*(0.1) + "px";
})

window.addEventListener("scroll", function()
{
    let offset = window.pageYOffset;
    offset-=4800;
  
})

function myFunction() {
    document.getElementById("check").checked = false;
  }


  
function reveal() {
var reveals = document.querySelectorAll(".reveal");
  
for (var i = 0; i < reveals.length; i++) {
      var windowHeight = window.innerHeight;
      var elementTop = reveals[i].getBoundingClientRect().top;
      var elementVisible = 150;
  
      if (elementTop < windowHeight - elementVisible) {
        reveals[i].classList.add("active");
      } else {
        reveals[i].classList.remove("active");
      }
    }
}
  
window.addEventListener("scroll", reveal);

if(document.querySelector(".mySwiper")){
var swiper = new Swiper(".mySwiper", {
      
      spaceBetween: 10,
      loop: true,
       autoplay: {
        delay: 2500,
        disableOnInteraction: false,
      },
        breakpoints: {
        1: {
          slidesPerView: 1.5,
    
        },
        640: {
          slidesPerView: 2,
    
        },
        768: {
          slidesPerView: 4,
       
        },
        1024: {
          slidesPerView: 4,
      
        },
      },
     
    
    });
}
 

// Плавное появление изображений при скролле
const items = document.querySelectorAll('.scroll-animations-example .item');

const observer = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

items.forEach(item => observer.observe(item));
class Example {
    constructor(options) {
        this.root = options.root;
        this.images = this.root.querySelectorAll('.image');
        this.init();
        setTimeout(this.showImages.bind(this), 1000);
    }

    init() {
        this.images.forEach(image => {
            image.addEventListener('click', () => {
                image.classList.add('-clicked');
                this.hideImages();
            });
        });
    }

    showImages() {
        this.images.forEach(image => {
            image.classList.remove('-clicked');
            image.classList.add('-active');
        });
    }

    hideImages() {
        this.images.forEach(image => image.classList.remove('-active'));
        setTimeout(this.showImages.bind(this), 2000);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const example = new Example({
        root: document.querySelector('.scroll-animations-example')
    });
});
