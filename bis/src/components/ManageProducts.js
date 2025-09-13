import { useState } from 'react';
import BookForm from './BookForm.js';

const ManageProducts = ({ books, setBooks }) => {
  const [editingBook, setEditingBook] = useState(null);

  const handleEdit = (book) => {
    setEditingBook(book);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this book?")) {
      setBooks(books.filter(book => book.id !== id));
    }
  };

  return (
    <div className="p-6 bg-gray-900 min-h-screen text-gray-200">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div className="flex items-center mb-4 md:mb-0">
            <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-3 rounded-xl shadow-md mr-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
              </svg>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-white">Manage Products</h2>
              <p className="text-gray-400 mt-1">Edit and manage your bookstore inventory</p>
            </div>
          </div>
          <div className="text-sm text-gray-400 bg-gray-800 px-4 py-2 rounded-lg border border-gray-700">
            {books.length} {books.length === 1 ? 'book' : 'books'} in inventory
          </div>
        </div>

        {/* Book Form for Editing */}
        {editingBook && (
          <div className="mb-8 bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-700">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold text-white">Edit Book</h3>
              <button 
                onClick={() => setEditingBook(null)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              </button>
            </div>
            <BookForm
              books={books}
              setBooks={setBooks}
              isEditing={true}
              editingBook={editingBook}
              onCancel={() => setEditingBook(null)}
            />
          </div>
        )}

        {/* Books Table */}
        <div className="bg-gray-800 rounded-xl shadow-lg overflow-hidden border border-gray-700">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-purple-700 to-indigo-700">
                  <th className="p-4 text-left font-semibold text-white">Title</th>
                  <th className="p-4 text-left font-semibold text-white">Author</th>
                  <th className="p-4 text-left font-semibold text-white">Category</th>
                  <th className="p-4 text-left font-semibold text-white">Price</th>
                  <th className="p-4 text-left font-semibold text-white">Quantity</th>
                  <th className="p-4 text-left font-semibold text-white">Actions</th>
                </tr>
              </thead>
              <tbody>
                {books.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="p-8 text-center text-gray-400">
                      <div className="flex flex-col items-center justify-center">
                        <svg className="w-16 h-16 text-gray-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                        </svg>
                        <p className="text-lg text-white">No books found in inventory</p>
                        <p className="mt-2 text-gray-400">Add a new book to get started</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  books.map((book, index) => (
                    <tr key={book.id} className={`${index % 2 === 0 ? 'bg-gray-800' : 'bg-gray-750'} hover:bg-gray-700 transition-colors duration-200`}>
                      <td className="p-4 border-b border-gray-700 font-medium text-white">{book.title}</td>
                      <td className="p-4 border-b border-gray-700 text-gray-300">{book.author}</td>
                      <td className="p-4 border-b border-gray-700">
                        <span className="bg-purple-900 text-purple-300 text-xs font-medium px-2.5 py-0.5 rounded-full">
                          {book.category}
                        </span>
                      </td>
                      <td className="p-4 border-b border-gray-700 font-semibold text-white">M{book.price.toFixed(2)}</td>
                      <td className="p-4 border-b border-gray-700">
                        <div className="flex items-center">
                          <span className={`font-medium ${book.quantity <= 5 ? 'text-red-400' : 'text-green-400'}`}>
                            {book.quantity}
                          </span>
                          {book.quantity <= 5 && (
                            <span className="ml-2 bg-red-900 text-red-300 text-xs font-medium px-2 py-0.5 rounded-full">Low Stock</span>
                          )}
                        </div>
                      </td>
                      <td className="p-4 border-b border-gray-700">
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleEdit(book)}
                            className="bg-gradient-to-r from-purple-700 to-indigo-700 text-white py-2 px-3 rounded-lg hover:from-purple-600 hover:to-indigo-600 transition-all duration-200 flex items-center shadow-sm hover:shadow-md"
                          >
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path>
                            </svg>
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(book.id)}
                            className="bg-gradient-to-r from-red-700 to-rose-700 text-white py-2 px-3 rounded-lg hover:from-red-600 hover:to-rose-600 transition-all duration-200 flex items-center shadow-sm hover:shadow-md"
                          >
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                            </svg>
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageProducts;