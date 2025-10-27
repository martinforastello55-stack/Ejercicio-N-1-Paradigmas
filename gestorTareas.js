import readlineSync from 'readline-sync';
import Tarea from './tarea.js';

class GestorTareas {
  constructor() {
    this.tareas = [];
    this.contador = 1;
  }

  pausar() {
    readlineSync.question('\nPresione cualquier tecla para continuar...');
  }

  agregarTarea() {
    console.clear();
    console.log("=== CREAR NUEVA TAREA ===");

    const titulo = readlineSync.question("1. Ingrese el título: ");
    const descripcion = readlineSync.question("2. Ingrese la descripción: ");

    console.log("3. Estado ([P]endiente / [E]n curso / [T]erminada / [C]ancelada): ");
    const estado = readlineSync.question("> ").toUpperCase();

    console.log("4. Dificultad ([1] Fácil / [2] Media / [3] Difícil): ");
    const dificultad = parseInt(readlineSync.question("> "));

    const tarea = new Tarea(this.contador++, titulo, descripcion, dificultad, estado);
    this.tareas.push(tarea);

    console.log("\n✅ ¡Tarea guardada con éxito!");
    this.pausar();
  }

  mostrarTareas() {
    console.clear();
    if (this.tareas.length === 0) {
      console.log("No hay tareas registradas.");
      this.pausar();
      return;
    }

    console.log("=== LISTA DE TAREAS ===");
    this.tareas.forEach((t, i) => {
      console.log(`[${i + 1}] ${t.titulo} (${t.getTextoEstado()})`);
    });

    const opcion = readlineSync.questionInt("\nIngrese el número de una tarea para ver detalles o 0 para volver: ");
    if (opcion > 0 && opcion <= this.tareas.length) {
      this.verDetalleTarea(opcion - 1);
    }
  }

  buscarTarea() {
    console.clear();
    console.log("=== BUSCAR TAREA ===");
    const clave = readlineSync.question("Introduce una palabra clave: ").toLowerCase();

    const resultados = this.tareas.filter(t => t.titulo.toLowerCase().includes(clave));

    if (resultados.length === 0) {
      console.log("\nNo hay tareas que coincidan con esa búsqueda.");
      this.pausar();
      return;
    }

    console.log("\nTareas encontradas:");
    resultados.forEach((t, i) => console.log(`[${i + 1}] ${t.titulo}`));

    const opcion = readlineSync.questionInt("\nIngrese el número de una tarea para ver detalles o 0 para volver: ");
    if (opcion > 0 && opcion <= resultados.length) {
      this.verDetalleTarea(this.tareas.indexOf(resultados[opcion - 1]));
    }
  }

  verDetalleTarea(index) {
    const tarea = this.tareas[index];
    console.clear();
    console.log("=== DETALLE DE TAREA ===");
    tarea.mostrarDetalle();

    console.log("Opciones:");
    console.log("[E] Editar tarea");
    console.log("[D] Eliminar tarea");
    console.log("[0] Volver");

    const opcion = readlineSync.question("\nSeleccione una opción: ").toUpperCase();

    switch (opcion) {
      case 'E':
        this.editarTarea(index);
        break;
      case 'D':
        this.eliminarTarea(index);
        break;
      default:
        break;
    }
  }

  editarTarea(index) {
    const tarea = this.tareas[index];
    console.clear();
    console.log(`Estas editando la tarea: ${tarea.titulo}`);

    console.log("\n(Si desea mantener un valor, deje el campo en blanco)");

    const nuevaDesc = readlineSync.question("1. Nueva descripción: ");
    if (nuevaDesc.trim() !== "") tarea.descripcion = nuevaDesc;

    const nuevoEstado = readlineSync.question("2. Nuevo estado ([P]/[E]/[T]/[C]): ").toUpperCase();
    if (nuevoEstado.trim() !== "") tarea.estado = nuevoEstado;

    const nuevaDif = readlineSync.question("3. Nueva dificultad ([1]/[2]/[3]): ");
    if (nuevaDif.trim() !== "") tarea.dificultad = parseInt(nuevaDif);

    tarea.fechaUltimaEdicion = new Date();

    console.log("\n✅ ¡Datos guardados!");
    this.pausar();
  }

  eliminarTarea(index) {
    const tarea = this.tareas[index];
    console.clear();
    console.log("=== ELIMINAR TAREA ===");
    tarea.mostrarDetalle();

    const confirmacion = readlineSync.question("¿Seguro que desea eliminar esta tarea? (S/N): ").toUpperCase();
    if (confirmacion === 'S') {
      this.tareas.splice(index, 1);
      console.log("\n🗑️ Tarea eliminada correctamente.");
    } else {
      console.log("\n❎ Operación cancelada.");
    }

    this.pausar();
  }
}

export default GestorTareas;
