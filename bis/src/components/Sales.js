import { useState } from 'react';

const Sales = ({ books, setBooks }) => {
  const [formData, setFormData] = useState({
    bookId: '',
    quantity: '',
    paymentMethod: 'M-Pesa',
    cardNumber: '',
    expiry: '',
    cvv: '',
    mpesaPhone: '',
    ecocashPhone: ''
  });
  const [message, setMessage] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validatePayment = () => {
    if (formData.quantity <= 0 || isNaN(formData.quantity)) {
      setMessage('Please enter a valid quantity.');
      return false;
    }
    const book = books.find(b => b.id === parseInt(formData.bookId));
    if (!book) {
      setMessage('Please select a valid book.');
      return false;
    }
    if (formData.quantity > book.quantity) {
      setMessage(`Only ${book.quantity} units available for ${book.title}.`);
      return false;
    }
    if (formData.paymentMethod === 'Debit/Credit Card') {
      if (!formData.cardNumber.match(/^\d{16}$/)) {
        setMessage('Please enter a valid 16-digit card number.');
        return false;
      }
      if (!formData.expiry.match(/^(0[1-9]|1[0-2])\/\d{2}$/)) {
        setMessage('Please enter a valid expiry date (MM/YY).');
        return false;
      }
      if (!formData.cvv.match(/^\d{3,4}$/)) {
        setMessage('Please enter a valid CVV (3-4 digits).');
        return false;
      }
    } else if (formData.paymentMethod === 'M-Pesa' && !formData.mpesaPhone.match(/^\+266\d{8}$/)) {
      setMessage('Please enter a valid Lesotho M-Pesa phone number (+266xxxxxxxx).');
      return false;
    } else if (formData.paymentMethod === 'EcoCash' && !formData.ecocashPhone.match(/^\+266\d{8}$/)) {
      setMessage('Please enter a valid Lesotho EcoCash phone number (+266xxxxxxxx).');
      return false;
    }
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage('');
    
    if (!validatePayment()) return;

    const book = books.find(b => b.id === parseInt(formData.bookId));
    const updatedBooks = books.map(b => 
      b.id === parseInt(formData.bookId) 
        ? { ...b, quantity: b.quantity - parseInt(formData.quantity), sold: (b.sold || 0) + parseInt(formData.quantity) }
        : b
    );
    setBooks(updatedBooks);
    setMessage(`Successfully sold ${formData.quantity} units of ${book.title} for M${(book.price * formData.quantity).toFixed(2)} via ${formData.paymentMethod}!`);
    setFormData({
      bookId: '',
      quantity: '',
      paymentMethod: 'M-Pesa',
      cardNumber: '',
      expiry: '',
      cvv: '',
      mpesaPhone: '',
      ecocashPhone: ''
    });
  };

  return (
    <div className="p-6 bg-gray-900 min-h-screen text-gray-200">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center mb-8">
          <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-3 rounded-xl shadow-md mr-4">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
            </svg>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-white">Process Sale</h2>
            <p className="text-gray-400 mt-1">Record new book sales transactions</p>
          </div>
        </div>

        {message && (
          <div className={`mb-6 p-4 rounded-xl text-center ${message.includes('Successfully') ? 'bg-green-900 text-green-300 border border-green-700' : 'bg-red-900 text-red-300 border border-red-700'} shadow-md`}>
            {message}
          </div>
        )}
        
        <div className="bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-700">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-400 font-medium mb-2">Select Book</label>
              <select
                name="bookId"
                value={formData.bookId}
                onChange={handleInputChange}
                className="w-full bg-gray-700 border border-gray-600 text-gray-200 p-3 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300"
                required
              >
                <option value="">Choose a book</option>
                {books.map(book => (
                  <option key={book.id} value={book.id}>
                    {book.title} (M{book.price.toFixed(2)}, {book.quantity} available)
                    {book.quantity <= 5 && <span className="ml-2 text-red-400 font-semibold">[Low Stock]</span>}
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-gray-400 font-medium mb-2">Quantity to Sell</label>
              <input
                type="number"
                name="quantity"
                value={formData.quantity}
                onChange={handleInputChange}
                placeholder="Quantity"
                className="w-full bg-gray-700 border border-gray-600 text-gray-200 p-3 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300"
                min="1"
                required
              />
            </div>
            
            <div>
              <label className="block text-gray-400 font-medium mb-2">Payment Method</label>
              <select
                name="paymentMethod"
                value={formData.paymentMethod}
                onChange={handleInputChange}
                className="w-full bg-gray-700 border border-gray-600 text-gray-200 p-3 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300"
                required
              >
                <option value="M-Pesa">M-Pesa</option>
                <option value="EcoCash">EcoCash</option>
                <option value="Debit/Credit Card">Debit/Credit Card</option>
              </select>
            </div>
            
            {formData.paymentMethod === 'Debit/Credit Card' && (
              <>
                <div>
                  <label className="block text-gray-400 font-medium mb-2">Card Number</label>
                  <input
                    type="text"
                    name="cardNumber"
                    value={formData.cardNumber}
                    onChange={handleInputChange}
                    placeholder="1234 5678 9012 3456"
                    className="w-full bg-gray-700 border border-gray-600 text-gray-200 p-3 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300"
                    required
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-400 font-medium mb-2">Expiry (MM/YY)</label>
                    <input
                      type="text"
                      name="expiry"
                      value={formData.expiry}
                      onChange={handleInputChange}
                      placeholder="MM/YY"
                      className="w-full bg-gray-700 border border-gray-600 text-gray-200 p-3 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 font-medium mb-2">CVV</label>
                    <input
                      type="text"
                      name="cvv"
                      value={formData.cvv}
                      onChange={handleInputChange}
                      placeholder="123"
                      className="w-full bg-gray-700 border border-gray-600 text-gray-200 p-3 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300"
                      required
                    />
                  </div>
                </div>
              </>
            )}
            
            {formData.paymentMethod === 'M-Pesa' && (
              <div>
                <label className="block text-gray-400 font-medium mb-2">M-Pesa Phone Number</label>
                <input
                  type="text"
                  name="mpesaPhone"
                  value={formData.mpesaPhone}
                  onChange={handleInputChange}
                  placeholder="+26612345678"
                  className="w-full bg-gray-700 border border-gray-600 text-gray-200 p-3 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300"
                  required
                />
              </div>
            )}
            
            {formData.paymentMethod === 'EcoCash' && (
              <div>
                <label className="block text-gray-400 font-medium mb-2">EcoCash Phone Number</label>
                <input
                  type="text"
                  name="ecocashPhone"
                  value={formData.ecocashPhone}
                  onChange={handleInputChange}
                  placeholder="+26612345678"
                  className="w-full bg-gray-700 border border-gray-600 text-gray-200 p-3 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300"
                  required
                />
              </div>
            )}
            
            <div className="flex space-x-4 pt-4">
              <button
                type="submit"
                className="bg-gradient-to-r from-purple-700 to-indigo-700 text-white py-2 px-6 rounded-lg hover:from-purple-600 hover:to-indigo-600 transition-all duration-300 flex items-center shadow-md hover:shadow-lg"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
                Process Sale
              </button>
              <button
                type="button"
                onClick={() => setFormData({
                  bookId: '',
                  quantity: '',
                  paymentMethod: 'M-Pesa',
                  cardNumber: '',
                  expiry: '',
                  cvv: '',
                  mpesaPhone: '',
                  ecocashPhone: ''
                })}
                className="bg-gray-700 text-gray-200 py-2 px-6 rounded-lg hover:bg-gray-600 transition-all duration-300 flex items-center shadow-md hover:shadow-lg"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Sales;