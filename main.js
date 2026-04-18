const header = document.querySelector('.site-header');
const heroImage = document.getElementById('hero-image');
const featureSection = document.getElementById('features');
const heroImageSrc = 'https://m.media-amazon.com/images/I/61T2+HlHHqL._SL1500_.jpg';
let heroSwapped = false;

window.addEventListener('scroll', () => {
  if (!header) return;
  header.style.background = window.scrollY > 24 ? 'rgba(8, 17, 30, 0.96)' : 'rgba(8, 17, 30, 0.8)';

  if (!heroSwapped && window.scrollY > 20) {
    heroSwapped = true;
    if (heroImage) {
      heroImage.src = heroImageSrc;
    }
    if (featureSection) {
      featureSection.scrollIntoView({ behavior: 'smooth' });
    }
  }
});

const buttons = document.querySelectorAll('.button');
buttons.forEach((button) => {
  button.addEventListener('mouseenter', () => { button.style.transform = 'translateY(-2px)'; });
  button.addEventListener('mouseleave', () => { button.style.transform = ''; });
});
