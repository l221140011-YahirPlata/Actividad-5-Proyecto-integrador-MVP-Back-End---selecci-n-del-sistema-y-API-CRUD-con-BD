const express = require("express");
const router = express.Router();
const { obtenerMovimientos, obtenerMovimientoPorId, crearMovimiento, eliminarMovimiento } = require("../controllers/movimientoController");

router.get("/",       obtenerMovimientos);
router.get("/:id",    obtenerMovimientoPorId);
router.post("/",      crearMovimiento);
router.delete("/:id", eliminarMovimiento);

module.exports = router;
