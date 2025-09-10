import express from "express";
import productsRouter from "./routes/products.js";

const app = express();
app.use(express.json());

// Rutas
app.use("/products", productsRouter);

const PORT = 5000;
const server = app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));


export { app, server }; // exporta server


