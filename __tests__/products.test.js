import db from "../db.js";

beforeAll(async () => {
  await db.run("DELETE FROM products");
});

import request from "supertest";
import { app, server } from "../server.js"; // Importa lo que exportaste

let productId; // para guardar el ID del producto creado

describe("API CRUD de productos", () => {
  // Crear producto válido
  it("POST /products → debe crear un producto válido", async () => {
    const res = await request(app)
      .post("/products")
      .send({
        name: "Mouse Gamer",
        price: 49.99,
      });
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("id");
    expect(res.body.name).toBe("Mouse Gamer");
    productId = res.body.id;
  });

  // Fallar si faltan datos
  it("POST /products → debe fallar si faltan datos", async () => {
    const res = await request(app)
      .post("/products")
      .send({ name: "" });
    expect(res.statusCode).toBe(400);
  });

  // Listar productos
  it("GET /products → debe devolver lista de productos", async () => {
    const res = await request(app).get("/products");
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  // Obtener producto por ID
  it("GET /products/:id → debe devolver un producto específico", async () => {
    const res = await request(app).get(`/products/${productId}`);
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("id", productId);
  });

  // Actualizar producto
  it("PUT /products/:id → debe actualizar un producto", async () => {
    const res = await request(app)
      .put(`/products/${productId}`)
      .send({ name: "Mouse Gamer PRO", price: 59.99 });
    expect(res.statusCode).toBe(200);
    expect(res.body.name).toBe("Mouse Gamer PRO");
  });

  // Eliminar producto
  it("DELETE /products/:id → debe eliminar un producto", async () => {
    const res = await request(app).delete(`/products/${productId}`);
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("message", "Producto eliminado");
  });
});

// Cierra el servidor después de todos los tests
afterAll(() => {
  server.close();
});
