// Datos simulados
const reservasPorMes = {
  Enero: 12,
  Febrero: 18,
  Marzo: 25,
  Abril: 30,
  Mayo: 22
};

const horarios = {
  "12:00": 15,
  "13:00": 25,
  "14:00": 30,
  "15:00": 10,
  "16:00": 8
};

const cancelaciones = [
  { fecha: "2025-05-01", cliente: "Pedro Pérez", motivo: "No pudo asistir" },
  { fecha: "2025-05-03", cliente: "Lucía López", motivo: "Clima" },
  { fecha: "2025-05-04", cliente: "Carlos Díaz", motivo: "Cambio de planes" }
];

// Referencia a tabla
const tabla = document.getElementById("tablaCancelaciones");

// Renderizar tabla de cancelaciones
function renderizarTabla(datos) {
  tabla.innerHTML = "";
  datos.forEach(c => {
    const row = document.createElement("tr");
    row.innerHTML = `<td>${c.fecha}</td><td>${c.cliente}</td><td>${c.motivo}</td>`;
    tabla.appendChild(row);
  });
}
renderizarTabla(cancelaciones);

// Crear gráfico de reservas por mes
const ctxMes = document.getElementById("reservasMesChart").getContext("2d");
let reservasChartInstance = new Chart(ctxMes, {
  type: 'bar',
  data: {
    labels: Object.keys(reservasPorMes),
    datasets: [{
      label: 'Reservas',
      data: Object.values(reservasPorMes),
      backgroundColor: 'rgba(54, 162, 235, 0.6)'
    }]
  }
});

// Crear gráfico de horarios concurridos
const ctxHorarios = document.getElementById("horariosChart").getContext("2d");
let horariosChartInstance = new Chart(ctxHorarios, {
  type: 'line',
  data: {
    labels: Object.keys(horarios),
    datasets: [{
      label: 'Número de Reservas',
      data: Object.values(horarios),
      borderColor: 'rgba(75, 192, 192, 1)',
      fill: false
    }]
  }
});

// Función para actualizar un gráfico
function actualizarGrafico(chart, etiquetas, datos) {
  chart.data.labels = etiquetas;
  chart.data.datasets[0].data = datos;
  chart.update();
}

// Filtro por fecha
function aplicarFiltro() {
  const fechaSeleccionada = document.getElementById("filtroFecha").value;
  if (!fechaSeleccionada) {
    alert("Selecciona una fecha válida.");
    return;
  }

  // Filtrar cancelaciones
  const filtradas = cancelaciones.filter(c => c.fecha === fechaSeleccionada);
  renderizarTabla(filtradas);

  // Simulación: mostrar datos si es mayo
  if (fechaSeleccionada.startsWith("2025-05")) {
    actualizarGrafico(reservasChartInstance, Object.keys(reservasPorMes), Object.values(reservasPorMes));
    actualizarGrafico(horariosChartInstance, Object.keys(horarios), Object.values(horarios));
  } else {
    actualizarGrafico(reservasChartInstance, [], []);
    actualizarGrafico(horariosChartInstance, [], []);
  }
}

// Limpiar filtros y restaurar todo
function limpiarFiltro() {
  document.getElementById("filtroFecha").value = "";
  renderizarTabla(cancelaciones);
  actualizarGrafico(reservasChartInstance, Object.keys(reservasPorMes), Object.values(reservasPorMes));
  actualizarGrafico(horariosChartInstance, Object.keys(horarios), Object.values(horarios));
}

// Exportar CSV
function exportarCSV() {
  let csv = "Fecha,Cliente,Motivo\n";
  const filas = tabla.querySelectorAll("tr");
  filas.forEach(fila => {
    const celdas = fila.querySelectorAll("td");
    const filaCsv = Array.from(celdas).map(td => td.textContent).join(",");
    if (filaCsv) csv += filaCsv + "\n";
  });

  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "cancelaciones.csv";
  a.click();
}
