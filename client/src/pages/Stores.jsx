// import React, { useEffect, useState } from 'react';
// import API from '../services/api';
// import { useAuth } from '../context/AuthContext';

// const Stores = () => {
//   const [stores, setStores] = useState([]);
//   const { user } = useAuth();

//   useEffect(() => {
//     const fetchStores = async () => {
//       const res = await API.get('/api/stores');
//       setStores(res.data);
//     };
//     fetchStores();
//   }, []);

//   const handleRate = async (storeId, rating) => {
//     try {
//       await API.post(`/api/stores/${storeId}/rate`, { rating });
//       const updated = await API.get('/api/stores');
//       setStores(updated.data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   return (
//     <div className="max-w-5xl mx-auto mt-10 p-6 bg-white rounded shadow">
//       <h1 className="text-xl font-bold mb-4">All Stores</h1>
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         {stores.map(store => (
//           <div key={store.id} className="p-4 border rounded shadow">
//             <h2 className="text-lg font-semibold">{store.name}</h2>
//             <p className="text-sm text-gray-500">{store.address}</p>
//             <p className="mt-2">Overall Rating: {store.avgRating || 'Not rated yet'}</p>
//             <p>Your Rating: {store.userRating || 'N/A'}</p>
//             <div className="flex gap-1 mt-2">
//               {[1,2,3,4,5].map(n => (
//                 <button
//                   key={n}
//                   onClick={() => handleRate(store.id, n)}
//                   className="bg-gray-200 px-2 rounded hover:bg-blue-400"
//                 >
//                   {n}⭐
//                 </button>
//               ))}
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Stores;


import React, { useEffect, useState } from 'react';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';

const Stores = () => {
  const [stores, setStores] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    const fetchStores = async () => {
      const res = await API.get('/api/stores');
      setStores(res.data);
    };
    fetchStores();
  }, []);

  const handleRate = async (storeId, rating) => {
    try {
      await API.post(`/api/stores/${storeId}/rate`, { rating });
      const updated = await API.get('/api/stores');
      setStores(updated.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-slate-100 to-slate-200 py-10 px-4">
      <div className="max-w-6xl mx-auto bg-white p-8 rounded-lg shadow">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">All Stores</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {stores.map((store) => (
            <div
              key={store.id}
              className="bg-white border rounded-lg shadow-sm p-5 hover:shadow-md transition"
            >
              <h2 className="text-xl font-semibold text-indigo-700 mb-1">{store.name}</h2>
              <p className="text-sm text-gray-500 mb-2">{store.address}</p>

              <div className="text-sm text-gray-700 mb-1">
                <span className="font-medium">Overall Rating:</span>{' '}
                <span className="text-yellow-600 font-semibold">
                  {store.avgRating ? `${store.avgRating.toFixed(1)} ⭐` : 'Not rated yet'}
                </span>
              </div>

              <div className="text-sm text-gray-700 mb-2">
                <span className="font-medium">Your Rating:</span>{' '}
                <span
                  className={`font-semibold ${
                    store.userRating ? 'text-green-600' : 'text-gray-500'
                  }`}
                >
                  {store.userRating || 'N/A'}
                </span>
              </div>

              <div className="flex gap-2 mt-3 flex-wrap">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    onClick={() => handleRate(store.id, n)}
                    className={`px-3 py-1 rounded-full text-sm transition border 
                      ${
                        store.userRating === n
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'bg-gray-100 text-gray-700 hover:bg-blue-100 border-gray-300'
                      }`}
                  >
                    {n} ⭐
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Stores;
