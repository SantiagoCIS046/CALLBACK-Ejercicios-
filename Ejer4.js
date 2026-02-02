const ventas = [
  { id: 1, idarticulo: 101, cantidad: 2, fecha: "2024-08-01" },
  { id: 2, idarticulo: 102, cantidad: 1, fecha: "2024-08-01" },
  { id: 3, idarticulo: 103, cantidad: 3, fecha: "2024-08-02" },
  { id: 4, idarticulo: 101, cantidad: 4, fecha: "2024-08-02" },
  { id: 5, idarticulo: 101, cantidad: 1, fecha: "2024-08-03" },
  { id: 6, idarticulo: 104, cantidad: 1, fecha: "2024-08-03" },
  { id: 7, idarticulo: 102, cantidad: 7, fecha: "2024-08-04" },
  { id: 8, idarticulo: 101, cantidad: 1, fecha: "2024-08-04" },
  { id: 9, idarticulo: 102, cantidad: 1, fecha: "2024-08-05" },
  { id: 10, idarticulo: 103, cantidad: 2, fecha: "2024-08-05" },
];

const articulos = [
  { idarticulo: 101, nombre: "Articulo A" },
  { idarticulo: 102, nombre: "Articulo B" },
  { idarticulo: 103, nombre: "Articulo C" },
  { idarticulo: 104, nombre: "Articulo D" },
];

// Simulate asynchronous database query for ventas
function getVentas(callback) {
  setTimeout(() => {
    callback(null, ventas);
  }, 100);
}

// Simulate asynchronous database query for articulos by idarticulo
function getArticuloById(idarticulo, callback) {
  setTimeout(() => {
    const articulo = articulos.find((a) => a.idarticulo === idarticulo);
    if (articulo) {
      callback(null, articulo);
    } else {
      callback(new Error("Articulo no encontrado"));
    }
  }, 100);
}

// Main function to find idarticulos with more than 3 sales and get their names
function obtenerVentasConCallback(callback) {
  getVentas((err, ventasData) => {
    if (err) {
      callback(err);
      return;
    }

    // Sum ventas by idarticulo
    const ventasPorArticulo = {};
    ventasData.forEach((venta) => {
      if (!ventasPorArticulo[venta.idarticulo]) {
        ventasPorArticulo[venta.idarticulo] = 0;
      }
      ventasPorArticulo[venta.idarticulo] += venta.cantidad;
    });

    // Filter idarticulos with ventas > 3
    const idArticulosFiltrados = Object.keys(ventasPorArticulo)
      .filter((id) => ventasPorArticulo[id] > 3)
      .map((id) => parseInt(id));

    // For each filtered idarticulo, get the articulo name asynchronously
    const resultados = [];
    let pendientes = idArticulosFiltrados.length;

    if (pendientes === 0) {
      callback(null, resultados);
      return;
    }

    idArticulosFiltrados.forEach((idarticulo) => {
      getArticuloById(idarticulo, (err, articulo) => {
        if (err) {
          callback(err);
          return;
        }
        resultados.push({
          idarticulo: idarticulo,
          nombre: articulo.nombre,
          cantidadVentas: ventasPorArticulo[idarticulo],
        });
        pendientes--;
        if (pendientes === 0) {
          callback(null, resultados);
        }
      });
    });
  });
}

// Usage example
obtenerVentasConCallback((err, resultados) => {
  if (err) {
    console.error("Error:", err);
  } else {
    resultados.forEach((r) => {
      console.log(
        `${r.nombre} (id=${r.idarticulo}) tuvo ${r.cantidadVentas} ventas`
      );
    });
  }
});
