// Frontend interactions
(function(){
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Typed effect - Updated roles
  try {
    new Typed('#typed', {
      strings: ['Expert Educator', 'Electronics Specialist', 'Programming Mentor', 'Professional Guide', 'Lifelong Learner'],
      typeSpeed: 50,
      backSpeed: 30,
      backDelay: 2000,
      loop: true,
      smartBackspace: true
    });
  } catch(e) {
    console.log('Typed.js not loaded');
  }

  // Initialize AOS (Animate on Scroll)
  try {
    AOS.init({
      once: true,
      duration: 800,
      offset: 100,
      easing: 'ease-in-out-cubic'
    });
  } catch(e) {
    console.log('AOS not loaded');
  }

  // Dark mode toggle with localStorage
  const toggle = document.getElementById('darkModeToggle');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const storedTheme = localStorage.getItem('theme');
  const body = document.body;

  const setTheme = (mode) => {
    body.classList.toggle('dark', mode === 'dark');
    localStorage.setItem('theme', mode);
    if (toggle) toggle.checked = mode === 'dark';
  };

  // Set initial theme
  setTheme(storedTheme || (prefersDark ? 'dark' : 'light'));

  // Listen to toggle changes
  if (toggle) {
    toggle.addEventListener('change', () => {
      setTheme(toggle.checked ? 'dark' : 'light');
      // Refresh AOS on theme change
      if (typeof AOS !== 'undefined') {
        setTimeout(() => AOS.refresh(), 100);
      }
    });
  }

  // Add scroll effect to navbar
  const navbar = document.querySelector('.navbar-premium');
  let lastScrollTop = 0;

  window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    if (scrollTop > 50) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
  });

  // Visitor counter
  fetch('/api/visitors')
    .then(r => r.json())
    .then(d => {
      const vc = document.getElementById('visitor-count');
      if (vc && d && typeof d.count === 'number') {
        vc.textContent = d.count.toLocaleString();
      }
    })
    .catch(err => console.warn('Failed to fetch visitor count:', err));

  // WhatsApp link setup
  const WHATSAPP_NUMBER = '+919168642089';
  const waLink = document.getElementById('whatsapp-link');
  if (waLink) {
    waLink.href = `https://wa.me/${WHATSAPP_NUMBER.replace(/[^\d]/g, '')}?text=${encodeURIComponent('Hello Prashant Sir! I would like to connect and learn from you.')}`;
  }

  // Contact form handling
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('form-status');

  function setStatus(msg, ok) {
    if (statusEl) {
      statusEl.textContent = msg;
      statusEl.className = 'mt-3 small ' + (ok ? 'text-success' : 'text-danger');
    }
  }

  function validate() {
    if (!form) return false;
    let valid = true;
    const fields = ['name', 'email', 'phone', 'message'];

    fields.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;

      let isValid = false;
      if (id === 'email') {
        isValid = el.value.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value);
      } else if (id === 'phone') {
        isValid = el.value.trim() && /^[\d\s\-\+\(\)]{10,}$/.test(el.value.replace(/\s/g, ''));
      } else {
        isValid = el.value.trim().length > 0;
      }

      if (!isValid) {
        el.classList.add('is-invalid');
        valid = false;
      } else {
        el.classList.remove('is-invalid');
      }
    });

    return valid;
  }

  // Remove invalid class on input
  if (form) {
    form.querySelectorAll('.form-control').forEach(el => {
      el.addEventListener('input', () => {
        el.classList.remove('is-invalid');
      });
    });
  }

  // Handle form submission
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      if (!validate()) {
        setStatus('Please correct the highlighted fields.', false);
        return;
      }

      const payload = {
        name: document.getElementById('name').value.trim(),
        email: document.getElementById('email').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        message: document.getElementById('message').value.trim(),
      };

      setStatus('Sending...', true);

      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        const data = await res.json();

        if (!res.ok || !data.ok) {
          throw new Error(data.error || 'Failed to send message');
        }

        setStatus('✓ Thank you! Your message has been sent. Prashant Sir will contact you soon.', true);

        // Open WhatsApp chat with prefilled message
        const text = `Hello Prashant Sir, this is ${payload.name} (${payload.phone}). ${payload.message}`;
        window.open(
          `https://wa.me/${WHATSAPP_NUMBER.replace(/[^\d]/g, '')}?text=${encodeURIComponent(text)}`,
          '_blank'
        );

        // Reset form after successful submission
        setTimeout(() => {
          form.reset();
          statusEl.textContent = '';
        }, 2000);
      } catch (err) {
        console.error('Form error:', err);
        setStatus('✗ Could not send message. Please try again later or contact via WhatsApp.', false);
      }
    });
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#' || href === '') return;

      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Close mobile menu if open
        const navMenu = document.querySelector('#navMenu');
        if (navMenu && navMenu.classList.contains('show')) {
          document.querySelector('.navbar-toggler').click();
        }
      }
    });
  });

  // Add active class to nav link on scroll
  window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.scrollY + 100;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${section.id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });
})();
