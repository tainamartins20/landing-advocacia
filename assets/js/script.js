// Initialize Lucide icons
lucide.createIcons();

// Mobile menu toggle
let isMobileMenuOpen = false;

function toggleMobileMenu() {
  const navMenu = document.getElementById('navMenu');
  const menuIcon = document.getElementById('menuIcon');
  
  isMobileMenuOpen = !isMobileMenuOpen;
  
  if (isMobileMenuOpen) {
    navMenu.classList.add('open');
    menuIcon.setAttribute('data-lucide', 'x');
  } else {
    navMenu.classList.remove('open');
    menuIcon.setAttribute('data-lucide', 'menu');
  }
  
  // Reinitialize icons after changing
  lucide.createIcons();
}

// Smooth scroll to section
function scrollToSection(sectionId) {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
    
    // Close mobile menu if open
    if (isMobileMenuOpen) {
      toggleMobileMenu();
    }
  }
}

// Header scroll effect
window.addEventListener('scroll', function() {
  const header = document.getElementById('header');
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// Contact form submission
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = {
      name: document.getElementById('name').value,
      email: document.getElementById('email').value,
      phone: document.getElementById('phone').value,
      subject: document.getElementById('subject').value,
      message: document.getElementById('message').value
    };
    
    // Create WhatsApp message
    const whatsappMessage = `Olá! Meu nome é ${formData.name}.\n\nAssunto: ${formData.subject}\n\nMensagem: ${formData.message}\n\nContato: ${formData.email} | ${formData.phone}`;
    
    // Redirect to WhatsApp
    const whatsappUrl = `https://wa.me/5511987654321?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappUrl, '_blank');
  });
}

// Animation on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observe all animated elements
const animatedElements = document.querySelectorAll('.fade-in-up, .area-card, .testimonial-card');
animatedElements.forEach(el => observer.observe(el));

// Reinitialize icons when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  lucide.createIcons();
});