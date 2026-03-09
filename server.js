const express = require("express");
const webpush = require("web-push");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
app.use(bodyParser.json());
app.use(express.static(__dirname)); // serve HTML files

// Replace with your generated VAPID keys
const publicVapidKey = "BA1avlC9MG1q1dr6MWog44BllUZSy9fEuFEMwMycrRMW0GDQ-iMkOQhn1QlfPN05mWbOfOi-lRg9qI0Yllkg8sQ";
const privateVapidKey = "ssn-HlNWImQxAhDKDKFhlB6DnH0dPYn8MZI4KRZcYbI";

// Set VAPID details
webpush.setVapidDetails(
  "mailto:yourshop@example.com",
  publicVapidKey,
  privateVapidKey
);

// Store subscriptions
let subscriptions = [];

// Endpoint to receive subscription from customer
app.post("/subscribe", (req, res) => {
  const subscription = req.body;
  subscriptions.push(subscription);
  res.status(201).json({ message: "Subscribed successfully!" });
  console.log("Subscriptions : ", subscriptions.length);
});

// Endpoint for admin to send notification
app.post("/send-notification", (req, res) => {
  const { title, message } = req.body;

  const payload = JSON.stringify({ title, message });
  console.log("payload", payload);

  subscriptions.forEach(subscription => {
    webpush.sendNotification(subscription, payload).catch(err => {
      console.error("Push error:", err);
    });
  });

  res.json({ success: true });
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));