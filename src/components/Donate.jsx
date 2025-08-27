import React, { useState } from 'react';

const Donate = () => {
  const [selectedPackage, setSelectedPackage] = useState(null);

  const packages = [
    {
      id: 1,
      name: "VIP",
      price: 50000,
      currency: "UZS",
      color: "from-green-500 to-green-600",
      features: [
        "VIP prefix va chat rangi",
        "10 ta /home nuqtalari",
        "Creative mode (VIP zonada)",
        "Fly ruxsati VIP zonada",
        "Kit vip (har kuni)",
        "Priority join (navbatdan o'tish)"
      ],
      popular: false
    },
    {
      id: 2,
      name: "PREMIUM",
      price: 100000,
      currency: "UZS",
      color: "from-blue-500 to-blue-600",
      features: [
        "PREMIUM prefix va chat rangi",
        "20 ta /home nuqtalari",
        "Creative mode istalgan joyda",
        "Fly ruxsati istalgan joyda",
        "Kit premium (har kuni)",
        "Teleport o'yinchilarga (/tp)",
        "World Edit ruxsati",
        "Priority join"
      ],
      popular: true
    },
    {
      id: 3,
      name: "ELITE",
      price: 200000,
      currency: "UZS",
      color: "from-purple-500 to-purple-600",
      features: [
        "ELITE prefix va chat rangi",
        "Cheksiz /home nuqtalari",
        "Barcha Creative imkoniyatlar",
        "God mode (zarar olmaslik)",
        "Kit elite (har kuni)",
        "Barcha komandalar",
        "Maxsus Elite zona",
        "Priority join"
      ],
      popular: false
    },
    {
      id: 4,
      name: "LEGEND",
      price: 500000,
      currency: "UZS",
      color: "from-yellow-500 to-orange-500",
      features: [
        "LEGEND prefix va chat rangi",
        "Barcha ELITE imkoniyatlar",
        "Maxsus Legend zona",
        "Custom komandalar",
        "Server events'da ustunlik",
        "Shaxsiy bot komanda",
        "1 oylik /nick o'zgartirish",
        "Maximum priority"
      ],
      popular: false
    }
  ];

  const paymentMethods = [
    {
      name: "Payme",
      icon: "💳",
      description: "Payme orqali to'lov",
      available: true
    },
    {
      name: "PayPal",
      icon: "🌐",
      description: "PayPal orqali to'lov",
      available: true
    },
    {
      name: "Bitcoin",
      icon: "₿",
      description: "Bitcoin orqali to'lov",
      available: false
    },
    {
      name: "Uzcard",
      icon: "💰",
      description: "Uzcard orqali to'lov",
      available: true
    }
  ];

  const handlePurchase = (pkg) => {
    alert(`${pkg.name} paketini sotib olish uchun admin bilan bog'laning!\nNarx: ${pkg.price.toLocaleString()} ${pkg.currency}`);
  };

  return (
    <div className="min-h-screen bg-epic-dark py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 minecraft-text">
            Donat Paketlari
          </h1>
          <p className="text-xl text-gray-400 mb-8">
            EPICMINE.FUN serverini qo'llab-quvvatlang va maxsus imkoniyatlarga ega bo'ling
          </p>
          <div className="bg-epic-yellow/10 border border-epic-yellow rounded-xl p-6 inline-block">
            <p className="text-epic-yellow font-semibold">
              🎉 Har qanday donat serverning rivojlanishiga yordam beradi!
            </p>
          </div>
        </div>

        {/* Packages */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {packages.map((pkg) => (
            <div 
              key={pkg.id}
              className={`relative bg-epic-gray rounded-2xl border border-epic-gray-light overflow-hidden card-hover ${
                pkg.popular ? 'ring-2 ring-epic-yellow' : ''
              }`}
            >
              {pkg.popular && (
                <div className="absolute top-0 left-0 right-0 bg-epic-yellow text-epic-darker text-center py-2 font-bold text-sm">
                  MASHHUR TANLOV
                </div>
              )}
              
              <div className={`h-2 bg-gradient-to-r ${pkg.color}`}></div>
              
              <div className="p-6">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-white mb-2">{pkg.name}</h3>
                  <div className="text-3xl font-bold text-epic-yellow mb-1">
                    {pkg.price.toLocaleString()}
                  </div>
                  <div className="text-gray-400">{pkg.currency}</div>
                </div>

                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, index) => (
                    <li key={index} className="flex items-start text-sm">
                      <span className="text-green-400 mr-2 mt-0.5">✓</span>
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => handlePurchase(pkg)}
                  className={`w-full py-3 rounded-lg font-semibold transition-all duration-200 ${
                    pkg.popular
                      ? 'bg-epic-yellow text-epic-darker hover:bg-epic-yellow-light'
                      : 'bg-epic-gray-light text-white hover:bg-epic-yellow hover:text-epic-darker'
                  }`}
                >
                  Sotib olish
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Payment Methods */}
        <div className="bg-epic-gray rounded-2xl p-8 border border-epic-gray-light mb-12">
          <h2 className="text-3xl font-bold text-white mb-6 text-center">
            <span className="mr-3">💳</span>
            To'lov usullari
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {paymentMethods.map((method, index) => (
              <div 
                key={index}
                className={`bg-epic-darker rounded-xl p-6 text-center border border-epic-gray-light ${
                  method.available ? 'opacity-100' : 'opacity-50'
                }`}
              >
                <div className="text-4xl mb-3">{method.icon}</div>
                <h3 className="text-lg font-bold text-white mb-2">{method.name}</h3>
                <p className="text-sm text-gray-400 mb-3">{method.description}</p>
                <span className={`text-xs px-3 py-1 rounded-full ${
                  method.available 
                    ? 'bg-green-500/20 text-green-400' 
                    : 'bg-red-500/20 text-red-400'
                }`}>
                  {method.available ? 'Mavjud' : 'Tez orada'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Why Donate */}
        <div className="bg-epic-gray rounded-2xl p-8 border border-epic-gray-light mb-12">
          <h2 className="text-3xl font-bold text-white mb-6 text-center">
            <span className="mr-3">❤️</span>
            Nima uchun donat qilish kerak?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl mb-4">🖥️</div>
              <h3 className="text-xl font-bold text-white mb-3">Server xarajatlari</h3>
              <p className="text-gray-400">
                Yuqori sifatli server va hosting xizmatlari uchun oylik to'lovlar
              </p>
            </div>
            
            <div className="text-center">
              <div className="text-4xl mb-4">🔧</div>
              <h3 className="text-xl font-bold text-white mb-3">Yangi xususiyatlar</h3>
              <p className="text-gray-400">
                Yangi plugin'lar, o'yin modlari va texnik yaxshilanishlar
              </p>
            </div>
            
            <div className="text-center">
              <div className="text-4xl mb-4">👨‍💼</div>
              <h3 className="text-xl font-bold text-white mb-3">Jamoa ishi</h3>
              <p className="text-gray-400">
                Admin va moderatorlarning mehnat haqi, 24/7 qo'llab-quvvatlash
              </p>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="bg-epic-gray rounded-2xl p-8 border border-epic-gray-light mb-12">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">
            <span className="mr-3">❓</span>
            Tez-tez so'raladigan savollar
          </h2>
          
          <div className="space-y-6">
            <div className="bg-epic-darker rounded-lg p-6">
              <h3 className="text-lg font-bold text-epic-yellow mb-2">
                Donat qilgandan keyin qancha vaqtda imkoniyatlar beriladi?
              </h3>
              <p className="text-gray-300">
                To'lov tasdiqlangandan so'ng 5-10 daqiqa ichida avtomatik ravishda beriladi. 
                Agar kechiksa, admin bilan bog'laning.
              </p>
            </div>
            
            <div className="bg-epic-darker rounded-lg p-6">
              <h3 className="text-lg font-bold text-epic-yellow mb-2">
                Donat imkoniyatlari qancha vaqtga beriladi?
              </h3>
              <p className="text-gray-300">
                Barcha donat paketlari doimiy (lifetime). Faqat server yopilgan taqdirda yo'qoladi.
              </p>
            </div>
            
            <div className="bg-epic-darker rounded-lg p-6">
              <h3 className="text-lg font-bold text-epic-yellow mb-2">
                Pul qaytarish mumkinmi?
              </h3>
              <p className="text-gray-300">
                To'lov qilingan paketlar qaytarilmaydi. Faqat texnik xatoliklar holatida ko'rib chiqiladi.
              </p>
            </div>
            
            <div className="bg-epic-darker rounded-lg p-6">
              <h3 className="text-lg font-bold text-epic-yellow mb-2">
                Discount kodlar bormi?
              </h3>
              <p className="text-gray-300">
                Ha! Telegram kanalimizda va maxsus tadbirlarda discount kodlar e'lon qilinadi.
              </p>
            </div>
          </div>
        </div>

        {/* Contact for Purchase */}
        <div className="text-center">
          <div className="bg-epic-yellow/10 border border-epic-yellow rounded-xl p-8">
            <h3 className="text-2xl font-bold text-white mb-4">Donat qilishga tayyormisiz?</h3>
            <p className="text-gray-400 mb-6">
              Paket tanlang va admin bilan bog'lanib to'lovni amalga oshiring
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="https://t.me/EpicMineChannel"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 bg-epic-yellow text-epic-darker rounded-lg font-semibold hover:bg-epic-yellow-light transition-all duration-200"
              >
                📱 Admin bilan bog'lanish
              </a>
              <a 
                href="/contact"
                className="px-8 py-3 border border-epic-yellow text-epic-yellow rounded-lg font-semibold hover:bg-epic-yellow hover:text-epic-darker transition-all duration-200"
              >
                📞 Boshqa aloqa usullari
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Donate;
