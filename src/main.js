// src/main.js — arranque y orquestación
import "./style.css";
import { estado } from "./estado.js";
import {
  agregarTarea,
  toggleTarea,
  borrarTarea,
  borrarCompletadas,
} from "./tareas.js";
import { render } from "./dom.js";

// 1. Muestra los datos estructurados en la consola de DevTools
console.table(estado.tareas);

// 2. Configura el título de la página
const titulo = document.querySelector("h1");
titulo.textContent = "Gestor de tareas";
titulo.classList.add("titulo");

// 3. Renderiza la lista y el resumen
render();

// 4. Activa el modo oscuro
const btnTema = document.querySelector("#btn-tema");

function cambiarTema() {
  document.body.classList.toggle("oscuro");
  btnTema.textContent = document.body.classList.contains("oscuro")
    ? "☀️ Modo claro"
    : "🌙 Modo oscuro";
}

btnTema.addEventListener("click", cambiarTema);

document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;

  document.body.classList.remove("oscuro");
  btnTema.textContent = "🌙 Modo oscuro";
});

// 5. Crea tareas desde el formulario
const form = document.querySelector("#form-tarea");
const input = document.querySelector("#input-tarea");
const errorForm = document.querySelector("#error-form");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const texto = input.value.trim();
  if (!texto) {
    errorForm.textContent = "Escribe una tarea antes de añadir.";
    input.focus();
    return;
  }

  const duplicada = estado.tareas.some(
    (tarea) => tarea.texto.trim().toLowerCase() === texto.toLowerCase()
  );
  if (duplicada) {
    errorForm.textContent = "Esa tarea ya está en la lista.";
    return;
  }

  errorForm.textContent = "";
  estado.tareas = agregarTarea(estado.tareas, texto);
  input.value = "";
  input.focus();
  render();
});

// 6. Gestiona las acciones de tareas con delegación de eventos
const lista = document.querySelector("#lista");

lista.addEventListener("click", (e) => {
  const boton = e.target.closest("button[data-accion]");
  if (!boton) return;

  const elemento = boton.closest("li");
  const id = Number(elemento.dataset.id);
  const accion = boton.dataset.accion;

  if (accion === "toggle") {
    estado.tareas = toggleTarea(estado.tareas, id);
    render();
  } else if (accion === "borrar") {
    estado.tareas = borrarTarea(estado.tareas, id);
    render();
  }
});

const btnLimpiar = document.querySelector("#btn-limpiar");

btnLimpiar.addEventListener("click", () => {
  estado.tareas = borrarCompletadas(estado.tareas);
  render();
});
