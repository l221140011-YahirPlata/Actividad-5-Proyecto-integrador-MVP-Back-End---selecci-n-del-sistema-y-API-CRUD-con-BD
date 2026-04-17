const { Cliente } = require("../models/index");

const obtenerClientes = async (req, res) => {
  try {
    const clientes = await Cliente.findAll();
    return res.status(200).json({ success: true, total: clientes.length, data: clientes });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Error al obtener clientes.", error: error.message });
  }
};

const obtenerClientePorId = async (req, res) => {
  try {
    const cliente = await Cliente.findByPk(req.params.id);
    if (!cliente) return res.status(404).json({ success: false, message: `Cliente con id ${req.params.id} no encontrado.` });
    return res.status(200).json({ success: true, data: cliente });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Error al obtener el cliente.", error: error.message });
  }
};

const crearCliente = async (req, res) => {
  try {
    const nuevo = await Cliente.create(req.body);
    return res.status(201).json({ success: true, message: "Cliente creado correctamente.", data: nuevo });
  } catch (error) {
    if (error.name === "SequelizeValidationError" || error.name === "SequelizeUniqueConstraintError") {
      return res.status(400).json({ success: false, message: "Error de validacion.", errors: error.errors.map(e => e.message) });
    }
    return res.status(500).json({ success: false, message: "Error al crear el cliente.", error: error.message });
  }
};

const actualizarCliente = async (req, res) => {
  try {
    const cliente = await Cliente.findByPk(req.params.id);
    if (!cliente) return res.status(404).json({ success: false, message: `Cliente con id ${req.params.id} no encontrado.` });
    await cliente.update(req.body);
    return res.status(200).json({ success: true, message: "Cliente actualizado correctamente.", data: cliente });
  } catch (error) {
    if (error.name === "SequelizeValidationError" || error.name === "SequelizeUniqueConstraintError") {
      return res.status(400).json({ success: false, message: "Error de validacion.", errors: error.errors.map(e => e.message) });
    }
    return res.status(500).json({ success: false, message: "Error al actualizar el cliente.", error: error.message });
  }
};

const eliminarCliente = async (req, res) => {
  try {
    const cliente = await Cliente.findByPk(req.params.id);
    if (!cliente) return res.status(404).json({ success: false, message: `Cliente con id ${req.params.id} no encontrado.` });
    await cliente.destroy();
    return res.status(200).json({ success: true, message: `Cliente con id ${req.params.id} eliminado correctamente.` });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Error al eliminar el cliente.", error: error.message });
  }
};

module.exports = { obtenerClientes, obtenerClientePorId, crearCliente, actualizarCliente, eliminarCliente };
