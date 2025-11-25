function mostrarCancelar() {
  document.getElementById("modalCancelar").style.display = "flex";
}

function mostrarReagendar() {
  document.getElementById("modalReagendar").style.display = "flex";
}
 
function cerrarModales() {
  document.getElementById("modalCancelar").style.display = "none";
  document.getElementById("modalReagendar").style.display = "none";
}

function confirmarCancelar() {
  const motivo = document.getElementById("motivoCancelacion").value.trim();
  if (motivo) {
    alert("Reserva cancelada. Motivo: " + motivo);
  } else {
    alert("Reserva cancelada.");
  }
  cerrarModales();
}


function confirmarReagendar() {
  const fecha = document.getElementById("nuevaFecha").value;
  const hora = document.getElementById("nuevaHora").value;
  if (!fecha || !hora) {
    alert("Por favor selecciona fecha y hora.");
    return;
  }
  alert(`Reserva reagendada para el ${fecha} a las ${hora}`);
  cerrarModales();
}

