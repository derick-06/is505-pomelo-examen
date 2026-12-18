// Reglas de negocio de Pomelo. Las usan la interfaz (dashboard.js) y las pruebas automáticas.

// Suma los minutos registrados en las sesiones de un proyecto.
export function minutosDelProyecto(sesiones, idProyecto) {
  return sesiones
    .filter(sesion => sesion.projectId === idProyecto)
    .reduce((suma, sesion) => suma + sesion.minutes, 0)
}

// Porcentaje del presupuesto (en horas) que ya se usó, redondeado al entero más cercano.
export function porcentajeUsado(minutos, presupuestoHoras) {
  if (!(presupuestoHoras > 0)) return 0
  return Math.round(100 * minutos / (60 * presupuestoHoras))
}
