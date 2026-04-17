const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/database");

const Producto = sequelize.define(
  "Producto",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nombre: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notEmpty: { msg: "El nombre no puede estar vacio." },
        len: { args: [2, 100], msg: "El nombre debe tener entre 2 y 100 caracteres." },
      },
    },
    descripcion: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        notEmpty: { msg: "La descripcion no puede estar vacia." },
      },
    },
    precio: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        isDecimal: { msg: "El precio debe ser un numero decimal." },
        min: { args: [0], msg: "El precio no puede ser negativo." },
      },
    },
    stock: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
      validate: {
        isInt: { msg: "El stock debe ser un numero entero." },
        min: { args: [0], msg: "El stock no puede ser negativo." },
      },
    },
    marca: {
      type: DataTypes.STRING(60),
      allowNull: false,
      validate: {
        notEmpty: { msg: "La marca no puede estar vacia." },
      },
    },
    disponible: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
    // FK a Categoria
    categoriaId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: { model: "categorias", key: "id" },
    },
    // FK a Proveedor
    proveedorId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: { model: "proveedores", key: "id" },
    },
  },
  {
    tableName: "productos",
    timestamps: true,
  }
);

module.exports = Producto;
