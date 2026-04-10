import express from "express";
import Category from "../models/Category.js";

const router = express.Router();

// POST
router.post("/", async (req, res) => {
  const category = new Category({ name: req.body.name });
  const saved = await category.save();
  res.json(saved);
});

// GET
router.get("/", async (req, res) => {
  const data = await Category.find();
  res.json(data);
});

export default router;