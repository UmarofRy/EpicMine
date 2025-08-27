import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Layout = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [serverStatus, setServerStatus] = useState(null);
  const location = useLocation();

  useEffect(() => {
    fetchServerStatus();
    const interval = setInterval(fetchServerStatus, 30000); // Update every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchServerStatus = async () => {
    try {
      const response = await fetch('https://api.mcsrvstat.us/3/epicmine.fun:2223');
      const data = await response.json();
      setServerStatus(data);
    } catch (error) {
      console.error('Error fetching server status:', error);
    }
  };

  const navigation = [
    { name: 'Bosh sahifa', href: '/', icon: '🏠' },
    { name: 'Onlayn o\'yinchilar', href: '/players', icon: '👥' },
    { name: 'Qoidalar', href: '/rules', icon: '📋' },
    { name: 'Donat', href: '/donate', icon: '💎' },
    { name: 'Ban ro\'yxati', href: '/bans', icon: '🚫' },
    { name: 'Xarita', href: '/map', icon: '🗺️' },
    { name: 'Jamoa', href: '/team', icon: '👨‍💼' },
    { name: 'Blog', href: '/blog', icon: '📰' },
    { name: 'Reyting', href: '/leaderboard', icon: '🏆' },
    { name: 'Aloqa', href: '/contact', icon: '📞' },
  ];

  return (
    <div className="min-h-screen bg-epic-dark">
      {/* Announcement Bar */}
      <div className="bg-epic-yellow text-epic-darker text-center py-2 px-4 text-sm font-semibold">
        🎉 EPICMINE.FUN server ochildi! Hoziroq o'ynashni boshlang! IP: epicmine.fun:2223
      </div>

      {/* Header */}
      <header className="bg-epic-darker/95 backdrop-blur-sm border-b border-epic-gray sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-12 h-12 bg-epic-yellow rounded-lg flex items-center justify-center group-hover:animate-glow transition-all duration-300">
                <span className="text-2xl font-bold text-epic-darker">E</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-epic-yellow minecraft-text">
                  EPICMINE.FUN
                </h1>
                <p className="text-xs text-gray-400">Premium Minecraft Server</p>
              </div>
            </Link>

            {/* Server Status */}
            <div className="hidden md:flex items-center space-x-4 bg-epic-gray/50 rounded-lg px-4 py-2">
              <div className="flex items-center space-x-2">
                <div className={`w-3 h-3 rounded-full ${serverStatus?.online ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
                <span className="text-sm text-gray-300">
                  {serverStatus?.online ? `Online: ${serverStatus.players?.online || 0}/${serverStatus.players?.max || 0}` : 'Offline'}
                </span>
              </div>
              <div className="text-sm text-epic-yellow font-mono">
                epicmine.fun:2223
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden xl:flex items-center space-x-1">
              {navigation.slice(0, 6).map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-epic-gray/50 hover:text-epic-yellow ${
                    location.pathname === item.href ? 'bg-epic-yellow/10 text-epic-yellow' : 'text-gray-300'
                  }`}
                >
                  <span className="mr-1">{item.icon}</span>
                  {item.name}
                </Link>
              ))}
              
              {/* More Menu */}
              <div className="relative group">
                <button className="px-3 py-2 rounded-lg text-sm font-medium text-gray-300 hover:bg-epic-gray/50 hover:text-epic-yellow transition-all duration-200">
                  Yana ▼
                </button>
                <div className="absolute top-full right-0 mt-2 w-48 bg-epic-gray border border-epic-gray-light rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  {navigation.slice(6).map((item) => (
                    <Link
                      key={item.name}
                      to={item.href}
                      className="block px-4 py-2 text-sm text-gray-300 hover:bg-epic-yellow/10 hover:text-epic-yellow transition-colors duration-200"
                    >
                      <span className="mr-2">{item.icon}</span>
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            </nav>

            {/* Auth Buttons */}
            <div className="hidden md:flex items-center space-x-3">
              <Link
                to="/login"
                className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-epic-yellow transition-colors duration-200"
              >
                Kirish
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 bg-epic-yellow text-epic-darker rounded-lg text-sm font-medium btn-glow hover:bg-epic-yellow-light transition-all duration-200"
              >
                Ro'yxatdan o'tish
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg text-gray-300 hover:text-epic-yellow hover:bg-epic-gray/50 transition-all duration-200"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-epic-gray border-t border-epic-gray-light animate-fadeIn">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {/* Server Status Mobile */}
              <div className="flex items-center justify-between px-3 py-2 bg-epic-gray-light/50 rounded-lg mb-3">
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded-full ${serverStatus?.online ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
                  <span className="text-sm text-gray-300">
                    {serverStatus?.online ? `${serverStatus.players?.online || 0}/${serverStatus.players?.max || 0}` : 'Offline'}
                  </span>
                </div>
                <div className="text-sm text-epic-yellow font-mono">epicmine.fun:2223</div>
              </div>

              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`block px-3 py-2 rounded-lg text-base font-medium transition-all duration-200 ${
                    location.pathname === item.href 
                      ? 'bg-epic-yellow/10 text-epic-yellow' 
                      : 'text-gray-300 hover:bg-epic-gray-light hover:text-epic-yellow'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span className="mr-2">{item.icon}</span>
                  {item.name}
                </Link>
              ))}
              
              <div className="border-t border-epic-gray-light pt-3 mt-3">
                <Link
                  to="/login"
                  className="block px-3 py-2 rounded-lg text-base font-medium text-gray-300 hover:bg-epic-gray-light hover:text-epic-yellow transition-all duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Kirish
                </Link>
                <Link
                  to="/register"
                  className="block px-3 py-2 mt-2 bg-epic-yellow text-epic-darker rounded-lg text-base font-medium text-center transition-all duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Ro'yxatdan o'tish
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-epic-darker border-t border-epic-gray">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* About */}
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-epic-yellow rounded-lg flex items-center justify-center">
                  <span className="text-lg font-bold text-epic-darker">E</span>
                </div>
                <h3 className="text-xl font-bold text-epic-yellow">EPICMINE.FUN</h3>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                O'zbekistondagi eng yaxshi Minecraft serveri. Premium o'yin tajribasi, 
                doimiy yangilanishlar va professional jamoamiz bilan birga o'ynang!
              </p>
              <div className="flex space-x-4">
                <a href="https://t.me/EpicMineChannel" target="_blank" rel="noopener noreferrer" 
                   className="text-gray-400 hover:text-epic-yellow transition-colors duration-200">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.374 0 0 5.373 0 12s5.374 12 12 12 12-5.373 12-12S18.626 0 12 0zm5.568 8.16c-.169 1.858-.896 6.728-.896 6.728-.302 1.617-1.124 1.913-1.124 1.913s-.896.297-1.617-.302c-.896-.598-4.066-2.712-4.066-2.712s-.299-.3 0-.599c1.124-1.121 2.712-2.712 3.608-3.608.599-.598.3-.896-.3-.299-1.124.896-4.365 2.712-4.365 2.712s-.598.3-1.421.3c-.599 0-1.617-.302-1.617-.302s-1.124-.599.599-1.124c4.066-1.421 8.729-3.906 8.729-3.906s1.124-.896 1.124 0z"/>
                  </svg>
                </a>
                <a href="https://www.youtube.com/channel/UC2bpeleIpI58bByss8y8Yfg" target="_blank" rel="noopener noreferrer"
                   className="text-gray-400 hover:text-epic-yellow transition-colors duration-200">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Tezkor havolalar</h4>
              <ul className="space-y-2">
                {navigation.slice(0, 5).map((item) => (
                  <li key={item.name}>
                    <Link to={item.href} className="text-gray-400 hover:text-epic-yellow transition-colors duration-200 text-sm">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Server Info */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Server ma'lumotlari</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">IP:</span>
                  <span className="text-epic-yellow font-mono">epicmine.fun:2223</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Versiya:</span>
                  <span className="text-white">1.20.x</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Status:</span>
                  <span className={serverStatus?.online ? 'text-green-500' : 'text-red-500'}>
                    {serverStatus?.online ? 'Online' : 'Offline'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">O'yinchilar:</span>
                  <span className="text-white">
                    {serverStatus?.players?.online || 0}/{serverStatus?.players?.max || 0}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-epic-gray mt-8 pt-8 text-center">
            <p className="text-gray-400 text-sm">
              © 2024 EPICMINE.FUN. Barcha huquqlar himoyalangan. 
              <span className="text-epic-yellow ml-2">Made with ❤️ for Minecraft community</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
