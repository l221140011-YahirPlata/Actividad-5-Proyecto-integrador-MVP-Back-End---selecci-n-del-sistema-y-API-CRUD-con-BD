const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/database");

const Categoria = sequelize.define(
  "Categoria",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nombre: {
      type: DataTypes.STRING(80),
      allowNull: false,
      unique: { msg: "Ya existe una categoria con ese nombre." },
      validate: {
        notEmpty: { msg: "El nombre no puede estar vacio." },
        len: { args: [2, 80], msg: "El nombre debe tener entre 2 y 80 caracteres." },
      },
    },
    descripcion: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    activa: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
  },
  {
    tableName: "categorias",
    timestamps: true,
  }
);

module.exports = Categoria;
