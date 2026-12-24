const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');

function setMenuOpen(isOpen) {
  siteNav.classList.toggle('is-collapsed', !isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.textContent = isOpen ? 'Yopish' : 'Menyu';
}

// JavaScript o'chiq bo'lsa, menyu doim ochiq turadi va tugma ko'rinmaydi.
menuToggle.hidden = false;
setMenuOpen(false);

menuToggle.addEventListener('click', () => {
  setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
});

siteNav.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    setMenuOpen(false);
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

document.querySelector('#year').textContent = new Date().getFullYear();

// Savol-javob akkordeoni. Javoblar HTML'da ochiq, ularni faqat shu skript yopadi.
const faqList = document.querySelector('.faq-list');

function setAnswerOpen(item, isOpen) {
  item.classList.toggle('is-open', isOpen);
  item.querySelector('.faq-question').setAttribute('aria-expanded', String(isOpen));
}

faqList.classList.add('is-accordion');
faqList.querySelectorAll('.faq-item').forEach((item) => {
  setAnswerOpen(item, false);
  item.querySelector('.faq-question').addEventListener('click', () => {
    setAnswerOpen(item, !item.classList.contains('is-open'));
  });
});

// Bo'limlar ekranga kirganda bir marta ko'tarilib chiqadi.
if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        sectionObserver.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -160px 0px' });

  document.querySelectorAll('.section').forEach((section) => {
    section.classList.add('reveal');
    sectionObserver.observe(section);
  });
}
