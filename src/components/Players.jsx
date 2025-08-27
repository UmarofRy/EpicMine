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
      <div className="min-h-screen bg-epic-dark flex items-center justify-center">
        <div className="text-center">
          <div className="loading-spinner mx-auto mb-4"></div>
          <p className="text-gray-400">Ma'lumotlar yuklanmoqda...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-epic-dark py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 minecraft-text">
            Onlayn O'yinchilar
          </h1>
          <p className="text-xl text-gray-400 mb-8">
            Hozirda serverda o'ynayotgan o'yinchilar ro'yxati
          </p>

          {/* Server Status Card */}
          <div className="bg-epic-gray rounded-2xl p-6 mb-8 border border-epic-gray-light inline-block">
            <div className="flex items-center space-x-6">
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <div className={`w-4 h-4 rounded-full mr-2 ${
                    serverStatus?.online ? 'bg-green-500 animate-pulse' : 'bg-red-500'
                  }`}></div>
                  <span className={`font-semibold ${
                    serverStatus?.online ? 'text-green-500' : 'text-red-500'
                  }`}>
                    {serverStatus?.online ? 'ONLINE' : 'OFFLINE'}
                  </span>
                </div>
                <p className="text-sm text-gray-400">Server holati</p>
              </div>

              <div className="text-center">
                <div className="text-2xl font-bold text-epic-yellow mb-1">
                  {serverStatus?.players?.online || 0}
                </div>
                <p className="text-sm text-gray-400">Onlayn o'yinchilar</p>
              </div>

              <div className="text-center">
                <div className="text-2xl font-bold text-white mb-1">
                  {serverStatus?.players?.max || 100}
                </div>
                <p className="text-sm text-gray-400">Maksimal</p>
              </div>
            </div>
          </div>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500 rounded-lg p-4 text-red-400 text-center mb-8">
            {error}
          </div>
        )}

        {!serverStatus?.online ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-6">😴</div>
            <h2 className="text-2xl font-bold text-white mb-4">Server offline</h2>
            <p className="text-gray-400 mb-8">
              Server hozirda to'xtatilgan. Keyinroq qayta urinib ko'ring.
            </p>
            <button 
              onClick={fetchServerData}
              className="px-6 py-3 bg-epic-yellow text-epic-darker rounded-lg font-semibold hover:bg-epic-yellow-light transition-all duration-200"
            >
              Qayta tekshirish
            </button>
          </div>
        ) : players.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-6">🎮</div>
            <h2 className="text-2xl font-bold text-white mb-4">Hech kim yo'q</h2>
            <p className="text-gray-400 mb-8">
              Hozirda serverda hech kim o'ynamayapti. Birinchi bo'lib qo'shiling!
            </p>
            <div className="bg-epic-gray/50 rounded-lg p-4 inline-block">
              <p className="text-epic-yellow font-mono">epicmine.fun:2223</p>
            </div>
          </div>
        ) : (
          <div>
            {/* Players Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {players.map((player, index) => (
                <div 
                  key={player.name}
                  className="bg-epic-gray rounded-xl p-6 border border-epic-gray-light hover:border-epic-yellow/50 transition-all duration-300 card-hover"
                >
                  <div className="text-center">
                    {/* Player Avatar */}
                    <div className="relative mb-4">
                      <img
                        src={player.avatar}
                        alt={player.name}
                        className="w-16 h-16 mx-auto rounded-lg border-2 border-epic-yellow/50"
                        onError={(e) => {
                          e.target.src = `https://ui-avatars.com/api/?name=${player.name}&background=FFD700&color=0D1117&size=64`;
                        }}
                      />
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-epic-gray flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                      </div>
                    </div>

                    {/* Player Name */}
                    <h3 className="text-lg font-semibold text-white mb-1">{player.name}</h3>
                    <p className="text-sm text-gray-400 mb-3">
                      {formatJoinTime(player.joinTime)}
                    </p>

                    {/* Player Actions */}
                    <div className="flex space-x-2">
                      <button 
                        onClick={() => window.open(`https://namemc.com/profile/${player.name}`, '_blank')}
                        className="flex-1 px-3 py-2 bg-epic-yellow/10 text-epic-yellow rounded-lg text-sm font-medium hover:bg-epic-yellow/20 transition-all duration-200"
                      >
                        Profil
                      </button>
                      <button 
                        onClick={() => window.open(`https://crafatar.com/renders/body/${player.name}?size=512&overlay`, '_blank')}
                        className="flex-1 px-3 py-2 bg-blue-500/10 text-blue-400 rounded-lg text-sm font-medium hover:bg-blue-500/20 transition-all duration-200"
                      >
                        Skin
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Refresh Button */}
            <div className="text-center mt-12">
              <button 
                onClick={fetchServerData}
                className="px-6 py-3 bg-epic-gray border border-epic-gray-light text-white rounded-lg font-medium hover:bg-epic-gray-light transition-all duration-200"
              >
                🔄 Yangilash
              </button>
              <p className="text-sm text-gray-400 mt-2">
                Ma'lumotlar har 30 soniyada avtomatik yangilanadi
              </p>
            </div>
          </div>
        )}

        {/* Additional Info */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-epic-gray rounded-xl p-6 border border-epic-gray-light text-center">
            <div className="text-3xl mb-3">🎯</div>
            <h3 className="text-lg font-semibold text-white mb-2">Server qoidalari</h3>
            <p className="text-gray-400 text-sm mb-4">
              Serverda o'ynash uchun qoidalarni o'qib chiqing
            </p>
            <a 
              href="/rules"
              className="inline-block px-4 py-2 bg-epic-yellow text-epic-darker rounded-lg text-sm font-medium hover:bg-epic-yellow-light transition-all duration-200"
            >
              Qoidalarni o'qish
            </a>
          </div>

          <div className="bg-epic-gray rounded-xl p-6 border border-epic-gray-light text-center">
            <div className="text-3xl mb-3">💬</div>
            <h3 className="text-lg font-semibold text-white mb-2">Jamoaga qo'shilish</h3>
            <p className="text-gray-400 text-sm mb-4">
              Telegram kanalimizga qo'shilib yangiliklardan xabardor bo'ling
            </p>
            <a 
              href="https://t.me/EpicMineChannel"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-all duration-200"
            >
              Telegram kanal
            </a>
          </div>

          <div className="bg-epic-gray rounded-xl p-6 border border-epic-gray-light text-center">
            <div className="text-3xl mb-3">💎</div>
            <h3 className="text-lg font-semibold text-white mb-2">Serverga yordam</h3>
            <p className="text-gray-400 text-sm mb-4">
              Donat qilib server rivojlanishiga hissa qo'shing
            </p>
            <a 
              href="/donate"
              className="inline-block px-4 py-2 bg-epic-yellow text-epic-darker rounded-lg text-sm font-medium hover:bg-epic-yellow-light transition-all duration-200"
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
