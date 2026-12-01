const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
const navLinks = document.querySelectorAll('.nav-link');

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  mainNav.classList.toggle('open', !isOpen);
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
    mainNav.classList.remove('open');
  });
});

const revealTargets = document.querySelectorAll('.section-top, .intro-grid, .service-card, .car-card, .about-visual, .about-copy, .why-item, .booking-copy, .booking-form');
revealTargets.forEach((element) => element.classList.add('reveal'));

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((element) => revealObserver.observe(element));
} else {
  revealTargets.forEach((element) => element.classList.add('visible'));
}

const bookingDate = document.querySelector('#booking-date');
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split('T')[0];
bookingDate.min = localToday;

const bookingForm = document.querySelector('#booking-form');
const feedback = document.querySelector('#form-feedback');
bookingForm.addEventListener('submit', (event) => {
  event.preventDefault();
  feedback.textContent = '';

  if (!bookingForm.checkValidity()) {
    bookingForm.reportValidity();
    feedback.textContent = 'Please complete all required fields with valid information.';
    return;
  }

  const phone = bookingForm.elements.phone.value.trim();
  if (!/^[+\d][\d\s().-]{6,}$/.test(phone)) {
    bookingForm.elements.phone.setCustomValidity('Enter a valid phone number.');
    bookingForm.elements.phone.reportValidity();
    bookingForm.elements.phone.setCustomValidity('');
    feedback.textContent = 'Please check your phone number.';
    return;
  }

  feedback.textContent = 'Looks good! This is a front-end demo — connect a backend to receive booking requests.';
  bookingForm.reset();
  bookingDate.min = localToday;
});

const sections = document.querySelectorAll('main section[id]');
if ('IntersectionObserver' in window) {
  const activeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach((section) => activeObserver.observe(section));
}
