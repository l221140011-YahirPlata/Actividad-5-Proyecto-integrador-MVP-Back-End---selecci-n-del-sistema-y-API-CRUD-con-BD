const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/database");

const Proveedor = sequelize.define(
  "Proveedor",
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
    contacto: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notEmpty: { msg: "El contacto no puede estar vacio." },
      },
    },
    telefono: {
      type: DataTypes.STRING(20),
      allowNull: false,
      validate: {
        notEmpty: { msg: "El telefono no puede estar vacio." },
      },
    },
    email: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        isEmail: { msg: "El email no tiene un formato valido." },
      },
    },
    direccion: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        notEmpty: { msg: "La direccion no puede estar vacia." },
      },
    },
    activo: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
  },
  {
    tableName: "proveedores",
    timestamps: true,
  }
);

module.exports = Proveedor;
