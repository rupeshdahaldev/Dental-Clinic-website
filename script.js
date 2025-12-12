function setupParallax() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    let ticking = false;
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                parallaxElements.forEach(el => {
                    const scrollPosition = window.pageYOffset;
                    const speed = el.dataset.parallax || 0.5;
                    el.style.transform = `translateY(${scrollPosition * speed}px)`;
                });
                ticking = false;
            });
            ticking = true;
        }
    });
}
// Initialize parallax effect when DOM is fully loaded
document.addEventListener('DOMContentLoaded', setupParallax);

let index = 0;
const slides = document.querySelectorAll(".hero");

setInterval(() => {
  slides[index].classList.remove("active");
  index = (index + 1) % slides.length; // loop
  slides[index].classList.add("active");
}, 4000); // 4 seconds per slide
document.getElementById("prevBtn").addEventListener("click", () => {
  slides[index].classList.remove("active");
  index = (index - 1 + slides.length) % slides.length; // loop
  slides[index].classList.add("active");
});
document.getElementById("nextBtn").addEventListener("click", () => {
  slides[index].classList.remove("active");
  index = (index + 1) % slides.length; // loop
  slides[index].classList.add("active");
});    
