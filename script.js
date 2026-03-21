const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const navCta = document.querySelector('.nav-cta');
let mobileNav;

const closeMobileNav = () => {
  if (mobileNav) {
    mobileNav.classList.remove('open');
  }
};

menuToggle?.addEventListener('click', () => {
  if (!mobileNav) {
    mobileNav = document.createElement('div');
    mobileNav.className = 'mobile-nav';
    mobileNav.innerHTML = `
      <button class="mobile-close" aria-label="Close menu">✕</button>
      ${navLinks ? navLinks.innerHTML : ''}
      ${navCta ? navCta.innerHTML : ''}
    `;
    document.body.appendChild(mobileNav);

    mobileNav.addEventListener('click', (event) => {
      const target = event.target;
      if (target instanceof HTMLElement && target.closest('.mobile-close, a, .btn')) {
        closeMobileNav();
      }
    });
  }

  mobileNav.classList.toggle('open');
});

document.addEventListener('click', (event) => {
  if (!mobileNav || !mobileNav.classList.contains('open')) return;
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;
  if (target.closest('.mobile-nav') || target.closest('.menu-toggle')) return;
  closeMobileNav();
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
