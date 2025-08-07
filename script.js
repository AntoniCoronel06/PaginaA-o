document.addEventListener("DOMContentLoaded", () => {
  // Fade-in con IntersectionObserver
  const sections = document.querySelectorAll("section");

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("fade-in");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1
  });

  sections.forEach(section => {
    section.style.opacity = 0;
    observer.observe(section);
  });

  // Botón de modo claro/oscuro
  document.getElementById('modoBtn').addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
  });

  // Función para crear corazones
  function createHeart(x, y) {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';
    document.body.appendChild(heart); // o a un div específico si tienes uno

    setTimeout(() => heart.remove(), 2000);
  }

  // Corazones aleatorios por 2 segundos al entrar
  let interval = setInterval(() => {
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight;
    createHeart(x, y);
  }, 200);

  setTimeout(() => clearInterval(interval), 2000); // detiene corazones tras 2s

  // Corazones al hacer clic
  document.addEventListener('click', (e) => {
    createHeart(e.clientX, e.clientY);
  });
});
