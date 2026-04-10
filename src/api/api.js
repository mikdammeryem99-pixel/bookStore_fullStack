import http from "./axiosClient";

const API_BASE_URL = "/books";

// GET
export const fetchBooks = async () => {
  const res = await http.get(API_BASE_URL);
  return res.data;
};

// GET by id
export const fetchBookById = async (id) => {
  const res = await http.get(`${API_BASE_URL}/${id}`);
  return res.data;
};

// POST
export const addBook = async (bookData) => {
  const res = await http.post(API_BASE_URL, bookData);
  return res.data;
};

// PUT
export const updateBook = async (id, bookData) => {
  const res = await http.put(`${API_BASE_URL}/${id}`, bookData);
  return res.data;
};

// DELETE
export const deleteBook = async (id) => {
  const res = await http.delete(`${API_BASE_URL}/${id}`);
  return res.data;
};

// categories
export const fetchCategories = async () => {
  const res = await http.get("/categories");
  return res.data;
};