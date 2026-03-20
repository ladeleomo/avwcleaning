const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const navCta = document.querySelector('.nav-cta');
let mobileNav;

menuToggle?.addEventListener('click', () => {
  if (!mobileNav) {
    mobileNav = document.createElement('div');
    mobileNav.className = 'mobile-nav';
    mobileNav.innerHTML = `
      ${navLinks ? navLinks.innerHTML : ''}
      ${navCta ? navCta.innerHTML : ''}
    `;
    document.body.appendChild(mobileNav);
  }

  mobileNav.classList.toggle('open');
});

const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach((item) => {
  item.addEventListener('click', () => {
    const isActive = item.classList.contains('active');
    faqItems.forEach((button) => button.classList.remove('active'));
    if (!isActive) {
      item.classList.add('active');
    }
  });
});
