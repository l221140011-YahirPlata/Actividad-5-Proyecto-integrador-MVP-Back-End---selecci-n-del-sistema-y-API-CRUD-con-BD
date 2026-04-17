const { Categoria, Producto } = require("../models/index");

const obtenerCategorias = async (req, res) => {
  try {
    const categorias = await Categoria.findAll();
    return res.status(200).json({ success: true, total: categorias.length, data: categorias });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Error al obtener categorias.", error: error.message });
  }
};

const obtenerCategoriaPorId = async (req, res) => {
  try {
    const categoria = await Categoria.findByPk(req.params.id, {
      include: [{ model: Producto, as: "productos" }],
    });
    if (!categoria) return res.status(404).json({ success: false, message: `Categoria con id ${req.params.id} no encontrada.` });
    return res.status(200).json({ success: true, data: categoria });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Error al obtener la categoria.", error: error.message });
  }
};

const crearCategoria = async (req, res) => {
  try {
    const nueva = await Categoria.create(req.body);
    return res.status(201).json({ success: true, message: "Categoria creada correctamente.", data: nueva });
  } catch (error) {
    if (error.name === "SequelizeValidationError" || error.name === "SequelizeUniqueConstraintError") {
      return res.status(400).json({ success: false, message: "Error de validacion.", errors: error.errors.map(e => e.message) });
    }
    return res.status(500).json({ success: false, message: "Error al crear la categoria.", error: error.message });
  }
};

const actualizarCategoria = async (req, res) => {
  try {
    const categoria = await Categoria.findByPk(req.params.id);
    if (!categoria) return res.status(404).json({ success: false, message: `Categoria con id ${req.params.id} no encontrada.` });
    await categoria.update(req.body);
    return res.status(200).json({ success: true, message: "Categoria actualizada correctamente.", data: categoria });
  } catch (error) {
    if (error.name === "SequelizeValidationError" || error.name === "SequelizeUniqueConstraintError") {
      return res.status(400).json({ success: false, message: "Error de validacion.", errors: error.errors.map(e => e.message) });
    }
    return res.status(500).json({ success: false, message: "Error al actualizar la categoria.", error: error.message });
  }
};

const eliminarCategoria = async (req, res) => {
  try {
    const categoria = await Categoria.findByPk(req.params.id);
    if (!categoria) return res.status(404).json({ success: false, message: `Categoria con id ${req.params.id} no encontrada.` });
    await categoria.destroy();
    return res.status(200).json({ success: true, message: `Categoria con id ${req.params.id} eliminada correctamente.` });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Error al eliminar la categoria.", error: error.message });
  }
};

module.exports = { obtenerCategorias, obtenerCategoriaPorId, crearCategoria, actualizarCategoria, eliminarCategoria };
