import { useState, useEffect } from 'react';

const API_BASE = 'http://localhost:4000/api';

export default function Dashboard({ user: propUser, logout: propLogout }) {
  const [user, setUser] = useState(propUser);
  const [services, setServices] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    console.log('🔍 Dashboard mounted, user:', propUser);
    
    const token = localStorage.getItem('token');
    console.log('🔍 Token exists:', !!token);
    
    if (!token) {
      console.log('❌ No token, staying on dashboard');
      return;
    }

    // Test services API
    fetch(`${API_BASE}/services`, {
      headers: { 'Authorization': `Bearer ${token}` }
    })
    .then(res => {
      console.log('✅ API Response Status:', res.status);
      return res.json();
    })
    .then(data => {
      console.log('✅ API Data:', data);
      setServices(Array.isArray(data) ? data : []);
    })
    .catch(err => {
      console.error('❌ API Error:', err);
      setError('API failed: ' + err.message);
    });
  }, []);

  const handleLogout = () => {
    console.log('🔐 Logging out...');
    localStorage.clear();
    if (propLogout) propLogout();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* DEBUG HEADER */}
        <div className="bg-yellow-100 border-2 border-yellow-400 rounded-2xl p-6">
          <h1 className="text-3xl font-bold text-yellow-800 mb-4">🔍 DEBUG MODE</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div><strong>User:</strong> {JSON.stringify(user)}</div>
            <div><strong>Services:</strong> {services.length}</div>
            <div><strong>Error:</strong> {error || 'None'}</div>
            <div><strong>Token:</strong> {localStorage.getItem('token') ? '✅ YES' : '❌ NO'}</div>
          </div>
          <button 
            onClick={handleLogout}
            className="mt-4 bg-red-500 text-white px-6 py-2 rounded-xl font-bold"
          >
            🚪 Logout (Safe)
          </button>
        </div>

        {/* SIMPLE SERVICES LIST */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-8">
            📦 Services ({services.length})
          </h2>
          
          {services.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-6 text-gray-400">🚛</div>
              <p className="text-2xl text-gray-600 mb-4">
                {error || 'No services or API issue'}
              </p>
              <p className="text-lg text-gray-500">
                Check Console (F12) for detailed logs
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map(service => (
                <div key={service._id} className="border rounded-2xl p-6 hover:shadow-xl">
                  <h3 className="font-bold text-xl mb-2">{service.title}</h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <div className="text-2xl font-bold text-green-600 mb-4">₹{service.price}</div>
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                    {service.provider?.name}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* MANUAL REFRESH BUTTON */}
        <div className="text-center">
          <button 
            onClick={() => window.location.reload()}
            className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-2xl font-bold shadow-lg"
          >
            🔄 Refresh Page
          </button>
        </div>
      </div>
    </div>
  );
}
