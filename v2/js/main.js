// AITV Global JS
window.addEventListener('load', function() {
  setTimeout(function() {
    document.getElementById('loader').classList.add('hidden');
  }, 1200);
});

// Nav scroll effect
var nav = document.getElementById('navbar');
if (nav) {
  window.addEventListener('scroll', function() {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  });
}

// Reveal on scroll
function initReveal() {
  var reveals = document.querySelectorAll('.reveal');
  function revealOnScroll() {
    reveals.forEach(function(el) {
      var top = el.getBoundingClientRect().top;
      if (top < window.innerHeight - 80) {
        el.classList.add('visible');
      }
    });
  }
  window.addEventListener('scroll', revealOnScroll);
  window.addEventListener('load', revealOnScroll);
  // Run once immediately
  revealOnScroll();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initReveal);
} else {
  initReveal();
}

// Active nav link
function setActiveNav() {
  var sections = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('.nav-links a[data-section]');
  if (!sections.length || !navLinks.length) return;
  var scrollPos = window.scrollY + 120;
  sections.forEach(function(sec) {
    var top = sec.offsetTop - 200;
    var bottom = top + sec.offsetHeight;
    if (scrollPos >= top && scrollPos < bottom) {
      navLinks.forEach(function(a) { a.classList.remove('active'); });
      var active = document.querySelector('.nav-links a[data-section="' + sec.id + '"]');
      if (active) active.classList.add('active');
    }
  });
}

window.addEventListener('scroll', setActiveNav);
