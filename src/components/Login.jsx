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
    <div className="min-h-screen bg-epic-dark flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <div className="mx-auto h-16 w-16 bg-epic-yellow rounded-xl flex items-center justify-center mb-6">
            <span className="text-2xl font-bold text-epic-darker">E</span>
          </div>
          <h2 className="text-4xl font-bold text-white mb-2">Tizimga kirish</h2>
          <p className="text-gray-400">EPICMINE.FUN hisobingizga kiring</p>
        </div>

        <div className="bg-epic-gray rounded-2xl p-8 border border-epic-gray-light">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && (
              <div className="bg-red-500/10 border border-red-500 rounded-lg p-4 text-red-400 text-sm">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                Email yoki Nickname
              </label>
              <input
                id="email"
                name="email"
                type="text"
                required
                className="w-full px-4 py-3 bg-epic-darker border border-epic-gray-light rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-epic-yellow focus:border-transparent transition-all duration-200"
                placeholder="example@gmail.com yoki nickname"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
                Parol
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                className="w-full px-4 py-3 bg-epic-darker border border-epic-gray-light rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-epic-yellow focus:border-transparent transition-all duration-200"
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
                  className="h-4 w-4 text-epic-yellow focus:ring-epic-yellow border-epic-gray-light rounded bg-epic-darker"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-300">
                  Meni eslab qol
                </label>
              </div>

              <div className="text-sm">
                <a href="#" className="text-epic-yellow hover:text-epic-yellow-light transition-colors duration-200">
                  Parolni unutdingizmi?
                </a>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-epic-yellow text-epic-darker py-3 px-4 rounded-lg font-semibold text-lg btn-glow hover:bg-epic-yellow-light disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="loading-spinner mr-2"></div>
                  Kirilmoqda...
                </div>
              ) : (
                'Kirish'
              )}
            </button>

            <div className="text-center">
              <p className="text-gray-400">
                Hisobingiz yo'qmi?{' '}
                <Link 
                  to="/register" 
                  className="text-epic-yellow hover:text-epic-yellow-light transition-colors duration-200 font-medium"
                >
                  Ro'yxatdan o'ting
                </Link>
              </p>
            </div>
          </form>
        </div>

        <div className="text-center">
          <p className="text-sm text-gray-500">
            Tizimga kirib, siz bizning{' '}
            <Link to="/rules" className="text-epic-yellow hover:text-epic-yellow-light">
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
