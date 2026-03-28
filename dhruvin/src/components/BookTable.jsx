import { useState } from "react";
import "./BookTable.css";

function BookTable({ books, onEdit, onDelete }) {
  if (!books || books.length === 0) return <p>No books found</p>;

  return (
    <table className="book-table">
      <thead>
        <tr>
          {/* <th>ID</th> */}
          <th>Title</th>
          <th>Author</th>
          <th>Price</th>
          <th>Category</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {books.map((b) => (
          <tr key={b.id}>
            {/* <td>{b.id}</td> */}
            <td>{b.title}</td>
            <td>{b.author}</td>
            <td>{b.price}</td>
            <td>{b.category}</td>
            <td>
              <button className="edit-btn" onClick={() => onEdit(b)}>
                Edit
              </button>
              <button className="delete-btn" onClick={() => onDelete(b.id)}>
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default BookTable;