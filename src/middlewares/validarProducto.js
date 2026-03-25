// Middleware: valida que el body tenga los campos obligatorios al crear
const validarProducto = (req, res, next) => {
  const { nombre, descripcion, precio, stock, categoria, marca } = req.body;

  const camposFaltantes = [];

  if (!nombre) camposFaltantes.push("nombre");
  if (!descripcion) camposFaltantes.push("descripcion");
  if (precio === undefined || precio === null) camposFaltantes.push("precio");
  if (stock === undefined || stock === null) camposFaltantes.push("stock");
  if (!categoria) camposFaltantes.push("categoria");
  if (!marca) camposFaltantes.push("marca");

  if (camposFaltantes.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Faltan campos obligatorios.",
      camposFaltantes,
    });
  }

  next();
};

// Middleware: manejo global de errores
const manejarErrores = (err, req, res, next) => {
  console.error("❌ Error no controlado:", err.message);
  return res.status(500).json({
    success: false,
    message: "Error interno del servidor.",
    error: err.message,
  });
};

// Middleware: ruta no encontrada
const rutaNoEncontrada = (req, res) => {
  return res.status(404).json({
    success: false,
    message: `La ruta ${req.method} ${req.originalUrl} no existe.`,
  });
};

module.exports = { validarProducto, manejarErrores, rutaNoEncontrada };
