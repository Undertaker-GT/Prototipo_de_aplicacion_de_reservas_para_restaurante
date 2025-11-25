const reservas = [
  { fecha: "2025-05-08", cliente: "María Pérez", hora: "13:00", personas: 2, mesa: 4, estado: "Reservada" },
  { fecha: "2025-05-08", cliente: "Juan López", hora: "14:00", personas: 3, mesa: 2, estado: "Reservada" },
  { fecha: "2025-05-09", cliente: "Ana Torres", hora: "15:30", personas: 4, mesa: 1, estado: "Reservada" },
  { fecha: "2025-05-09", cliente: "Luis Ramos", hora: "16:00", personas: 2, mesa: 3, estado: "Reservada" }
];

function mostrarReservas(lista = reservas) {
  const tbody = document.getElementById("reservasMesero");
  tbody.innerHTML = "";

  lista.forEach((reserva, index) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${reserva.fecha}</td>
      <td>${reserva.cliente}</td>
      <td>${reserva.hora}</td>
      <td>${reserva.personas}</td>
      <td>${reserva.mesa}</td>
      <td>${reserva.estado}</td>
      <td>
        <button class="llego" onclick="marcarEstado(${index}, 'Ocupada')">Cliente llegó</button>
        <button class="ocupada" onclick="marcarEstado(${index}, 'libre')">Cliente Faltó</button>
      </td>
    `;

    tbody.appendChild(tr);
  });
}

function marcarEstado(index, nuevoEstado) {
  reservas[index].estado = nuevoEstado;
  mostrarReservas();
}

function filtrarPorFecha() {
  const fechaSeleccionada = document.getElementById("fechaFiltro").value;
  if (!fechaSeleccionada) return;

  const filtradas = reservas.filter(r => r.fecha === fechaSeleccionada);
  mostrarReservas(filtradas);
}

function resetearFiltro() {
  document.getElementById("fechaFiltro").value = "";
  mostrarReservas();
}

document.addEventListener("DOMContentLoaded", () => mostrarReservas());
