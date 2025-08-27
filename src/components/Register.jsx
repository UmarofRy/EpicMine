import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const [formData, setFormData] = useState({
    nickname: '',
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    agreeToTerms: false
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({
      ...formData,
      [e.target.name]: value
    });
    setError('');
  };

  const validateForm = () => {
    if (!formData.nickname || !formData.email || !formData.password || !formData.firstName) {
      return 'Iltimos, barcha majburiy maydonlarni to\'ldiring';
    }

    if (formData.nickname.length < 3) {
      return 'Nickname kamida 3 ta belgidan iborat bo\'lishi kerak';
    }

    if (!/^[a-zA-Z0-9_]+$/.test(formData.nickname)) {
      return 'Nickname faqat harflar, raqamlar va _ belgisini o\'z ichiga olishi mumkin';
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      return 'Email manzili noto\'g\'ri formatda';
    }

    if (formData.password.length < 6) {
      return 'Parol kamida 6 ta belgidan iborat bo\'lishi kerak';
    }

    if (formData.password !== formData.confirmPassword) {
      return 'Parollar mos kelmaydi';
    }

    if (!formData.agreeToTerms) {
      return 'Qoidalarga rozilik berishingiz kerak';
    }

    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      setLoading(false);
      return;
    }

    const userData = {
      nickname: formData.nickname,
      email: formData.email,
      password: formData.password,
      firstName: formData.firstName,
      lastName: formData.lastName,
    };

    const result = await register(userData);
    
    if (result.success) {
      navigate('/');
    } else {
      setError(result.error);
    }
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-epic-dark py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <div className="mx-auto h-16 w-16 bg-epic-yellow rounded-xl flex items-center justify-center mb-6">
            <span className="text-2xl font-bold text-epic-darker">E</span>
          </div>
          <h2 className="text-4xl font-bold text-white mb-2">Ro'yxatdan o'tish</h2>
          <p className="text-gray-400">EPICMINE.FUN'ga qo'shiling!</p>
        </div>

        <div className="bg-epic-gray rounded-2xl p-8 border border-epic-gray-light">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && (
              <div className="bg-red-500/10 border border-red-500 rounded-lg p-4 text-red-400 text-sm">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="firstName" className="block text-sm font-medium text-gray-300 mb-2">
                  Ism *
                </label>
                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  required
                  className="w-full px-4 py-3 bg-epic-darker border border-epic-gray-light rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-epic-yellow focus:border-transparent transition-all duration-200"
                  placeholder="Ismingiz"
                  value={formData.firstName}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label htmlFor="lastName" className="block text-sm font-medium text-gray-300 mb-2">
                  Familiya
                </label>
                <input
                  id="lastName"
                  name="lastName"
                  type="text"
                  className="w-full px-4 py-3 bg-epic-darker border border-epic-gray-light rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-epic-yellow focus:border-transparent transition-all duration-200"
                  placeholder="Familiyangiz"
                  value={formData.lastName}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div>
              <label htmlFor="nickname" className="block text-sm font-medium text-gray-300 mb-2">
                Minecraft Nickname *
              </label>
              <input
                id="nickname"
                name="nickname"
                type="text"
                required
                className="w-full px-4 py-3 bg-epic-darker border border-epic-gray-light rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-epic-yellow focus:border-transparent transition-all duration-200"
                placeholder="minecraft_nickname"
                value={formData.nickname}
                onChange={handleChange}
              />
              <p className="text-xs text-gray-400 mt-1">
                3+ belgi, faqat harflar, raqamlar va _
              </p>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                Email manzil *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="w-full px-4 py-3 bg-epic-darker border border-epic-gray-light rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-epic-yellow focus:border-transparent transition-all duration-200"
                placeholder="example@gmail.com"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
                Parol *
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
              <p className="text-xs text-gray-400 mt-1">Kamida 6 ta belgi</p>
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-300 mb-2">
                Parolni tasdiqlang *
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                required
                className="w-full px-4 py-3 bg-epic-darker border border-epic-gray-light rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-epic-yellow focus:border-transparent transition-all duration-200"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
            </div>

            <div className="flex items-center">
              <input
                id="agreeToTerms"
                name="agreeToTerms"
                type="checkbox"
                required
                className="h-4 w-4 text-epic-yellow focus:ring-epic-yellow border-epic-gray-light rounded bg-epic-darker"
                checked={formData.agreeToTerms}
                onChange={handleChange}
              />
              <label htmlFor="agreeToTerms" className="ml-2 block text-sm text-gray-300">
                Men{' '}
                <Link to="/rules" className="text-epic-yellow hover:text-epic-yellow-light">
                  qoidalar
                </Link>{' '}
                va{' '}
                <a href="#" className="text-epic-yellow hover:text-epic-yellow-light">
                  maxfiylik siyosati
                </a>
                ga roziman
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-epic-yellow text-epic-darker py-3 px-4 rounded-lg font-semibold text-lg btn-glow hover:bg-epic-yellow-light disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="loading-spinner mr-2"></div>
                  Ro'yxatdan o'tilmoqda...
                </div>
              ) : (
                'Ro\'yxatdan o\'tish'
              )}
            </button>

            <div className="text-center">
              <p className="text-gray-400">
                Hisobingiz bormi?{' '}
                <Link 
                  to="/login" 
                  className="text-epic-yellow hover:text-epic-yellow-light transition-colors duration-200 font-medium"
                >
                  Tizimga kiring
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
