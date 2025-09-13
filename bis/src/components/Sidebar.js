import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const location = useLocation();
  const sidebarRef = useRef(null);

  // Check if a link is active
  const isActiveLink = (path) => {
    return location.pathname === path;
  };

  // Adjust sidebar height to match dashboard content
  useEffect(() => {
    const adjustSidebarHeight = () => {
      const dashboardContent = document.getElementById('dashboard-content');
      const sidebar = sidebarRef.current;

      if (dashboardContent && sidebar) {
        // Get the height of the dashboard content
        const contentHeight = dashboardContent.offsetHeight;
        // Set the sidebar height to match the content height
        sidebar.style.height = `${contentHeight}px`;
      }
    };

    // Run initially and on window resize
    adjustSidebarHeight();
    window.addEventListener('resize', adjustSidebarHeight);

    // Use ResizeObserver to detect changes in dashboard content size
    const dashboardContent = document.getElementById('dashboard-content');
    if (dashboardContent) {
      const observer = new ResizeObserver(adjustSidebarHeight);
      observer.observe(dashboardContent);
      return () => observer.disconnect();
    }

    // Cleanup event listener
    return () => window.removeEventListener('resize', adjustSidebarHeight);
  }, []);

  return (
    <div
      ref={sidebarRef}
      className="w-72 bg-gray-900 text-gray-200 min-h-screen p-5 flex flex-col shadow-xl"
    >
      {/* Logo Section */}
      <div className="mb-10 pt-4 px-3">
        <div className="flex items-center space-x-3">
          <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-2 rounded-lg">
            <svg
              className="w-7 h-7 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
              ></path>
            </svg>
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-indigo-300 bg-clip-text text-transparent">
            BookVault
          </h1>
        </div>
        <p className="text-xs text-gray-500 mt-2 ml-1">Inventory Management System</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1">
        <div className="mb-4 px-3">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
            Navigation
          </p>
        </div>
        <ul className="space-y-2">
          <li>
            <Link
              to="/"
              className={`flex items-center p-3 rounded-xl transition-all duration-200 group ${
                isActiveLink('/')
                  ? 'bg-gradient-to-r from-purple-700 to-indigo-700 text-white shadow-lg'
                  : 'hover:bg-gray-800 text-gray-400 hover:text-gray-200'
              }`}
            >
              <div
                className={`p-2 rounded-lg mr-3 ${
                  isActiveLink('/') ? 'bg-purple-800' : 'bg-gray-800 group-hover:bg-gray-700'
                }`}
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  ></path>
                </svg>
              </div>
              <span className="font-medium">Dashboard</span>
              {isActiveLink('/') && (
                <div className="ml-auto w-2 h-2 bg-purple-400 rounded-full"></div>
              )}
            </Link>
          </li>
          <li>
            <Link
              to="/add"
              className={`flex items-center p-3 rounded-xl transition-all duration-200 group ${
                isActiveLink('/add')
                  ? 'bg-gradient-to-r from-purple-700 to-indigo-700 text-white shadow-lg'
                  : 'hover:bg-gray-800 text-gray-400 hover:text-gray-200'
              }`}
            >
              <div
                className={`p-2 rounded-lg mr-3 ${
                  isActiveLink('/add') ? 'bg-purple-800' : 'bg-gray-800 group-hover:bg-gray-700'
                }`}
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 4v16m8-8H4"
                  ></path>
                </svg>
              </div>
              <span className="font-medium">Add Product</span>
              {isActiveLink('/add') && (
                <div className="ml-auto w-2 h-2 bg-purple-400 rounded-full"></div>
              )}
            </Link>
          </li>
          <li>
            <Link
              to="/manage"
              className={`flex items-center p-3 rounded-xl transition-all duration-200 group ${
                isActiveLink('/manage')
                  ? 'bg-gradient-to-r from-purple-700 to-indigo-700 text-white shadow-lg'
                  : 'hover:bg-gray-800 text-gray-400 hover:text-gray-200'
              }`}
            >
              <div
                className={`p-2 rounded-lg mr-3 ${
                  isActiveLink('/manage') ? 'bg-purple-800' : 'bg-gray-800 group-hover:bg-gray-700'
                }`}
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  ></path>
                </svg>
              </div>
              <span className="font-medium">Manage Products</span>
              {isActiveLink('/manage') && (
                <div className="ml-auto w-2 h-2 bg-purple-400 rounded-full"></div>
              )}
            </Link>
          </li>
          <li>
            <Link
              to="/sales"
              className={`flex items-center p-3 rounded-xl transition-all duration-200 group ${
                isActiveLink('/sales')
                  ? 'bg-gradient-to-r from-purple-700 to-indigo-700 text-white shadow-lg'
                  : 'hover:bg-gray-800 text-gray-400 hover:text-gray-200'
              }`}
            >
              <div
                className={`p-2 rounded-lg mr-3 ${
                  isActiveLink('/sales') ? 'bg-purple-800' : 'bg-gray-800 group-hover:bg-gray-700'
                }`}
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  ></path>
                </svg>
              </div>
              <span className="font-medium">Sales</span>
              {isActiveLink('/sales') && (
                <div className="ml-auto w-2 h-2 bg-purple-400 rounded-full"></div>
              )}
            </Link>
          </li>
          <li>
            <Link
              to="/reports"
              className={`flex items-center p-3 rounded-xl transition-all duration-200 group ${
                isActiveLink('/reports')
                  ? 'bg-gradient-to-r from-purple-700 to-indigo-700 text-white shadow-lg'
                  : 'hover:bg-gray-800 text-gray-400 hover:text-gray-200'
              }`}
            >
              <div
                className={`p-2 rounded-lg mr-3 ${
                  isActiveLink('/reports') ? 'bg-purple-800' : 'bg-gray-800 group-hover:bg-gray-700'
                }`}
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 17v-2m6 2v-6m6 6v-8M5 7h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V9a2 2 0 012-2z"
                  ></path>
                </svg>
              </div>
              <span className="font-medium">Reports</span>
              {isActiveLink('/reports') && (
                <div className="ml-auto w-2 h-2 bg-purple-400 rounded-full"></div>
              )}
            </Link>
          </li>
        </ul>
      </nav>

      {/* Footer Section */}
      <div className="pt-6 mt-auto border-t border-gray-800">
        <div className="px-3 py-4 bg-gray-800 rounded-xl">
          <div className="flex items-center">
            <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-2 rounded-lg">
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                ></path>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                ></path>
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-200">Admin Panel</p>
              <p className="text-xs text-gray-500">v2.1.0</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;