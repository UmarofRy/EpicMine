import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/Layout.css';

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

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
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
    <div className={`layout-container ${isDarkMode ? 'dark' : ''}`}>
      {/* Announcement Bar */}
      <div className="announcement-bar">
        <div className="announcement-content">
          <span className="announcement-emoji">🎉</span>
          <span>EPICMINE.FUN server ochildi! Hoziroq o'ynashni boshlang! IP: epicmine.fun:2223</span>
          <span className="announcement-emoji">🎉</span>
        </div>
      </div>

      {/* Header */}
      <header className="header">
        <div className="header-container">
          <div className="header-content">
            {/* Logo */}
            <Link to="/" className="logo-link">
              <div className="logo-icon">
                <span>E</span>
              </div>
              <div>
                <h1 className="logo-text text-shadow-minecraft">
                  EPICMINE.FUN
                </h1>
                <p className="logo-subtitle">Premium Minecraft Server</p>
              </div>
            </Link>

            {/* Server Status */}
            <div className="server-status">
              <div className="status-indicator">
                <div className={`status-dot ${serverStatus?.online ? 'online' : 'offline'}`}></div>
                <span className="status-text">
                  {serverStatus?.online ? `Online: ${serverStatus.players?.online || 0}/${serverStatus.players?.max || 0}` : 'Offline'}
                </span>
              </div>
              <div className="server-ip">
                epicmine.fun:2223
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="desktop-nav">
              {navigation.slice(0, 6).map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`nav-link ${location.pathname === item.href ? 'active' : ''}`}
                >
                  <span>{item.icon}</span>
                  {item.name}
                </Link>
              ))}
              
              {/* More Menu */}
              <div className="more-menu">
                <button className="more-button">
                  Yana ▼
                </button>
                <div className="more-dropdown">
                  {navigation.slice(6).map((item) => (
                    <Link
                      key={item.name}
                      to={item.href}
                      className="dropdown-link"
                    >
                      <span>{item.icon}</span>
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            </nav>

            {/* Dark Mode Toggle & Auth Buttons */}
            <div className="auth-buttons">
              <button
                onClick={toggleDarkMode}
                className="dark-mode-toggle"
                aria-label="Toggle dark mode"
              >
                {isDarkMode ? '🌙' : '☀️'}
              </button>
              <Link
                to="/login"
                className="login-link"
              >
                Kirish
              </Link>
              <Link
                to="/register"
                className="register-button"
              >
                Ro'yxatdan o'tish
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="mobile-menu-button"
              aria-label="Toggle mobile menu"
            >
              <svg className="mobile-menu-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
          <div className="mobile-nav">
            <div className="mobile-nav-content">
              {/* Server Status Mobile */}
              <div className="mobile-status">
                <div className="status-indicator">
                  <div className={`status-dot ${serverStatus?.online ? 'online' : 'offline'}`}></div>
                  <span className="status-text">
                    {serverStatus?.online ? `${serverStatus.players?.online || 0}/${serverStatus.players?.max || 0}` : 'Offline'}
                  </span>
                </div>
                <div className="server-ip">epicmine.fun:2223</div>
              </div>

              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`mobile-nav-link ${location.pathname === item.href ? 'active' : ''}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span>{item.icon}</span>
                  {item.name}
                </Link>
              ))}
              
              <div className="mobile-nav-divider">
                <button
                  onClick={toggleDarkMode}
                  className="mobile-nav-link"
                >
                  <span>{isDarkMode ? '🌙' : '☀️'}</span>
                  {isDarkMode ? 'Light Mode' : 'Dark Mode'}
                </button>
                <Link
                  to="/login"
                  className="mobile-nav-link"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Kirish
                </Link>
                <Link
                  to="/register"
                  className="mobile-auth-button"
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
      <main className="main-content">
        {children}
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-grid">
            {/* About */}
            <div className="footer-about">
              <div className="footer-logo">
                <div className="footer-logo-icon">
                  <span>E</span>
                </div>
                <h3 className="footer-logo-text">EPICMINE.FUN</h3>
              </div>
              <p className="footer-description">
                O'zbekistondagi eng yaxshi Minecraft serveri. Premium o'yin tajribasi, 
                doimiy yangilanishlar va professional jamoamiz bilan birga o'ynang!
              </p>
              <div className="footer-social">
                <a 
                  href="https://t.me/EpicMineChannel" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="social-link telegram"
                  aria-label="Telegram"
                >
                  <svg className="social-icon" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.374 0 0 5.373 0 12s5.374 12 12 12 12-5.373 12-12S18.626 0 12 0zm5.568 8.16c-.169 1.858-.896 6.728-.896 6.728-.302 1.617-1.124 1.913-1.124 1.913s-.896.297-1.617-.302c-.896-.598-4.066-2.712-4.066-2.712s-.299-.3 0-.599c1.124-1.121 2.712-2.712 3.608-3.608.599-.598.3-.896-.3-.299-1.124.896-4.365 2.712-4.365 2.712s-.598.3-1.421.3c-.599 0-1.617-.302-1.617-.302s-1.124-.599.599-1.124c4.066-1.421 8.729-3.906 8.729-3.906s1.124-.896 1.124 0z"/>
                  </svg>
                </a>
                <a 
                  href="https://www.youtube.com/channel/UC2bpeleIpI58bByss8y8Yfg" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="social-link youtube"
                  aria-label="YouTube"
                >
                  <svg className="social-icon" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="footer-section-title">Tezkor havolalar</h4>
              <ul className="footer-links">
                {navigation.slice(0, 5).map((item) => (
                  <li key={item.name} className="footer-link">
                    <Link to={item.href}>
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Server Info */}
            <div>
              <h4 className="footer-section-title">Server ma'lumotlari</h4>
              <div className="server-info">
                <div className="server-info-row">
                  <span className="info-label">IP:</span>
                  <span className="info-value ip">epicmine.fun:2223</span>
                </div>
                <div className="server-info-row">
                  <span className="info-label">Versiya:</span>
                  <span className="info-value">1.20.x</span>
                </div>
                <div className="server-info-row">
                  <span className="info-label">Status:</span>
                  <span className={`info-value ${serverStatus?.online ? 'online' : 'offline'}`}>
                    {serverStatus?.online ? 'Online' : 'Offline'}
                  </span>
                </div>
                <div className="server-info-row">
                  <span className="info-label">O'yinchilar:</span>
                  <span className="info-value">
                    {serverStatus?.players?.online || 0}/{serverStatus?.players?.max || 0}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p className="footer-copyright">
              © 2024 EPICMINE.FUN. Barcha huquqlar himoyalangan. 
              <span className="footer-highlight">Made with ❤️ for Minecraft community</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
