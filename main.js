// Toggle & Responsive Navigation
const navSlide = () => {
  const burger = document.querySelector('.burger');
  const navLists = document.querySelector('nav');

  burger.addEventListener('click', () => {
    // Toggle nav list and burger class
    navLists.classList.toggle('nav-active');
    burger.classList.toggle('toggle-burger');
  });
};

navSlide();

// Smooth scrolling bawah
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute('href'));
    target.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  });
});

const toTopBtn = document.getElementById('toTopBtn');

// Munculkan tombol
window.addEventListener('scroll', () => {
  if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
    toTopBtn.style.display = 'flex';
  } else {
    toTopBtn.style.display = 'none';
  }
});

// Scroll atas ketika tombol diklik
toTopBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  });
});

// SEND notif tombol
const btnnotif = document.getElementById('btnnotif');

btnnotif.addEventListener('click', function () {
  alert('MESSAGE SENT SUCCESSFULLY');
});
