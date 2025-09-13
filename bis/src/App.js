import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import BookForm from './components/BookForm';
import ManageProducts from './components/ManageProducts';
import Sales from './components/Sales';
import Reports from './components/Reports';

function App() {
  const [books, setBooks] = useState(() => {
    const savedBooks = localStorage.getItem('books');
    return savedBooks ? JSON.parse(savedBooks) : [];
  });

  useEffect(() => {
    localStorage.setItem('books', JSON.stringify(books));
  }, [books]);

  return (
    <Router>
      <div className="flex">
        <Sidebar />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Dashboard books={books} />} />
            <Route path="/add" element={<BookForm books={books} setBooks={setBooks} />} />
            <Route path="/edit/:id" element={<BookForm books={books} setBooks={setBooks} isEditing={true} />} />
            <Route path="/manage" element={<ManageProducts books={books} setBooks={setBooks} />} />
            <Route path="/sales" element={<Sales books={books} setBooks={setBooks} />} />
            <Route path="/reports" element={<Reports books={books} />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;