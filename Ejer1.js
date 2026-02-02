function saludarDespuesDe(nombre, callback, segundos) {
  setTimeout(() => {
    callback(nombre);
  }, segundos * 1000);
}

function mostrarSaludo(nombre) {
  console.log(`👋 ¡Hola, ${nombre}! ¿Cómo estás?`);
}

saludarDespuesDe("Ana", mostrarSaludo, 3);
