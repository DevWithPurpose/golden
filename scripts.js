// Golden Sparkle — site navigation
function getPage() {
  var path = window.location.pathname;
  if (path.indexOf('about') > -1)   return 'about';
  if (path.indexOf('gallery') > -1) return 'gallery';
  if (path.indexOf('contact') > -1) return 'contact';
  return 'home';
}

function showPage(name) {
  var map = {
    home:    'index.html',
    about:   'about.html',
    gallery: 'gallery.html',
    contact: 'contact.html'
  };
  window.location.href = map[name] || 'index.html';
}

function toggleMenu() {
  var menu = document.querySelector('.nav-links');
  var btn  = document.getElementById('hamburger');
  if (menu) menu.classList.toggle('open');
  if (btn)  btn.classList.toggle('open');
}

function closeMenu() {
  var menu = document.querySelector('.nav-links');
  var btn  = document.getElementById('hamburger');
  if (menu) menu.classList.remove('open');
  if (btn)  btn.classList.remove('open');
}

function handleSubmit() {
  var el = document.getElementById('form-success');
  if (el) {
    el.style.display = 'block';
    setTimeout(function() { el.style.display = 'none'; }, 5000);
  }
}

document.addEventListener('DOMContentLoaded', function() {
  // Set active nav link based on current page
  var current = getPage();
  var navMap = { home: 'nav-home', about: 'nav-about', gallery: 'nav-gallery', contact: 'nav-contact' };
  var activeId = navMap[current];
  if (activeId) {
    var el = document.getElementById(activeId);
    if (el) el.classList.add('active');
  }

  // Gallery filter buttons
  document.querySelectorAll('.filter-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.filter-btn').forEach(function(b) { b.classList.remove('active'); });
      btn.classList.add('active');
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', function(e) {
    var nav = document.querySelector('.nav-links');
    var hamburger = document.getElementById('hamburger');
    if (nav && hamburger && !nav.contains(e.target) && !hamburger.contains(e.target)) {
      closeMenu();
    }
  });
});