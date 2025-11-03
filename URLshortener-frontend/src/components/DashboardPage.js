import React, { useState, useEffect } from 'react';
import api from '../api'; // api.js ko import karein (authentication ke liye)

// App.js se 'user' prop receive karein
export default function DashboardPage({ user }) {
  const [originalUrl, setOriginalUrl] = useState('');
  const [myUrls, setMyUrls] = useState([]); // User ke URLs ki list
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copiedUrl, setCopiedUrl] = useState(null); // Copy button state ke liye

  // Jab page load ho, user ke purane URLs fetch karein
  useEffect(() => {
    const fetchUserUrls = async () => {
      try {
        setLoading(true);
        // Backend /api/urls/myurls endpoint ko call karein
        const response = await api.get('/api/urls/myurls');
        setMyUrls(response.data); // List ko state mein save karein
        setLoading(false);
      } catch (err) {
        setError('Could not fetch your URLs. Please try refreshing.');
        console.error(err);
        setLoading(false);
      }
    };

    fetchUserUrls();
  }, []); // [] ka matlab yeh effect sirf ek baar page load par chalega

  // Form submit handler (naya URL shorten karne ke liye)
  const handleShortenSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setCopiedUrl(null);

    try {
      // Backend /api/urls/shorten endpoint ko call karein
      const response = await api.post('/api/urls/shorten', {
        originalUrl: originalUrl,
      });
      
      // Naye URL ko list mein sabse upar add kar dein
      setMyUrls([response.data, ...myUrls]);
      setOriginalUrl(''); // Input field clear kar dein

    } catch (err) {
      setError('Failed to shorten URL. Please enter a valid URL (e.g., https://example.com)');
      console.error(err);
    }
  };

  // Short URL ko clipboard par copy karne ka function
  const handleCopy = (shortUrl) => {
    // navigator.clipboard.writeText(`http://localhost:8080/${shortUrl}`); // Yeh iframe mein shayad kaam na kare
    
    // Fallback for older browsers / iframe restrictions
    const tempInput = document.createElement('textarea');
    tempInput.value = `http://localhost:8080/${shortUrl}`; // Domain ko backend domain se match karein
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);

    setCopiedUrl(shortUrl); // State update karein taaki "Copied!" dikhe
    setTimeout(() => setCopiedUrl(null), 2000); // 2 second baad reset karein
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Shorten URL Form */}
      <div className="bg-white p-6 md:p-8 rounded-lg shadow-lg mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Shorten a new URL</h2>

        {/* Error message agar shorten fail ho */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
            <span className="block sm:inline">{error}</span>
          </div>
        )}

        <form onSubmit={handleShortenSubmit} className="flex flex-col md:flex-row gap-4">
          <input
            className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 flex-grow"
            id="originalUrl"
            type="url" // type="url" browser validation add kar deta hai
            placeholder="Enter your loooooong URL here (e.g., https://...)"
            value={originalUrl}
            onChange={(e) => setOriginalUrl(e.target.value)}
            required
          />
          <button
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded focus:outline-none focus:shadow-outline w-full md:w-auto"
            type="submit"
          >
            Shorten
          </button>
        </form>
      </div>

      {/* User ke URLs ki List */}
      <div className="bg-white p-6 md:p-8 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">My URLs</h2>
        
        {loading && <p className="text-gray-600">Loading your URLs...</p>}
        
        {!loading && myUrls.length === 0 && (
          <p className="text-gray-600">You haven't shortened any URLs yet. Try adding one above!</p>
        )}

        {!loading && myUrls.length > 0 && (
          <div className="space-y-4">
            {myUrls.map((url) => (
              <div key={url.id} className="border border-gray-200 p-4 rounded-lg flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="flex-grow overflow-hidden w-full">
                  <p 
                    className="text-gray-500 text-sm truncate" 
                    title={url.originalUrl}
                  >
                    {url.originalUrl}
                  </p>
                  <a
                    href={`http://localhost:8080/${url.shortUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 font-bold text-lg hover:underline"
                  >
                    http://localhost:8080/{url.shortUrl}
                  </a>
                </div>
                <div className="flex items-center gap-4 w-full md:w-auto">
                  <span className="text-gray-600 font-medium">Clicks: {url.clickCount}</span>
                  <button
                    onClick={() => handleCopy(url.shortUrl)}
                    className={`font-bold py-2 px-4 rounded w-full md:w-28 ${
                      copiedUrl === url.shortUrl
                        ? 'bg-green-500 text-white'
                        : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
                    }`}
                  >
                    {copiedUrl === url.shortUrl ? 'Copied!' : 'Copy'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
