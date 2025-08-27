import React, { useState, useEffect } from 'react';
import '../styles/Players.css';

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
      <div className="loading-container">
        <div className="loading-content">
          <div className="loading-spinner"></div>
          <p className="loading-text">Ma'lumotlar yuklanmoqda...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="players-container">
      <div className="players-content">
        {/* Header */}
        <div className="players-header">
          <h1 className="players-title">
            Onlayn O'yinchilar
          </h1>
          <p className="players-subtitle">
            Hozirda serverda o'ynayotgan o'yinchilar ro'yxati
          </p>

          {/* Server Status Card */}
          <div className="server-status-card">
            <div className="status-grid">
              <div className="status-item">
                <div className="status-label">Server holati</div>
                <div className="status-indicator-container">
                  <div className={`status-indicator-large ${serverStatus?.online ? 'online' : 'offline'}`}></div>
                  <span className={`status-value ${serverStatus?.online ? 'online' : 'offline'}`}>
                    {serverStatus?.online ? 'ONLINE' : 'OFFLINE'}
                  </span>
                </div>
                <p className="count-label">
                  {serverStatus?.online ? `Versiya: ${serverStatus.version || '1.20.x'}` : 'Server to\'xtatilgan'}
                </p>
              </div>

              <div className="status-item">
                <div className="status-label">Onlayn o'yinchilar</div>
                <div className="player-count">
                  {serverStatus?.players?.online || 0}
                </div>
                <p className="count-label">Hozirda o'ynayapti</p>
              </div>

              <div className="status-item">
                <div className="status-label">Maksimal</div>
                <div className="max-players">
                  {serverStatus?.players?.max || 100}
                </div>
                <p className="count-label">Eng ko'p</p>
              </div>
            </div>
          </div>
        </div>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {!serverStatus?.online ? (
          <div className="empty-state">
            <div className="empty-icon">😴</div>
            <h2 className="empty-title">Server offline</h2>
            <p className="empty-description">
              Server hozirda to'xtatilgan. Keyinroq qayta urinib ko'ring.
            </p>
            <button 
              onClick={fetchServerData}
              className="retry-button"
            >
              Qayta tekshirish
            </button>
          </div>
        ) : players.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🎮</div>
            <h2 className="empty-title">Hech kim yo'q</h2>
            <p className="empty-description">
              Hozirda serverda hech kim o'ynamayapti. Birinchi bo'lib qo'shiling!
            </p>
            <div className="server-ip-display">
              <p className="server-ip-text">epicmine.fun:2223</p>
            </div>
          </div>
        ) : (
          <div>
            {/* Players Grid */}
            <div className="players-grid">
              {players.map((player, index) => (
                <div 
                  key={player.name}
                  className="player-card"
                >
                  <div className="player-info">
                    {/* Player Avatar */}
                    <div className="player-avatar-container">
                      <img
                        src={player.avatar}
                        alt={player.name}
                        className="player-avatar"
                        onError={(e) => {
                          e.target.src = `https://ui-avatars.com/api/?name=${player.name}&background=FCD34D&color=1F2937&size=64`;
                        }}
                      />
                      <div className="online-indicator">
                        <div className="online-pulse"></div>
                      </div>
                    </div>

                    {/* Player Name */}
                    <h3 className="player-name">{player.name}</h3>
                    <p className="player-join-time">
                      {formatJoinTime(player.joinTime)}
                    </p>

                    {/* Player Actions */}
                    <div className="player-actions">
                      <button 
                        onClick={() => window.open(`https://namemc.com/profile/${player.name}`, '_blank')}
                        className="action-button profile"
                      >
                        Profil
                      </button>
                      <button 
                        onClick={() => window.open(`https://crafatar.com/renders/body/${player.name}?size=512&overlay`, '_blank')}
                        className="action-button skin"
                      >
                        Skin
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Refresh Button */}
            <div className="refresh-container">
              <button 
                onClick={fetchServerData}
                className="refresh-button"
              >
                🔄 Yangilash
              </button>
              <p className="refresh-note">
                Ma'lumotlar har 30 soniyada avtomatik yangilanadi
              </p>
            </div>
          </div>
        )}

        {/* Additional Info */}
        <div className="additional-info">
          <div className="info-card">
            <div className="info-icon">🎯</div>
            <h3 className="info-title">Server qoidalari</h3>
            <p className="info-description">
              Serverda o'ynash uchun qoidalarni o'qib chiqing
            </p>
            <a 
              href="/rules"
              className="info-button"
            >
              Qoidalarni o'qish
            </a>
          </div>

          <div className="info-card">
            <div className="info-icon">💬</div>
            <h3 className="info-title">Jamoaga qo'shilish</h3>
            <p className="info-description">
              Telegram kanalimizga qo'shilib yangiliklardan xabardor bo'ling
            </p>
            <a 
              href="https://t.me/EpicMineChannel"
              target="_blank"
              rel="noopener noreferrer"
              className="info-button secondary"
            >
              Telegram kanal
            </a>
          </div>

          <div className="info-card">
            <div className="info-icon">💎</div>
            <h3 className="info-title">Serverga yordam</h3>
            <p className="info-description">
              Donat qilib server rivojlanishiga hissa qo'shing
            </p>
            <a 
              href="/donate"
              className="info-button"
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
