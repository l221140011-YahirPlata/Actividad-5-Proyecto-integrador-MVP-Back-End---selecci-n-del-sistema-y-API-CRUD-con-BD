const Producto = require("../models/Producto");

// GET /productos — listar todos
const obtenerProductos = async (req, res) => {
  try {
    const productos = await Producto.findAll();
    return res.status(200).json({
      success: true,
      total: productos.length,
      data: productos,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error al obtener los productos.",
      error: error.message,
    });
  }
};

// GET /productos/:id — obtener uno por id
const obtenerProductoPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const producto = await Producto.findByPk(id);

    if (!producto) {
      return res.status(404).json({
        success: false,
        message: `No se encontró el producto con id ${id}.`,
      });
    }

    return res.status(200).json({
      success: true,
      data: producto,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error al obtener el producto.",
      error: error.message,
    });
  }
};

// POST /productos — crear nuevo
const crearProducto = async (req, res) => {
  try {
    const { nombre, descripcion, precio, stock, categoria, marca, disponible } =
      req.body;

    const nuevoProducto = await Producto.create({
      nombre,
      descripcion,
      precio,
      stock,
      categoria,
      marca,
      disponible,
    });

    return res.status(201).json({
      success: true,
      message: "Producto creado correctamente.",
      data: nuevoProducto,
    });
  } catch (error) {
    // Errores de validación de Sequelize
    if (error.name === "SequelizeValidationError") {
      const mensajes = error.errors.map((e) => e.message);
      return res.status(400).json({
        success: false,
        message: "Error de validación.",
        errors: mensajes,
      });
    }
    return res.status(500).json({
      success: false,
      message: "Error al crear el producto.",
      error: error.message,
    });
  }
};

// PUT /productos/:id — actualizar completo
const actualizarProducto = async (req, res) => {
  try {
    const { id } = req.params;
    const producto = await Producto.findByPk(id);

    if (!producto) {
      return res.status(404).json({
        success: false,
        message: `No se encontró el producto con id ${id}.`,
      });
    }

    const { nombre, descripcion, precio, stock, categoria, marca, disponible } =
      req.body;

    await producto.update({
      nombre,
      descripcion,
      precio,
      stock,
      categoria,
      marca,
      disponible,
    });

    return res.status(200).json({
      success: true,
      message: "Producto actualizado correctamente.",
      data: producto,
    });
  } catch (error) {
    if (error.name === "SequelizeValidationError") {
      const mensajes = error.errors.map((e) => e.message);
      return res.status(400).json({
        success: false,
        message: "Error de validación.",
        errors: mensajes,
      });
    }
    return res.status(500).json({
      success: false,
      message: "Error al actualizar el producto.",
      error: error.message,
    });
  }
};

// PATCH /productos/:id — actualización parcial
const actualizarProductoParcial = async (req, res) => {
  try {
    const { id } = req.params;
    const producto = await Producto.findByPk(id);

    if (!producto) {
      return res.status(404).json({
        success: false,
        message: `No se encontró el producto con id ${id}.`,
      });
    }

    await producto.update(req.body);

    return res.status(200).json({
      success: true,
      message: "Producto actualizado parcialmente.",
      data: producto,
    });
  } catch (error) {
    if (error.name === "SequelizeValidationError") {
      const mensajes = error.errors.map((e) => e.message);
      return res.status(400).json({
        success: false,
        message: "Error de validación.",
        errors: mensajes,
      });
    }
    return res.status(500).json({
      success: false,
      message: "Error al actualizar el producto.",
      error: error.message,
    });
  }
};

// DELETE /productos/:id — eliminar
const eliminarProducto = async (req, res) => {
  try {
    const { id } = req.params;
    const producto = await Producto.findByPk(id);

    if (!producto) {
      return res.status(404).json({
        success: false,
        message: `No se encontró el producto con id ${id}.`,
      });
    }

    await producto.destroy();

    return res.status(200).json({
      success: true,
      message: `Producto con id ${id} eliminado correctamente.`,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error al eliminar el producto.",
      error: error.message,
    });
  }
};

module.exports = {
  obtenerProductos,
  obtenerProductoPorId,
  crearProducto,
  actualizarProducto,
  actualizarProductoParcial,
  eliminarProducto,
};
