import Book from "../models/Book.js";

// ✅ GET ALL (مع category name)
export const getAllBooks = async (req, res) => {
  try {
    const books = await Book.find().populate("category");
    res.status(200).json(books);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ GET BY ID
export const getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id).populate("category");

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.status(200).json(book);
  } catch {
    res.status(400).json({ message: "Invalid ID" });
  }
};

// ✅ CREATE (🔥 المهم)
export const createBook = async (req, res) => {
  try {
    const { title, author, price, category, image, description } = req.body;

    if (!title || !author || !price || !category) {
      return res.status(400).json({ message: "All fields are required" });
    }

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
};

// ✅ UPDATE
export const updateBook = async (req, res) => {
  try {
    const { title, author, price, category, image, description } = req.body;

    const updated = await Book.findByIdAndUpdate(
      req.params.id,
      { title, author, price, category, image, description },
      { new: true }
    ).populate("category");

    if (!updated) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.status(200).json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// ✅ DELETE
export const deleteBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.status(200).json({
      message: "Book deleted successfully",
      book
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};