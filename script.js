// script.js

(function() {
  'use strict';

  // Mobile menu toggle
  const toggleBtn = document.getElementById('mobileToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  if (toggleBtn && mobileMenu) {
    toggleBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('active');
    });
    // close mobile menu on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => mobileMenu.classList.remove('active'));
    });
  }

  // Intersection Observer for scroll animations
  const animatedElements = document.querySelectorAll('.animate');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('appear');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -20px 0px' });
  animatedElements.forEach(el => observer.observe(el));

  // Demo link interaction (simulate demo open)
  const demoLinks = document.querySelectorAll('.demo-link');
  demoLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const demoType = link.dataset.demo || 'site';
      alert(`Null Labs demo: ${demoType} website preview.\n(Full demo would open in a new tab — real project quality)`);
    });
  });

  // Contact form handler
  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const business = document.getElementById('business').value.trim();
      const message = document.getElementById('message').value.trim();
      
      if (!name || !business || !message) {
        feedback.textContent = 'Please fill in all fields.';
        feedback.style.color = '#c2410c';
        return;
      }
      
      // Simulate sending
      feedback.textContent = `✓ Thanks ${name}! We'll reply to your ${business} inquiry soon.`;
      feedback.style.color = '#0f7b3a';
      form.reset();
      
      // Optionally, we could log the data.
      console.log('Form submission:', { name, business, message });
    });
  }

  // WhatsApp button custom link (already set, but we can ensure smooth)
  const waBtn = document.getElementById('whatsappBtn');
  if (waBtn) {
    // Prefill business context? optional enhancement.
    waBtn.addEventListener('click', (e) => {
      // nothing - it's a link to wa.me
    });
  }

  // Additional small style: active nav highlight (simple)
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav a, .mobile-menu a');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      if (scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.remove('active-link');
      const href = link.getAttribute('href')?.substring(1);
      if (href === current) link.classList.add('active-link');
    });
  });
  // small style for active link (add to css dynamically)
  const style = document.createElement('style');
  style.textContent = `.nav a.active-link, .mobile-menu a.active-link { color: #2563eb; font-weight: 600; }`;
  document.head.appendChild(style);

  // Pre-trigger appearance for elements already visible
  setTimeout(() => {
    animatedElements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight-80 && rect.bottom > 0) {
        el.classList.add('appear');
      }
    });
  }, 100);
})();