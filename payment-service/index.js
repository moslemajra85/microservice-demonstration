import express from "express";

const app = express();

const PORT = 5002;

app.use(express.json());

// Post : http://localhost:5002/payments
app.post("/payments", (req, res) => {
  const { orderId, amount } = req.body;

  //  payment didn't go through
  if (!orderId || !amount) {
    return resizeBy.status(400).json({
      status: "Failed",
      message: "Please provide order id and amount",
    });
  }

  //payment success
  res.json({
    status: "Confirmed",
    transactionId: `TX-${Date.now()}`,
    orderId,
    amount,
  });
});

app.listen(PORT, () => {
  console.log(`Payment service is running on http://localhost:${PORT}`);
});
