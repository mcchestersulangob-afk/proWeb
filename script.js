
AOS.init({
  duration: 1000,
  once: false,
});

gsap.from(".hero-left h1", { y: 50, opacity: 0, duration: 1 });
gsap.from(".hero-left h3", { y: 50, opacity: 0, delay: 0.3, duration: 0.8 });
gsap.from(".hero-left p", { y: 50, opacity: 0, delay: 0.6, duration: 0.8 });
gsap.from(".hero-buttons", { y: 30, opacity: 0, delay: 0.9, duration: 0.8 });


window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;
  gsap.to("body", { backgroundPositionY: scrollY * 0.2 });
});

AOS.init({
  duration: 1000,    
  offset: 100,      
  easing: 'ease-out', 
  once: false,      
  mirror: true,      
});
