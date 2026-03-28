import { useState, useEffect } from "react";
import { getBooks, addBook, deleteBook, updateBook } from "../services/bookService";
import BookForm from "../components/BookForm";
import BookTable from "../components/BookTable";


function BookPage() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [editingBook, setEditingBook] = useState(null);

  const fetchBooks = async () => {
    const res = await getBooks(search, page, 5);
    setBooks(res.data.content);
  };

  useEffect(() => {
    fetchBooks();
  }, [search, page]);

  const handleEdit = (book) => {
    setEditingBook(book);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this book?")) {
      await deleteBook(id);
      fetchBooks();
    }
  };

  const handleFormRefresh = () => {
    setEditingBook(null);
    fetchBooks();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Book Management</h2>

      <input
        placeholder="Search by title"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: "10px", padding: "6px 12px" }}
      />

      <BookForm book={editingBook} refresh={handleFormRefresh} />

      <BookTable books={books} onEdit={handleEdit} onDelete={handleDelete} />

      <div style={{ marginTop: "10px" }}>
        <button disabled={page === 0} onClick={() => setPage(page - 1)}>
          Prev
        </button>
        <span style={{ margin: "0 10px" }}>Page: {page + 1}</span>
        <button onClick={() => setPage(page + 1)}>Next</button>
      </div>
    </div>
  );
}

export default BookPage;