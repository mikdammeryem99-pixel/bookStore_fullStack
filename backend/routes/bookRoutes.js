import express from "express";
import Book from "../models/Book.js";

// 🔐 IMPORT KEYCLOAK
import { requireKeycloakAuth } from "../middleware/requireKeycloakAuth.js";
import { requireRole } from "../middleware/requireRole.js";

const router = express.Router();

// 🔐 كل routes خاصها authentication
router.use(requireKeycloakAuth);


// 🔵 GET جميع الكتب + category (CLIENT + ADMIN)
router.get("/", async (req, res) => {
  try {
    const books = await Book.find().populate("category");
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// 🔵 GET كتاب واحد
router.get("/:id", async (req, res) => {
  try {
    const book = await Book.findById(req.params.id).populate("category");

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.json(book);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// 🔵 POST كتاب جديد (CLIENT + ADMIN)
router.post("/", async (req, res) => {
  try {
    const { title, author, price, category, image, description } = req.body;

    const newBook = new Book({
      title,
      author,
      price,
      category,
      image,
      description
    });

    const saved = await newBook.save();
    res.status(201).json(saved);

  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});


// 🟡 PUT تعديل كتاب (ADMIN فقط)
router.put("/:id", requireRole("ADMIN"), async (req, res) => {
  try {
    const { title, author, price, category, image, description } = req.body;

    const updated = await Book.findByIdAndUpdate(
      req.params.id,
      { title, author, price, category, image, description },
      { new: true }
    ).populate("category");

    res.json(updated);

  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});


// 🔴 DELETE (ADMIN فقط)
router.delete("/:id", requireRole("ADMIN"), async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;