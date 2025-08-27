import React, { useState, useEffect } from 'react';
import '../styles/Home.css';

const Home = () => {
  const [serverStatus, setServerStatus] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchServerStatus();
    const interval = setInterval(fetchServerStatus, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchServerStatus = async () => {
    try {
      const response = await fetch('https://api.mcsrvstat.us/3/epicmine.fun:2223');
      const data = await response.json();
      setServerStatus(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching server status:', error);
      setLoading(false);
    }
  };

  const copyServerIP = () => {
    navigator.clipboard.writeText('epicmine.fun:2223');
    // Use a more elegant notification instead of alert
    const notification = document.createElement('div');
    notification.textContent = 'Server IP nusxalandi! ✅';
    notification.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-2xl shadow-lg z-50 animate-fadeIn';
    notification.style.cssText = `
      position: fixed;
      top: 16px;
      right: 16px;
      background-color: var(--success);
      color: white;
      padding: 12px 24px;
      border-radius: 16px;
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
      z-index: 50;
      animation: fadeIn 0.3s ease-in-out;
    `;
    document.body.appendChild(notification);
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 3000);
  };

  return (
    <div className="home-container">
      {/* Hero Section with Background */}
      <div className="hero-section">
        <div className="hero-overlay"></div>
        
        <div className="hero-content">
          <div className="hero-inner">
            {/* Main Logo/Title */}
            <div className="hero-title-container">
              <h1 className="hero-title">
                EPICMINE.FUN
              </h1>
              <p className="hero-subtitle">
                O'zbekistondagi eng yaxshi Minecraft serveri
              </p>
              <p className="hero-description">
                Premium o'yin tajribasi • Doimiy yangilanishlar • Professional jamoa
              </p>
            </div>

            {/* Server Status Card */}
            <div className="server-status-hero">
              <div className="status-hero-grid">
                {/* Server IP */}
                <div className="status-hero-item">
                  <h3 className="status-hero-label">Server IP</h3>
                  <div 
                    onClick={copyServerIP}
                    className="server-ip-container"
                  >
                    <p className="server-ip-text">
                      epicmine.fun:2223
                    </p>
                    <p className="server-ip-hint">Nusxalash uchun bosing</p>
                  </div>
                </div>

                {/* Server Status */}
                <div className="status-hero-item">
                  <h3 className="status-hero-label">Server holati</h3>
                  <div className="server-status-container">
                    {loading ? (
                      <div className="loading-hero">
                        <div className="loading-spinner"></div>
                      </div>
                    ) : serverStatus?.online ? (
                      <div>
                        <div className="status-display">
                          <div className="status-indicator-hero online"></div>
                          <span className="status-text-hero online">ONLINE</span>
                        </div>
                        <p className="version-text">Versiya: {serverStatus.version || '1.20.x'}</p>
                      </div>
                    ) : (
                      <div>
                        <div className="status-display">
                          <div className="status-indicator-hero offline"></div>
                          <span className="status-text-hero offline">OFFLINE</span>
                        </div>
                        <p className="offline-text">Server to'xtatilgan</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Online Players */}
                <div className="status-hero-item">
                  <h3 className="status-hero-label">Onlayn o'yinchilar</h3>
                  <div className="server-status-container">
                    <p className="player-count-hero">
                      {serverStatus?.players?.online || 0}
                    </p>
                    <p className="max-players-hero">
                      Maksimal: {serverStatus?.players?.max || 100}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="hero-actions">
              <button className="action-button-primary">
                🎮 O'YNASHNI BOSHLASH
              </button>
              <a 
                href="https://t.me/EpicMineChannel"
                target="_blank"
                rel="noopener noreferrer"
                className="action-button-secondary"
              >
                📱 TELEGRAM KANAL
              </a>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="scroll-indicator">
          <div className="scroll-indicator-inner">
            <div className="scroll-indicator-dot"></div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section className="features-section">
        <div className="features-container">
          <div className="features-header">
            <h2 className="features-title">Nima uchun EPICMINE.FUN?</h2>
            <p className="features-subtitle">Bizning serverimizning afzalliklari</p>
          </div>

          <div className="features-grid">
            {[
              {
                icon: '🚀',
                title: 'Yuqori sifat',
                description: 'Professional jamoa tomonidan boshqariladigan sifatli server',
                gradient: 'linear-gradient(135deg, rgba(59, 130, 246, 0.05), transparent)'
              },
              {
                icon: '🛡️',
                title: 'Xavfsizlik',
                description: 'Anti-cheat tizimi va 24/7 moderatsiya',
                gradient: 'linear-gradient(135deg, rgba(16, 185, 129, 0.05), transparent)'
              },
              {
                icon: '💎',
                title: 'Premium tajriba',
                description: 'Exclusive kontentlar va premium imkoniyatlar',
                gradient: 'linear-gradient(135deg, rgba(251, 191, 36, 0.05), transparent)'
              },
              {
                icon: '🌟',
                title: 'Faol jamoa',
                description: 'Do\'stona jamiyat va doimiy tadbirlar',
                gradient: 'linear-gradient(135deg, rgba(236, 72, 153, 0.05), transparent)'
              },
              {
                icon: '⚡',
                title: 'Tez server',
                description: 'Minimal lag va yuqori ishlash ko\'rsatkichi',
                gradient: 'linear-gradient(135deg, rgba(6, 182, 212, 0.05), transparent)'
              },
              {
                icon: '🎯',
                title: 'Doimiy yangilanish',
                description: 'Yangi kontentlar va xususiyatlar qo\'shiladi',
                gradient: 'linear-gradient(135deg, rgba(99, 102, 241, 0.05), transparent)'
              }
            ].map((feature, index) => (
              <div 
                key={index} 
                className="feature-card"
                style={{'--feature-gradient': feature.gradient}}
              >
                <div className="feature-content">
                  <div className="feature-icon">{feature.icon}</div>
                  <h3 className="feature-title">{feature.title}</h3>
                  <p className="feature-description">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Posts Preview */}
      <section className="posts-section">
        <div className="features-container">
          <div className="features-header">
            <h2 className="features-title">So'nggi yangiliklar</h2>
            <p className="features-subtitle">Server bo'yicha so'nggi yangilanishlar</p>
          </div>

          <div className="posts-grid">
            {[
              {
                title: 'EPICMINE.FUN rasmiy ochilishi!',
                excerpt: 'Serverimiz rasmiy ravishda ochildi. Barcha o\'yinchilarga xush kelibsiz!',
                date: 'Bugun',
                image: 'https://via.placeholder.com/400x200/FCD34D/1F2937?text=EPICMINE+OCHILDI',
                gradient: 'linear-gradient(135deg, rgba(251, 191, 36, 0.1), transparent)'
              },
              {
                title: 'Yangi PvP arena qo\'shildi',
                excerpt: 'Professional PvP o\'yinlari uchun maxsus arena tayyorlandi.',
                date: '1 kun oldin',
                image: 'https://via.placeholder.com/400x200/EF4444/1F2937?text=PVP+ARENA',
                gradient: 'linear-gradient(135deg, rgba(239, 68, 68, 0.1), transparent)'
              },
              {
                title: 'Donat paketlari yangilandi',
                excerpt: 'Yangi imkoniyatlar va chegirmalar bilan yangilangan paketlar.',
                date: '2 kun oldin',
                image: 'https://via.placeholder.com/400x200/10B981/1F2937?text=DONAT+PAKETLAR',
                gradient: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1), transparent)'
              }
            ].map((post, index) => (
              <div 
                key={index} 
                className="post-card"
                style={{'--post-gradient': post.gradient}}
              >
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="post-image"
                />
                <div className="post-content">
                  <div className="post-date">{post.date}</div>
                  <h3 className="post-title">{post.title}</h3>
                  <p className="post-excerpt">{post.excerpt}</p>
                  <a href="#" className="post-link">
                    Batafsil o'qish →
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="posts-cta">
            <a 
              href="/blog"
              className="posts-button"
            >
              Barcha yangiliklarni ko'rish
            </a>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="stats-section">
        <div className="features-container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">500+</div>
              <div className="stat-label">Ro'yxatdan o'tgan</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Onlayn server</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">99.9%</div>
              <div className="stat-label">Uptime</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">10+</div>
              <div className="stat-label">Game modlar</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
