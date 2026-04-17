const Categoria  = require("./Categoria");
const Proveedor  = require("./Proveedor");
const Cliente    = require("./Cliente");
const Producto   = require("./Producto");
const Movimiento = require("./Movimiento");

// Producto pertenece a una Categoria
Categoria.hasMany(Producto,  { foreignKey: "categoriaId", as: "productos" });
Producto.belongsTo(Categoria, { foreignKey: "categoriaId", as: "categoria" });

// Producto pertenece a un Proveedor
Proveedor.hasMany(Producto,  { foreignKey: "proveedorId", as: "productos" });
Producto.belongsTo(Proveedor, { foreignKey: "proveedorId", as: "proveedor" });

// Movimiento pertenece a un Producto
Producto.hasMany(Movimiento,  { foreignKey: "productoId", as: "movimientos" });
Movimiento.belongsTo(Producto, { foreignKey: "productoId", as: "producto" });

// Movimiento puede pertenecer a un Cliente (salidas)
Cliente.hasMany(Movimiento,  { foreignKey: "clienteId", as: "movimientos" });
Movimiento.belongsTo(Cliente, { foreignKey: "clienteId", as: "cliente" });

module.exports = { Categoria, Proveedor, Cliente, Producto, Movimiento };
