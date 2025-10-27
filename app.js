import readlineSync from 'readline-sync';
import GestorTareas from './gestorTareas.js';

const gestor = new GestorTareas();

function menuPrincipal() {
  let opcion;
  do {
    console.clear();
    console.log("=== MENÚ PRINCIPAL ===");
    console.log("[1] Ver mis tareas");
    console.log("[2] Buscar una tarea");
    console.log("[3] Agregar una tarea");
    console.log("[0] Salir");
    opcion = readlineSync.questionInt("\nSeleccione una opción: ");

    switch (opcion) {
      case 1:
        gestor.mostrarTareas();
        break;
      case 2:
        gestor.buscarTarea();
        break;
      case 3:
        gestor.agregarTarea();
        break;
      case 0:
        console.log("\n👋 ¡Hasta luego!");
        break;
      default:
        console.log("\n❌ Opción inválida.");
        gestor.pausar();
        break;
    }
  } while (opcion !== 0);
}

menuPrincipal();
