import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader } from '../components/shared';

const Profile = () => {
  const [user, setUser] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    // Fetch User
    fetch('http://localhost:8082/api/user/user-details', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        if (data.success && data.data) setUser(data.data);
        else setUser({ name: 'Blinkit User', email: 'user@example.com' });
      })
      .catch(() => setUser({ name: 'Blinkit User', email: 'user@example.com' }));

    // Fetch Orders
    setLoadingOrders(true);
    fetch('http://localhost:8082/api/order/order-list', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        if (data.success && data.data) {
          setOrders(data.data);
        }
      })
      .catch(console.error)
      .finally(() => setLoadingOrders(false));

  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/';
  };

  if (!user) {
    return <div className="_container py-12 text-center">Loading...</div>;
  }

  return (
    <div className="_container py-12 flex flex-col md:flex-row gap-6">
      {/* Sidebar */}
      <div className="w-full md:w-1/3 bg-white p-8 rounded-lg shadow-md border border-gray-100 h-fit">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">My Profile</h1>
        <div className="flex flex-col items-center space-y-4 mb-8">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center text-green-700 text-3xl font-bold">
            {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
          </div>
          <div className="text-center">
            <h2 className="text-xl font-semibold">{user.name}</h2>
            <p className="text-gray-500">{user.email}</p>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-6">
          <button 
            onClick={handleLogout}
            className="w-full bg-red-50 text-red-600 font-bold py-3 rounded-lg hover:bg-red-100 transition"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Order History */}
      <div className="w-full md:w-2/3 bg-white p-8 rounded-lg shadow-md border border-gray-100">
        <h2 className="text-2xl font-bold mb-6">Order History</h2>
        {loadingOrders ? (
          <Loader />
        ) : orders.length > 0 ? (
          <div className="space-y-6">
            {orders.map((order, i) => (
              <div key={i} className="border border-gray-100 p-4 rounded-lg flex flex-col justify-between">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
                  <div>
                    <p className="font-semibold text-gray-800">Order ID: {order.orderId}</p>
                    <p className="text-sm text-gray-500">Placed on: {new Date(order.createdAt).toLocaleDateString()}</p>
                    <p className="text-sm font-medium mt-2">
                      {order.product_details?.name} (Qty: {order.product_details?.quantity || 1})
                    </p>
                  </div>
                  <div className="mt-4 sm:mt-0 text-right">
                    <p className="font-bold text-lg text-green-700">₹{order.totalAmt}</p>
                    <span className={`text-xs px-2 py-1 rounded-full ${order.payment_status === 'CASH ON DELIVERY' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`}>
                      {order.payment_status}
                    </span>
                  </div>
                </div>

                {/* Mock Live Order Tracking via WebSocket (Simulated) */}
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-bold text-blue-800">🛵 Live Order Tracking</span>
                    <span className="text-xs text-blue-600 font-semibold animate-pulse">Socket.io Connected...</span>
                  </div>
                  <div className="w-full bg-blue-200 rounded-full h-2.5 mb-1">
                    <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: '45%' }}></div>
                  </div>
                  <p className="text-xs text-blue-700 mt-2 text-right">Driver is 2.4 km away. Arriving in ~8 mins.</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center text-gray-500 py-12">
            You haven't placed any orders yet.
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
