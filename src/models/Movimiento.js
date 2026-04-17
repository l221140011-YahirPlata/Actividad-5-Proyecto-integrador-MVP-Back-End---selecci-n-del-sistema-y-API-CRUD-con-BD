const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/database");

const Movimiento = sequelize.define(
  "Movimiento",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    tipo: {
      type: DataTypes.ENUM("entrada", "salida"),
      allowNull: false,
      validate: {
        isIn: { args: [["entrada", "salida"]], msg: "El tipo debe ser 'entrada' o 'salida'." },
      },
    },
    cantidad: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        isInt: { msg: "La cantidad debe ser un numero entero." },
        min: { args: [1], msg: "La cantidad debe ser al menos 1." },
      },
    },
    motivo: {
      type: DataTypes.STRING(200),
      allowNull: false,
      validate: {
        notEmpty: { msg: "El motivo no puede estar vacio." },
      },
    },
    fecha: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    // FK a Producto (obligatorio)
    productoId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: "productos", key: "id" },
    },
    // FK a Cliente (opcional, aplica en salidas)
    clienteId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: { model: "clientes", key: "id" },
    },
  },
  {
    tableName: "movimientos",
    timestamps: true,
  }
);

module.exports = Movimiento;
