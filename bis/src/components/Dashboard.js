import { useEffect, useMemo } from 'react';
import { Chart, LinearScale, CategoryScale, BarController, BarElement } from 'chart.js/auto';

Chart.register(LinearScale, CategoryScale, BarController, BarElement);

const Dashboard = ({ books }) => {
  const categories = [...new Set(books.map(book => book.category))];

  const data = useMemo(
    () =>
      categories.map(category => ({
        category,
        quantity: books
          .filter(book => book.category === category)
          .reduce((sum, book) => sum + book.quantity, 0),
      })),
    [books, categories]
  );

  const lowStockCategories = useMemo(
    () =>
      categories.map(category =>
        books.filter(book => book.category === category).some(book => book.quantity <= 5)
      ),
    [books, categories]
  );

  // Calculate summary statistics
  const summaryStats = useMemo(() => {
    const totalBooks = books.length;
    const totalValue = books.reduce((sum, book) => sum + (book.price * book.quantity), 0);
    const lowStockCount = books.filter(book => book.quantity <= 5).length;
    const outOfStockCount = books.filter(book => book.quantity === 0).length;
    
    return {
      totalBooks,
      totalValue,
      lowStockCount,
      outOfStockCount
    };
  }, [books]);

  useEffect(() => {
    const ctx = document.getElementById('stockChart').getContext('2d');
    const chart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: data.map(item => item.category),
        datasets: [
          {
            label: 'Stock by Category',
            data: data.map(item => item.quantity),
            backgroundColor: lowStockCategories.map(isLow =>
              isLow ? 'rgba(239, 68, 68, 0.7)' : 'rgba(139, 92, 246, 0.7)'
            ),
            borderColor: lowStockCategories.map(isLow =>
              isLow ? 'rgba(239, 68, 68, 1)' : 'rgba(139, 92, 246, 1)'
            ),
            borderWidth: 1,
            borderRadius: 6,
            hoverBackgroundColor: lowStockCategories.map(isLow =>
              isLow ? 'rgba(239, 68, 68, 0.9)' : 'rgba(139, 92, 246, 0.9)'
            ),
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: { 
            beginAtZero: true,
            grid: {
              color: 'rgba(255, 255, 255, 0.05)'
            },
            ticks: {
              color: 'rgba(156, 163, 175, 0.8)',
              font: {
                size: 12
              }
            }
          },
          x: {
            grid: {
              display: false
            },
            ticks: {
              color: 'rgba(156, 163, 175, 0.8)',
              font: {
                size: 12
              }
            }
          }
        },
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            backgroundColor: 'rgba(31, 41, 55, 0.95)',
            titleColor: '#e5e7eb',
            bodyColor: '#d1d5db',
            borderColor: 'rgba(75, 85, 99, 1)',
            borderWidth: 1,
            padding: 12,
            boxPadding: 6,
            usePointStyle: true,
            callbacks: {
              label: function (context) {
                const isLow = lowStockCategories[context.dataIndex];
                return `${context.dataset.label}: ${context.raw} ${isLow ? '(Low Stock)' : ''}`;
              },
              title: function(context) {
                return context[0].label;
              }
            },
          },
        },
      },
    });
    return () => chart.destroy();
  }, [data, lowStockCategories]);

  return (
    <div className="p-6 bg-gradient-to-br from-gray-900 to-gray-800 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div className="flex items-center mb-4 md:mb-0">
            <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-3 rounded-xl shadow-md mr-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
              </svg>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-white">Dashboard</h2>
              <p className="text-gray-400 mt-1">Overview of your bookstore inventory</p>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-gray-800 p-5 rounded-xl shadow-md border border-gray-700">
            <div className="flex items-center">
              <div className="bg-blue-900 p-3 rounded-lg mr-4">
                <svg className="w-6 h-6 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-400">Total Books</p>
                <p className="text-xl font-bold text-blue-300">{summaryStats.totalBooks}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-800 p-5 rounded-xl shadow-md border border-gray-700">
            <div className="flex items-center">
              <div className="bg-green-900 p-3 rounded-lg mr-4">
                <svg className="w-6 h-6 text-green-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-400">Inventory Value</p>
                <p className="text-xl font-bold text-green-300">M{summaryStats.totalValue.toFixed(2)}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-800 p-5 rounded-xl shadow-md border border-gray-700">
            <div className="flex items-center">
              <div className="bg-yellow-900 p-3 rounded-lg mr-4">
                <svg className="w-6 h-6 text-yellow-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-400">Low Stock</p>
                <p className="text-xl font-bold text-yellow-300">{summaryStats.lowStockCount}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-800 p-5 rounded-xl shadow-md border border-gray-700">
            <div className="flex items-center">
              <div className="bg-red-900 p-3 rounded-lg mr-4">
                <svg className="w-6 h-6 text-red-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-400">Out of Stock</p>
                <p className="text-xl font-bold text-red-300">{summaryStats.outOfStockCount}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stock Overview Chart */}
        <div className="bg-gray-800 rounded-xl shadow-lg p-6 mb-8 border border-gray-700">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-semibold text-white">Stock by Category</h3>
            <span className="text-sm text-gray-400">
              <span className="inline-block w-3 h-3 bg-purple-500 rounded-full mr-1"></span>
              Normal Stock
              <span className="inline-block w-3 h-3 bg-red-500 rounded-full ml-4 mr-1"></span>
              Low Stock
            </span>
          </div>
          <div className="h-80">
            <canvas id="stockChart" className="w-full h-full"></canvas>
          </div>
        </div>

        {/* Stock Levels Table */}
        <div className="bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-700">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-white">Inventory Details</h3>
            <span className="text-sm text-gray-400">{books.length} books in inventory</span>
          </div>
          
          {books.length === 0 ? (
            <div className="text-center py-12">
              <svg className="w-16 h-16 text-gray-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
              </svg>
              <p className="text-gray-400">No books in inventory</p>
              <p className="text-sm text-gray-500 mt-2">Add books to see them listed here</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left text-sm text-gray-400 border-b border-gray-700">
                    <th className="pb-3 font-medium">Title</th>
                    <th className="pb-3 font-medium">Author</th>
                    <th className="pb-3 font-medium">Category</th>
                    <th className="pb-3 font-medium">Price</th>
                    <th className="pb-3 font-medium">Quantity</th>
                  </tr>
                </thead>
                <tbody>
                  {books.map(book => (
                    <tr key={book.id} className="border-b border-gray-700 last:border-0 hover:bg-gray-750">
                      <td className="py-3 font-medium text-white">{book.title}</td>
                      <td className="py-3 text-gray-300">{book.author}</td>
                      <td className="py-3">
                        <span className="bg-purple-900 text-purple-300 text-xs font-medium px-2.5 py-0.5 rounded-full">
                          {book.category}
                        </span>
                      </td>
                      <td className="py-3 font-medium text-white">M{book.price.toFixed(2)}</td>
                      <td className="py-3">
                        {book.quantity <= 5 ? (
                          <span className="bg-red-900 text-red-300 px-2.5 py-1 rounded-full text-sm font-medium">
                            {book.quantity} {book.quantity === 0 ? 'Out of Stock' : 'Low Stock'}
                          </span>
                        ) : (
                          <span className="bg-green-900 text-green-300 px-2.5 py-1 rounded-full text-sm font-medium">
                            {book.quantity} in stock
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;