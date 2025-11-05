// Basic interactions: theme toggle, mobile menu, active nav, form stub

// Year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Theme toggle (dark / light)
const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;
function setTheme(theme){
  if(theme === 'dark') root.setAttribute('data-theme', 'dark');
  else root.removeAttribute('data-theme');
  localStorage.setItem('site-theme', theme);
  // update icon
  themeToggle.innerHTML = theme === 'dark' ? "<i class='bx bx-sun'></i>" : "<i class='bx bx-moon'></i>";
}
const saved = localStorage.getItem('site-theme') || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
setTheme(saved);
themeToggle.addEventListener('click', () => {
  const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  setTheme(current === 'dark' ? 'light' : 'dark');
});

// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
menuToggle && menuToggle.addEventListener('click', () => {
  const visible = mobileMenu.getAttribute('aria-hidden') === 'false';
  mobileMenu.setAttribute('aria-hidden', visible ? 'true' : 'false');
  mobileMenu.style.display = visible ? 'none' : 'block';
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.mobile-menu a').forEach(a => a.addEventListener('click', () => {
  mobileMenu.setAttribute('aria-hidden','true');
  mobileMenu.style.display = 'none';
}));

// Highlight nav link on scroll
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');
function highlightOnScroll(){
  const y = window.scrollY + 120;
  sections.forEach(sec => {
    const top = sec.offsetTop;
    const h = sec.offsetHeight;
    const id = sec.getAttribute('id');
    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    if(y >= top && y < top + h){
      navLinks.forEach(n => n.classList.remove('active'));
      link && link.classList.add('active');
    }
  });
}
window.addEventListener('scroll', highlightOnScroll);
highlightOnScroll();

// Simple contact form handler (replace with real backend)
const contactForm = document.getElementById('contactForm');
contactForm && contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Thanks! This demo form does not send yet. Integrate your backend or an email service.');
  contactForm.reset();
});

// Clear button
const clearBtn = document.getElementById('clearBtn');
clearBtn && clearBtn.addEventListener('click', () => contactForm.reset());
