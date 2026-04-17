const { Producto, Categoria, Proveedor } = require("../models/index");

const obtenerProductos = async (req, res) => {
  try {
    const productos = await Producto.findAll({
      include: [
        { model: Categoria, as: "categoria", attributes: ["id", "nombre"] },
        { model: Proveedor,  as: "proveedor",  attributes: ["id", "nombre"] },
      ],
    });
    return res.status(200).json({ success: true, total: productos.length, data: productos });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Error al obtener los productos.", error: error.message });
  }
};

const obtenerProductoPorId = async (req, res) => {
  try {
    const producto = await Producto.findByPk(req.params.id, {
      include: [
        { model: Categoria, as: "categoria" },
        { model: Proveedor,  as: "proveedor"  },
      ],
    });
    if (!producto) return res.status(404).json({ success: false, message: `Producto con id ${req.params.id} no encontrado.` });
    return res.status(200).json({ success: true, data: producto });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Error al obtener el producto.", error: error.message });
  }
};

const crearProducto = async (req, res) => {
  try {
    const nuevo = await Producto.create(req.body);
    return res.status(201).json({ success: true, message: "Producto creado correctamente.", data: nuevo });
  } catch (error) {
    if (error.name === "SequelizeValidationError" || error.name === "SequelizeUniqueConstraintError") {
      return res.status(400).json({ success: false, message: "Error de validacion.", errors: error.errors.map(e => e.message) });
    }
    return res.status(500).json({ success: false, message: "Error al crear el producto.", error: error.message });
  }
};

const actualizarProducto = async (req, res) => {
  try {
    const producto = await Producto.findByPk(req.params.id);
    if (!producto) return res.status(404).json({ success: false, message: `Producto con id ${req.params.id} no encontrado.` });
    await producto.update(req.body);
    return res.status(200).json({ success: true, message: "Producto actualizado correctamente.", data: producto });
  } catch (error) {
    if (error.name === "SequelizeValidationError") {
      return res.status(400).json({ success: false, message: "Error de validacion.", errors: error.errors.map(e => e.message) });
    }
    return res.status(500).json({ success: false, message: "Error al actualizar el producto.", error: error.message });
  }
};

const eliminarProducto = async (req, res) => {
  try {
    const producto = await Producto.findByPk(req.params.id);
    if (!producto) return res.status(404).json({ success: false, message: `Producto con id ${req.params.id} no encontrado.` });
    await producto.destroy();
    return res.status(200).json({ success: true, message: `Producto con id ${req.params.id} eliminado correctamente.` });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Error al eliminar el producto.", error: error.message });
  }
};

module.exports = { obtenerProductos, obtenerProductoPorId, crearProducto, actualizarProducto, eliminarProducto };
