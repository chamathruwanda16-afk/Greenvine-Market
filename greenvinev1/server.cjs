const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = 3000;

// Serve static files (e.g., .html, .css, .js)
app.use(express.json());
app.use(express.static(path.join(__dirname)));
app.use('/src', express.static(path.join(__dirname, 'src')));


// ------------------ PRODUCTS ROUTES ------------------

// GET all products
app.get('/api/products', (req, res) => {
  const products = JSON.parse(fs.readFileSync('./data/products.json'));
  res.json(products);
});

// GET product by ID
app.get('/api/products/:id', (req, res) => {
  const products = JSON.parse(fs.readFileSync('./data/products.json'));
  const product = products.find(p => p.id === parseInt(req.params.id));
  product ? res.json(product) : res.status(404).json({ error: "Product not found" });
});

// POST new product
app.post('/api/products', (req, res) => {
  const products = JSON.parse(fs.readFileSync('./data/products.json'));
  const newProduct = { id: Date.now(), ...req.body };
  products.push(newProduct);
  fs.writeFileSync('./data/products.json', JSON.stringify(products, null, 2));
  res.status(201).json(newProduct);
});

// DELETE a product
app.delete('/api/products/:id', (req, res) => {
  let products = JSON.parse(fs.readFileSync('./data/products.json'));
  products = products.filter(p => p.id !== parseInt(req.params.id));
  fs.writeFileSync('./data/products.json', JSON.stringify(products, null, 2));
  res.status(204).end();
});

// ------------------ SUBSCRIPTIONS ROUTES ------------------

// GET all subscriptions
app.get('/api/subscriptions', (req, res) => {
  const subs = JSON.parse(fs.readFileSync('./data/subscriptions.json'));
  res.json(subs);
});

// ✅ POST new subscription (updated to match spec)
app.post('/api/subscriptions', (req, res) => {
  const subs = JSON.parse(fs.readFileSync('./data/subscriptions.json'));
  const newSub = {
    id: Date.now(),
    name: req.body.name,
    email: req.body.email,
    plan: req.body.plan
  };
  subs.push(newSub);
  fs.writeFileSync('./data/subscriptions.json', JSON.stringify(subs, null, 2));
  res.status(201).json(newSub);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});



