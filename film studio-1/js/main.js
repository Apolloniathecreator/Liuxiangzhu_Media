document.addEventListener('DOMContentLoaded', () => {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a').forEach(link => {
    if (link.getAttribute('href') === currentPath) {
      link.classList.add('active');
    }
  });
});

function moveSlide(btn, direction) {
  const wrapper = btn.closest('.carousel-wrapper');
  const inner = wrapper.querySelector('.carousel-inner');
  const slides = wrapper.querySelectorAll('.carousel-slide');
  let index = parseInt(inner.dataset.index || 0);
  index = (index + direction + slides.length) % slides.length;
  inner.dataset.index = index;
  inner.style.transform = `translateX(-${index * 100}%)`;
}
