import React, { useState, useEffect } from 'react';

const Bans = () => {
  const [bans, setBans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const bansPerPage = 10;

  // Mock ban data - in real app this would come from API
  const mockBans = [
    {
      id: 1,
      playerName: "TestPlayer1",
      reason: "Cheat ishlatish (X-Ray)",
      bannedBy: "Admin",
      banDate: "2024-01-15T10:30:00Z",
      banType: "permanent",
      isActive: true
    },
    {
      id: 2,
      playerName: "ToxicUser",
      reason: "Haqorat va toxic xulq-atvor",
      bannedBy: "Moderator1",
      banDate: "2024-01-20T14:15:00Z",
      banType: "temporary",
      expiryDate: "2024-01-27T14:15:00Z",
      isActive: true
    },
    {
      id: 3,
      playerName: "SpammerBot",
      reason: "Spam va reklama",
      bannedBy: "Admin",
      banDate: "2024-01-18T09:45:00Z",
      banType: "permanent",
      isActive: true
    },
    {
      id: 4,
      playerName: "GrieferKid",
      reason: "Boshqalarning qurilishini buzish",
      bannedBy: "Moderator2",
      banDate: "2024-01-22T16:20:00Z",
      banType: "temporary",
      expiryDate: "2024-01-29T16:20:00Z",
      isActive: true
    },
    {
      id: 5,
      playerName: "FlyHacker",
      reason: "Fly hack ishlatish",
      bannedBy: "Admin",
      banDate: "2024-01-10T11:00:00Z",
      banType: "permanent",
      isActive: true
    }
  ];

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setBans(mockBans);
      setLoading(false);
    }, 1000);
  }, []);

  const getTimeAgo = (dateString) => {
    const now = new Date();
    const banDate = new Date(dateString);
    const diffInSeconds = Math.floor((now - banDate) / 1000);

    if (diffInSeconds < 60) return 'Hozir';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} daqiqa oldin`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} soat oldin`;
    return `${Math.floor(diffInSeconds / 86400)} kun oldin`;
  };

  const isExpired = (banType, expiryDate) => {
    if (banType === 'permanent') return false;
    return new Date() > new Date(expiryDate);
  };

  const getRemainingTime = (expiryDate) => {
    if (!expiryDate) return null;
    const now = new Date();
    const expiry = new Date(expiryDate);
    const diffInSeconds = Math.floor((expiry - now) / 1000);

    if (diffInSeconds <= 0) return 'Muddati tugagan';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} daqiqa qoldi`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} soat qoldi`;
    return `${Math.floor(diffInSeconds / 86400)} kun qoldi`;
  };

  // Filter bans based on search term
  const filteredBans = bans.filter(ban =>
    ban.playerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    ban.reason.toLowerCase().includes(searchTerm.toLowerCase()) ||
    ban.bannedBy.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination
  const indexOfLastBan = currentPage * bansPerPage;
  const indexOfFirstBan = indexOfLastBan - bansPerPage;
  const currentBans = filteredBans.slice(indexOfFirstBan, indexOfLastBan);
  const totalPages = Math.ceil(filteredBans.length / bansPerPage);

  if (loading) {
    return (
      <div className="min-h-screen bg-epic-dark flex items-center justify-center">
        <div className="text-center">
          <div className="loading-spinner mx-auto mb-4"></div>
          <p className="text-gray-400">Ban ro'yxati yuklanmoqda...</p>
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
            Ban Ro'yxati
          </h1>
          <p className="text-xl text-gray-400 mb-8">
            EPICMINE.FUN serverida banlangan o'yinchilar ro'yxati
          </p>
        </div>

        {/* Search */}
        <div className="bg-epic-gray rounded-xl p-6 border border-epic-gray-light mb-8">
          <div className="max-w-md mx-auto">
            <input
              type="text"
              placeholder="O'yinchi nomi, sabab yoki admin nomi..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 bg-epic-darker border border-epic-gray-light rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-epic-yellow focus:border-transparent"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-epic-gray rounded-xl p-6 border border-epic-gray-light text-center">
            <div className="text-3xl font-bold text-red-400 mb-2">{bans.length}</div>
            <div className="text-gray-400">Jami banlar</div>
          </div>
          <div className="bg-epic-gray rounded-xl p-6 border border-epic-gray-light text-center">
            <div className="text-3xl font-bold text-orange-400 mb-2">
              {bans.filter(ban => ban.banType === 'temporary').length}
            </div>
            <div className="text-gray-400">Vaqtinchalik banlar</div>
          </div>
          <div className="bg-epic-gray rounded-xl p-6 border border-epic-gray-light text-center">
            <div className="text-3xl font-bold text-red-600 mb-2">
              {bans.filter(ban => ban.banType === 'permanent').length}
            </div>
            <div className="text-gray-400">Doimiy banlar</div>
          </div>
        </div>

        {/* Ban List */}
        {currentBans.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-6">🔍</div>
            <h2 className="text-2xl font-bold text-white mb-4">
              {searchTerm ? 'Hech narsa topilmadi' : 'Ban ro\'yxati bo\'sh'}
            </h2>
            <p className="text-gray-400">
              {searchTerm ? 'Boshqa kalit so\'z bilan qidiring' : 'Hozircha hech kim banlanmagan'}
            </p>
          </div>
        ) : (
          <>
            <div className="bg-epic-gray rounded-xl border border-epic-gray-light overflow-hidden mb-8">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-epic-darker">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                        O'yinchi
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                        Sabab
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                        Admin
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                        Sana
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                        Turi
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                        Holat
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-epic-gray-light">
                    {currentBans.map((ban) => {
                      const expired = isExpired(ban.banType, ban.expiryDate);
                      const remainingTime = getRemainingTime(ban.expiryDate);
                      
                      return (
                        <tr key={ban.id} className="hover:bg-epic-darker/50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <img
                                src={`https://crafatar.com/avatars/${ban.playerName}?size=40&overlay`}
                                alt={ban.playerName}
                                className="w-10 h-10 rounded-lg mr-3"
                                onError={(e) => {
                                  e.target.src = `https://ui-avatars.com/api/?name=${ban.playerName}&background=FF0000&color=FFFFFF&size=40`;
                                }}
                              />
                              <div>
                                <div className="text-sm font-medium text-white">{ban.playerName}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="text-sm text-gray-300 max-w-xs truncate" title={ban.reason}>
                              {ban.reason}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                            {ban.bannedBy}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                            {getTimeAgo(ban.banDate)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                              ban.banType === 'permanent'
                                ? 'bg-red-100 text-red-800'
                                : 'bg-orange-100 text-orange-800'
                            }`}>
                              {ban.banType === 'permanent' ? 'Doimiy' : 'Vaqtinchalik'}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {ban.banType === 'permanent' ? (
                              <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800">
                                Doimiy
                              </span>
                            ) : expired ? (
                              <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                                Tugagan
                              </span>
                            ) : (
                              <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800">
                                {remainingTime}
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center space-x-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 bg-epic-gray text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-epic-gray-light transition-all duration-200"
                >
                  ← Oldingi
                </button>

                <span className="px-4 py-2 bg-epic-yellow text-epic-darker rounded-lg font-semibold">
                  {currentPage} / {totalPages}
                </span>

                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 bg-epic-gray text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-epic-gray-light transition-all duration-200"
                >
                  Keyingi →
                </button>
              </div>
            )}
          </>
        )}

        {/* Appeal Info */}
        <div className="bg-epic-gray rounded-2xl p-8 border border-epic-gray-light mt-12">
          <h2 className="text-2xl font-bold text-white mb-4 text-center">
            <span className="mr-2">📝</span>
            Banningiz noto'g'ri deb hisoblaysizmi?
          </h2>
          <p className="text-gray-400 text-center mb-6">
            Agar banlanganingiz noto'g'ri deb hisoblasangiz, appeal (shikoyat) yuboring
          </p>
          <div className="text-center">
            <a 
              href="https://t.me/EpicMineChannel"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-3 bg-epic-yellow text-epic-darker rounded-lg font-semibold hover:bg-epic-yellow-light transition-all duration-200"
            >
              📱 Appeal yuborish
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Bans;
