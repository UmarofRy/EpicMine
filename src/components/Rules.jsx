import React from 'react';

const Rules = () => {
  const rules = [
    {
      category: "Umumiy qoidalar",
      icon: "📋",
      items: [
        "Boshqa o'yinchilarga hurmat bilan munosabatda bo'ling",
        "Haqorat, sovuq so'zlar va toxic xulq-atvor taqiqlanadi",
        "Spam, reklama va keraksiz xabarlar yubormang",
        "O'zbek, Rus va Ingliz tillarida gaplashing",
        "Real pul evaziga o'yin narsalarini sotish/sotib olish taqiq"
      ]
    },
    {
      category: "PvP qoidalari",
      icon: "⚔️",
      items: [
        "PvP zonalarda faqat halol o'yin",
        "Teaming (bir nechta odamning biriga qarshi o'ynashi) taqiq",
        "Alt account bilan o'ynash taqiqlanadi",
        "Spawn zonada PvP qilish mumkin emas",
        "O'ldirilgan o'yinchini masxara qilish taqiq"
      ]
    },
    {
      category: "Qurilish qoidalari",
      icon: "🏗️",
      items: [
        "Boshqa o'yinchilarning qurilmalariga zarar yetkazish taqiq",
        "Nopoklik, vulgar rasmlar va yozuvlar taqiqlanadi",
        "Lag keltiradigan qurilmalar taqiq (redstone clocklar)",
        "Boshqalarning uylariga yaqin joyda qurilish taqiq",
        "Server xaritasini buzadigan qurilmalar taqiq"
      ]
    },
    {
      category: "Chat qoidalari",
      icon: "💬",
      items: [
        "Caps Lock bilan yozish (BARCHASI KATTA HARF) taqiq",
        "Bir xil xabarni takrorlash (spam) taqiq",
        "Shaxsiy ma'lumotlarni ulashish taqiq",
        "Boshqa serverlar haqida reklama qilish taqiq",
        "Admin/moderatorlardan yolg'on yordam so'rash taqiq"
      ]
    },
    {
      category: "Cheat/Hack qoidalari",
      icon: "🚫",
      items: [
        "Har qanday cheat, hack, mod ishlatish qat'iyan taqiq",
        "X-Ray, Speed hack, Fly hack va boshqalar taqiq",
        "Auto-clicker va makro dasturlari taqiq",
        "Duplication bug'lardan foydalanish taqiq",
        "Serverni sinab ko'radigan dasturlar taqiq"
      ]
    }
  ];

  const punishments = [
    {
      level: "1-chi ogohlantirish",
      duration: "Ogohlantiruv",
      color: "text-yellow-400",
      reason: "Kichik qoidabuzarlik"
    },
    {
      level: "2-chi ogohlantirish",
      duration: "1 soat mute",
      color: "text-orange-400",
      reason: "Takroriy qoidabuzarlik"
    },
    {
      level: "Vaqtinchalik ban",
      duration: "1-7 kun",
      color: "text-red-400",
      reason: "Jiddiy qoidabuzarlik"
    },
    {
      level: "Doimiy ban",
      duration: "Abadiy",
      color: "text-red-600",
      reason: "Cheat/hack ishlatish"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900 dark:bg-gray-950 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 text-shadow-minecraft font-orbitron">
            Server Qoidalari
          </h1>
          <p className="text-xl text-gray-400 dark:text-gray-500 mb-8">
            EPICMINE.FUN serverida o'ynash uchun qoidalarni o'qib chiqing
          </p>
          <div className="bg-yellow-500/10 border border-yellow-500 rounded-2xl p-6 inline-block backdrop-blur-sm">
            <p className="text-yellow-400 font-semibold">
              ⚠️ Barcha o'yinchilar ushbu qoidalarga amal qilishlari shart!
            </p>
          </div>
        </div>

        {/* Rules Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
          {rules.map((section, index) => (
            <div key={index} className="bg-gray-800 dark:bg-gray-900 rounded-3xl p-8 border border-gray-700 dark:border-gray-600 card-hover shadow-2xl">
              <div className="flex items-center mb-8">
                <div className="text-5xl mr-6">{section.icon}</div>
                <h2 className="text-2xl font-bold text-white font-orbitron">{section.category}</h2>
              </div>
              <ul className="space-y-4">
                {section.items.map((rule, ruleIndex) => (
                  <li key={ruleIndex} className="flex items-start">
                    <span className="text-yellow-400 mr-4 mt-1 flex-shrink-0">•</span>
                    <span className="text-gray-300 dark:text-gray-400 leading-relaxed">{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Punishment System */}
        <div className="bg-gray-800 dark:bg-gray-900 rounded-3xl p-8 border border-gray-700 dark:border-gray-600 mb-16 shadow-2xl">
          <h2 className="text-3xl font-bold text-white mb-8 text-center font-orbitron">
            <span className="mr-4">⚖️</span>
            Jazo tizimi
          </h2>
          <p className="text-gray-400 dark:text-gray-500 text-center mb-12">
            Qoidalarni buzgan o'yinchilarga quyidagi jazolar beriladi:
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {punishments.map((punishment, index) => (
              <div key={index} className="bg-gray-700 dark:bg-gray-800 rounded-2xl p-6 text-center border border-gray-600 dark:border-gray-700 hover:border-gray-500 transition-all duration-300 card-hover">
                <h3 className={`text-lg font-bold mb-3 ${punishment.color}`}>
                  {punishment.level}
                </h3>
                <p className="text-white font-semibold mb-3">{punishment.duration}</p>
                <p className="text-sm text-gray-400 dark:text-gray-500">{punishment.reason}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Appeal Process */}
        <div className="bg-gray-800 dark:bg-gray-900 rounded-3xl p-8 border border-gray-700 dark:border-gray-600 mb-16 shadow-2xl">
          <h2 className="text-3xl font-bold text-white mb-8 text-center font-orbitron">
            <span className="mr-4">📝</span>
            Shikoyat qilish
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl mb-6">📧</div>
              <h3 className="text-xl font-bold text-white mb-4">1. Murojaat yozing</h3>
              <p className="text-gray-400 dark:text-gray-500">
                Noto'g'ri ban/mute oldingiz deb hisoblasangiz, admin bilan bog'laning
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-6">🔍</div>
              <h3 className="text-xl font-bold text-white mb-4">2. Tekshiruv</h3>
              <p className="text-gray-400 dark:text-gray-500">
                Adminlar sizning holatinigzni batafsil ko'rib chiqadilar
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-6">✅</div>
              <h3 className="text-xl font-bold text-white mb-4">3. Qaror</h3>
              <p className="text-gray-400 dark:text-gray-500">
                24 soat ichida sizga javob beriladi va qaror qabul qilinadi
              </p>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <a 
              href="https://t.me/EpicMineChannel"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-10 py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-gray-900 rounded-2xl font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300 btn-glow shadow-xl shadow-yellow-500/25"
            >
              📱 Telegram orqali murojaat
            </a>
          </div>
        </div>

        {/* Important Notes */}
        <div className="bg-red-500/10 border border-red-500 rounded-2xl p-8 mb-12 backdrop-blur-sm">
          <h3 className="text-xl font-bold text-red-400 mb-6">
            <span className="mr-3">⚠️</span>
            Muhim eslatmalar:
          </h3>
          <ul className="space-y-3 text-red-300">
            <li className="flex items-start">
              <span className="mr-3 mt-1">•</span>
              Qoidalarni bilmaslik jazoni bekor qilish uchun sabab emas
            </li>
            <li className="flex items-start">
              <span className="mr-3 mt-1">•</span>
              Adminlar har qanday vaqtda qoidalarni o'zgartirishi mumkin
            </li>
            <li className="flex items-start">
              <span className="mr-3 mt-1">•</span>
              Ban evazion (boshqa account bilan kirish) qat'iyan taqiq
            </li>
            <li className="flex items-start">
              <span className="mr-3 mt-1">•</span>
              Cheat ishlatganlik uchun hech qanday amnistiya yo'q
            </li>
          </ul>
        </div>

        {/* Contact Admin */}
        <div className="text-center">
          <div className="bg-gray-800 dark:bg-gray-900 rounded-2xl p-8 border border-gray-700 dark:border-gray-600 shadow-xl">
            <h3 className="text-2xl font-bold text-white mb-6 font-orbitron">Savollar bormi?</h3>
            <p className="text-gray-400 dark:text-gray-500 mb-8">
              Qoidalar haqida savollaringiz bo'lsa, adminlar bilan bog'laning
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="https://t.me/EpicMineChannel"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 bg-blue-500 text-white rounded-xl font-medium hover:bg-blue-600 transition-all duration-300 shadow-lg shadow-blue-500/25"
              >
                📱 Telegram kanal
              </a>
              <a 
                href="/contact"
                className="px-8 py-3 border border-yellow-500 text-yellow-400 rounded-xl font-medium hover:bg-yellow-500 hover:text-gray-900 transition-all duration-300 shadow-lg hover:shadow-yellow-500/25"
              >
                📞 Aloqa sahifasi
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Rules;
