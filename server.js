const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

let products = [
  {
    id: 1,
    name: 'Парацетамол 500 мг',
    category: 'Знеболювальні',
    manufacturer: 'Pharma Plus',
    price: 58,
    stock: 24,
    description: 'Таблетки для симптоматичного зниження температури та полегшення болю.'
  },
  {
    id: 2,
    name: 'Вітамін C 1000',
    category: 'Вітаміни',
    manufacturer: 'Health Life',
    price: 149,
    stock: 31,
    description: 'Шипучі таблетки для підтримки імунної системи.'
  },
  {
    id: 3,
    name: 'Тонометр автоматичний',
    category: 'Медтехніка',
    manufacturer: 'MedControl',
    price: 1199,
    stock: 7,
    description: 'Цифровий тонометр для домашнього контролю артеріального тиску.'
  },
  {
    id: 4,
    name: 'Хлоргексидин 0.05%',
    category: 'Антисептики',
    manufacturer: 'BioCare',
    price: 69,
    stock: 18,
    description: 'Розчин для місцевої антисептичної обробки.'
  }
];

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Hello from Node.js server',
    timestamp: new Date().toISOString()
  });
});

app.get('/products', (req, res) => {
  res.json(products);
});

app.post('/products', (req, res) => {
  const { id, name, category, manufacturer, price, stock, description } = req.body;

  if (
    id === undefined ||
    !name ||
    !category ||
    !manufacturer ||
    price === undefined ||
    stock === undefined ||
    !description
  ) {
    return res.status(400).json({
      message: 'Потрібно передати поля id, name, category, manufacturer, price, stock, description.'
    });
  }

  const existingProduct = products.find((product) => product.id === Number(id));
  if (existingProduct) {
    return res.status(409).json({ message: 'Товар з таким id уже існує.' });
  }

  const newProduct = {
    id: Number(id),
    name: String(name).trim(),
    category: String(category).trim(),
    manufacturer: String(manufacturer).trim(),
    price: Number(price),
    stock: Number(stock),
    description: String(description).trim()
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});

app.put('/products/:id', (req, res) => {
  const productId = Number(req.params.id);
  const { name, category, manufacturer, price, stock, description } = req.body;
  const productIndex = products.findIndex((product) => product.id === productId);

  if (productIndex === -1) {
    return res.status(404).json({ message: 'Товар не знайдено.' });
  }

  products[productIndex] = {
    ...products[productIndex],
    ...(name ? { name: String(name).trim() } : {}),
    ...(category ? { category: String(category).trim() } : {}),
    ...(manufacturer ? { manufacturer: String(manufacturer).trim() } : {}),
    ...(price !== undefined ? { price: Number(price) } : {}),
    ...(stock !== undefined ? { stock: Number(stock) } : {}),
    ...(description ? { description: String(description).trim() } : {})
  };

  res.json(products[productIndex]);
});

app.delete('/products/:id', (req, res) => {
  const productId = Number(req.params.id);
  const productIndex = products.findIndex((product) => product.id === productId);

  if (productIndex === -1) {
    return res.status(404).json({ message: 'Товар не знайдено.' });
  }

  const deletedProduct = products[productIndex];
  products.splice(productIndex, 1);
  res.json({ message: 'Товар видалено.', product: deletedProduct });
});

app.get('/api/products', (req, res) => {
  res.json(products);
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
