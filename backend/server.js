const express = require("express");
const mongoose = require("mongoose");

const app = express();
const MONGO_URL = process.env.MONGO_URL || "mongodb://localhost:27017/mydb";
const User = mongoose.model("User", { name: String });

mongoose
  .connect(MONGO_URL)
  .then(() => console.log("Mongo connected"))
  .catch((err) => console.error("Mongo error:", err.message));

app.get("/", (req, res) => res.send("Hello from the API!"));

app.get("/add/:name", async (req, res) => {
  await User.create({ name: req.params.name });
  res.send("Saved " + req.params.name);
});

app.get("/users", async (req, res) => res.json(await User.find()));

app.get("/health", (req, res) => {
  const dbReady = mongoose.connection.readyState === 1;
  res.status(dbReady ? 200 : 503).json({ status: dbReady ? "ok" : "db not ready" });
});

const server = app.listen(3000, () => console.log("Server running on port 3000"));

process.on("SIGTERM", () => {
  console.log("SIGTERM received, shutting down...");
  server.close(async () => {
    await mongoose.connection.close();
    console.log("Closed cleanly");
    process.exit(0);
  });
});
