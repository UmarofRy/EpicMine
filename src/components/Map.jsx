import React, { useState } from 'react';

const Map = () => {
  const [mapLoaded, setMapLoaded] = useState(false);

  return (
    <div className="min-h-screen bg-epic-dark py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 minecraft-text">
            Server Xaritasi
          </h1>
          <p className="text-xl text-gray-400 mb-8">
            EPICMINE.FUN serverining jonli xaritasini ko'ring
          </p>
        </div>

        {/* Map Controls */}
        <div className="bg-epic-gray rounded-xl p-6 border border-epic-gray-light mb-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-white font-medium">Jonli xarita</span>
              </div>
              <div className="text-sm text-gray-400">
                Har 30 soniyada yangilanadi
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="px-4 py-2 bg-epic-yellow text-epic-darker rounded-lg font-medium hover:bg-epic-yellow-light transition-all duration-200">
                🔄 Yangilash
              </button>
              <button className="px-4 py-2 bg-epic-gray-light text-white rounded-lg font-medium hover:bg-epic-yellow hover:text-epic-darker transition-all duration-200">
                🎯 Spawn'ga o'tish
              </button>
            </div>
          </div>
        </div>

        {/* Map Container */}
        <div className="bg-epic-gray rounded-2xl border border-epic-gray-light overflow-hidden mb-8">
          <div className="relative w-full h-[600px] md:h-[700px]">
            {!mapLoaded ? (
              <div className="absolute inset-0 flex items-center justify-center bg-epic-darker">
                <div className="text-center">
                  <div className="loading-spinner mx-auto mb-4"></div>
                  <p className="text-gray-400 mb-4">Xarita yuklanmoqda...</p>
                  <button
                    onClick={() => setMapLoaded(true)}
                    className="px-6 py-3 bg-epic-yellow text-epic-darker rounded-lg font-medium hover:bg-epic-yellow-light transition-all duration-200"
                  >
                    Xaritani yuklash
                  </button>
                </div>
              </div>
            ) : (
              <iframe
                src="https://map.epicmine.fun"
                className="w-full h-full"
                title="EPICMINE.FUN Server Map"
                onError={() => setMapLoaded(false)}
              />
            )}
            
            {/* Fallback message if iframe fails */}
            {mapLoaded && (
              <div className="absolute inset-0 flex items-center justify-center bg-epic-darker/90 backdrop-blur-sm">
                <div className="text-center">
                  <div className="text-6xl mb-6">🗺️</div>
                  <h2 className="text-2xl font-bold text-white mb-4">Xarita hozircha mavjud emas</h2>
                  <p className="text-gray-400 mb-8">
                    Dynmap plugin hali to'liq sozlanmagan. Tez orada jonli xarita mavjud bo'ladi!
                  </p>
                  <div className="space-y-4">
                    <div className="bg-epic-gray/50 rounded-lg p-4">
                      <h3 className="text-lg font-bold text-epic-yellow mb-2">Hozirda mavjud:</h3>
                      <ul className="text-left text-gray-300 space-y-1">
                        <li>• O'yinchilar ro'yxati</li>
                        <li>• Server statistikasi</li>
                        <li>• Onlayn monitoring</li>
                      </ul>
                    </div>
                    <div className="bg-epic-gray/50 rounded-lg p-4">
                      <h3 className="text-lg font-bold text-epic-yellow mb-2">Tez orada qo'shiladi:</h3>
                      <ul className="text-left text-gray-300 space-y-1">
                        <li>• Jonli xarita ko'rinishi</li>
                        <li>• O'yinchilar joylashuvi</li>
                        <li>• Chunk loaded areas</li>
                        <li>• Waypoint'lar</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Map Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-epic-gray rounded-xl p-6 border border-epic-gray-light text-center">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-xl font-bold text-white mb-3">Waypoint'lar</h3>
            <p className="text-gray-400">
              Muhim joylarni belgilang va oson navigatsiya qiling
            </p>
          </div>
          
          <div className="bg-epic-gray rounded-xl p-6 border border-epic-gray-light text-center">
            <div className="text-4xl mb-4">👥</div>
            <h3 className="text-xl font-bold text-white mb-3">O'yinchilar</h3>
            <p className="text-gray-400">
              Onlayn o'yinchilarning joylashuvini real vaqtda ko'ring
            </p>
          </div>
          
          <div className="bg-epic-gray rounded-xl p-6 border border-epic-gray-light text-center">
            <div className="text-4xl mb-4">🏗️</div>
            <h3 className="text-xl font-bold text-white mb-3">Qurilishlar</h3>
            <p className="text-gray-400">
              Serverning eng ajoyib qurilishlarini kashf eting
            </p>
          </div>
        </div>

        {/* Map Info */}
        <div className="bg-epic-gray rounded-2xl p-8 border border-epic-gray-light">
          <h2 className="text-3xl font-bold text-white mb-6 text-center">
            <span className="mr-3">ℹ️</span>
            Xarita haqida ma'lumot
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold text-epic-yellow mb-4">Texnik ma'lumotlar</h3>
              <ul className="space-y-2 text-gray-300">
                <li><strong>Dunyo hajmi:</strong> 10,000 x 10,000 blok</li>
                <li><strong>Spawn nuqta:</strong> 0, 64, 0</li>
                <li><strong>Difficulty:</strong> Hard</li>
                <li><strong>Gamemode:</strong> Survival</li>
                <li><strong>Versiya:</strong> 1.20.x</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-xl font-bold text-epic-yellow mb-4">Xususiyatlar</h3>
              <ul className="space-y-2 text-gray-300">
                <li>• Jonli o'yinchilar joylashuvi</li>
                <li>• 3D xarita ko'rinishi</li>
                <li>• Day/Night cycle</li>
                <li>• Chat integratsiyasi</li>
                <li>• Mobile qurilmalarda ishlaydi</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-8 text-center">
            <div className="bg-epic-yellow/10 border border-epic-yellow rounded-lg p-4 inline-block">
              <p className="text-epic-yellow font-medium">
                💡 Maslahat: Xarita to'liq ekranda ochish uchun F11 bosing
              </p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="text-center mt-12">
          <div className="bg-epic-gray rounded-xl p-8 border border-epic-gray-light">
            <h3 className="text-2xl font-bold text-white mb-4">Server bilan bog'lanish</h3>
            <p className="text-gray-400 mb-6">
              Xaritani o'rganib bo'lgach, serverga qo'shilib o'ynashni boshlang!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="bg-epic-darker rounded-lg p-4">
                <p className="text-epic-yellow font-mono text-lg">epicmine.fun:2223</p>
                <p className="text-sm text-gray-400">Server IP manzili</p>
              </div>
              <a 
                href="/players"
                className="px-6 py-3 bg-epic-yellow text-epic-darker rounded-lg font-medium hover:bg-epic-yellow-light transition-all duration-200"
              >
                👥 Onlayn o'yinchilar
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Map;
