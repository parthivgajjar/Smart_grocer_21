const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const groceryRoutes = require("./routes/groceryRoutes");

dotenv.config(); // loads variables from .env
connectDB();

const app = express();

app.use(cors()); // allows the React app (different port) to call this API
app.use(express.json()); // lets us read JSON from req.body

app.get("/", (req, res) => {
  res.send("Smart Grocery Shopping List API is running");
});

app.use("/api/items", groceryRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
