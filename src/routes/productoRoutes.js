const express = require("express");
const router = express.Router();

const {
  obtenerProductos,
  obtenerProductoPorId,
  crearProducto,
  actualizarProducto,
  actualizarProductoParcial,
  eliminarProducto,
} = require("../controllers/productoController");

const { validarProducto } = require("../middlewares/validarProducto");

// GET    /productos
router.get("/", obtenerProductos);

// GET    /productos/:id
router.get("/:id", obtenerProductoPorId);

// POST   /productos
router.post("/", validarProducto, crearProducto);

// PUT    /productos/:id
router.put("/:id", validarProducto, actualizarProducto);

// PATCH  /productos/:id
router.patch("/:id", actualizarProductoParcial);

// DELETE /productos/:id
router.delete("/:id", eliminarProducto);

module.exports = router;
