/* =========================================================
   CV WEBSITE SCRIPT
   HTML + CSS + JavaScript
   ========================================================= */

'use strict';

/* ---------- Elements ---------- */
const navbar = document.querySelector('.navbar');
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const progressBar = document.getElementById('progress-bar');
const backToTop = document.getElementById('back-to-top');
const yearSpan = document.getElementById('year');
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

/* ---------- Helper: debounce ---------- */
function debounce(fn, wait = 100) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), wait);
  };
}

/* ---------- Footer year ---------- */
yearSpan.textContent = new Date().getFullYear();

/* ---------- Mobile navigation toggle ---------- */
navToggle.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  navToggle.classList.toggle('active', isOpen);
  navToggle.setAttribute('aria-expanded', isOpen);
});

/* Close mobile menu when a link is clicked */
navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    navToggle.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

/* Close menu on outside click (mobile) */
document.addEventListener('click', (e) => {
  if (navMenu.classList.contains('open') &&
      !navMenu.contains(e.target) &&
      !navToggle.contains(e.target)) {
    navMenu.classList.remove('open');
    navToggle.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
  }
});

/* ---------- Navbar + back-to-top + progress on scroll ---------- */
function onScroll() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;

  // Navbar shadow
  navbar.classList.toggle('scrolled', scrollTop > 40);

  // Back to top visibility
  backToTop.classList.toggle('show', scrollTop > 500);

  // Progress bar
  if (docHeight > 0) {
    progressBar.style.width = `${(scrollTop / docHeight) * 100}%`;
  }

  // Active nav link based on current section
  let current = '';
  document.querySelectorAll('section').forEach((section) => {
    if (scrollTop >= section.offsetTop - 120) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle(
      'active',
      link.getAttribute('href') === `#${current}`
    );
  });
}

window.addEventListener('scroll', debounce(onScroll, 10));
onScroll(); // initial run

/* ---------- Back to top ---------- */
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ---------- Typing effect ---------- */
const roles = [
  'Cloud Engineer',
  'AWS Cloud Engineer',
  'Java Full Stack Developer',
  'Software Engineer'
];

const typedEl = document.getElementById('typed-role');
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
  const currentRole = roles[roleIndex];

  if (isDeleting) {
    typedEl.textContent = currentRole.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typedEl.textContent = currentRole.substring(0, charIndex + 1);
    charIndex++;
  }

  let speed = isDeleting ? 45 : 95;

  if (!isDeleting && charIndex === currentRole.length) {
    speed = 1800; // pause when complete
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    speed = 400;
  }

  setTimeout(type, speed);
}

type();
/* ---------- Scroll reveal ---------- */
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

/* Observe all reveal elements */
document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-up')
  .forEach((el) => revealObserver.observe(el));


/* ---------- Contact form validation ---------- */
function setFieldState(input, isValid, message = '') {
  const group = input.closest('.form-group');
  const errorEl = group?.querySelector('.error-msg');
  if (!group) return;

  input.classList.toggle('error', !isValid);
  if (errorEl) errorEl.textContent = isValid ? '' : message;
}

function validateField(input) {
  const value = input.value.trim();
  const name = input.name;

  if (value.length === 0) {
    setFieldState(input, false, 'This field is required.');
    return false;
  }

  if (name === 'email') {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(value)) {
      setFieldState(input, false, 'Please enter a valid email address.');
      return false;
    }
  }

  if (name === 'message' && value.length < 10) {
    setFieldState(input, false, 'Message must be at least 10 characters.');
    return false;
  }

  setFieldState(input, true, '');
  return true;
}

/* Live validation as the user types */
contactForm.addEventListener('input', (e) => {
  if (e.target.matches('input, textarea')) {
    validateField(e.target);
  }
});

/* Submit handler */
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const fields = [
    ...contactForm.querySelectorAll('input[required], textarea[required]')
  ];

  const allValid = fields.every(validateField);

  if (!allValid) {
    formStatus.textContent = 'Please fix the highlighted fields.';
    formStatus.className = 'form-status error';
    return;
  }

  /* Simulate sending the message (no backend on a static site) */
  const submitBtn = document.getElementById('submit-btn');
  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending...';

  setTimeout(() => {
    formStatus.textContent = `Thanks, ${fields[0].value.trim()}! Your message has been sent. 🎉`;
    formStatus.className = 'form-status success';
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send Message';
    contactForm.reset();
  }, 1200);
});

/* ---------- Download CV (generates a .txt CV on the fly) ---------- */
document.getElementById('download-cv').addEventListener('click', (e) => {
  e.preventDefault();

  const cv = [
    '===== CURRICULUM VITAE =====',
    '',
    'PRABHUPADA PANDA',
    'Cloud Engineer | AWS Cloud Engineer | Java Full Stack Developer | Software Engineer',
    'Baleswar, Odisha, India',
    'Phone: +91 9692538520',
    'Email: prabhupadapanda74@gmail.com',
    'LinkedIn: linkedin.com/in/prabhupadapanda12',
    'GitHub: github.com/prabhupadapanda12-blip',
    '',
    '----- PROFESSIONAL SUMMARY -----',
    'Motivated MCA student with practical experience in Java, C, AWS Cloud, Docker, MySQL,',
    'Git, and REST APIs. Skilled in developing responsive full-stack web applications and',
    'cloud-based solutions. Strong understanding of Object-Oriented Programming, Database',
    'Management, SDLC, and Cloud Computing. Seeking opportunities as a Cloud Engineer, AWS',
    'Cloud Engineer, Java Developer, Full Stack Developer, or Software Engineer.',
    '',
    '----- EDUCATION -----',
    'MCA - Centurion University of Technology and Management (2025 - Present)',
    '  CGPA: 8.50 (Semester I) | 8.55 (Semester II)',
    'Bachelor of Science (B.Sc.) - 72% (2021 - 2024)',
    'Higher Secondary (12th) - 63% (2019 - 2021)',
    'Board of Secondary Education (10th) - 59% (2019)',
    '',
    '----- INTERNSHIP -----',
    'Full Stack Developer Intern - Centurion University of Technology and Management (2 Months)',
    '- Developed TravelVerse, a travel booking web application using Spring Boot, Node.js,',
    '  JavaScript, and MySQL.',
    '- Built responsive user interfaces, developed REST APIs, integrated frontend with backend,',
    '  managed MySQL databases, and supported testing and deployment.',
    '',
    '----- KEY PROJECTS -----',
    'TravelVerse (Spring Boot, Node.js, MySQL) - May-Jun 2026:',
    '  Full-stack travel booking platform with authentication, REST APIs, responsive UI, and',
    '  database integration.',
    'Helping Hand - Hackathon (HTML, CSS, JavaScript, MySQL) - Feb 2026:',
    '  Donation platform connecting donors directly with recipients, improving transparency.',
    'Scholar Bot (Java, Spring Boot):',
    '  Chatbot with modular backend architecture to process and manage user queries efficiently.',
    'CrowdShield (AI, Computer Vision, AWS) - Oct 2026-Present:',
    '  AI-powered crowd safety and stampede prevention system to monitor crowd density, detect',
    '  high-risk zones, and generate real-time alerts for emergency response.',
    '',
    '----- TECHNICAL SKILLS -----',
    'Languages: Java, C, HTML5, CSS3',
    'Cloud: AWS (EC2, S3, IAM, VPC, Auto Scaling, CloudWatch)',
    'Database: MySQL',
    'DevOps: Docker, Git, GitHub',
    'Tools: VS Code, IntelliJ IDEA, Eclipse',
    'Operating Systems: Windows, Linux',
    '',
    '----- CORE COMPETENCIES -----',
    'Java, AWS, Cloud Computing, REST APIs, Docker, Git, GitHub, MySQL, Full Stack Development,',
    'Object-Oriented Programming, SDLC, Problem Solving, Team Collaboration',
    '',
    '----- LANGUAGES -----',
    'English, Hindi, Odia',
    '',
    'Generated on: ' + new Date().toLocaleDateString()
  ].join('\n');

  const blob = new Blob([cv], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Prabhupada_Panda_CV.txt';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
});