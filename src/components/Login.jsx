import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!formData.email || !formData.password) {
      setError('Iltimos, barcha maydonlarni to\'ldiring');
      setLoading(false);
      return;
    }

    const result = await login(formData.email, formData.password);
    
    if (result.success) {
      navigate('/');
    } else {
      setError(result.error);
    }
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-900 dark:bg-gray-950 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <div className="mx-auto h-16 w-16 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-2xl flex items-center justify-center mb-6 shadow-2xl shadow-yellow-500/25">
            <span className="text-2xl font-bold text-gray-900">E</span>
          </div>
          <h2 className="text-4xl font-bold text-white mb-4 font-orbitron">Tizimga kirish</h2>
          <p className="text-gray-400 dark:text-gray-500">EPICMINE.FUN hisobingizga kiring</p>
        </div>

        <div className="bg-gray-800 dark:bg-gray-900 rounded-3xl p-8 border border-gray-700 dark:border-gray-600 shadow-2xl backdrop-blur-sm">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && (
              <div className="bg-red-500/10 border border-red-500 rounded-2xl p-4 text-red-400 text-sm animate-fadeIn">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300 dark:text-gray-400 mb-3">
                Email yoki Nickname
              </label>
              <input
                id="email"
                name="email"
                type="text"
                required
                className="w-full px-4 py-3 bg-gray-700 dark:bg-gray-800 border border-gray-600 dark:border-gray-700 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all duration-300 hover:border-gray-500"
                placeholder="example@gmail.com yoki nickname"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-300 dark:text-gray-400 mb-3">
                Parol
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                className="w-full px-4 py-3 bg-gray-700 dark:bg-gray-800 border border-gray-600 dark:border-gray-700 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all duration-300 hover:border-gray-500"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-yellow-500 focus:ring-yellow-500 border-gray-600 dark:border-gray-700 rounded bg-gray-700 dark:bg-gray-800"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-300 dark:text-gray-400">
                  Meni eslab qol
                </label>
              </div>

              <div className="text-sm">
                <a href="#" className="text-yellow-400 hover:text-yellow-300 transition-colors duration-300 font-medium">
                  Parolni unutdingizmi?
                </a>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 text-gray-900 py-3 px-4 rounded-2xl font-semibold text-lg btn-glow hover:from-yellow-400 hover:to-yellow-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-xl shadow-yellow-500/25"
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="w-5 h-5 border-2 border-gray-900 border-t-transparent rounded-full animate-spin mr-2"></div>
                  Kirilmoqda...
                </div>
              ) : (
                'Kirish'
              )}
            </button>

            <div className="text-center">
              <p className="text-gray-400 dark:text-gray-500">
                Hisobingiz yo'qmi?{' '}
                <Link 
                  to="/register" 
                  className="text-yellow-400 hover:text-yellow-300 transition-colors duration-300 font-medium hover:underline"
                >
                  Ro'yxatdan o'ting
                </Link>
              </p>
            </div>
          </form>
        </div>

        <div className="text-center">
          <p className="text-sm text-gray-500 dark:text-gray-600">
            Tizimga kirib, siz bizning{' '}
            <Link to="/rules" className="text-yellow-400 hover:text-yellow-300 transition-colors duration-300 hover:underline">
              qoidalarimizga
            </Link>{' '}
            rozilik bildirgan bo'lasiz.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
