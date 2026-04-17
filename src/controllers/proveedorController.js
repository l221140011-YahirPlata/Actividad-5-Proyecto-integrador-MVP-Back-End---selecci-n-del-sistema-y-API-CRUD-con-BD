const { Proveedor, Producto } = require("../models/index");

const obtenerProveedores = async (req, res) => {
  try {
    const proveedores = await Proveedor.findAll();
    return res.status(200).json({ success: true, total: proveedores.length, data: proveedores });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Error al obtener proveedores.", error: error.message });
  }
};

const obtenerProveedorPorId = async (req, res) => {
  try {
    const proveedor = await Proveedor.findByPk(req.params.id, {
      include: [{ model: Producto, as: "productos" }],
    });
    if (!proveedor) return res.status(404).json({ success: false, message: `Proveedor con id ${req.params.id} no encontrado.` });
    return res.status(200).json({ success: true, data: proveedor });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Error al obtener el proveedor.", error: error.message });
  }
};

const crearProveedor = async (req, res) => {
  try {
    const nuevo = await Proveedor.create(req.body);
    return res.status(201).json({ success: true, message: "Proveedor creado correctamente.", data: nuevo });
  } catch (error) {
    if (error.name === "SequelizeValidationError" || error.name === "SequelizeUniqueConstraintError") {
      return res.status(400).json({ success: false, message: "Error de validacion.", errors: error.errors.map(e => e.message) });
    }
    return res.status(500).json({ success: false, message: "Error al crear el proveedor.", error: error.message });
  }
};

const actualizarProveedor = async (req, res) => {
  try {
    const proveedor = await Proveedor.findByPk(req.params.id);
    if (!proveedor) return res.status(404).json({ success: false, message: `Proveedor con id ${req.params.id} no encontrado.` });
    await proveedor.update(req.body);
    return res.status(200).json({ success: true, message: "Proveedor actualizado correctamente.", data: proveedor });
  } catch (error) {
    if (error.name === "SequelizeValidationError" || error.name === "SequelizeUniqueConstraintError") {
      return res.status(400).json({ success: false, message: "Error de validacion.", errors: error.errors.map(e => e.message) });
    }
    return res.status(500).json({ success: false, message: "Error al actualizar el proveedor.", error: error.message });
  }
};

const eliminarProveedor = async (req, res) => {
  try {
    const proveedor = await Proveedor.findByPk(req.params.id);
    if (!proveedor) return res.status(404).json({ success: false, message: `Proveedor con id ${req.params.id} no encontrado.` });
    await proveedor.destroy();
    return res.status(200).json({ success: true, message: `Proveedor con id ${req.params.id} eliminado correctamente.` });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Error al eliminar el proveedor.", error: error.message });
  }
};

module.exports = { obtenerProveedores, obtenerProveedorPorId, crearProveedor, actualizarProveedor, eliminarProveedor };
