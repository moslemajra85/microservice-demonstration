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

app.post("/orders", async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    // validation
    if (!productId || !quantity) {
      return res.status(400).json({
        message: "Please provide productId and quantity",
      });
    }

    if (quantity <= 0) {
      return res.status(400).json({
        message: "Quantity must be greater than 0",
      });
    }

    // Step1: Get Product details from product service
    const product = await fetchProductById(productId);
    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    // step2 : Calculate total amount
    const totalAmount = product.price * quantity;
    const orderId = nextOrderId++;

    // step3: Process the payment via the payment serivice
    const payment = await processPayment(orderId, totalAmount);

    // step4: create the order
    const order = {
      id: orderId,
      productId,
      quantity,
      totalAmount,
      status: payment.status,
      status: "Confirmed",
    };

    orders.push(order);

    // step5: send a notification to the user via the notification service
    await sendNotification(orderId, "Your Order has been placed successfully!");

    // step6: return the order to the user
    res.status(201).json(order);
  } catch (error) {
    console.log(error);
  }
});

app.listen(PORT, () => {
  console.log(`Order Service is running on http://localhost:${PORT}`);
});
