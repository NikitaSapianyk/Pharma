const menu = document.getElementById('menu');
const burger = document.querySelector('.burger');
const langSwitcher = document.querySelector('.lang-switcher');

burger.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', isOpen);
});

langSwitcher.addEventListener('click', (event) => {
    event.stopPropagation();
    langSwitcher.classList.toggle('open');
});

document.addEventListener('click', () => {
    langSwitcher.classList.remove('open');
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('[data-reveal]').forEach((element) => {
    element.classList.add('reveal');
    observer.observe(element);
});
