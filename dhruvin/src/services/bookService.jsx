import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080"
});

export const addBook = (data) => API.post("/books", data);

export const getBooks = (search, page, size) =>
  API.get(`/books?search=${search}&page=${page}&size=${size}`);


// Update a book
export const updateBook = (id, data) => API.put(`/books/${id}`, data);

export const deleteBook = (id) => API.delete(`/books/${id}`);
