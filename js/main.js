const proyectos = [
  { titulo: 'E-commerce Moda', descripcion: 'Tienda online con carrito y pagos.', color: '#e6f1fb', icono: '🛍' },
  { titulo: 'App Restaurante', descripcion: 'Menú digital y reservas en línea.', color: '#e1f5ee', icono: '🍽' },
  { titulo: 'Portal Inmobiliario', descripcion: 'Búsqueda de propiedades con filtros.', color: '#faeeda', icono: '🏠' },
  { titulo: 'Blog Corporativo', descripcion: 'CMS personalizado con PHP y MySQL.', color: '#eeedfe', icono: '📝' },
  { titulo: 'Landing SaaS', descripcion: 'Página de ventas con animaciones.', color: '#faece7', icono: '🚀' },
  { titulo: 'Dashboard Analytics', descripcion: 'Panel de métricas en tiempo real.', color: '#fbeaf0', icono: '📊' },
];

function renderGaleria() {
  const contenedor = document.getElementById('galeria');
  if (!contenedor) return;

  contenedor.innerHTML = '';

  proyectos.forEach((proyecto, index) => {
    const card = document.createElement('div');
    card.className = 'proyecto-card';
    card.setAttribute('data-index', index);

    card.innerHTML = `
      <div class="thumb" style="background: ${proyecto.color};">
        <span style="font-size: 2.5rem;">${proyecto.icono}</span>
      </div>
      <div class="info">
        <h3>${proyecto.titulo}</h3>
        <p>${proyecto.descripcion}</p>
      </div>
    `;

    card.addEventListener('click', () => {
      sendPrompt(`Cuéntame más sobre cómo desarrollar un proyecto de tipo: ${proyecto.titulo}`);
    });

    contenedor.appendChild(card);
  });
}

document.querySelectorAll('a[href^="#"]').forEach(enlace => {
  enlace.addEventListener('click', function (e) {
    e.preventDefault();
    const destino = document.querySelector(this.getAttribute('href'));
    if (destino) {
      destino.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

document.addEventListener('DOMContentLoaded', renderGaleria);

const form = document.getElementById('form-contacto');
const respuestaDiv = document.getElementById('respuesta');

if (form) {
  form.addEventListener('submit', async function (e) {
    e.preventDefault();

    const datos = new FormData(form);

    try {
      const res = await fetch('contacto.php', { method: 'POST', body: datos });
      const json = await res.json();

      respuestaDiv.textContent = json.mensaje;
      respuestaDiv.style.background = json.estado === 'ok' ? '#e1f5ee' : '#fcebeb';
      respuestaDiv.style.color = json.estado === 'ok' ? '#085041' : '#791f1f';
      respuestaDiv.style.border = `0.5px solid ${json.estado === 'ok' ? '#9fe1cb' : '#f7c1c1'}`;

      if (json.estado === 'ok') form.reset();

    } catch {
      respuestaDiv.textContent = 'Ocurrió un error al enviar. Intenta nuevamente.';
    }
  });
}