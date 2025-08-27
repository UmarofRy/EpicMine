import React, { useState, useEffect } from 'react';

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
    document.body.appendChild(notification);
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 3000);
  };

  return (
    <div className="relative min-h-screen">
      {/* Hero Section with Background */}
      <div className="relative min-h-screen bg-minecraft-bg bg-cover bg-center bg-fixed">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/90 via-gray-800/80 to-gray-900/95"></div>
        
        <div className="relative z-10 flex items-center justify-center min-h-screen px-4">
          <div className="text-center max-w-4xl mx-auto">
            {/* Main Logo/Title */}
            <div className="mb-12 animate-fadeIn">
              <h1 className="text-6xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 text-shadow-minecraft mb-6 animate-glow font-orbitron">
                EPICMINE.FUN
              </h1>
              <p className="text-xl md:text-2xl text-gray-200 dark:text-gray-300 mb-4 font-medium">
                O'zbekistondagi eng yaxshi Minecraft serveri
              </p>
              <p className="text-lg text-gray-300 dark:text-gray-400">
                Premium o'yin tajribasi • Doimiy yangilanishlar • Professional jamoa
              </p>
            </div>

            {/* Server Status Card */}
            <div className="bg-gray-800/80 dark:bg-gray-900/80 backdrop-blur-lg rounded-3xl p-8 mb-12 border border-gray-700 dark:border-gray-600 animate-slideUp shadow-2xl">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Server IP */}
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-yellow-400 mb-4">Server IP</h3>
                  <div 
                    onClick={copyServerIP}
                    className="bg-gray-700 dark:bg-gray-800 rounded-2xl p-6 cursor-pointer hover:bg-gray-600 dark:hover:bg-gray-700 transition-all duration-300 group card-hover"
                  >
                    <p className="text-2xl font-mono text-white group-hover:text-yellow-400 transition-colors duration-300 font-bold">
                      epicmine.fun:2223
                    </p>
                    <p className="text-sm text-gray-400 mt-2">Nusxalash uchun bosing</p>
                  </div>
                </div>

                {/* Server Status */}
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-yellow-400 mb-4">Server holati</h3>
                  <div className="bg-gray-700 dark:bg-gray-800 rounded-2xl p-6">
                    {loading ? (
                      <div className="flex justify-center">
                        <div className="w-8 h-8 border-4 border-gray-600 border-t-yellow-500 rounded-full animate-spin"></div>
                      </div>
                    ) : serverStatus?.online ? (
                      <div>
                        <div className="flex items-center justify-center mb-3">
                          <div className="w-4 h-4 bg-green-500 rounded-full animate-pulse mr-3 shadow-lg shadow-green-500/50"></div>
                          <span className="text-green-400 font-semibold text-lg">ONLINE</span>
                        </div>
                        <p className="text-white">Versiya: {serverStatus.version || '1.20.x'}</p>
                      </div>
                    ) : (
                      <div>
                        <div className="flex items-center justify-center mb-3">
                          <div className="w-4 h-4 bg-red-500 rounded-full mr-3 shadow-lg shadow-red-500/50"></div>
                          <span className="text-red-400 font-semibold text-lg">OFFLINE</span>
                        </div>
                        <p className="text-gray-400">Server to'xtatilgan</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Online Players */}
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-yellow-400 mb-4">Onlayn o'yinchilar</h3>
                  <div className="bg-gray-700 dark:bg-gray-800 rounded-2xl p-6">
                    <p className="text-4xl font-bold text-white mb-2">
                      {serverStatus?.players?.online || 0}
                    </p>
                    <p className="text-gray-400">
                      Maksimal: {serverStatus?.players?.max || 100}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-slideUp">
              <button className="w-full sm:w-auto px-10 py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-gray-900 font-bold text-lg rounded-2xl btn-glow hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300 transform hover:scale-105 shadow-2xl shadow-yellow-500/25">
                🎮 O'YNASHNI BOSHLASH
              </button>
              <a 
                href="https://t.me/EpicMineChannel"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-10 py-4 bg-transparent border-2 border-yellow-500 text-yellow-400 font-bold text-lg rounded-2xl hover:bg-yellow-500 hover:text-gray-900 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-yellow-500/25"
              >
                📱 TELEGRAM KANAL
              </a>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-slow">
          <div className="w-6 h-10 border-2 border-yellow-400 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-yellow-400 rounded-full animate-pulse mt-2"></div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section className="py-24 bg-gray-900 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-orbitron">Nima uchun EPICMINE.FUN?</h2>
            <p className="text-xl text-gray-400 dark:text-gray-500 max-w-3xl mx-auto">Bizning serverimizning afzalliklari</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: '🚀',
                title: 'Yuqori sifat',
                description: 'Professional jamoa tomonidan boshqariladigan sifatli server',
                gradient: 'from-blue-500 to-purple-600'
              },
              {
                icon: '🛡️',
                title: 'Xavfsizlik',
                description: 'Anti-cheat tizimi va 24/7 moderatsiya',
                gradient: 'from-green-500 to-teal-600'
              },
              {
                icon: '💎',
                title: 'Premium tajriba',
                description: 'Exclusive kontentlar va premium imkoniyatlar',
                gradient: 'from-yellow-500 to-orange-600'
              },
              {
                icon: '🌟',
                title: 'Faol jamoa',
                description: 'Do\'stona jamiyat va doimiy tadbirlar',
                gradient: 'from-pink-500 to-rose-600'
              },
              {
                icon: '⚡',
                title: 'Tez server',
                description: 'Minimal lag va yuqori ishlash ko\'rsatkichi',
                gradient: 'from-cyan-500 to-blue-600'
              },
              {
                icon: '🎯',
                title: 'Doimiy yangilanish',
                description: 'Yangi kontentlar va xususiyatlar qo\'shiladi',
                gradient: 'from-indigo-500 to-purple-600'
              }
            ].map((feature, index) => (
              <div key={index} className="group bg-gray-800 dark:bg-gray-900 rounded-2xl p-8 hover:bg-gray-700 dark:hover:bg-gray-800 transition-all duration-300 card-hover border border-gray-700 dark:border-gray-600 relative overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                <div className="relative z-10">
                  <div className="text-5xl mb-6 group-hover:animate-bounce">{feature.icon}</div>
                  <h3 className="text-xl font-semibold text-white mb-4 group-hover:text-yellow-400 transition-colors duration-300">{feature.title}</h3>
                  <p className="text-gray-400 dark:text-gray-500 group-hover:text-gray-300 transition-colors duration-300">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Posts Preview */}
      <section className="py-24 bg-gray-800 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-orbitron">So'nggi yangiliklar</h2>
            <p className="text-xl text-gray-400 dark:text-gray-500 max-w-3xl mx-auto">Server bo'yicha so'nggi yangilanishlar</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {[
              {
                title: 'EPICMINE.FUN rasmiy ochilishi!',
                excerpt: 'Serverimiz rasmiy ravishda ochildi. Barcha o\'yinchilarga xush kelibsiz!',
                date: 'Bugun',
                image: 'https://via.placeholder.com/400x200/FCD34D/1F2937?text=EPICMINE+OCHILDI',
                gradient: 'from-yellow-500/20 to-yellow-600/20'
              },
              {
                title: 'Yangi PvP arena qo\'shildi',
                excerpt: 'Professional PvP o\'yinlari uchun maxsus arena tayyorlandi.',
                date: '1 kun oldin',
                image: 'https://via.placeholder.com/400x200/EF4444/1F2937?text=PVP+ARENA',
                gradient: 'from-red-500/20 to-red-600/20'
              },
              {
                title: 'Donat paketlari yangilandi',
                excerpt: 'Yangi imkoniyatlar va chegirmalar bilan yangilangan paketlar.',
                date: '2 kun oldin',
                image: 'https://via.placeholder.com/400x200/10B981/1F2937?text=DONAT+PAKETLAR',
                gradient: 'from-green-500/20 to-green-600/20'
              }
            ].map((post, index) => (
              <div key={index} className="group bg-gray-700 dark:bg-gray-800 rounded-2xl overflow-hidden card-hover border border-gray-600 dark:border-gray-700 relative">
                <div className={`absolute inset-0 bg-gradient-to-br ${post.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                <div className="relative z-10">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="p-6">
                    <div className="text-sm text-yellow-400 mb-3 font-medium">{post.date}</div>
                    <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-yellow-400 transition-colors duration-300">{post.title}</h3>
                    <p className="text-gray-400 dark:text-gray-500 mb-4 group-hover:text-gray-300 transition-colors duration-300">{post.excerpt}</p>
                    <button className="text-yellow-400 hover:text-yellow-300 transition-colors duration-300 font-medium group-hover:underline">
                      Batafsil o'qish →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <a 
              href="/blog"
              className="inline-block px-8 py-4 border-2 border-yellow-500 text-yellow-400 rounded-2xl hover:bg-yellow-500 hover:text-gray-900 transition-all duration-300 font-semibold shadow-lg hover:shadow-yellow-500/25"
            >
              Barcha yangiliklarni ko'rish
            </a>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-20 bg-gradient-to-r from-yellow-500 to-yellow-600 text-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="group">
              <div className="text-5xl md:text-6xl font-bold mb-3 group-hover:animate-bounce">500+</div>
              <div className="text-lg md:text-xl font-semibold">Ro'yxatdan o'tgan</div>
            </div>
            <div className="group">
              <div className="text-5xl md:text-6xl font-bold mb-3 group-hover:animate-bounce">24/7</div>
              <div className="text-lg md:text-xl font-semibold">Onlayn server</div>
            </div>
            <div className="group">
              <div className="text-5xl md:text-6xl font-bold mb-3 group-hover:animate-bounce">99.9%</div>
              <div className="text-lg md:text-xl font-semibold">Uptime</div>
            </div>
            <div className="group">
              <div className="text-5xl md:text-6xl font-bold mb-3 group-hover:animate-bounce">10+</div>
              <div className="text-lg md:text-xl font-semibold">Game modlar</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
