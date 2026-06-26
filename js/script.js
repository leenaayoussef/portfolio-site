// Typing animation
const phrases = [
  'Machine Learning Engineer',
  'Computer Vision Developer',
  'Data Science Enthusiast',
  'Chess AI Builder',
];
let pi = 0, ci = 0, deleting = false;
const el = document.getElementById('typed');

function type() {
  const phrase = phrases[pi];
  if (!deleting) {
    el.textContent = phrase.slice(0, ++ci);
    if (ci === phrase.length) { deleting = true; setTimeout(type, 1600); return; }
  } else {
    el.textContent = phrase.slice(0, --ci);
    if (ci === 0) { deleting = false; pi = (pi + 1) % phrases.length; }
  }
  setTimeout(type, deleting ? 45 : 75);
}
type();

// Scroll fade-in
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { 
      e.target.style.opacity = 1; 
      e.target.style.transform = 'translateY(0)'; 
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.project-card, .skill-group, .timeline-item, .edu-card, .cert-card, .stat-card').forEach(el => {
  el.style.opacity = 0;
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity .5s ease, transform .5s ease';
  observer.observe(el);
});