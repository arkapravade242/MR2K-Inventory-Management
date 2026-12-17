const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

const dbPath = path.join(__dirname, "db.json");
const read = () => JSON.parse(fs.readFileSync(dbPath, "utf8"));
const write = (data) => fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
const fail = (res, status, message) => res.status(status).json({ message });

app.get("/api/products", (req, res) => {
  const db = read();
  let items = db.products;
  if (req.query.q) items = items.filter(p => p.name.toLowerCase().includes(String(req.query.q).toLowerCase()));
  if (req.query.categoryId) items = items.filter(p => p.categoryId === String(req.query.categoryId));
  res.json(items);
});
app.get("/api/products/:id", (req, res) => {
  const p = read().products.find(x => x.id === req.params.id);
  p ? res.json(p) : fail(res, 404, "Product not found");
});
app.post("/api/products", (req, res) => {
  const db = read(), p = req.body;
  if (!p.name?.trim() || !p.sku?.trim()) return fail(res, 400, "Product name and SKU are required");
  if (db.products.some(x => x.sku.toLowerCase() === p.sku.toLowerCase())) return fail(res, 409, "SKU must be unique");
  if (!(Number(p.price) > 0)) return fail(res, 400, "Price must be greater than zero");
  if (Number(p.quantity) < 0) return fail(res, 400, "Quantity cannot be negative");
  const item = { ...p, id: String(Date.now()), price: Number(p.price), quantity: Number(p.quantity), status: p.status || "ACTIVE" };
  db.products.push(item); write(db); res.status(201).json(item);
});
app.put("/api/products/:id", (req, res) => {
  const db = read(), i = db.products.findIndex(x => x.id === req.params.id);
  if (i < 0) return fail(res, 404, "Product not found");
  const p = req.body;
  if (!p.name?.trim() || !p.sku?.trim()) return fail(res, 400, "Product name and SKU are required");
  if (db.products.some(x => x.id !== req.params.id && x.sku.toLowerCase() === p.sku.toLowerCase())) return fail(res, 409, "SKU must be unique");
  if (!(Number(p.price) > 0) || Number(p.quantity) < 0) return fail(res, 400, "Enter a positive price and non-negative quantity");
  db.products[i] = { ...db.products[i], ...p, id: req.params.id, price: Number(p.price), quantity: Number(p.quantity) };
  write(db); res.json(db.products[i]);
});
app.delete("/api/products/:id", (req, res) => {
  const db = read();
  if (!db.products.some(x => x.id === req.params.id)) return fail(res, 404, "Product not found");
  db.products = db.products.filter(x => x.id !== req.params.id); write(db); res.status(204).end();
});

app.get("/api/categories", (req, res) => res.json(read().categories));
app.post("/api/categories", (req, res) => {
  const db = read(), c = req.body;
  if (!c.name?.trim()) return fail(res, 400, "Category name is required");
  if (db.categories.some(x => x.name.toLowerCase() === c.name.toLowerCase())) return fail(res, 409, "Category already exists");
  const item = { ...c, id: String(Date.now()), status: c.status || "ACTIVE" };
  db.categories.push(item); write(db); res.status(201).json(item);
});
app.put("/api/categories/:id", (req, res) => {
  const db = read(), i = db.categories.findIndex(x => x.id === req.params.id);
  if (i < 0) return fail(res, 404, "Category not found");
  if (!req.body.name?.trim()) return fail(res, 400, "Category name is required");
  if (db.categories.some(x => x.id !== req.params.id && x.name.toLowerCase() === req.body.name.toLowerCase())) return fail(res, 409, "Category already exists");
  db.categories[i] = { ...db.categories[i], ...req.body, id: req.params.id }; write(db); res.json(db.categories[i]);
});
app.delete("/api/categories/:id", (req, res) => {
  const db = read();
  if (db.products.some(p => p.categoryId === req.params.id)) return fail(res, 409, "Move or delete products in this category before deleting it");
  db.categories = db.categories.filter(c => c.id !== req.params.id); write(db); res.status(204).end();
});

app.get("/api/inventory", (req, res) => res.json(read().inventory));
app.post("/api/inventory/adjust", (req, res) => {
  const db = read(), { productId, type, quantity, note } = req.body;
  const product = db.products.find(p => p.id === String(productId));
  const amount = Number(quantity);
  if (!product) return fail(res, 404, "Product not found");
  if (!Number.isInteger(amount) || amount <= 0) return fail(res, 400, "Adjustment quantity must be a positive whole number");
  if (!["ADD", "REMOVE"].includes(type)) return fail(res, 400, "Adjustment type must be ADD or REMOVE");
  if (type === "REMOVE" && product.quantity < amount) return fail(res, 400, "Insufficient stock. Stock cannot become negative.");
  product.quantity += type === "ADD" ? amount : -amount;
  const movement = { id: String(Date.now()), productId: product.id, sku: product.sku, productName: product.name, type, quantity: amount, balance: product.quantity, note: note || "", createdAt: new Date().toISOString() };
  db.inventory.unshift(movement); write(db); res.status(201).json({ product, movement });
});

app.listen(4000, () => console.log("MR2K API running at http://localhost:4000"));
