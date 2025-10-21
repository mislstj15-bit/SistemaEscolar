document.getElementById("btn-estudiante").addEventListener("click", mostrarFormularioEstudiante);
document.getElementById("btn-asignatura").addEventListener("click", mostrarFormularioAsignatura);
document.getElementById("btn-notas").addEventListener("click", mostrarFormularioNotas);

function mostrarFormularioEstudiante() {
  document.getElementById("formulario").innerHTML = `
    <form onsubmit="registrarEstudiante(event)">
      <h3>Registrar Estudiante</h3>
      <input type="text" id="nombreEstudiante" placeholder="Nombre del estudiante" required />
      <input type="text" id="idEstudiante" placeholder="ID del estudiante" required />
      <button type="submit">Guardar Estudiante</button>
    </form>
  `;
  limpiarMensaje();
}

function mostrarFormularioAsignatura() {
  document.getElementById("formulario").innerHTML = `
    <form onsubmit="registrarAsignatura(event)">
      <h3>Registrar Asignatura</h3>
      <input type="text" id="nombreAsignatura" placeholder="Nombre de la asignatura" required />
      <input type="text" id="codigoAsignatura" placeholder="Código de asignatura" required />
      <button type="submit">Guardar Asignatura</button>
    </form>
  `;
  limpiarMensaje();
}

function mostrarFormularioNotas() {
  const estudiantes = JSON.parse(localStorage.getItem("estudiantes") || "[]");
  const asignaturas = JSON.parse(localStorage.getItem("asignaturas") || "[]");

  if (estudiantes.length === 0 || asignaturas.length === 0) {
    document.getElementById("formulario").innerHTML = "<p style='color:red;'>Debe registrar al menos un estudiante y una asignatura.</p>";
    return;
  }

  let opcionesEstudiantes = estudiantes.map(e => `<option value="${e.id}">${e.nombre}</option>`).join('');
  let opcionesAsignaturas = asignaturas.map(a => `<option value="${a.codigo}">${a.nombre}</option>`).join('');

  document.getElementById("formulario").innerHTML = `
    <form onsubmit="registrarNota(event)">
      <h3>Registrar Notas</h3>
      <label>Estudiante:</label>
      <select id="notaEstudiante">${opcionesEstudiantes}</select>
      <label>Asignatura:</label>
      <select id="notaAsignatura">${opcionesAsignaturas}</select>
      <input type="number" id="notaValor" placeholder="Nota (0-20)" min="0" max="20" required />
      <button type="submit">Guardar Nota</button>
    </form>
  `;
  limpiarMensaje();
}

function registrarEstudiante(e) {
  e.preventDefault();
  const nombre = document.getElementById("nombreEstudiante").value;
  const id = document.getElementById("idEstudiante").value;

  let estudiantes = JSON.parse(localStorage.getItem("estudiantes") || "[]");

  if (estudiantes.some(est => est.id === id)) {
    mostrarMensaje("El ID ya está registrado.", true);
    return;
  }

  estudiantes.push({ nombre, id });
  localStorage.setItem("estudiantes", JSON.stringify(estudiantes));
  mostrarMensaje("Estudiante registrado correctamente.");
}

function registrarAsignatura(e) {
  e.preventDefault();
  const nombre = document.getElementById("nombreAsignatura").value;
  const codigo = document.getElementById("codigoAsignatura").value;

  let asignaturas = JSON.parse(localStorage.getItem("asignaturas") || "[]");

  if (asignaturas.some(a => a.codigo === codigo)) {
    mostrarMensaje("El código ya existe.", true);
    return;
  }

  asignaturas.push({ nombre, codigo });
  localStorage.setItem("asignaturas", JSON.stringify(asignaturas));
  mostrarMensaje("Asignatura registrada correctamente.");
}

function registrarNota(e) {
  e.preventDefault();
  const estudianteId = document.getElementById("notaEstudiante").value;
  const asignaturaCodigo = document.getElementById("notaAsignatura").value;
  const valor = parseFloat(document.getElementById("notaValor").value);

  let notas = JSON.parse(localStorage.getItem("notas") || "[]");
  notas.push({ estudianteId, asignaturaCodigo, valor });
  localStorage.setItem("notas", JSON.stringify(notas));
  mostrarMensaje("Nota registrada correctamente.");
}

function mostrarMensaje(msg, esError = false) {
  const mensaje = document.getElementById("mensaje");
  mensaje.textContent = msg;
  mensaje.style.color = esError ? "red" : "green";
}

function limpiarMensaje() {
  document.getElementById("mensaje").textContent = "";
}
