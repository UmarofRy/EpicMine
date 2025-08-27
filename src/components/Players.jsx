import React, { useState, useEffect } from 'react';

const Players = () => {
  const [serverStatus, setServerStatus] = useState(null);
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchServerData();
    const interval = setInterval(fetchServerData, 30000); // Update every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchServerData = async () => {
    try {
      setLoading(true);
      const response = await fetch('https://api.mcsrvstat.us/3/epicmine.fun:2223');
      const data = await response.json();
      setServerStatus(data);

      if (data.online && data.players && data.players.list) {
        // Get player details with skins
        const playersWithSkins = await Promise.all(
          data.players.list.map(async (playerName) => {
            try {
              // Get player UUID from Mojang API
              const uuidResponse = await fetch(`https://api.mojang.com/users/profiles/minecraft/${playerName}`);
              const uuidData = await uuidResponse.json();
              
              return {
                name: playerName,
                uuid: uuidData?.id || null,
                avatar: `https://crafatar.com/avatars/${playerName}?size=64&overlay`,
                skin: `https://crafatar.com/renders/body/${playerName}?size=128&overlay`,
                joinTime: Math.floor(Math.random() * 120) + 1 // Simulated join time in minutes
              };
            } catch (error) {
              return {
                name: playerName,
                uuid: null,
                avatar: `https://crafatar.com/avatars/${playerName}?size=64&overlay`,
                skin: `https://crafatar.com/renders/body/${playerName}?size=128&overlay`,
                joinTime: Math.floor(Math.random() * 120) + 1
              };
            }
          })
        );
        setPlayers(playersWithSkins);
      } else {
        setPlayers([]);
      }
      setError('');
    } catch (error) {
      console.error('Error fetching server data:', error);
      setError('Server ma\'lumotlarini olishda xatolik yuz berdi');
    } finally {
      setLoading(false);
    }
  };

  const formatJoinTime = (minutes) => {
    if (minutes < 60) {
      return `${minutes} daqiqa oldin`;
    } else {
      const hours = Math.floor(minutes / 60);
      return `${hours} soat oldin`;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 dark:bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-gray-600 border-t-yellow-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400 dark:text-gray-500">Ma'lumotlar yuklanmoqda...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 dark:bg-gray-950 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 text-shadow-minecraft font-orbitron">
            Onlayn O'yinchilar
          </h1>
          <p className="text-xl text-gray-400 dark:text-gray-500 mb-8">
            Hozirda serverda o'ynayotgan o'yinchilar ro'yxati
          </p>

          {/* Server Status Card */}
          <div className="bg-gray-800 dark:bg-gray-900 rounded-3xl p-8 mb-12 border border-gray-700 dark:border-gray-600 inline-block shadow-2xl backdrop-blur-sm">
            <div className="flex items-center space-x-8">
              <div className="text-center">
                <div className="flex items-center justify-center mb-3">
                  <div className={`w-4 h-4 rounded-full mr-3 shadow-lg ${
                    serverStatus?.online ? 'bg-green-500 animate-pulse shadow-green-500/50' : 'bg-red-500 shadow-red-500/50'
                  }`}></div>
                  <span className={`font-semibold text-lg ${
                    serverStatus?.online ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {serverStatus?.online ? 'ONLINE' : 'OFFLINE'}
                  </span>
                </div>
                <p className="text-sm text-gray-400 dark:text-gray-500">Server holati</p>
              </div>

              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-400 mb-2">
                  {serverStatus?.players?.online || 0}
                </div>
                <p className="text-sm text-gray-400 dark:text-gray-500">Onlayn o'yinchilar</p>
              </div>

              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-2">
                  {serverStatus?.players?.max || 100}
                </div>
                <p className="text-sm text-gray-400 dark:text-gray-500">Maksimal</p>
              </div>
            </div>
          </div>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500 rounded-2xl p-4 text-red-400 text-center mb-8 animate-fadeIn">
            {error}
          </div>
        )}

        {!serverStatus?.online ? (
          <div className="text-center py-24">
            <div className="text-8xl mb-8">😴</div>
            <h2 className="text-3xl font-bold text-white mb-6 font-orbitron">Server offline</h2>
            <p className="text-gray-400 dark:text-gray-500 mb-12 text-lg">
              Server hozirda to'xtatilgan. Keyinroq qayta urinib ko'ring.
            </p>
            <button 
              onClick={fetchServerData}
              className="px-8 py-3 bg-gradient-to-r from-yellow-500 to-yellow-600 text-gray-900 rounded-2xl font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300 btn-glow shadow-xl shadow-yellow-500/25"
            >
              Qayta tekshirish
            </button>
          </div>
        ) : players.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-8xl mb-8">🎮</div>
            <h2 className="text-3xl font-bold text-white mb-6 font-orbitron">Hech kim yo'q</h2>
            <p className="text-gray-400 dark:text-gray-500 mb-12 text-lg">
              Hozirda serverda hech kim o'ynamayapti. Birinchi bo'lib qo'shiling!
            </p>
            <div className="bg-gray-800 dark:bg-gray-900 rounded-2xl p-6 inline-block border border-gray-700 dark:border-gray-600">
              <p className="text-yellow-400 font-mono text-xl font-bold">epicmine.fun:2223</p>
            </div>
          </div>
        ) : (
          <div>
            {/* Players Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {players.map((player, index) => (
                <div 
                  key={player.name}
                  className="bg-gray-800 dark:bg-gray-900 rounded-2xl p-6 border border-gray-700 dark:border-gray-600 hover:border-yellow-500/50 transition-all duration-300 card-hover shadow-xl group"
                >
                  <div className="text-center">
                    {/* Player Avatar */}
                    <div className="relative mb-6">
                      <img
                        src={player.avatar}
                        alt={player.name}
                        className="w-16 h-16 mx-auto rounded-2xl border-2 border-yellow-500/50 group-hover:border-yellow-400 transition-colors duration-300 shadow-lg"
                        onError={(e) => {
                          e.target.src = `https://ui-avatars.com/api/?name=${player.name}&background=FCD34D&color=1F2937&size=64`;
                        }}
                      />
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-gray-800 dark:border-gray-900 flex items-center justify-center shadow-lg shadow-green-500/50">
                        <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                      </div>
                    </div>

                    {/* Player Name */}
                    <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-yellow-400 transition-colors duration-300">{player.name}</h3>
                    <p className="text-sm text-gray-400 dark:text-gray-500 mb-4">
                      {formatJoinTime(player.joinTime)}
                    </p>

                    {/* Player Actions */}
                    <div className="flex space-x-2">
                      <button 
                        onClick={() => window.open(`https://namemc.com/profile/${player.name}`, '_blank')}
                        className="flex-1 px-3 py-2 bg-yellow-500/10 text-yellow-400 rounded-xl text-sm font-medium hover:bg-yellow-500/20 transition-all duration-300 border border-yellow-500/20 hover:border-yellow-500/40"
                      >
                        Profil
                      </button>
                      <button 
                        onClick={() => window.open(`https://crafatar.com/renders/body/${player.name}?size=512&overlay`, '_blank')}
                        className="flex-1 px-3 py-2 bg-blue-500/10 text-blue-400 rounded-xl text-sm font-medium hover:bg-blue-500/20 transition-all duration-300 border border-blue-500/20 hover:border-blue-500/40"
                      >
                        Skin
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Refresh Button */}
            <div className="text-center mt-16">
              <button 
                onClick={fetchServerData}
                className="px-8 py-3 bg-gray-800 dark:bg-gray-900 border border-gray-700 dark:border-gray-600 text-white rounded-2xl font-medium hover:bg-gray-700 dark:hover:bg-gray-800 transition-all duration-300 shadow-lg"
              >
                🔄 Yangilash
              </button>
              <p className="text-sm text-gray-400 dark:text-gray-500 mt-3">
                Ma'lumotlar har 30 soniyada avtomatik yangilanadi
              </p>
            </div>
          </div>
        )}

        {/* Additional Info */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-gray-800 dark:bg-gray-900 rounded-2xl p-8 border border-gray-700 dark:border-gray-600 text-center card-hover shadow-xl">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-lg font-semibold text-white mb-3">Server qoidalari</h3>
            <p className="text-gray-400 dark:text-gray-500 text-sm mb-6">
              Serverda o'ynash uchun qoidalarni o'qib chiqing
            </p>
            <a 
              href="/rules"
              className="inline-block px-6 py-2 bg-gradient-to-r from-yellow-500 to-yellow-600 text-gray-900 rounded-xl text-sm font-medium hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300 shadow-lg shadow-yellow-500/25"
            >
              Qoidalarni o'qish
            </a>
          </div>

          <div className="bg-gray-800 dark:bg-gray-900 rounded-2xl p-8 border border-gray-700 dark:border-gray-600 text-center card-hover shadow-xl">
            <div className="text-4xl mb-4">💬</div>
            <h3 className="text-lg font-semibold text-white mb-3">Jamoaga qo'shilish</h3>
            <p className="text-gray-400 dark:text-gray-500 text-sm mb-6">
              Telegram kanalimizga qo'shilib yangiliklardan xabardor bo'ling
            </p>
            <a 
              href="https://t.me/EpicMineChannel"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-2 bg-blue-500 text-white rounded-xl text-sm font-medium hover:bg-blue-600 transition-all duration-300 shadow-lg shadow-blue-500/25"
            >
              Telegram kanal
            </a>
          </div>

          <div className="bg-gray-800 dark:bg-gray-900 rounded-2xl p-8 border border-gray-700 dark:border-gray-600 text-center card-hover shadow-xl">
            <div className="text-4xl mb-4">💎</div>
            <h3 className="text-lg font-semibold text-white mb-3">Serverga yordam</h3>
            <p className="text-gray-400 dark:text-gray-500 text-sm mb-6">
              Donat qilib server rivojlanishiga hissa qo'shing
            </p>
            <a 
              href="/donate"
              className="inline-block px-6 py-2 bg-gradient-to-r from-yellow-500 to-yellow-600 text-gray-900 rounded-xl text-sm font-medium hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300 shadow-lg shadow-yellow-500/25"
            >
              Donat qilish
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Players;
