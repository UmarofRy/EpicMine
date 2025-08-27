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
    <div className="min-h-screen bg-epic-dark py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 minecraft-text">
            Server Qoidalari
          </h1>
          <p className="text-xl text-gray-400 mb-8">
            EPICMINE.FUN serverida o'ynash uchun qoidalarni o'qib chiqing
          </p>
          <div className="bg-epic-yellow/10 border border-epic-yellow rounded-xl p-6 inline-block">
            <p className="text-epic-yellow font-semibold">
              ⚠️ Barcha o'yinchilar ushbu qoidalarga amal qilishlari shart!
            </p>
          </div>
        </div>

        {/* Rules Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {rules.map((section, index) => (
            <div key={index} className="bg-epic-gray rounded-2xl p-8 border border-epic-gray-light card-hover">
              <div className="flex items-center mb-6">
                <div className="text-4xl mr-4">{section.icon}</div>
                <h2 className="text-2xl font-bold text-white">{section.category}</h2>
              </div>
              <ul className="space-y-3">
                {section.items.map((rule, ruleIndex) => (
                  <li key={ruleIndex} className="flex items-start">
                    <span className="text-epic-yellow mr-3 mt-1">•</span>
                    <span className="text-gray-300 leading-relaxed">{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Punishment System */}
        <div className="bg-epic-gray rounded-2xl p-8 border border-epic-gray-light mb-12">
          <h2 className="text-3xl font-bold text-white mb-6 text-center">
            <span className="mr-3">⚖️</span>
            Jazo tizimi
          </h2>
          <p className="text-gray-400 text-center mb-8">
            Qoidalarni buzgan o'yinchilarga quyidagi jazolar beriladi:
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {punishments.map((punishment, index) => (
              <div key={index} className="bg-epic-darker rounded-xl p-6 text-center border border-epic-gray-light">
                <h3 className={`text-lg font-bold mb-2 ${punishment.color}`}>
                  {punishment.level}
                </h3>
                <p className="text-white font-semibold mb-2">{punishment.duration}</p>
                <p className="text-sm text-gray-400">{punishment.reason}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Appeal Process */}
        <div className="bg-epic-gray rounded-2xl p-8 border border-epic-gray-light mb-12">
          <h2 className="text-3xl font-bold text-white mb-6 text-center">
            <span className="mr-3">📝</span>
            Shikoyat qilish
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-4xl mb-4">📧</div>
              <h3 className="text-xl font-bold text-white mb-2">1. Murojaat yozing</h3>
              <p className="text-gray-400">
                Noto'g'ri ban/mute oldingiz deb hisoblasangiz, admin bilan bog'laning
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="text-xl font-bold text-white mb-2">2. Tekshiruv</h3>
              <p className="text-gray-400">
                Adminlar sizning holatinigzni batafsil ko'rib chiqadilar
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">✅</div>
              <h3 className="text-xl font-bold text-white mb-2">3. Qaror</h3>
              <p className="text-gray-400">
                24 soat ichida sizga javob beriladi va qaror qabul qilinadi
              </p>
            </div>
          </div>
          
          <div className="text-center mt-8">
            <a 
              href="https://t.me/EpicMineChannel"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-3 bg-epic-yellow text-epic-darker rounded-lg font-semibold hover:bg-epic-yellow-light transition-all duration-200"
            >
              📱 Telegram orqali murojaat
            </a>
          </div>
        </div>

        {/* Important Notes */}
        <div className="bg-red-500/10 border border-red-500 rounded-xl p-6 mb-8">
          <h3 className="text-xl font-bold text-red-400 mb-4">
            <span className="mr-2">⚠️</span>
            Muhim eslatmalar:
          </h3>
          <ul className="space-y-2 text-red-300">
            <li>• Qoidalarni bilmaslik jazoni bekor qilish uchun sabab emas</li>
            <li>• Adminlar har qanday vaqtda qoidalarni o'zgartirishi mumkin</li>
            <li>• Ban evazion (boshqa account bilan kirish) qat'iyan taqiq</li>
            <li>• Cheat ishlatganlik uchun hech qanday amnistiya yo'q</li>
          </ul>
        </div>

        {/* Contact Admin */}
        <div className="text-center">
          <div className="bg-epic-gray rounded-xl p-8 border border-epic-gray-light">
            <h3 className="text-2xl font-bold text-white mb-4">Savollar bormi?</h3>
            <p className="text-gray-400 mb-6">
              Qoidalar haqida savollaringiz bo'lsa, adminlar bilan bog'laning
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="https://t.me/EpicMineChannel"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-all duration-200"
              >
                📱 Telegram kanal
              </a>
              <a 
                href="/contact"
                className="px-6 py-3 border border-epic-yellow text-epic-yellow rounded-lg font-medium hover:bg-epic-yellow hover:text-epic-darker transition-all duration-200"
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
