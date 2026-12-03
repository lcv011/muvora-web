/* =========================================================
   MUVORA · Funciones básicas del sitio
   ========================================================= */

/* Guardar preferencias sin errores si el navegador lo bloquea */
function guardar(clave, valor) {
  try { localStorage.setItem(clave, valor); } catch (e) {}
}
function leer(clave) {
  try { return localStorage.getItem(clave); } catch (e) { return null; }
}

/* ---------- 1. Accesibilidad: tamaño de letra y contraste ---------- */
var html = document.documentElement;
var tamano = parseInt(leer('muvora-tamano')) || 100;

function aplicarTamano() {
  html.style.fontSize = tamano + '%';
  guardar('muvora-tamano', tamano);
}

if (leer('muvora-contraste') === 'si') html.classList.add('alto-contraste');
aplicarTamano();

document.querySelectorAll('[data-a11y]').forEach(function (boton) {
  boton.addEventListener('click', function () {
    var accion = boton.dataset.a11y;
    if (accion === 'mas' && tamano < 130) tamano += 10;
    if (accion === 'menos' && tamano > 80) tamano -= 10;
    if (accion === 'normal') tamano = 100;
    if (accion === 'contraste') {
      html.classList.toggle('alto-contraste');
      guardar('muvora-contraste', html.classList.contains('alto-contraste') ? 'si' : 'no');
    }
    aplicarTamano();
  });
});

/* ---------- 2. Aparición de secciones al hacer scroll ---------- */
var elementos = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  var observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('visible');
        observador.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.12 });
  elementos.forEach(function (el) { observador.observe(el); });
} else {
  elementos.forEach(function (el) { el.classList.add('visible'); });
}

/* ---------- 3. Botón "volver arriba" ---------- */
var botonArriba = document.querySelector('.to-top');
window.addEventListener('scroll', function () {
  if (botonArriba) botonArriba.classList.toggle('visible', window.scrollY > 600);
});

/* ---------- 4. Aviso de cookies ---------- */
var aviso = document.querySelector('.cookies');
if (aviso && leer('muvora-cookies') !== 'ok') {
  aviso.classList.add('visible');
  aviso.querySelector('button').addEventListener('click', function () {
    guardar('muvora-cookies', 'ok');
    aviso.classList.remove('visible');
  });
}

/* ---------- 5. Año actual en el pie de página ---------- */
document.querySelectorAll('.anio').forEach(function (el) {
  el.textContent = new Date().getFullYear();
});

/* ---------- 6. Búsqueda interna (página buscar.html) ---------- */
var contenedor = document.getElementById('resultados');
if (contenedor) {
  var paginas = [
    { titulo: 'Inicio', url: 'index.html', texto: 'agencia de marketing digital estudio creativo arequipa branding redes sociales' },
    { titulo: 'Nosotros', url: 'nosotros.html', texto: 'equipo historia misión visión valores agencia' },
    { titulo: 'Servicios', url: 'servicios.html', texto: 'branding identidad redes sociales community manager publicidad digital ads meta google diseño web seo contenido fotografía video estrategia' },
    { titulo: 'Portafolio', url: 'portafolio.html', texto: 'casos proyectos clientes trabajos resultados branding web social' },
    { titulo: 'Blog y eventos', url: 'blog.html', texto: 'noticias blog eventos talleres webinar tendencias marketing tiktok instagram' },
    { titulo: 'Contacto', url: 'contacto.html', texto: 'contacto cotizar formulario dirección teléfono whatsapp correo mapa' },
    { titulo: 'Mapa del sitio', url: 'mapa-del-sitio.html', texto: 'mapa del sitio páginas navegación' },
    { titulo: 'Política de privacidad', url: 'privacidad.html', texto: 'privacidad datos personales cookies seguridad ssl' }
  ];

  var consulta = new URLSearchParams(location.search).get('q') || '';
  var termino = consulta.toLowerCase().trim();
  var campo = document.getElementById('buscar-pagina');
  if (campo) campo.value = consulta;

  var encontrados = paginas.filter(function (p) {
    return termino && (p.titulo.toLowerCase().includes(termino) || p.texto.includes(termino));
  });

  document.getElementById('total').textContent = termino
    ? encontrados.length + ' resultado(s) para "' + consulta + '"'
    : 'Escribe una palabra para buscar.';

  encontrados.forEach(function (p) {
    var enlace = document.createElement('a');
    enlace.className = 'result';
    enlace.href = p.url;
    enlace.innerHTML = '<h3></h3><p></p>';
    enlace.querySelector('h3').textContent = p.titulo;
    enlace.querySelector('p').textContent = p.url;
    contenedor.appendChild(enlace);
  });
}

/* ---------- 7. Formulario de contacto: enviar por WhatsApp ---------- */
var formulario = document.getElementById('form-contacto');
if (formulario) {
  formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();
    var dato = function (id) { return document.getElementById(id).value.trim(); };

    var mensaje =
      'Hola Muvora, quiero cotizar un proyecto.\n\n' +
      'Nombre: ' + dato('nombre') + '\n' +
      'Empresa: ' + (dato('empresa') || '-') + '\n' +
      'Correo: ' + dato('correo') + '\n' +
      'Teléfono: ' + (dato('telefono') || '-') + '\n' +
      'Servicio: ' + dato('servicio') + '\n\n' +
      'Mensaje: ' + dato('mensaje');

    window.open('https://wa.me/51962295766?text=' + encodeURIComponent(mensaje), '_blank');
    document.getElementById('form-ok').hidden = false;
    formulario.reset();
  });
}

/* ---------- 8. Newsletter: mensaje de confirmación ---------- */
var newsletter = document.getElementById('form-newsletter');
if (newsletter) {
  newsletter.addEventListener('submit', function (evento) {
    evento.preventDefault();
    newsletter.reset();
    document.getElementById('news-ok').hidden = false;
  });
}
