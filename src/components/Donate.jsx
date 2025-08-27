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
    const notification = document.createElement('div');
    notification.innerHTML = `
      <div class="text-white">
        <strong>${pkg.name}</strong> paketini sotib olish uchun admin bilan bog'laning!<br>
        <span class="text-yellow-300">Narx: ${pkg.price.toLocaleString()} ${pkg.currency}</span>
      </div>
    `;
    notification.className = 'fixed top-4 right-4 bg-blue-500 text-white px-6 py-4 rounded-2xl shadow-lg z-50 animate-fadeIn max-w-sm';
    document.body.appendChild(notification);
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 5000);
  };

  return (
    <div className="min-h-screen bg-gray-900 dark:bg-gray-950 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 text-shadow-minecraft font-orbitron">
            Donat Paketlari
          </h1>
          <p className="text-xl text-gray-400 dark:text-gray-500 mb-8">
            EPICMINE.FUN serverini qo'llab-quvvatlang va maxsus imkoniyatlarga ega bo'ling
          </p>
          <div className="bg-yellow-500/10 border border-yellow-500 rounded-2xl p-6 inline-block backdrop-blur-sm">
            <p className="text-yellow-400 font-semibold">
              🎉 Har qanday donat serverning rivojlanishiga yordam beradi!
            </p>
          </div>
        </div>

        {/* Packages */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {packages.map((pkg) => (
            <div 
              key={pkg.id}
              className={`relative bg-gray-800 dark:bg-gray-900 rounded-3xl border border-gray-700 dark:border-gray-600 overflow-hidden card-hover shadow-2xl ${
                pkg.popular ? 'ring-2 ring-yellow-500 scale-105' : ''
              }`}
            >
              {pkg.popular && (
                <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-yellow-500 to-yellow-600 text-gray-900 text-center py-3 font-bold text-sm">
                  MASHHUR TANLOV
                </div>
              )}
              
              <div className={`h-2 bg-gradient-to-r ${pkg.color}`}></div>
              
              <div className="p-8">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-white mb-3 font-orbitron">{pkg.name}</h3>
                  <div className="text-4xl font-bold text-yellow-400 mb-2">
                    {pkg.price.toLocaleString()}
                  </div>
                  <div className="text-gray-400 dark:text-gray-500">{pkg.currency}</div>
                </div>

                <ul className="space-y-3 mb-10">
                  {pkg.features.map((feature, index) => (
                    <li key={index} className="flex items-start text-sm">
                      <span className="text-green-400 mr-3 mt-1 flex-shrink-0">✓</span>
                      <span className="text-gray-300 dark:text-gray-400">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => handlePurchase(pkg)}
                  className={`w-full py-3 rounded-2xl font-semibold transition-all duration-300 shadow-lg ${
                    pkg.popular
                      ? 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-gray-900 hover:from-yellow-400 hover:to-yellow-500 shadow-yellow-500/25'
                      : 'bg-gray-700 dark:bg-gray-800 text-white hover:bg-yellow-500 hover:text-gray-900 border border-gray-600 dark:border-gray-700 hover:border-yellow-500'
                  }`}
                >
                  Sotib olish
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Payment Methods */}
        <div className="bg-gray-800 dark:bg-gray-900 rounded-3xl p-8 border border-gray-700 dark:border-gray-600 mb-16 shadow-2xl">
          <h2 className="text-3xl font-bold text-white mb-8 text-center font-orbitron">
            <span className="mr-4">💳</span>
            To'lov usullari
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {paymentMethods.map((method, index) => (
              <div 
                key={index}
                className={`bg-gray-700 dark:bg-gray-800 rounded-2xl p-6 text-center border border-gray-600 dark:border-gray-700 transition-all duration-300 ${
                  method.available ? 'opacity-100 hover:border-gray-500' : 'opacity-50'
                }`}
              >
                <div className="text-5xl mb-4">{method.icon}</div>
                <h3 className="text-lg font-bold text-white mb-3">{method.name}</h3>
                <p className="text-sm text-gray-400 dark:text-gray-500 mb-4">{method.description}</p>
                <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                  method.available 
                    ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                    : 'bg-red-500/20 text-red-400 border border-red-500/30'
                }`}>
                  {method.available ? 'Mavjud' : 'Tez orada'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Why Donate */}
        <div className="bg-gray-800 dark:bg-gray-900 rounded-3xl p-8 border border-gray-700 dark:border-gray-600 mb-16 shadow-2xl">
          <h2 className="text-3xl font-bold text-white mb-8 text-center font-orbitron">
            <span className="mr-4">❤️</span>
            Nima uchun donat qilish kerak?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl mb-6">🖥️</div>
              <h3 className="text-xl font-bold text-white mb-4">Server xarajatlari</h3>
              <p className="text-gray-400 dark:text-gray-500">
                Yuqori sifatli server va hosting xizmatlari uchun oylik to'lovlar
              </p>
            </div>
            
            <div className="text-center">
              <div className="text-5xl mb-6">🔧</div>
              <h3 className="text-xl font-bold text-white mb-4">Yangi xususiyatlar</h3>
              <p className="text-gray-400 dark:text-gray-500">
                Yangi plugin'lar, o'yin modlari va texnik yaxshilanishlar
              </p>
            </div>
            
            <div className="text-center">
              <div className="text-5xl mb-6">👨‍💼</div>
              <h3 className="text-xl font-bold text-white mb-4">Jamoa ishi</h3>
              <p className="text-gray-400 dark:text-gray-500">
                Admin va moderatorlarning mehnat haqi, 24/7 qo'llab-quvvatlash
              </p>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="bg-gray-800 dark:bg-gray-900 rounded-3xl p-8 border border-gray-700 dark:border-gray-600 mb-16 shadow-2xl">
          <h2 className="text-3xl font-bold text-white mb-12 text-center font-orbitron">
            <span className="mr-4">❓</span>
            Tez-tez so'raladigan savollar
          </h2>
          
          <div className="space-y-6">
            <div className="bg-gray-700 dark:bg-gray-800 rounded-2xl p-6 border border-gray-600 dark:border-gray-700">
              <h3 className="text-lg font-bold text-yellow-400 mb-3">
                Donat qilgandan keyin qancha vaqtda imkoniyatlar beriladi?
              </h3>
              <p className="text-gray-300 dark:text-gray-400">
                To'lov tasdiqlangandan so'ng 5-10 daqiqa ichida avtomatik ravishda beriladi. 
                Agar kechiksa, admin bilan bog'laning.
              </p>
            </div>
            
            <div className="bg-gray-700 dark:bg-gray-800 rounded-2xl p-6 border border-gray-600 dark:border-gray-700">
              <h3 className="text-lg font-bold text-yellow-400 mb-3">
                Donat imkoniyatlari qancha vaqtga beriladi?
              </h3>
              <p className="text-gray-300 dark:text-gray-400">
                Barcha donat paketlari doimiy (lifetime). Faqat server yopilgan taqdirda yo'qoladi.
              </p>
            </div>
            
            <div className="bg-gray-700 dark:bg-gray-800 rounded-2xl p-6 border border-gray-600 dark:border-gray-700">
              <h3 className="text-lg font-bold text-yellow-400 mb-3">
                Pul qaytarish mumkinmi?
              </h3>
              <p className="text-gray-300 dark:text-gray-400">
                To'lov qilingan paketlar qaytarilmaydi. Faqat texnik xatoliklar holatida ko'rib chiqiladi.
              </p>
            </div>
            
            <div className="bg-gray-700 dark:bg-gray-800 rounded-2xl p-6 border border-gray-600 dark:border-gray-700">
              <h3 className="text-lg font-bold text-yellow-400 mb-3">
                Discount kodlar bormi?
              </h3>
              <p className="text-gray-300 dark:text-gray-400">
                Ha! Telegram kanalimizda va maxsus tadbirlarda discount kodlar e'lon qilinadi.
              </p>
            </div>
          </div>
        </div>

        {/* Contact for Purchase */}
        <div className="text-center">
          <div className="bg-yellow-500/10 border border-yellow-500 rounded-2xl p-8 backdrop-blur-sm">
            <h3 className="text-2xl font-bold text-white mb-6 font-orbitron">Donat qilishga tayyormisiz?</h3>
            <p className="text-gray-400 dark:text-gray-500 mb-8">
              Paket tanlang va admin bilan bog'lanib to'lovni amalga oshiring
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="https://t.me/EpicMineChannel"
                target="_blank"
                rel="noopener noreferrer"
                className="px-10 py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-gray-900 rounded-2xl font-semibold hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300 btn-glow shadow-xl shadow-yellow-500/25"
              >
                📱 Admin bilan bog'lanish
              </a>
              <a 
                href="/contact"
                className="px-10 py-4 border border-yellow-500 text-yellow-400 rounded-2xl font-semibold hover:bg-yellow-500 hover:text-gray-900 transition-all duration-300 shadow-lg hover:shadow-yellow-500/25"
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
