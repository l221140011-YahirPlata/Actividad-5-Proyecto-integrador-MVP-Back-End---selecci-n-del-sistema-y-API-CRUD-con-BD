require("dotenv").config();
const express = require("express");
const { connectDB } = require("./config/database");
const { manejarErrores, rutaNoEncontrada } = require("./middlewares/errorMiddleware");

const categoriaRoutes  = require("./routes/categoriaRoutes");
const proveedorRoutes  = require("./routes/proveedorRoutes");
const clienteRoutes    = require("./routes/clienteRoutes");
const productoRoutes   = require("./routes/productoRoutes");
const movimientoRoutes = require("./routes/movimientoRoutes");

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API de Gestion de Inventarios",
    version: "2.0.0",
    endpoints: {
      categorias:   "/categorias",
      proveedores:  "/proveedores",
      clientes:     "/clientes",
      productos:    "/productos",
      movimientos:  "/movimientos",
    },
  });
});

app.use("/categorias",  categoriaRoutes);
app.use("/proveedores", proveedorRoutes);
app.use("/clientes",    clienteRoutes);
app.use("/productos",   productoRoutes);
app.use("/movimientos", movimientoRoutes);

app.use(rutaNoEncontrada);
app.use(manejarErrores);

connectDB().then(() => {
  app.listen(PORT, "0.0.0.0", () => {
    console.log("Servidor corriendo en http://localhost:" + PORT);
  });
});
