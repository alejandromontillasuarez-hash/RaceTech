const curva = 'cubic-bezier(0.16, 1, 0.3, 1)';

var pendientes = new Map();
var observador = new IntersectionObserver(function (entradas) {
  entradas.forEach(function (e) {
    if (!e.isIntersecting) return;
    (pendientes.get(e.target) || []).forEach(function (a) {
      a.onfinish = function () { a.cancel(); };
      a.play();
    });
    pendientes.delete(e.target);
    observador.unobserve(e.target);
  });
}, { rootMargin: '0px 0px -10% 0px' });

function preparar(selector, cuadros, duracion, paso) {
  document.querySelectorAll(selector).forEach(function (el, i) {
    if (el.getBoundingClientRect().top < innerHeight) return;
    var a = el.animate(cuadros, { duration: duracion,
      delay: (i % 3) * paso, easing: curva, fill: 'both' });
    a.pause();
    var vigilado = cuadros[0].clipPath ? el.parentElement : el;
    if (!pendientes.has(vigilado)) pendientes.set(vigilado, []);
    pendientes.get(vigilado).push(a);
    observador.observe(vigilado);
  });
}

// Iniciar animaciones de la sección música
preparar('.section.music-section .session', 
  [
    { opacity: 0, transform: 'translateY(30px)' }, 
    { opacity: 1, transform: 'translateY(0)' }
  ], 
  1000, 
  100
);

// Iniciar animación de la sección artista
preparar('.section.artist-section', 
  [
    { opacity: 0, filter: 'blur(10px)', transform: 'translateY(40px)' }, 
    { opacity: 1, filter: 'blur(0)', transform: 'translateY(0)' }
  ], 
  1200, 
  80
);

// Iniciar animación de la sección en vivo
preparar('.section.live-section', 
  [
    { opacity: 0, scale: 0.98 }, 
    { opacity: 1, scale: 1 }
  ], 
  1000, 
  60
);

// Iniciar animación de la sección galería
preparar('.section.gallery-section', 
  [
    { opacity: 0, transform: 'translateX(-20px)' }, 
    { opacity: 1, transform: 'translateX(0)' }
  ], 
  900, 
  50
);

// Iniciar animación de la sección booking
preparar('.section.booking-section', 
  [
    { opacity: 0, transform: 'scaleY(0.95)', filter: 'grayscale(1)' }, 
    { opacity: 1, transform: 'scaleY(1)', filter: 'grayscale(0)' }
  ], 
  800, 
  40
);

