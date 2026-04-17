import express from "express";

const app = express();

const PORT = 5001;

const products = [
  {
    id: 1,
    name: "Laptop",
    price: 1200,
    stock: 15,
  },
  {
    id: 2,
    name: "Keyboard",
    price: 80,
    stock: 50,
  },
  {
    id: 3,
    name: "Mouse",
    price: 40,
    stock: 100,
  },
  {
    id: 4,
    name: "Monitor",
    price: 300,
    stock: 25,
  },
];

// get: http://localhost:5001/products
// get All products
app.get("/products", (req, res) => {
  res.json(products);
});

// get : http://localhost:5001/products/7
app.get("/products/:id", (req, res) => {
  // extract the id from the request
  const id = +req.params.id;

  // look for the product that correspond to he given id
  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({
      message: "Product not found",
    });
  }

  res.status(200).json(product);
});

app.listen(PORT, () => {
  console.log(`Product Service is running on http://localhost:${PORT}`);
});
