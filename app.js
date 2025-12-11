// Scroll to top on page load
document.addEventListener('DOMContentLoaded', () => {
  window.scrollTo(0, 0);
  document.body.style.overflow = 'hidden';
});

// PAGE NAVIGATION - THREE PAGE SYSTEM + LOGIN
const portfolioBtn = document.getElementById('portfolio-btn');
const linktreeBtn = document.getElementById('linktree-btn');
const backFromPortfolio = document.getElementById('back-from-portfolio');
const backFromLinktree = document.getElementById('back-from-linktree');
const homePage = document.getElementById('home-page');
const portfolioPage = document.getElementById('portfolio-page');
const linktreePage = document.getElementById('linktree-page');
const loginPage = document.getElementById('login-page');
const homeLoginBtn = document.getElementById('home-login-btn');
const closeLoginBtn = document.getElementById('close-login-btn');

// Function to control body overflow
function toggleBodyOverflow(isHomePage) {
  document.body.style.overflow = isHomePage ? 'hidden' : 'auto';
}

// Navigate to portfolio
if (portfolioBtn) {
  portfolioBtn.addEventListener('click', () => {
    homePage.classList.remove('active');
    portfolioPage.classList.add('active');
    toggleBodyOverflow(false);
    window.scrollTo(0, 0);
  });
}

// Navigate to linktree
if (linktreeBtn) {
  linktreeBtn.addEventListener('click', () => {
    homePage.classList.remove('active');
    linktreePage.classList.add('active');
    toggleBodyOverflow(false);
    window.scrollTo(0, 0);
  });
}

// Back from portfolio to home
if (backFromPortfolio) {
  backFromPortfolio.addEventListener('click', () => {
    portfolioPage.classList.remove('active');
    homePage.classList.add('active');
    toggleBodyOverflow(true);
    window.scrollTo(0, 0);
  });
}

// Back from linktree to home
if (backFromLinktree) {
  backFromLinktree.addEventListener('click', () => {
    linktreePage.classList.remove('active');
    homePage.classList.add('active');
    toggleBodyOverflow(true);
    window.scrollTo(0, 0);
  });
}

// PARTICLES BACKGROUND ANIMATION - SPACE THEME
const canvas = document.getElementById('particles-canvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  
  // Set canvas size
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  // Particle class - Star-like particles
  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 3 + 0.8;
      this.speedX = (Math.random() - 0.5) * 0.2;
      this.speedY = (Math.random() - 0.5) * 0.2;
      this.opacity = Math.random() * 0.7 + 0.3;
      this.twinkleSpeed = Math.random() * 0.015 + 0.003;
      this.maxOpacity = this.opacity;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      
      // Twinkle effect
      this.opacity += (Math.random() - 0.5) * this.twinkleSpeed;
      this.opacity = Math.max(0.15, Math.min(this.maxOpacity, this.opacity));

      // Wrap around edges
      if (this.x > canvas.width) this.x = 0;
      if (this.x < 0) this.x = canvas.width;
      if (this.y > canvas.height) this.y = 0;
      if (this.y < 0) this.y = canvas.height;
    }

    draw() {
      // Brighter purple glow effect matching theme
      ctx.shadowColor = `rgba(167, 139, 250, ${this.opacity * 0.6})`;
      ctx.shadowBlur = 5;
      ctx.fillStyle = `rgba(196, 181, 253, ${this.opacity})`;
      ctx.fillRect(this.x, this.y, this.size, this.size);
    }
  }

  // Create particles
  const particleCount = 50;
  let particles = [];
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  // Animation loop
  function animate() {
    // Clear with stronger fade to prevent trails
    ctx.fillStyle = 'rgba(45, 27, 78, 0.15)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Update and draw particles
    particles.forEach(particle => {
      particle.update();
      particle.draw();
    });

    requestAnimationFrame(animate);
  }

  animate();
}

// SMOOTH SCROLL FOR SECTIONS
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#explore-btn' && href !== '#back-btn') {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  });
});

// FORM SUBMISSION
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const name = contactForm.querySelector('input[placeholder="Your name"]').value;
    const email = contactForm.querySelector('input[placeholder="Your email"]').value;
    const message = contactForm.querySelector('textarea[placeholder="Your message"]').value;
    
    // Simple validation
    if (name && email && message) {
      alert('Thanks for reaching out! I\'ll get back to you soon.');
      contactForm.reset();
    } else {
      alert('Please fill in all fields.');
    }
  });
}

// COPY CODE BLOCKS
document.querySelectorAll('.copy').forEach(button => {
  button.addEventListener('click', function() {
    const codeBlock = this.closest('.code-block').querySelector('pre');
    const text = codeBlock.textContent;
    
    navigator.clipboard.writeText(text).then(() => {
      const originalText = this.textContent;
      this.textContent = 'copied!';
      setTimeout(() => {
        this.textContent = originalText;
      }, 2000);
    });
  });
});

// LOGIN PAGE FUNCTIONALITY
if (homeLoginBtn) {
  homeLoginBtn.addEventListener('click', () => {
    homePage.classList.remove('active');
    loginPage.classList.add('active');
    document.body.style.overflow = 'hidden';
    window.scrollTo(0, 0);
  });
}

if (closeLoginBtn) {
  closeLoginBtn.addEventListener('click', () => {
    loginPage.classList.remove('active');
    homePage.classList.add('active');
    document.body.style.overflow = 'hidden';
    window.scrollTo(0, 0);
  });
}

// Login tab switching
const loginTabs = document.querySelectorAll('.login-tab');
const loginForms = document.querySelectorAll('.login-form');

loginTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const tabName = tab.getAttribute('data-tab');
    
    // Remove active class from all tabs and forms
    loginTabs.forEach(t => t.classList.remove('active'));
    loginForms.forEach(form => form.classList.remove('active'));
    
    // Add active class to clicked tab and corresponding form
    tab.classList.add('active');
    if (tabName === 'sign-in') {
      document.getElementById('sign-in-form').classList.add('active');
    } else {
      document.getElementById('sign-up-form').classList.add('active');
    }
  });
});

// Close login page when pressing ESC key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && loginPage.classList.contains('active')) {
    loginPage.classList.remove('active');
    homePage.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
});

