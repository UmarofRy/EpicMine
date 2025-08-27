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
    alert('Server IP nusxalandi!');
  };

  return (
    <div className="relative min-h-screen">
      {/* Hero Section with Background */}
      <div className="relative min-h-screen bg-epic-bg bg-cover bg-center bg-fixed">
        <div className="absolute inset-0 bg-gradient-to-b from-epic-darker/80 via-epic-dark/70 to-epic-darker/90"></div>
        
        <div className="relative z-10 flex items-center justify-center min-h-screen px-4">
          <div className="text-center max-w-4xl mx-auto">
            {/* Main Logo/Title */}
            <div className="mb-8 animate-fadeIn">
              <h1 className="text-6xl md:text-8xl font-bold text-epic-yellow minecraft-text mb-4 animate-glow">
                EPICMINE.FUN
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 mb-2">
                O'zbekistondagi eng yaxshi Minecraft serveri
              </p>
              <p className="text-lg text-gray-400">
                Premium o'yin tajribasi • Doimiy yangilanishlar • Professional jamoa
              </p>
            </div>

            {/* Server Status Card */}
            <div className="bg-epic-gray/80 backdrop-blur-sm rounded-2xl p-8 mb-8 border border-epic-gray-light animate-slideUp">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Server IP */}
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-epic-yellow mb-2">Server IP</h3>
                  <div 
                    onClick={copyServerIP}
                    className="bg-epic-darker rounded-lg p-4 cursor-pointer hover:bg-epic-darker/80 transition-all duration-200 group"
                  >
                    <p className="text-2xl font-mono text-white group-hover:text-epic-yellow transition-colors duration-200">
                      epicmine.fun:2223
                    </p>
                    <p className="text-sm text-gray-400 mt-1">Nusxalash uchun bosing</p>
                  </div>
                </div>

                {/* Server Status */}
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-epic-yellow mb-2">Server holati</h3>
                  <div className="bg-epic-darker rounded-lg p-4">
                    {loading ? (
                      <div className="flex justify-center">
                        <div className="loading-spinner"></div>
                      </div>
                    ) : serverStatus?.online ? (
                      <div>
                        <div className="flex items-center justify-center mb-2">
                          <div className="w-4 h-4 bg-green-500 rounded-full animate-pulse mr-2"></div>
                          <span className="text-green-500 font-semibold">ONLINE</span>
                        </div>
                        <p className="text-white">Versiya: {serverStatus.version || '1.20.x'}</p>
                      </div>
                    ) : (
                      <div>
                        <div className="flex items-center justify-center mb-2">
                          <div className="w-4 h-4 bg-red-500 rounded-full mr-2"></div>
                          <span className="text-red-500 font-semibold">OFFLINE</span>
                        </div>
                        <p className="text-gray-400">Server to'xtatilgan</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Online Players */}
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-epic-yellow mb-2">Onlayn o'yinchilar</h3>
                  <div className="bg-epic-darker rounded-lg p-4">
                    <p className="text-3xl font-bold text-white mb-1">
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
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slideUp">
              <button className="w-full sm:w-auto px-8 py-4 bg-epic-yellow text-epic-darker font-bold text-lg rounded-xl btn-glow hover:bg-epic-yellow-light transition-all duration-300 transform hover:scale-105">
                🎮 O'YNASHNI BOSHLASH
              </button>
              <a 
                href="https://t.me/EpicMineChannel"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 bg-transparent border-2 border-epic-yellow text-epic-yellow font-bold text-lg rounded-xl hover:bg-epic-yellow hover:text-epic-darker transition-all duration-300 transform hover:scale-105"
              >
                📱 TELEGRAM KANAL
              </a>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-epic-yellow rounded-full flex justify-center">
            <div className="w-1 h-3 bg-epic-yellow rounded-full animate-pulse mt-2"></div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section className="py-20 bg-epic-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Nima uchun EPICMINE.FUN?</h2>
            <p className="text-xl text-gray-400">Bizning serverimizning afzalliklari</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: '🚀',
                title: 'Yuqori sifat',
                description: 'Professional jamoa tomonidan boshqariladigan sifatli server'
              },
              {
                icon: '🛡️',
                title: 'Xavfsizlik',
                description: 'Anti-cheat tizimi va 24/7 moderatsiya'
              },
              {
                icon: '💎',
                title: 'Premium tajriba',
                description: 'Exclusive kontentlar va premium imkoniyatlar'
              },
              {
                icon: '🌟',
                title: 'Faol jamoa',
                description: 'Do\'stona jamiyat va doimiy tadbirlar'
              },
              {
                icon: '⚡',
                title: 'Tez server',
                description: 'Minimal lag va yuqori ishlash ko\'rsatkichi'
              },
              {
                icon: '🎯',
                title: 'Doimiy yangilanish',
                description: 'Yangi kontentlar va xususiyatlar qo\'shiladi'
              }
            ].map((feature, index) => (
              <div key={index} className="bg-epic-gray rounded-xl p-6 hover:bg-epic-gray-light transition-all duration-300 card-hover">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Posts Preview */}
      <section className="py-20 bg-epic-darker">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">So'nggi yangiliklar</h2>
            <p className="text-xl text-gray-400">Server bo'yicha so'nggi yangilanishlar</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {[
              {
                title: 'EPICMINE.FUN rasmiy ochilishi!',
                excerpt: 'Serverimiz rasmiy ravishda ochildi. Barcha o\'yinchilarga xush kelibsiz!',
                date: 'Bugun',
                image: 'https://via.placeholder.com/400x200/FFD700/0D1117?text=EPICMINE+OCHILDI'
              },
              {
                title: 'Yangi PvP arena qo\'shildi',
                excerpt: 'Professional PvP o\'yinlari uchun maxsus arena tayyorlandi.',
                date: '1 kun oldin',
                image: 'https://via.placeholder.com/400x200/FFD700/0D1117?text=PVP+ARENA'
              },
              {
                title: 'Donat paketlari yangilandi',
                excerpt: 'Yangi imkoniyatlar va chegirmalar bilan yangilangan paketlar.',
                date: '2 kun oldin',
                image: 'https://via.placeholder.com/400x200/FFD700/0D1117?text=DONAT+PAKETLAR'
              }
            ].map((post, index) => (
              <div key={index} className="bg-epic-gray rounded-xl overflow-hidden card-hover">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="text-sm text-epic-yellow mb-2">{post.date}</div>
                  <h3 className="text-xl font-semibold text-white mb-2">{post.title}</h3>
                  <p className="text-gray-400 mb-4">{post.excerpt}</p>
                  <button className="text-epic-yellow hover:text-epic-yellow-light transition-colors duration-200 font-medium">
                    Batafsil o'qish →
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <a 
              href="/blog"
              className="inline-block px-8 py-3 border-2 border-epic-yellow text-epic-yellow rounded-lg hover:bg-epic-yellow hover:text-epic-darker transition-all duration-300 font-medium"
            >
              Barcha yangiliklarni ko'rish
            </a>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-16 bg-epic-yellow text-epic-darker">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-lg font-medium">Ro'yxatdan o'tgan</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-lg font-medium">Onlayn server</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">99.9%</div>
              <div className="text-lg font-medium">Uptime</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">10+</div>
              <div className="text-lg font-medium">Game modlar</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
