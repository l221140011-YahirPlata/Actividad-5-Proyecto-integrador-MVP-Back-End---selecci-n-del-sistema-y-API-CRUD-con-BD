const manejarErrores = (err, req, res, next) => {
  console.error("Error no controlado:", err.message);
  return res.status(500).json({ success: false, message: "Error interno del servidor.", error: err.message });
};

const rutaNoEncontrada = (req, res) => {
  return res.status(404).json({ success: false, message: `La ruta ${req.method} ${req.originalUrl} no existe.` });
};

module.exports = { manejarErrores, rutaNoEncontrada };
