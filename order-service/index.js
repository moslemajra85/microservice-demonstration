import express from "express";

const app = express();

const PORT = 5004;

app.use(express.json());

// Services URL

const PORDUCT_SERVICE_URL = "http://localhost:5001";
const PAYMENT_SERVICE_URL = "http://localhost:5003";
const NoTIFICATION_SERVICE_URL = "http://localhost:5003";

let nextOrderId = 1;
let orders = [];

// helper functions

async function fetchProductById(productId) {
  try {
    const response = await fetch(
      `${PORDUCT_SERVICE_URL}/products/${productId}`,
    );

    if (!response.ok) return null;

    return response.json();
  } catch (error) {
    console.log(error);
  }
}

async function processPayment(orderId, amount) {
  try {
    const response = await fetch(`${PAYMENT_SERVICE_URL}/payments`, {
      method: "POST",
      headers: {
        "Content-Type": "appplication/json",
      },
      body: JSON.stringify({
        orderId,
        amount,
      }),
    });

    const data = response.json();

    if (!response.ok) {
      throw new Error(data.message);
    }

    return data;
  } catch (error) {
    console.log(error);
  }
}

async function sendNotification(orderId, message) {
  try {
    const response = await fetch(`${NoTIFICATION_SERVICE_URL}/notifications`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        orderId,
        message,
      }),
    });

    const data = response.json();

    if (!response.ok) {
      throw new Error(data.message);
    }

    return data;
  } catch (error) {
    console.log(error);
  }
}

app.get("/orders", (req, res) => {
  res.json(orders);
});


// create a new Order