import { useState } from 'react';

const BookForm = ({ books, setBooks, isEditing = false, editingBook = null }) => {
  const [formData, setFormData] = useState(
    isEditing
      ? { ...editingBook }
      : { id: null, title: '', author: '', category: '', price: '', quantity: '' }
  );

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const bookData = {
      ...formData,
      price: parseFloat(formData.price),
      quantity: parseInt(formData.quantity)
    };
    if (isEditing) {
      setBooks(books.map(book => (book.id === formData.id ? bookData : book)));
    } else {
      bookData.id = Date.now();
      setBooks([...books, bookData]);
    }
    setFormData({ id: null, title: '', author: '', category: '', price: '', quantity: '' });
  };

  const handleCancel = () => {
    setFormData({ id: null, title: '', author: '', category: '', price: '', quantity: '' });
  };

  return (
    <div className="p-6 bg-gray-900 text-gray-200 min-h-screen flex justify-center items-start">
      <div className="w-full max-w-md">
        <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-purple-400 to-indigo-300 bg-clip-text text-transparent flex items-center">
          <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-2 rounded-lg mr-3 shadow-md">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path>
            </svg>
          </div>
          {isEditing ? 'Edit Book' : 'Add New Book'}
        </h2>
        <div className="bg-gray-800 p-8 rounded-xl shadow-2xl border border-gray-700">
          <div className="space-y-6">
            <div>
              <label className="block mb-2 text-sm font-semibold text-gray-300 uppercase tracking-wider">Title</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="Enter Book Title"
                className="w-full p-3 rounded-lg bg-gray-900 text-gray-200 border border-gray-700 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 placeholder-gray-500"
                required
              />
            </div>
            <div>
              <label className="block mb-2 text-sm font-semibold text-gray-300 uppercase tracking-wider">Author</label>
              <input
                type="text"
                name="author"
                value={formData.author}
                onChange={handleInputChange}
                placeholder="Enter Author Name"
                className="w-full p-3 rounded-lg bg-gray-900 text-gray-200 border border-gray-700 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 placeholder-gray-500"
                required
              />
            </div>
            <div>
              <label className="block mb-2 text-sm font-semibold text-gray-300 uppercase tracking-wider">Category</label>
              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                placeholder="Enter Category"
                className="w-full p-3 rounded-lg bg-gray-900 text-gray-200 border border-gray-700 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 placeholder-gray-500"
                required
              />
            </div>
            <div>
              <label className="block mb-2 text-sm font-semibold text-gray-300 uppercase tracking-wider">Price (LSL)</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                placeholder="M0.00"
                className="w-full p-3 rounded-lg bg-gray-900 text-gray-200 border border-gray-700 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 placeholder-gray-500"
                min="0"
                step="0.01"
                required
              />
            </div>
            <div>
              <label className="block mb-2 text-sm font-semibold text-gray-300 uppercase tracking-wider">Quantity</label>
              <input
                type="number"
                name="quantity"
                value={formData.quantity}
                onChange={handleInputChange}
                placeholder="Enter Quantity"
                className="w-full p-3 rounded-lg bg-gray-900 text-gray-200 border border-gray-700 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 placeholder-gray-500"
                min="0"
                required
              />
            </div>
          </div>
          <div className="flex space-x-4 mt-8">
            <button
              onClick={handleSubmit}
              className="flex-1 bg-gradient-to-r from-purple-700 to-indigo-700 text-white py-3 px-6 rounded-lg hover:from-purple-600 hover:to-indigo-600 transition-all duration-200 flex items-center justify-center shadow-md"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
              </svg>
              {isEditing ? 'Update Book' : 'Add Book'}
            </button>
            <button
              onClick={handleCancel}
              className="flex-1 bg-gray-700 text-gray-200 py-3 px-6 rounded-lg hover:bg-gray-600 transition-all duration-200 flex items-center justify-center shadow-md"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookForm;