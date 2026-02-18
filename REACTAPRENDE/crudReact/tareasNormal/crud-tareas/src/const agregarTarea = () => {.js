const agregarTarea = () => {
  // Verifica si el texto de la nueva tarea no está vacío (elimina espacios)
  if (nuevaTarea.trim()) {
    // Crea un objeto con id único y el texto de la nueva tarea
    const nueva = { id: Date.now(), texto: nuevaTarea };
    // Muestra en consola la nueva tarea creada
    console.log("Nueva tarea:", nueva);
    // Actualiza el estado 'tareas' agregando la nueva tarea al arreglo
    setTareas([...tareas, nueva]);
    // Limpia el campo de texto de la nueva tarea
    setNuevaTarea("");
  }
};