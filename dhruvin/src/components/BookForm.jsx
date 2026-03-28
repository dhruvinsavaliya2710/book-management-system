import { useState, useEffect } from "react";
import { addBook, updateBook } from "../services/bookService";
import "./BookForm.css"; // import the new CSS

function BookForm({ refresh, book }) {
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    price: "",
    category: "",
  });

  useEffect(() => {
    if (book) {
      setFormData({
        title: book.title || "",
        author: book.author || "",
        price: book.price || "",
        category: book.category || "",
      });
    }
  }, [book]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (book) {
        await updateBook(book.id, formData);
        alert("Book updated successfully");
      } else {
        await addBook(formData);
        alert("Book added successfully");
      }
      setFormData({ title: "", author: "", price: "", category: "" });
      refresh();
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="book-form">
      <input
        name="title"
        value={formData.title}
        onChange={handleChange}
        placeholder="Title"
      />
      <input
        name="author"
        value={formData.author}
        onChange={handleChange}
        placeholder="Author"
      />
      <input
        name="price"
        value={formData.price}
        onChange={handleChange}
        placeholder="Price"
      />
      <input
        name="category"
        value={formData.category}
        onChange={handleChange}
        placeholder="Category"
      />
      <button type="submit">{book ? "Update Book" : "Add Book"}</button>
    </form>
  );
}

export default BookForm;