import { estado } from "./estado.js";
import { contarPendientes, contarCompletadas } from "./tareas.js";

export function render() {
  const lista = document.querySelector("#lista");
  const resumen = document.querySelector("#resumen");
  lista.replaceChildren();

  for (const tarea of estado.tareas) {
    const elemento = document.createElement("li");
    elemento.dataset.id = String(tarea.id);

    if (tarea.completada) {
      elemento.classList.add("completada");
    }

    const texto = document.createElement("span");
    texto.textContent = tarea.texto;

    const btnToggle = document.createElement("button");
    btnToggle.textContent = tarea.completada ? "Desmarcar" : "Completar";
    btnToggle.dataset.accion = "toggle";

    const btnBorrar = document.createElement("button");
    btnBorrar.textContent = "✕";
    btnBorrar.dataset.accion = "borrar";

    elemento.append(texto, btnToggle, btnBorrar);
    lista.append(elemento);
  }

  const pendientes = contarPendientes(estado.tareas);
  const completadas = contarCompletadas(estado.tareas);
  resumen.textContent = `${completadas} completadas · ${pendientes} pendientes`;
  document.querySelector("#btn-limpiar").disabled = completadas === 0;
}
