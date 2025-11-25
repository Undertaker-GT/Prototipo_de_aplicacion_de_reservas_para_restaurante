document.addEventListener('DOMContentLoaded', () => {
  // Elementos del DOM
  const btnReservar = document.getElementById('btn-reservar');
  const modal = document.getElementById('modal-reserva');
  const cerrarModal = document.getElementById('cerrar-modal');
  const mesaLabel = document.getElementById('mesa-seleccionada');
  const inputMesa = document.getElementById('input-mesa');
  const mensajeDiv = document.getElementById('mensaje-reserva');
  const formReserva = document.getElementById('form-reserva');

  // Restringir fecha y hora válidas
const inputFecha = document.getElementById('fecha');
const inputHora = document.getElementById('hora');

// Obtener fecha actual en formato YYYY-MM-DD
const today = new Date();
const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, '0');
const day = String(today.getDate()).padStart(2, '0');
const todayStr = `${year}-${month}-${day}`;

// Establecer fecha mínima (hoy)
inputFecha.min = todayStr;

// Establecer hora mínima y máxima (12:00 a 22:00)
inputHora.min = "12:00";
inputHora.max = "22:00";

  
  let mesaSeleccionada = null;

  // Agregar elementos decorativos al mapa
  function agregarElementosDecorativos() {
    // Barra en el primer nivel
    const barra = document.createElement('div');
    barra.className = 'barra';
    barra.textContent = 'Barra';
    document.getElementById('primer-nivel').appendChild(barra);
    
    // Puerta en el primer nivel
    const puerta = document.createElement('div');
    puerta.className = 'puerta';
    puerta.textContent = 'ENTRADA';
    document.getElementById('primer-nivel').appendChild(puerta);
    
    // Área de cocina en el primer nivel
    const cocina = document.createElement('div');
    cocina.className = 'restaurante-elemento';
    cocina.textContent = 'Cocina 🧑‍🍳';
    cocina.style.top = '20px';
    cocina.style.right = '20px';
    document.getElementById('primer-nivel').appendChild(cocina);
    
    // Vista en terraza
    const vista = document.createElement('div');
    vista.className = 'restaurante-elemento';
    vista.textContent = 'Vista al jardín';
    vista.style.top = '20px';
    vista.style.left = '50%';
    vista.style.transform = 'translateX(-50%)';
    document.getElementById('segundo-nivel').appendChild(vista);
    
    // Área de fumadores en exterior
    const fumadores = document.createElement('div');
    fumadores.className = 'restaurante-elemento';
    fumadores.textContent = 'Área fumadores';
    fumadores.style.bottom = '20px';
    fumadores.style.right = '20px';
    document.getElementById('exterior').appendChild(fumadores);
  }

  // Selección de mesa
  document.querySelectorAll('.mesa.disponible').forEach(mesa => {
    mesa.addEventListener('click', () => {
      // Deseleccionar todas las mesas
      document.querySelectorAll('.mesa').forEach(m => {
        m.classList.remove('seleccionada');
      });
      
      // Seleccionar nueva mesa
      mesa.classList.add('seleccionada');
      mesaSeleccionada = mesa.dataset.mesa;
      mesaLabel.textContent = mesaSeleccionada;
      inputMesa.value = mesaSeleccionada;
      btnReservar.classList.remove('oculto');
    });
  });

  // Mostrar modal
  btnReservar.addEventListener('click', () => {
    if (mesaSeleccionada) {
      modal.classList.add('mostrar');
      document.body.style.overflow = 'hidden';
    }
  });

  // Cerrar modal
  cerrarModal.addEventListener('click', () => {
    modal.classList.remove('mostrar');
    document.body.style.overflow = 'auto';
  });

  // Cerrar al hacer clic fuera
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('mostrar');
      document.body.style.overflow = 'auto';
    }
  });

  // Cerrar con ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('mostrar')) {
      modal.classList.remove('mostrar');
      document.body.style.overflow = 'auto';
    }
  });

  // Enviar formulario
  formReserva.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Simular envío exitoso
    mensajeDiv.textContent = `¡Reserva para la mesa ${inputMesa.value} registrada con éxito!`;
    mensajeDiv.style.color = '#2E8B57';
    mensajeDiv.style.display = 'block';
    
    // Resetear después de 3 segundos
    setTimeout(() => {
      this.reset();
      modal.classList.remove('mostrar');
      document.querySelectorAll('.mesa').forEach(m => m.classList.remove('seleccionada'));
      btnReservar.classList.add('oculto');
      mesaSeleccionada = null;
      mensajeDiv.style.display = 'none';
      document.body.style.overflow = 'auto';
    }, 3000);
  });

  // Mostrar sección inicial
  function mostrarSeccionInicial() {
    document.querySelectorAll('.seccion-mesas').forEach(sec => {
      sec.classList.add('oculto');
    });
    document.getElementById('primer-nivel').classList.remove('oculto');
  }

  // Inicialización
  agregarElementosDecorativos();
  mostrarSeccionInicial();
});

// Función para cambiar entre secciones
function mostrarSeccion(id) {
  document.querySelectorAll('.seccion-mesas').forEach(sec => {
    sec.classList.add('oculto');
  });
  document.getElementById(id).classList.remove('oculto');
  
  // Deseleccionar mesa al cambiar de sección
  document.querySelectorAll('.mesa').forEach(m => m.classList.remove('seleccionada'));
  document.getElementById('btn-reservar').classList.add('oculto');
}

formReserva.addEventListener('submit', function(e) {
  const hora = inputHora.value;
  if (hora < "12:00" || hora > "22:00") {
    e.preventDefault();
    mensajeDiv.textContent = "La hora debe estar entre las 12:00 PM y las 10:00 PM.";
    mensajeDiv.style.color = "red";
    return;
  }

  // (Resto del código de éxito sigue igual)
});
