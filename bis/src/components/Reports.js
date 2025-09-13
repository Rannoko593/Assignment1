import { useEffect, useMemo } from 'react';
import { Chart, LinearScale, CategoryScale, LineController, LineElement, PointElement } from 'chart.js/auto';

Chart.register(LinearScale, CategoryScale, LineController, LineElement, PointElement);

const Reports = ({ books }) => {
  const booksWithSales = useMemo(() => 
    books.map(book => ({ ...book, sold: book.sold || 0 })), [books]
  );

  const categories = [...new Set(booksWithSales.map(book => book.category))];
  const salesData = useMemo(() => 
    categories.map(category => ({
      category,
      revenue: booksWithSales
        .filter(book => book.category === category)
        .reduce((sum, book) => sum + book.price * book.sold, 0)
    })), [booksWithSales, categories]
  );
  const lowStockCategories = useMemo(() => 
    categories.map(category => 
      booksWithSales.filter(book => book.category === category).some(book => book.quantity <= 5)
    ), [booksWithSales, categories]
  );

  const totalInventoryValue = useMemo(() => 
    booksWithSales.reduce((sum, book) => sum + book.price * book.quantity, 0), [booksWithSales]
  );
  const totalSalesRevenue = useMemo(() => 
    booksWithSales.reduce((sum, book) => sum + book.price * book.sold, 0), [booksWithSales]
  );
  const lowStockBooks = useMemo(() => 
    booksWithSales.filter(book => book.quantity <= 5), [booksWithSales]
  );
  const topSellingBooks = useMemo(() => 
    [...booksWithSales].sort((a, b) => b.sold - a.sold).slice(0, 5), [booksWithSales]
  );

  useEffect(() => {
    const ctx = document.getElementById('salesByCategoryChart').getContext('2d');
    const chart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: categories,
        datasets: [{
          label: 'Revenue by Category (M)',
          data: salesData.map(item => item.revenue),
          borderColor: lowStockCategories.map(isLow => isLow ? '#EF4444' : '#4F46E5'),
          backgroundColor: lowStockCategories.map(isLow => isLow ? 'rgba(239, 68, 68, 0.2)' : 'rgba(79, 70, 229, 0.2)'),
          borderWidth: 2,
          tension: 0.4,
          pointRadius: 5,
          pointHoverRadius: 7,
          fill: true
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: { 
            beginAtZero: true,
            title: { display: true, text: 'Revenue (M)', font: { size: 14, weight: 'bold' }, color: '#4F46E5' }
          },
          x: { title: { display: true, text: 'Category', font: { size: 14, weight: 'bold' }, color: '#4F46E5' } }
        },
        plugins: {
          tooltip: {
            callbacks: {
              label: function(context) {
                const isLow = lowStockCategories[context.dataIndex];
                return `Revenue: M${context.raw.toFixed(2)} ${isLow ? '(Low Stock)' : ''}`;
              }
            }
          }
        }
      }
    });
    return () => chart.destroy();
  }, [salesData, lowStockCategories]);

  const exportToCSV = () => {
    const headers = ['ID', 'Title', 'Author', 'Category', 'Price (M)', 'Quantity', 'Sold', 'Revenue (M)'];
    const rows = booksWithSales.map(book => [
      book.id,
      `"${book.title}"`,
      `"${book.author}"`,
      book.category,
      book.price.toFixed(2),
      book.quantity,
      book.sold,
      (book.price * book.sold).toFixed(2)
    ]);
    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', 'bookstore_report.csv');
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-6 bg-gray-900 text-gray-200 min-h-screen">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div className="flex items-center mb-4 md:mb-0">
            <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-3 rounded-xl shadow-lg mr-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2m6 2v-6m6 6v-8M5 7h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V9a2 2 0 012-2z"></path>
              </svg>
            </div>
            <div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-indigo-300 bg-clip-text text-transparent">Product Reports</h2>
              <p className="text-gray-500 mt-1 text-sm">Comprehensive analytics for your bookstore</p>
            </div>
          </div>
          <button
            onClick={exportToCSV}
            className="bg-gradient-to-r from-purple-700 to-indigo-700 text-white py-3 px-5 rounded-xl hover:bg-gradient-to-r hover:from-purple-800 hover:to-indigo-800 transition-all duration-300 flex items-center shadow-lg hover:shadow-xl"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
            </svg>
            Export to CSV
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-gray-800 p-5 rounded-xl shadow-lg border border-gray-700">
            <div className="flex items-center">
              <div className="bg-purple-800 p-3 rounded-lg mr-4">
                <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-400">Inventory Value</p>
                <p className="text-xl font-bold text-purple-400">M{totalInventoryValue.toFixed(2)}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-800 p-5 rounded-xl shadow-lg border border-gray-700">
            <div className="flex items-center">
              <div className="bg-purple-800 p-3 rounded-lg mr-4">
                <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path>
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-400">Sales Revenue</p>
                <p className="text-xl font-bold text-purple-400">M{totalSalesRevenue.toFixed(2)}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-800 p-5 rounded-xl shadow-lg border border-gray-700">
            <div className="flex items-center">
              <div className="bg-purple-800 p-3 rounded-lg mr-4">
                <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-400">Low Stock Items</p>
                <p className="text-xl font-bold text-purple-400">{lowStockBooks.length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-800 p-5 rounded-xl shadow-lg border border-gray-700">
            <div className="flex items-center">
              <div className="bg-purple-800 p-3 rounded-lg mr-4">
                <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-400">Total Books</p>
                <p className="text-xl font-bold text-purple-400">{books.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Sales Chart */}
        <div className="bg-gray-800 rounded-xl shadow-lg p-6 mb-8 border border-gray-700">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-semibold text-gray-200">Sales by Category</h3>
            <span className="text-sm text-gray-400">
              <span className="inline-block w-3 h-3 bg-purple-400 rounded-full mr-1"></span>
              Revenue
              <span className="inline-block w-3 h-3 bg-red-500 rounded-full ml-4 mr-1"></span>
              Low Stock Category
            </span>
          </div>
          <div className="h-80">
            <canvas id="salesByCategoryChart" className="w-full h-full"></canvas>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Low Stock Report */}
          <div className="bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-700">
            <div className="flex items-center mb-6">
              <div className="bg-purple-800 p-2 rounded-lg mr-3">
                <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-200">Low Stock Report</h3>
              {lowStockBooks.length > 0 && (
                <span className="ml-3 bg-purple-800 text-purple-400 text-xs font-medium px-2.5 py-0.5 rounded-full">
                  {lowStockBooks.length} items
                </span>
              )}
            </div>
            
            {lowStockBooks.length === 0 ? (
              <div className="text-center py-8">
                <svg className="w-16 h-16 text-gray-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
                <p className="text-gray-400">All items are well stocked</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-left text-sm text-gray-500 border-b border-gray-700">
                      <th className="pb-3 font-medium">Title</th>
                      <th className="pb-3 font-medium">Category</th>
                      <th className="pb-3 font-medium">Quantity</th>
                    </tr>
                  </thead>
                  <tbody>
                    {lowStockBooks.map(book => (
                      <tr key={book.id} className="border-b border-gray-700 last:border-0 hover:bg-gray-700">
                        <td className="py-3 font-medium text-gray-200">{book.title}</td>
                        <td className="py-3">
                          <span className="bg-purple-800 text-purple-400 text-xs font-medium px-2.5 py-0.5 rounded-full">
                            {book.category}
                          </span>
                        </td>
                        <td className="py-3">
                          <span className="bg-purple-800 text-purple-400 px-2.5 py-1 rounded-full text-sm font-medium">
                            {book.quantity} left
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Top Selling Books */}
          <div className="bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-700">
            <div className="flex items-center mb-6">
              <div className="bg-purple-800 p-2 rounded-lg mr-3">
                <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-200">Top Selling Books</h3>
            </div>
            
            {topSellingBooks.length === 0 ? (
              <div className="text-center py-8">
                <svg className="w-16 h-16 text-gray-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <p className="text-gray-400">No sales recorded yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {topSellingBooks.map((book, index) => (
                  <div key={book.id} className="flex items-center p-3 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors">
                    <div className="flex-shrink-0 w-8 h-8 bg-purple-800 rounded-full flex items-center justify-center mr-3">
                      <span className="text-purple-400 font-bold text-sm">#{index + 1}</span>
                    </div>
                    <div className="flex-grow">
                      <h4 className="font-medium text-gray-200">{book.title}</h4>
                      <p className="text-sm text-gray-400">{book.author}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-200">{book.sold} sold</p>
                      <p className="text-sm text-purple-400">M{(book.price * book.sold).toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;