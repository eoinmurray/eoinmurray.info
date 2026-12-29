const links = [...document.querySelectorAll('nav a')];
const headings = links.map(link => document.querySelector(link.hash));

function markSection() {
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
  let active = 0;
  headings.forEach((heading, index) => {
    if (atEnd || heading.getBoundingClientRect().top <= window.innerHeight * 0.25) active = index;
  });
  links.forEach((link, index) => {
    if (index === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

window.addEventListener('scroll', markSection, { passive: true });
window.addEventListener('resize', markSection);
window.addEventListener('pageshow', markSection);
document.fonts.ready.then(markSection);
