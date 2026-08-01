// =========================================================
// MOBILE NAV TOGGLE
// =========================================================
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-expanded', isOpen);
});

// Close mobile menu after clicking a link
navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// =========================================================
// HEADER SHADOW ON SCROLL
// =========================================================
const header = document.querySelector('.site-header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 8) {
    header.style.boxShadow = '0 6px 20px -14px rgba(31,42,55,0.35)';
  } else {
    header.style.boxShadow = 'none';
  }
});

// =========================================================
// BACK TO TOP BUTTON
// =========================================================
const topBtn = document.getElementById('topBtn');
topBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// =========================================================
// FOOTER YEAR
// =========================================================
document.getElementById('year').textContent = new Date().getFullYear();

// =========================================================
// CONTACT FORM VALIDATION
// =========================================================
const form = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const successMsg = document.getElementById('formSuccess');

const errors = {
  name: document.getElementById('nameError'),
  email: document.getElementById('emailError'),
  message: document.getElementById('messageError'),
};

function setError(input, errorEl, message) {
  errorEl.textContent = message;
  input.closest('.form-row').classList.toggle('invalid', Boolean(message));
}

function validateName() {
  if (!nameInput.value.trim()) {
    setError(nameInput, errors.name, 'Please enter your name.');
    return false;
  }
  setError(nameInput, errors.name, '');
  return true;
}

function validateEmail() {
  const value = emailInput.value.trim();
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!value) {
    setError(emailInput, errors.email, 'Please enter your email.');
    return false;
  }
  if (!pattern.test(value)) {
    setError(emailInput, errors.email, 'Please enter a valid email address.');
    return false;
  }
  setError(emailInput, errors.email, '');
  return true;
}

function validateMessage() {
  if (messageInput.value.trim().length < 10) {
    setError(messageInput, errors.message, 'Message should be at least 10 characters.');
    return false;
  }
  setError(messageInput, errors.message, '');
  return true;
}

// Validate as the user types (after first submit attempt)
[nameInput, emailInput, messageInput].forEach((input) => {
  input.addEventListener('input', () => {
    if (form.dataset.submitted === 'true') {
      validateName();
      validateEmail();
      validateMessage();
    }
  });
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  form.dataset.submitted = 'true';

  const isNameValid = validateName();
  const isEmailValid = validateEmail();
  const isMessageValid = validateMessage();

  if (isNameValid && isEmailValid && isMessageValid) {
    successMsg.textContent = `Thanks, ${nameInput.value.trim()}! Your message has been noted.`;
    form.reset();
    form.dataset.submitted = 'false';
    setTimeout(() => { successMsg.textContent = ''; }, 5000);
  } else {
    successMsg.textContent = '';
  }
});
