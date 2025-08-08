

import React, { useEffect, useState } from 'react';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';

const Users = () => {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);

  useEffect(() => {
    if (user?.role !== 'admin') return;

    const fetchUsers = async () => {
      const res = await API.get('/api/admin/users');
      setUsers(res.data);
    };
    fetchUsers();
  }, [user]);

  const roleColors = {
    admin: 'bg-red-100 text-red-700',
    'store-owner': 'bg-green-100 text-green-700',
    user: 'bg-blue-100 text-blue-700',
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 py-10 px-4">
      <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">All Users</h1>

        <div className="overflow-x-auto rounded-lg">
          <table className="min-w-full table-auto border-collapse overflow-hidden rounded-lg shadow-sm">
            <thead className="bg-gray-50 sticky top-0">
              <tr>
                <th className="text-left px-4 py-3 text-sm font-semibold text-gray-600 border-b">Name</th>
                <th className="text-left px-4 py-3 text-sm font-semibold text-gray-600 border-b">Email</th>
                <th className="text-left px-4 py-3 text-sm font-semibold text-gray-600 border-b">Address</th>
                <th className="text-left px-4 py-3 text-sm font-semibold text-gray-600 border-b">Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-gray-50 transition">
                  <td className="px-4 py-3 text-sm text-gray-800">{u.name}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{u.email}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{u.address}</td>
                  <td className="px-4 py-3 text-sm">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        roleColors[u.role] || 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {u.role}
                    </span>
                  </td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center text-sm text-gray-500 py-4">
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Users;
