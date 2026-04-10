import express from "express";
import mongoose from "mongoose";
import bookRoutes from "./routes/bookRoutes.js";
import dotenv from 'dotenv';
import cors from 'cors';
import categoryRoutes from "./routes/categoryRoutes.js";


dotenv.config();
const app = express();

// CORS – autoriser toutes les origines pour le développement
app.use(cors());

// Middleware pour parser le JSON
app.use(express.json());

// Remplacer la ligne mongoose.connect par :
mongoose.connect(process.env.MONGO_URI || "mongodb://mongodb:27017/booksdb")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("MongoDB connection error:", err));

// Routes
app.use("/api/books", bookRoutes);
app.use("/api/categories", categoryRoutes);
app.listen(4003, () => {
    console.log("Server is running on port 4003");
});