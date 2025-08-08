// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import API from '../services/api';

// const Signup = () => {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({
//     name: '',
//     email: '',
//     address: '',
//     password: '',
//   });
//   const [error, setError] = useState('');

//   const validate = () => {
//     const { name, email, password, address } = form;
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     const passRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,16}$/;

//     if (name.length < 20 || name.length > 60) return 'Name must be 20–60 chars';
//     if (address.length > 400) return 'Address too long';
//     if (!emailRegex.test(email)) return 'Invalid email';
//     if (!passRegex.test(password)) return 'Weak password';
//     return null;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const err = validate();
//     if (err) return setError(err);

//     try {
//       await API.post('/api/auth/signup', form);
//       navigate('/');
//     } catch (err) {
//       setError(err.response?.data?.message || 'Signup failed');
//     }
//   };

//   return (
//     <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
//       <h2 className="text-2xl font-semibold mb-4">Sign Up</h2>
//       {error && <p className="text-red-500 mb-2">{error}</p>}
//       <form onSubmit={handleSubmit} className="flex flex-col gap-4">
//         <input type="text" placeholder="Name" value={form.name}
//           onChange={(e) => setForm({ ...form, name: e.target.value })}
//           className="input" required />
//         <input type="email" placeholder="Email" value={form.email}
//           onChange={(e) => setForm({ ...form, email: e.target.value })}
//           className="input" required />
//         <input type="text" placeholder="Address" value={form.address}
//           onChange={(e) => setForm({ ...form, address: e.target.value })}
//           className="input" required />
//         <input type="password" placeholder="Password" value={form.password}
//           onChange={(e) => setForm({ ...form, password: e.target.value })}
//           className="input" required />
//         <button type="submit" className="btn-primary">Register</button>
//       </form>
//     </div>
//   );
// };

// export default Signup;


import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';

const Signup = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    address: '',
    password: '',
  });
  const [error, setError] = useState('');

  const validate = () => {
    const { name, email, password, address } = form;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,16}$/;

    if (name.length < 3 || name.length > 60) return 'Name must be 3–60 characters';
    if (address.length > 400) return 'Address too long';
    if (!emailRegex.test(email)) return 'Invalid email format';
    if (!passRegex.test(password)) return 'Password must be 8–16 chars, 1 uppercase, 1 special char';
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const err = validate();
    if (err) return setError(err);

    try {
      await API.post('/api/auth/signup', form);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-100 to-indigo-200 px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-lg">
        <h2 className="text-3xl font-bold text-center text-indigo-700 mb-6">Create an Account</h2>

        {error && (
          <div className="bg-red-100 text-red-700 px-4 py-2 rounded mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Name</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full mt-1 px-4 py-2 border rounded-md focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              placeholder="John Doe"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full mt-1 px-4 py-2 border rounded-md focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              placeholder="john@example.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Address</label>
            <input
              type="text"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="w-full mt-1 px-4 py-2 border rounded-md focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              placeholder="123 Street, City"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full mt-1 px-4 py-2 border rounded-md focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-2 rounded-md font-semibold hover:bg-indigo-700 transition duration-200"
          >
            Register
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-gray-600">
          Already have an account?{' '}
          <span
            className="text-indigo-600 hover:underline cursor-pointer"
            onClick={() => navigate('/')}
          >
            Login here
          </span>
        </p>
      </div>
    </div>
  );
};

export default Signup;
