console.log(process.env.MONGO_URI);
require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(express.json());

const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);


const userRoutes = require("./routes/userRoutes");
app.use("/api/user", userRoutes);


const identityRoutes = require("./routes/identityRoutes");
app.use("/api/identity", identityRoutes);

const documentRoutes = require("./routes/documentRoutes");
app.use("/api/documents", documentRoutes);


// Test route
app.get("/", (req, res) => {
  res.send("Backend running successfully 🚀");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});