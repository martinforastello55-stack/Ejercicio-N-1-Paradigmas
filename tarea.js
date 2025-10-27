export default class Tarea {
  constructor(id, titulo, descripcion, dificultad, estado) {
    this.id = id;
    this.titulo = titulo;
    this.descripcion = descripcion;
    this.dificultad = dificultad; // 1=fácil, 2=media, 3=difícil
    this.estado = estado; // P, E, T, C
    this.fechaCreacion = new Date();
    this.fechaUltimaEdicion = this.fechaCreacion;
  }

  getEmojiDificultad() {
    switch (this.dificultad) {
      case 1: return "🟢 Fácil";
      case 2: return "🟡 Media";
      case 3: return "🔴 Difícil";
      default: return "❔";
    }
  }

  getTextoEstado() {
    switch (this.estado) {
      case 'P': return "Pendiente";
      case 'E': return "En curso";
      case 'T': return "Terminada";
      case 'C': return "Cancelada";
      default: return "Desconocido";
    }
  }

  mostrarDetalle() {
    console.log(`
------------------------------
ID: ${this.id}
Título: ${this.titulo}
Descripción: ${this.descripcion}
Estado: ${this.getTextoEstado()}
Dificultad: ${this.getEmojiDificultad()}
Creación: ${this.fechaCreacion.toLocaleDateString()}
Última edición: ${this.fechaUltimaEdicion.toLocaleDateString()}
------------------------------
`);
  }
}
