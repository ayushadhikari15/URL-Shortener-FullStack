import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate, Navigate } from 'react-router-dom';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import DashboardPage from './components/DashboardPage';

function App() {
  const [user, setUser] = useState(null); // 'token' ki jagah poora 'user' object store karenge
  const navigate = useNavigate();

  // Jab app load ho, toh check karo ki token pehle se hai ya nahi
  useEffect(() => {
    const token = localStorage.getItem('token');
    const username = localStorage.getItem('username');
    if (token && username) {
      setUser({ username: username, token: token });
    }
  }, []);

  // Login handler
  const handleLogin = (userData) => {
    localStorage.setItem('token', userData.token);
    localStorage.setItem('username', userData.username);
    setUser(userData);
    navigate('/'); // Login ke baad Dashboard par bhej do
  };

  // Logout handler
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    setUser(null);
    navigate('/login'); // Logout ke baad login page par bhej do
  };

  return (
    <div className="min-h-screen bg-gray-100">
      
      {/* Navigation Bar (Updated) */}
      <nav className="bg-white shadow-md">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-between">
            <div className="flex space-x-7">
              <div>
                <Link to="/" className="flex items-center py-4 px-2">
                  <span className="font-semibold text-gray-700 text-lg">URL Shortener</span>
                </Link>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              {/* Agar user logged in hai, toh 'Logout' dikhao */}
              {user ? (
                <>
                  <span className="text-gray-700">Welcome, {user.username}!</span>
                  <button
                    onClick={handleLogout}
                    className="py-2 px-3 bg-red-500 text-white rounded hover:bg-red-600 transition duration-300"
                  >
                    Logout
                  </button>
                </>
              ) : (
                // Agar logged out hai, toh 'Login' aur 'Register' dikhao
                <>
                  <Link to="/login" className="py-2 px-3 bg-blue-500 text-white rounded hover:bg-blue-600 transition duration-300">Login</Link>
                  <Link to="/register" className="py-2 px-3 bg-green-500 text-white rounded hover:bg-green-600 transition duration-300">Register</Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Page Content Yahan Load Hoga */}
      <div className="py-10">
        <Routes>
          {/* Agar user pehle se logged in hai, toh /login par jaane se roko aur dashboard par bhej do */}
          <Route 
            path="/login" 
            element={user ? <Navigate to="/" /> : <LoginPage onLogin={handleLogin} />} 
          />
          <Route 
            path="/register" 
            element={user ? <Navigate to="/" /> : <RegisterPage />} 
          />
          
          {/* Dashboard ko protect karo: Agar user nahi hai, toh login par bhej do */}
          <Route 
            path="/" 
            element={user ? <DashboardPage user={user} /> : <Navigate to="/login" />} 
          />
        </Routes>
      </div>

    </div>
  );
}

export default App;

