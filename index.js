// IMPORTS
import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./config/db.js";
import userRoutes from "./routers/user routers.js";
import productRoutes from "./routers/products routers.js";
import authRoutes from "./routers/auth routers.js";

// LOAD ENV
dotenv.config();

// CONNECT DB
connectDB();

// CREATE APP
const app = express();

// MIDDLEWARE
app.use(cors());
app.use(express.json());

// ROUTES
app.use("/users", userrouters);
app.use("/api/products", productsrouters);
app.use("/api/auth", authrouters);

// START SERVER
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});