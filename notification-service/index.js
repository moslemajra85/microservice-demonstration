import express from "express";

const app = express();

const PORT = 5003;

app.use(express.json());

// post : http://localhost:5003/notifications
app.post("/notifications", (req, res) => {
  const { orderId, message } = req.body;

  if (!orderId || !message) {
    return res.status(400).json({
      status: "Failed",
      message: "Please provide order id and message",
    });
  }

  res.status(200).json({
    status: "Success",
    orderId,
    message,
  });
});

app.listen(PORT, () => {
  console.log(
    `Notification service is running on port http://localhost:${PORT}`,
  );
});
