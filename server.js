const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const fileRoutes = require("./routes/fileRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use("/files", fileRoutes);
app.use("/auth", authRoutes);

app.use("/uploads", express.static("uploads"));

app.listen(process.env.PORT, () => {
  console.log("Server running on port " + process.env.PORT);
});