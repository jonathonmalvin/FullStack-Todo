import React from 'react'
import  { useState } from 'react'
import {  reset } from '../features/auth/authSlice';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';


const ResetPassword = () => {
    const {token} = useParams() // token ta link theke asbe
     const [form, setForm] = useState({
      password: "",
    });
   const { loading } = useSelector((state) => state.auth)
  
  
    const dispatch = useDispatch();
    const { message, error } = useSelector((state) => state.auth);
  
    const handleSubmit = (e) => {
      e.preventDefault();
      if (token) {
        dispatch(reset({ token, data: form })); // token and form data ekshathe pathacchi
      }  
    };

    
  return (
     <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">Reset Password</h2>

        {/* Error / Success message */}
        {error && <p className="text-red-500 text-center mb-4">{error}</p>}
        {message && <p className="text-green-600 text-center mb-4">{message}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
              placeholder="Enter your password"
              required
            />
          </div>
          {loading ? (
            <button
              type="button"
              className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium cursor-not-allowed opacity-50"
              disabled
            >
              Loading...
            </button>
          ) : (
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition duration-200 cursor-pointer"
            >
              Register
          </button>
          )}
        </form>
      </div>
    </div>
  )
}

export default ResetPassword