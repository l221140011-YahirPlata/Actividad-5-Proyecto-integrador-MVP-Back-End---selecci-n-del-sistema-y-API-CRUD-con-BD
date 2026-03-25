require("dotenv").config();
const express = require("express");
const { connectDB } = require("./config/database");
const productoRoutes = require("./routes/productoRoutes");
const { manejarErrores, rutaNoEncontrada } = require("./middlewares/validarProducto");

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());

app.get("/", (req, res) => {
  return res.status(200).json({ success: true, message: "API funcionando" });
});

app.use("/productos", productoRoutes);
app.use(rutaNoEncontrada);
app.use(manejarErrores);

connectDB().then(() => {
  app.listen(PORT, "0.0.0.0", () => {
    console.log("Servidor corriendo en http://localhost:" + PORT);
  });
});