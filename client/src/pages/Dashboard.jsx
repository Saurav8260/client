// import React, { useEffect, useState } from 'react';
// import { useAuth } from '../context/AuthContext';
// import API from '../services/api';
// import { useNavigate } from 'react-router-dom';

// const Dashboard = () => {
//   const { user, logout } = useAuth();
//   const [stats, setStats] = useState({});
//   const navigate = useNavigate();

//   useEffect(() => {
//     if (!user) return;

//     const fetchStats = async () => {
//       try {
//         const res = await API.get('/api/admin/dashboard');
//         setStats(res.data);
//       } catch (err) {
//         console.error(err);
//       }
//     };

//     if (user.role === 'admin') fetchStats();
//   }, [user]);

//   if (!user) return null;

//   const renderAdminStats = () => (
//     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//       <div className="bg-blue-100 p-4 rounded shadow">Users: {stats.totalUsers}</div>
//       <div className="bg-green-100 p-4 rounded shadow">Stores: {stats.totalStores}</div>
//       <div className="bg-yellow-100 p-4 rounded shadow">Ratings: {stats.totalRatings}</div>
//     </div>
//   );

//   const renderStoreOwner = () => (
//     <div>
//       <h2 className="text-xl font-bold mb-4">My Store Ratings</h2>
//       <ul className="space-y-2">
//         {stats?.ratings?.map((r) => (
//           <li key={r.id} className="p-3 bg-gray-100 rounded">
//             <strong>{r.userName}</strong>: {r.rating} ⭐
//           </li>
//         ))}
//       </ul>
//       <p className="mt-4 font-semibold">Average Rating: {stats.avgRating}</p>
//     </div>
//   );

//   return (
//     <div className="max-w-4xl mx-auto mt-10 p-6 bg-white rounded shadow">
//       <div className="flex justify-between items-center mb-4">
//         <h1 className="text-2xl font-semibold">Dashboard ({user.role})</h1>
//         <button className="btn-primary" onClick={() => {
//           logout();
//           navigate('/');
//         }}>Logout</button>
//       </div>

//       {user.role === 'admin' && renderAdminStats()}
//       {user.role === 'store-owner' && renderStoreOwner()}
//       {user.role === 'user' && (
//         <p>Welcome, {user.name}! Use the Stores tab to rate businesses.</p>
//       )}
//     </div>
//   );
// };

// export default Dashboard;

import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';
import { useNavigate } from 'react-router-dom';
import { User, Store, Star } from 'lucide-react'; // optional icons via lucide-react (install it if not already)

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [stats, setStats] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) return;

    const fetchStats = async () => {
      try {
        const res = await API.get('/api/admin/dashboard');
        setStats(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    if (user.role === 'admin') fetchStats();
    if (user.role === 'store-owner') fetchStoreRatings();
  }, [user]);

  const fetchStoreRatings = async () => {
    try {
      const res = await API.get('/api/store/ratings');
      setStats(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  if (!user) return null;

  const renderAdminStats = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6">
      <div className="bg-white border rounded-lg shadow p-5 flex items-center gap-4">
        <User className="text-blue-500 w-6 h-6" />
        <div>
          <p className="text-sm text-gray-500">Total Users</p>
          <h3 className="text-xl font-semibold text-blue-700">{stats.totalUsers}</h3>
        </div>
      </div>
      <div className="bg-white border rounded-lg shadow p-5 flex items-center gap-4">
        <Store className="text-green-500 w-6 h-6" />
        <div>
          <p className="text-sm text-gray-500">Total Stores</p>
          <h3 className="text-xl font-semibold text-green-700">{stats.totalStores}</h3>
        </div>
      </div>
      <div className="bg-white border rounded-lg shadow p-5 flex items-center gap-4">
        <Star className="text-yellow-500 w-6 h-6" />
        <div>
          <p className="text-sm text-gray-500">Total Ratings</p>
          <h3 className="text-xl font-semibold text-yellow-600">{stats.totalRatings}</h3>
        </div>
      </div>
    </div>
  );

  const renderStoreOwner = () => (
    <div className="mt-6">
      <h2 className="text-xl font-semibold mb-4 text-indigo-700">My Store Ratings</h2>
      <ul className="space-y-3">
        {stats?.ratings?.map((r) => (
          <li key={r.id} className="bg-gray-100 border rounded p-4">
            <p className="text-sm">
              <span className="font-semibold text-gray-700">{r.userName}</span>: {r.rating} ⭐
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-md font-medium text-gray-800">
        Average Rating: <span className="text-indigo-600 font-bold">{stats.avgRating}</span>
      </p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-r from-slate-100 to-slate-200 py-10 px-4">
      <div className="max-w-5xl mx-auto bg-white p-8 rounded-lg shadow">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Dashboard ({user.role})</h1>
          <button
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
            onClick={() => {
              logout();
              navigate('/');
            }}
          >
            Logout
          </button>
        </div>

        {user.role === 'admin' && renderAdminStats()}
        {user.role === 'store-owner' && renderStoreOwner()}
        {user.role === 'user' && (
          <div className="mt-4 text-gray-700 text-lg">
            Welcome, <span className="font-semibold">{user.name}</span>! Use the{' '}
            <span className="text-indigo-600 font-medium">Stores</span> tab to rate businesses.
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
