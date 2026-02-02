function prepararDesayuno(callback) {
  console.log("Preparando panqueques...");
  setTimeout(() => {
    callback("Panqueques servidos");
  }, 3000);
}

function servirDesayuno(mensaje, callback) {
  console.log(mensaje);
  if (callback) {
    callback("Jugo de naranja servido");
  }
}

function servirJugo(mensaje) {
  console.log(mensaje);
}


prepararDesayuno((mensaje) => {
  servirDesayuno(mensaje, servirJugo);
});

