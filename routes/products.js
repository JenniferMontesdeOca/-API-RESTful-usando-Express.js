import express from "express";
import db from "../db.js"; // tu db.js con sqlite

const router = express.Router();

// Crear producto
router.post("/", async (req, res) => {
  const { name, price } = req.body;
  if (!name || !price) return res.status(400).json({ error: "Datos incompletos" });

  try {
    const result = await db.run("INSERT INTO products (name, price) VALUES (?, ?)", [name, price]);
    const product = { id: result.lastID, name, price };
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Listar productos
router.get("/", async (req, res) => {
  const products = await db.all("SELECT * FROM products");
  res.json(products);
});

// Obtener producto por ID
router.get("/:id", async (req, res) => {
  const product = await db.get("SELECT * FROM products WHERE id = ?", [req.params.id]);
  if (!product) return res.status(404).json({ error: "Producto no encontrado" });
  res.json(product);
});

// Actualizar producto
router.put("/:id", async (req, res) => {
  const { name, price } = req.body;
  const result = await db.run("UPDATE products SET name = ?, price = ? WHERE id = ?", [name, price, req.params.id]);
  if (result.changes === 0) return res.status(404).json({ error: "Producto no encontrado" });
  res.json({ id: req.params.id, name, price });
});

// Eliminar producto
router.delete("/:id", async (req, res) => {
  const result = await db.run("DELETE FROM products WHERE id = ?", [req.params.id]);
  if (result.changes === 0) return res.status(404).json({ error: "Producto no encontrado" });
  res.json({ message: "Producto eliminado" });
});

export default router;
