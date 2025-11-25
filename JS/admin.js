document.addEventListener("DOMContentLoaded", () => {
  actualizarEstadoMesasPorArea();
});


let reservas = [];

const mesasPorArea = {
  piso1: ["1", "2", "3", "4", "5"],
  piso2: ["6", "7", "8"],
  exterior: ["9", "10"]
};
let mesasOcupadas = ["2", "7", "10"];  // Ej: ["2", "7"]

function mostrarFormulario() {
  document.getElementById("formReserva").style.display = "flex";
}

function cerrarFormulario() {
  document.getElementById("formReserva").style.display = "none";
}

function mostrarAlerta(tipo, mensaje) {
  const alerta = document.getElementById("alerta");
  alerta.className = "alerta " + tipo;
  alerta.innerText = mensaje;
  alerta.style.display = "block";
  setTimeout(() => {
    alerta.style.display = "none";
  }, 3000);
}

function agregarReserva() {
  const fecha = document.getElementById("fecha").value;
  const hora = document.getElementById("hora").value;
  const cliente = document.getElementById("cliente").value;
  const personas = document.getElementById("personas").value;

  if (!fecha || !hora || !cliente || !personas) {
    mostrarAlerta("error", "Todos los campos son obligatorios.");
    return;
  }

  reservas.push({ fecha, hora, cliente, personas });
  actualizarLista();
  cerrarFormulario();
  mostrarAlerta("exito", "Reserva añadida con éxito.");
}

function actualizarLista() {
  const tbody = document.getElementById("listaReservas");
  tbody.innerHTML = "";
  reservas.forEach((r, i) => {
    const fila = `<tr>
      <td>${r.fecha}</td>
      <td>${r.hora}</td>
      <td>${r.cliente}</td>
      <td>${r.personas}</td>
      <td>${r.mesa}</td>
      <td>
        <button onclick="editarReserva(${i})">Editar</button>
        <button onclick="cancelarReserva(${i})">Cancelar</button>
      </td>
    </tr>`;
    tbody.innerHTML += fila;
  });
}

function cancelarReserva(index) {
  reservas.splice(index, 1);
  actualizarLista();
  mostrarAlerta("exito", "Reserva cancelada.");
}

function editarReserva(index) {
  const r = reservas[index];
  document.getElementById("fecha").value = r.fecha;
  document.getElementById("hora").value = r.hora;
  document.getElementById("cliente").value = r.cliente;
  document.getElementById("personas").value = r.personas;
  document.getElementById("mesa").value = r.mesas;
  mostrarFormulario();
  // Eliminar la anterior para reemplazar
  reservas.splice(index, 1);
}

function filtrar() {
  const fFecha = document.getElementById("filtroFecha").value;
  const fCliente = document.getElementById("filtroCliente").value.toLowerCase();
  const fPersonas = document.getElementById("filtroPersonas").value;

  const filtradas = reservas.filter(r =>
    (!fFecha || r.fecha === fFecha) &&
    (!fCliente || r.cliente.toLowerCase().includes(fCliente)) &&
    (!fPersonas || r.personas == fPersonas)
  );

  const tbody = document.getElementById("listaReservas");
  tbody.innerHTML = "";
  filtradas.forEach((r, i) => {
    const fila = `<tr>
      <td>${r.fecha}</td>
      <td>${r.hora}</td>
      <td>${r.cliente}</td>
      <td>${r.personas}</td>
      <td>${r.mesa}</td>
      <td>
        <button onclick="editarReserva(${i})">Editar</button>
        <button onclick="cancelarReserva(${i})">Cancelar</button>
      </td>
    </tr>`;
    tbody.innerHTML += fila;
  });
}

function agregarReserva() {
  const fecha = document.getElementById("fecha").value;
  const hora = document.getElementById("hora").value;
  const cliente = document.getElementById("cliente").value;
  const personas = document.getElementById("personas").value;
  const mesa = document.getElementById("mesa").value;

  if (!fecha || !hora || !cliente || !personas || !mesa) {
    mostrarAlerta("error", "Todos los campos son obligatorios.");
    return;
  }

  reservas.push({ fecha, hora, cliente, personas, mesa });
  actualizarLista();
  cerrarFormulario();
  mostrarAlerta("exito", "Reserva añadida con éxito.");
}

function mostrarVista(vista) {
  document.getElementById("vistaReservas").style.display = vista === "reservas" ? "block" : "none";
  document.getElementById("vistaMesas").style.display = vista === "mesas" ? "block" : "none";
}

function actualizarEstadoMesasPorArea() {
  renderMesas("mesasPiso1", mesasPorArea.piso1);
  renderMesas("mesasPiso2", mesasPorArea.piso2);
  renderMesas("mesasExterior", mesasPorArea.exterior);
}

function renderMesas(contenedorId, listaMesas) {
  const contenedor = document.getElementById(contenedorId);
  contenedor.innerHTML = "";

  listaMesas.forEach(mesa => {
    const div = document.createElement("div");
    div.className = "mesa " + (mesasOcupadas.includes(mesa) ? "ocupada" : "disponible");
    div.innerText = "Mesa " + mesa;
    contenedor.appendChild(div);
  });
}
