/* =============================================
   script.js — Alex Riana Portfolio
   ============================================= */

/* ---------- Custom Cursor ---------- */
const cursor         = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');
let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  // Cursor dot: instant
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

// Smooth follower ring
function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  cursorFollower.style.left = followerX + 'px';
  cursorFollower.style.top  = followerY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();


/* ---------- Navbar: scroll effect + active link ---------- */
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  // Sticky shadow
  if (window.scrollY > 20) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Active nav link based on section in view
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });

  // Back to top button
  backTop.classList.toggle('visible', window.scrollY > 400);
});


/* ---------- Mobile hamburger menu ---------- */
const hamburger = document.getElementById('hamburger');
const navLinksEl = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinksEl.classList.toggle('open');
});

// Close menu when a link is clicked
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinksEl.classList.remove('open');
  });
});


/* ---------- Dark / Light Mode Toggle ---------- */
const themeToggle = document.getElementById('themeToggle');
const themeIcon   = document.getElementById('themeIcon');
const htmlEl      = document.documentElement;

// Persist preference
const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
htmlEl.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeToggle.addEventListener('click', () => {
  const current = htmlEl.getAttribute('data-theme');
  const next    = current === 'dark' ? 'light' : 'dark';
  htmlEl.setAttribute('data-theme', next);
  localStorage.setItem('portfolio-theme', next);
  updateThemeIcon(next);
});

function updateThemeIcon(theme) {
  themeIcon.className = theme === 'dark'
    ? 'fa-solid fa-sun'
    : 'fa-solid fa-moon';
}


/* ---------- Scroll Reveal (Intersection Observer) ---------- */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger delay for grouped elements
        const siblings = [...entry.target.parentElement.querySelectorAll('.reveal')];
        const idx = siblings.indexOf(entry.target);
        entry.target.style.transitionDelay = (idx * 0.08) + 's';
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealEls.forEach(el => revealObserver.observe(el));


/* ---------- Skill bar animation ---------- */
const skillFills = document.querySelectorAll('.skill-fill');

const skillObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const width  = target.getAttribute('data-width') + '%';
        // Small delay before animating for polish
        setTimeout(() => { target.style.width = width; }, 200);
        skillObserver.unobserve(target);
      }
    });
  },
  { threshold: 0.5 }
);

skillFills.forEach(el => skillObserver.observe(el));


/* ---------- Animated counter for stats ---------- */
const statNumbers = document.querySelectorAll('.stat-number');

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el     = entry.target;
      const target = parseInt(el.getAttribute('data-count'), 10);
      let current  = 0;
      const step   = Math.ceil(target / 40);        // ~40 frames
      const timer  = setInterval(() => {
        current += step;
        if (current >= target) {
          el.textContent = target;
          clearInterval(timer);
        } else {
          el.textContent = current;
        }
      }, 35);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.6 });

statNumbers.forEach(el => counterObserver.observe(el));


/* ---------- Contact form → EmailJS ---------- */
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

// ✏️ Isi dengan data dari dashboard EmailJS kamu
const EJS_SERVICE_ID  = 'service_7r9piro';   // contoh: 'service_abc123'
const EJS_TEMPLATE_ID = 'template_5y6459w';  // contoh: 'template_xyz789'

contactForm.addEventListener('submit', e => {
  e.preventDefault();

  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  // Validasi — highlight field kosong dengan warna merah
  let valid = true;
  [['name', name], ['email', email], ['message', message]].forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (!val) {
      el.style.borderColor = '#ff6b8a';
      el.addEventListener('input', () => el.style.borderColor = '', { once: true });
      valid = false;
    }
  });
  if (!valid) return;

  // Loading state pada tombol
  const btn = contactForm.querySelector('.btn');
  btn.innerHTML = 'Mengirim… <i class="fa-solid fa-spinner fa-spin"></i>';
  btn.disabled  = true;

  // Parameter yang dikirim ke template EmailJS
  // Nama variabel harus sama persis dengan {{variable}} di template kamu
  const templateParams = {
    from_name:    name,
    from_email:   email,
    message:      message,
    reply_to:     email,
  };

  emailjs.send(EJS_SERVICE_ID, EJS_TEMPLATE_ID, templateParams)
    .then(() => {
      // Sukses
      formSuccess.textContent = '✅ Pesan terkirim! Saya akan segera membalas.';
      formSuccess.style.color = '#5bcea0';
      formSuccess.classList.add('show');
      contactForm.reset();
    })
    .catch(err => {
      // Gagal
      console.error('EmailJS error:', err);
      formSuccess.textContent = '❌ Gagal mengirim. Coba lagi atau hubungi langsung via email.';
      formSuccess.style.color = '#ff6b8a';
      formSuccess.classList.add('show');
    })
    .finally(() => {
      btn.innerHTML = 'Send Message <i class="fa-solid fa-paper-plane"></i>';
      btn.disabled  = false;
      setTimeout(() => formSuccess.classList.remove('show'), 6000);
    });
});


/* ---------- Back to top ---------- */
const backTop = document.getElementById('backTop');

backTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


/* ---------- Smooth scroll for anchor links ---------- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});


/* ---------- Typing effect for hero role ---------- */
const heroRole = document.querySelector('.hero-role');
if (heroRole) {
  const roles  = [
    'Front End Developer',
    'UI / UX Designer',
    'Open-Source Contributor',
    'Tech Problem Solver'
  ];
  let roleIdx  = 0;
  let charIdx  = 0;
  let deleting = false;

  function typeLoop() {
    const current = roles[roleIdx];

    if (!deleting) {
      heroRole.textContent = current.slice(0, charIdx + 1);
      charIdx++;
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(typeLoop, 1800);   // pause before deleting
        return;
      }
    } else {
      heroRole.textContent = current.slice(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        deleting = false;
        roleIdx  = (roleIdx + 1) % roles.length;
      }
    }

    setTimeout(typeLoop, deleting ? 40 : 70);
  }

  // Start after initial page load animation
  setTimeout(typeLoop, 1000);
}