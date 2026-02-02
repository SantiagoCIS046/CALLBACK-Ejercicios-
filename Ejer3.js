function descargarArchivo(nombreArchivo, callback, errorCallback) {
  console.log(`📥 Descargando ${nombreArchivo}...`);
  // Simular 4 segundos de espera antes de llamar al callback
  setTimeout(() => {
    // Simular posibilidad de error en la descarga (por ejemplo, 20% de probabilidad)
    const errorProbabilidad = Math.random();
    if (errorProbabilidad < 0.2) {
      errorCallback(`❌ Error al descargar el archivo ${nombreArchivo}.`);
    } else {
      callback(`✅ Archivo ${nombreArchivo} descargado.`);
    }
  }, 4000);
}

function procesarArchivo(mensaje, callback) {
  console.log("🔄 Procesando archivo...");
  // Simular 2 segundos de procesamiento antes de llamar al callback
  setTimeout(() => {
    callback("📂 Archivo procesado exitosamente.");
  }, 2000);
}

function enviarCorreoConfirmacion(mensaje, callback) {
  console.log("📧 Enviando correo de confirmación...");
  // Simular 1.5 segundos para enviar correo
  setTimeout(() => {
    callback("📨 Correo de confirmación enviado.");
  }, 1500);
}

function finalizarProceso(mensaje) {
  console.log(mensaje);
}

// Llamada a las funciones con callbacks anidados y manejo de error
descargarArchivo(
  "documento.pdf",
  function (mensajeDescarga) {
    console.log(mensajeDescarga);
    procesarArchivo(mensajeDescarga, function (mensajeProcesado) {
      console.log(mensajeProcesado);
      enviarCorreoConfirmacion(mensajeProcesado, function (mensajeCorreo) {
        console.log(mensajeCorreo);
        finalizarProceso("🎉 Todo el proceso ha finalizado con éxito.");
      });
    });
  },
  function (mensajeError) {
    console.error(mensajeError);
  }
);
