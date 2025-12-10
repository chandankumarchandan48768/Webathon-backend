import { useState } from 'react';
import Feed from './components/Feed';
import SchemesSidebar from './components/SchemesSidebar';
import './index.css';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));

  const login = async () => {
    try {
      const res = await fetch('http://localhost:4000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ 
          email: 'test@example.com', 
          password: 'password123' 
        }) // Use your test user
      });
      const data = await res.json();
      if (data.token) {
        localStorage.setItem('token', data.token);
        setToken(data.token);
      }
    } catch (err) {
      alert('Login failed - check backend');
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      <header className="bg-green-600 text-white p-6 shadow-lg">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold mb-1">🌾 AgriSakhi</h1>
            <p className="text-green-100">Success Stories & Government Schemes</p>
          </div>
          <div className="flex gap-3">
            {!token ? (
              <button 
                onClick={login}
                className="bg-white text-green-600 px-6 py-3 rounded-full font-bold hover:bg-gray-100 shadow-lg transition-all"
              >
                🔐 Login
              </button>
            ) : (
              <>
                <span className="text-green-100 font-medium">✅ Logged In</span>
                <button 
                  onClick={logout}
                  className="bg-red-500 text-white px-4 py-2 rounded-full hover:bg-red-600"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </header>
      
      <div className="max-w-6xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Feed />
        </div>
        <SchemesSidebar />
      </div>
    </div>
  );
}

export default App;
