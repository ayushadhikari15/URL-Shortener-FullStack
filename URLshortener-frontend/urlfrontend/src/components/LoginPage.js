import React, { useState } from 'react';
import { Link } from 'react-router-dom'; // useNavigate ki zaroorat nahi hai
import api from '../api'; // api.js file import karein

// 'onLogin' prop ko App.js se receive karein
export default function LoginPage({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  // navigate ki zaroorat nahi, App.js handle karega

  const handleSubmit = async (e) => {
    e.preventDefault(); // Form ko page reload karne se rokein
    setError(null); // Purana error clear karein

    try {
      // Backend /api/auth/login endpoint ko call karein
      const response = await api.post('/api/auth/login', {
        username: username,
        password: password,
      });

      // Response se data (token) nikaalein
      // Humara backend JWT response lautaata hai (token + username humare paas pehle se hai)
      const userData = {
        token: response.data.token, // response.data se token nikaalein
        username: username // username state se le lein
      };

      // App.js ke handleLogin function ko call karein
      onLogin(userData);

    } catch (err) {
      setError('Invalid username or password. Please try again.');
      console.error(err);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Login to Your Account</h2>
      
      {/* Error message dikhayein agar hai toh */}
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
          <span className="block sm:inline">{error}</span>
        </div>
      )}

      {/* Asli form, onSubmit handler ke saath */}
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">
            Username
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500"
            id="username"
            type="text"
            placeholder="Your Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)} // State update karein
            required
          />
        </div>
        <div className="mb-6">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
            Password
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500"
            id="password"
            type="password"
            placeholder="******************"
            value={password}
            onChange={(e) => setPassword(e.target.value)} // State update karein
            required
          />
        </div>
        <div className="flex flex-col items-center justify-center">
          <button
            className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            type="submit"
          >
            Sign In
          </button>
          <p className="text-gray-600 text-sm mt-4">
            Don't have an account?{' '}
            <Link to="/register" className="font-bold text-blue-500 hover:text-blue-700">
              Register here
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
}
