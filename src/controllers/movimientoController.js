const { Movimiento, Producto, Cliente } = require("../models/index");

const obtenerMovimientos = async (req, res) => {
  try {
    const movimientos = await Movimiento.findAll({
      include: [
        { model: Producto, as: "producto", attributes: ["id", "nombre", "stock"] },
        { model: Cliente,  as: "cliente",  attributes: ["id", "nombre", "apellido"] },
      ],
      order: [["createdAt", "DESC"]],
    });
    return res.status(200).json({ success: true, total: movimientos.length, data: movimientos });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Error al obtener movimientos.", error: error.message });
  }
};

const obtenerMovimientoPorId = async (req, res) => {
  try {
    const movimiento = await Movimiento.findByPk(req.params.id, {
      include: [
        { model: Producto, as: "producto" },
        { model: Cliente,  as: "cliente"  },
      ],
    });
    if (!movimiento) return res.status(404).json({ success: false, message: `Movimiento con id ${req.params.id} no encontrado.` });
    return res.status(200).json({ success: true, data: movimiento });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Error al obtener el movimiento.", error: error.message });
  }
};

const crearMovimiento = async (req, res) => {
  try {
    const { tipo, cantidad, motivo, fecha, productoId, clienteId } = req.body;

    // Verificar que el producto existe
    const producto = await Producto.findByPk(productoId);
    if (!producto) {
      return res.status(404).json({ success: false, message: `Producto con id ${productoId} no encontrado.` });
    }

    // Verificar stock suficiente en salidas
    if (tipo === "salida" && producto.stock < cantidad) {
      return res.status(400).json({
        success: false,
        message: `Stock insuficiente. Stock actual: ${producto.stock}, cantidad solicitada: ${cantidad}.`,
      });
    }

    // Crear el movimiento
    const movimiento = await Movimiento.create({ tipo, cantidad, motivo, fecha, productoId, clienteId });

    // Actualizar stock del producto automaticamente
    const nuevoStock = tipo === "entrada"
      ? producto.stock + cantidad
      : producto.stock - cantidad;

    await producto.update({ stock: nuevoStock });

    return res.status(201).json({
      success: true,
      message: `Movimiento de ${tipo} registrado. Stock actualizado: ${nuevoStock}.`,
      data: movimiento,
    });
  } catch (error) {
    if (error.name === "SequelizeValidationError") {
      return res.status(400).json({ success: false, message: "Error de validacion.", errors: error.errors.map(e => e.message) });
    }
    return res.status(500).json({ success: false, message: "Error al crear el movimiento.", error: error.message });
  }
};

const eliminarMovimiento = async (req, res) => {
  try {
    const movimiento = await Movimiento.findByPk(req.params.id);
    if (!movimiento) return res.status(404).json({ success: false, message: `Movimiento con id ${req.params.id} no encontrado.` });
    await movimiento.destroy();
    return res.status(200).json({ success: true, message: `Movimiento con id ${req.params.id} eliminado correctamente.` });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Error al eliminar el movimiento.", error: error.message });
  }
};

module.exports = { obtenerMovimientos, obtenerMovimientoPorId, crearMovimiento, eliminarMovimiento };
