// Menu toggle
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');
navToggle.addEventListener('click', ()=> {
  mainNav.classList.toggle('open');
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Simple contact form (front-end only)
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(contactForm);
  // Ici : envoi via fetch vers une API si tu en as une
  // Exemple simulÃ© :
  setTimeout(()=> {
    formMessage.textContent = "Merci â€” ton message a Ã©tÃ© envoyÃ© (simulation).";
    contactForm.reset();
  }, 600);
});
