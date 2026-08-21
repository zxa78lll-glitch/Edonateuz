// EDonate.uz Mock Data

export const INITIAL_TOKENS = 200;

export const GAMES = [
  {
    id: 'g1',
    name: 'Free Fire',
    logoText: 'FREE FIRE',
    logoColor: 'from-amber-500 to-red-600',
    category: 'Shooter',
    rating: 4.9,
    popular: true,
    image: '/images/freefire.jpg',
    bannerBg: 'from-amber-600 to-red-600',
    packages: [
      { id: 'ff1', name: '100+10 Olmosh', price: 14000, bonus: '+100 Token' },
      { id: 'ff2', name: '310+31 Olmosh', price: 42000, bonus: '+100 Token' },
      { id: 'ff3', name: '520+52 Olmosh', price: 68000, bonus: '+100 Token' },
      { id: 'ff4', name: '1060+106 Olmosh', price: 135000, bonus: '+100 Token' },
      { id: 'ff5', name: 'Haftalik Pass', price: 28000, bonus: '+100 Token' },
      { id: 'ff6', name: 'Oylik Pass', price: 120000, bonus: '+100 Token' }
    ]
  },
  {
    id: 'g2',
    name: 'PUBG Mobile',
    logoText: 'PUBG MOBILE',
    logoColor: 'from-yellow-400 to-amber-600',
    category: 'Battle Royale',
    rating: 5.0,
    popular: true,
    image: '/images/pubg.jpg',
    bannerBg: 'from-yellow-500 to-amber-700',
    packages: [
      { id: 'pubg1', name: '60 UC', price: 15000, bonus: '+100 Token' },
      { id: 'pubg2', name: '325 UC', price: 65000, bonus: '+100 Token' },
      { id: 'pubg3', name: '660 UC', price: 130000, bonus: '+100 Token' },
      { id: 'pubg4', name: '1800 UC', price: 340000, bonus: '+100 Token' },
      { id: 'pubg5', name: 'Royale Pass Pack', price: 145000, bonus: '+100 Token' },
      { id: 'pubg6', name: 'Elite Plus Pass', price: 380000, bonus: '+100 Token' }
    ]
  },
  {
    id: 'g3',
    name: 'Roblox',
    logoText: 'ROBLOX',
    logoColor: 'from-red-500 to-rose-700',
    category: 'Sandbox',
    rating: 4.8,
    popular: true,
    image: 'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&w=600&q=80',
    bannerBg: 'from-red-600 to-rose-800',
    packages: [
      { id: 'r1', name: '400 Robux', price: 65000, bonus: '+100 Token' },
      { id: 'r2', name: '800 Robux', price: 125000, bonus: '+100 Token' },
      { id: 'r3', name: '1700 Robux', price: 260000, bonus: '+100 Token' },
      { id: 'r4', name: '4500 Robux', price: 620000, bonus: '+100 Token' },
      { id: 'r5', name: 'Roblox Premium (1 oy)', price: 85000, bonus: '+100 Token' }
    ]
  },
  {
    id: 'g4',
    name: 'Standoff 2',
    logoText: 'STANDOFF 2',
    logoColor: 'from-amber-500 to-orange-600',
    category: 'FPS',
    rating: 4.9,
    popular: true,
    image: 'https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=600&q=80',
    bannerBg: 'from-amber-500 to-orange-700',
    packages: [
      { id: 'so1', name: '100 Gold', price: 22000, bonus: '+100 Token' },
      { id: 'so2', name: '500 Gold', price: 95000, bonus: '+100 Token' },
      { id: 'so3', name: '1000 Gold', price: 180000, bonus: '+100 Token' },
      { id: 'so4', name: '3000 Gold', price: 490000, bonus: '+100 Token' },
      { id: 'so5', name: 'Gold Pass', price: 75000, bonus: '+100 Token' }
    ]
  },
  {
    id: 'g5',
    name: 'Clash of Clans',
    logoText: 'CLASH OF CLANS',
    logoColor: 'from-yellow-400 to-amber-600',
    category: 'Strategy',
    rating: 4.7,
    popular: true,
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=600&q=80',
    bannerBg: 'from-emerald-600 to-teal-800',
    packages: [
      { id: 'coc1', name: '500 Gems', price: 60000, bonus: '+100 Token' },
      { id: 'coc2', name: '1200 Gems', price: 135000, bonus: '+100 Token' },
      { id: 'coc3', name: 'Gold Pass', price: 85000, bonus: '+100 Token' }
    ]
  },
  {
    id: 'g6',
    name: 'Minecraft',
    logoText: 'MINECRAFT',
    logoColor: 'from-green-500 to-emerald-700',
    category: 'RPG',
    rating: 4.9,
    popular: true,
    image: 'https://images.unsplash.com/photo-1627856013091-fed6e4e30025?auto=format&fit=crop&w=600&q=80',
    bannerBg: 'from-green-600 to-emerald-900',
    packages: [
      { id: 'mc1', name: 'Minecoins 1720', price: 120000, bonus: '+100 Token' },
      { id: 'mc2', name: 'Java & Bedrock Litsenziya', price: 350000, bonus: '+100 Token' }
    ]
  },
  {
    id: 'g7',
    name: 'GTA V / Online',
    logoText: 'GTA V ONLINE',
    logoColor: 'from-cyan-400 to-blue-600',
    category: 'Action',
    rating: 5.0,
    popular: true,
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80',
    bannerBg: 'from-cyan-600 to-blue-800',
    packages: [
      { id: 'gta1', name: '$1,250,000 Great White Shark', price: 160000, bonus: '+100 Token' },
      { id: 'gta2', name: '$3,500,000 Whale Shark Card', price: 380000, bonus: '+100 Token' }
    ]
  },
  {
    id: 'g8',
    name: 'Mobile Legends',
    logoText: 'MOBILE LEGENDS',
    logoColor: 'from-blue-500 to-indigo-700',
    category: 'MOBA',
    rating: 4.8,
    popular: false,
    image: 'https://images.unsplash.com/photo-1579373903781-fd5c0c30c4cd?auto=format&fit=crop&w=600&q=80',
    bannerBg: 'from-indigo-600 to-purple-800',
    packages: [
      { id: 'ml1', name: '86 Olmosh', price: 18000, bonus: '+100 Token' },
      { id: 'ml2', name: '257 Olmosh', price: 52000, bonus: '+100 Token' }
    ]
  },
  {
    id: 'g9',
    name: 'Brawl Stars',
    logoText: 'BRAWL STARS',
    logoColor: 'from-purple-500 to-pink-600',
    category: 'Shooter',
    rating: 4.7,
    popular: false,
    image: 'https://images.unsplash.com/photo-1560253023-3ec5d502959f?auto=format&fit=crop&w=600&q=80',
    bannerBg: 'from-purple-600 to-pink-700',
    packages: [
      { id: 'bs1', name: '80 Gem', price: 62000, bonus: '+100 Token' },
      { id: 'bs2', name: 'Brawl Pass Plus', price: 130000, bonus: '+100 Token' }
    ]
  },
  {
    id: 'g10',
    name: 'Genshin Impact',
    logoText: 'GENSHIN IMPACT',
    logoColor: 'from-sky-400 to-indigo-600',
    category: 'RPG',
    rating: 4.9,
    popular: true,
    image: 'https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?auto=format&fit=crop&w=600&q=80',
    bannerBg: 'from-sky-600 to-indigo-800',
    packages: [
      { id: 'gi1', name: 'Blessing of the Welkin Moon', price: 62000, bonus: '+100 Token' },
      { id: 'gi2', name: '980 Genesis Crystals', price: 185000, bonus: '+100 Token' }
    ]
  },
  {
    id: 'g11',
    name: 'Call of Duty: Mobile',
    logoText: 'COD MOBILE',
    logoColor: 'from-zinc-400 to-slate-700',
    category: 'Shooter',
    rating: 4.8,
    popular: false,
    image: 'https://images.unsplash.com/photo-1589241062272-c0a000072dfa?auto=format&fit=crop&w=600&q=80',
    bannerBg: 'from-slate-700 to-zinc-900',
    packages: [{ id: 'cod1', name: '420 CP', price: 68000, bonus: '+100 Token' }]
  },
  {
    id: 'g12',
    name: 'League of Legends',
    logoText: 'LEAGUE OF LEGENDS',
    logoColor: 'from-cyan-400 to-blue-700',
    category: 'MOBA',
    rating: 4.9,
    popular: false,
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80',
    bannerBg: 'from-blue-700 to-cyan-900',
    packages: [{ id: 'lol1', name: '1380 RP', price: 145000, bonus: '+100 Token' }]
  },
  {
    id: 'g13',
    name: 'Valorant',
    logoText: 'VALORANT',
    logoColor: 'from-rose-500 to-red-700',
    category: 'FPS',
    rating: 4.9,
    popular: true,
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=600&q=80',
    bannerBg: 'from-rose-600 to-red-900',
    packages: [{ id: 'val1', name: '1000 VP', price: 135000, bonus: '+100 Token' }]
  },
  {
    id: 'g14',
    name: 'EA Sports FC Mobile',
    logoText: 'FC MOBILE',
    logoColor: 'from-emerald-400 to-green-600',
    category: 'MOBA',
    rating: 4.7,
    popular: false,
    image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=600&q=80',
    bannerBg: 'from-emerald-600 to-green-800',
    packages: [{ id: 'fcm1', name: '520 FC Points', price: 68000, bonus: '+100 Token' }]
  },
  {
    id: 'g15',
    name: 'World of Tanks',
    logoText: 'WORLD OF TANKS',
    logoColor: 'from-amber-600 to-stone-700',
    category: 'Action',
    rating: 4.6,
    popular: false,
    image: 'https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=600&q=80',
    bannerBg: 'from-amber-700 to-stone-900',
    packages: [{ id: 'wot1', name: '2500 Oltin', price: 110000, bonus: '+100 Token' }]
  },
  {
    id: 'g16',
    name: 'Clash Royale',
    logoText: 'CLASH ROYALE',
    logoColor: 'from-blue-400 to-indigo-600',
    category: 'Strategy',
    rating: 4.7,
    popular: false,
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=600&q=80',
    bannerBg: 'from-indigo-600 to-blue-900',
    packages: [{ id: 'cr1', name: '500 Gem', price: 62000, bonus: '+100 Token' }]
  },
  {
    id: 'g17',
    name: 'Apex Legends',
    logoText: 'APEX LEGENDS',
    logoColor: 'from-red-500 to-amber-600',
    category: 'Battle Royale',
    rating: 4.8,
    popular: false,
    image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=600&q=80',
    bannerBg: 'from-red-600 to-amber-800',
    packages: [{ id: 'ap1', name: '1000 Apex Coins', price: 130000, bonus: '+100 Token' }]
  },
  {
    id: 'g18',
    name: 'PUBG New State',
    logoText: 'PUBG NEW STATE',
    logoColor: 'from-cyan-500 to-teal-700',
    category: 'Battle Royale',
    rating: 4.6,
    popular: false,
    image: '/images/pubg.jpg',
    bannerBg: 'from-cyan-700 to-teal-900',
    packages: [{ id: 'pns1', name: '3600 NC', price: 58000, bonus: '+100 Token' }]
  },
  {
    id: 'g19',
    name: 'Steam Wallet',
    logoText: 'STEAM WALLET',
    logoColor: 'from-slate-600 to-blue-900',
    category: 'Platform Gift',
    rating: 5.0,
    popular: true,
    image: 'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&w=600&q=80',
    bannerBg: 'from-slate-800 to-blue-950',
    packages: [{ id: 'st1', name: '$10 Steam Gift Card', price: 140000, bonus: '+100 Token' }]
  },
  {
    id: 'g20',
    name: 'PlayStation Network',
    logoText: 'PLAYSTATION PSN',
    logoColor: 'from-blue-600 to-indigo-800',
    category: 'Console Store',
    rating: 4.9,
    popular: true,
    image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=600&q=80',
    bannerBg: 'from-blue-600 to-indigo-900',
    packages: [{ id: 'ps1', name: '$25 PSN Card', price: 340000, bonus: '+100 Token' }]
  },
  {
    id: 'g21',
    name: 'Xbox Game Pass',
    logoText: 'XBOX GAME PASS',
    logoColor: 'from-green-500 to-emerald-700',
    category: 'Console Subscription',
    rating: 4.8,
    popular: false,
    image: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=600&q=80',
    bannerBg: 'from-green-600 to-lime-800',
    packages: [{ id: 'xb1', name: 'Game Pass Ultimate 1 Oy', price: 110000, bonus: '+100 Token' }]
  },
  {
    id: 'g22',
    name: 'CS2 / CS:GO',
    logoText: 'CS2 / CS:GO',
    logoColor: 'from-amber-500 to-yellow-600',
    category: 'FPS',
    rating: 4.9,
    popular: true,
    image: 'https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=600&q=80',
    bannerBg: 'from-amber-600 to-yellow-800',
    packages: [{ id: 'cs1', name: 'Prime Status Upgrade', price: 195000, bonus: '+100 Token' }]
  },
  {
    id: 'g23',
    name: 'Dota 2',
    logoText: 'DOTA 2',
    logoColor: 'from-red-600 to-rose-900',
    category: 'MOBA',
    rating: 4.8,
    popular: false,
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=600&q=80',
    bannerBg: 'from-red-700 to-rose-950',
    packages: [{ id: 'dt1', name: 'Dota Plus 1 oy', price: 55000, bonus: '+100 Token' }]
  },
  {
    id: 'g24',
    name: 'Asphalt 9: Legends',
    logoText: 'ASPHALT 9',
    logoColor: 'from-purple-600 to-violet-900',
    category: 'Action',
    rating: 4.6,
    popular: false,
    image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=600&q=80',
    bannerBg: 'from-purple-700 to-violet-950',
    packages: [{ id: 'asp1', name: '750 Token Pack', price: 65000, bonus: '+100 Token' }]
  },
  {
    id: 'g25',
    name: 'EA Sports FC 24 (PC)',
    logoText: 'EA FC 24',
    logoColor: 'from-teal-500 to-emerald-700',
    category: 'MOBA',
    rating: 4.8,
    popular: false,
    image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=600&q=80',
    bannerBg: 'from-teal-600 to-emerald-900',
    packages: [{ id: 'fc1', name: 'Standard Edition Key', price: 390000, bonus: '+100 Token' }]
  },
  {
    id: 'g26',
    name: 'Honor of Kings',
    logoText: 'HONOR OF KINGS',
    logoColor: 'from-yellow-500 to-amber-700',
    category: 'MOBA',
    rating: 4.7,
    popular: false,
    image: 'https://images.unsplash.com/photo-1579373903781-fd5c0c30c4cd?auto=format&fit=crop&w=600&q=80',
    bannerBg: 'from-yellow-600 to-amber-900',
    packages: [{ id: 'hok1', name: '400 Tokens', price: 72000, bonus: '+100 Token' }]
  },
  {
    id: 'g27',
    name: 'Hay Day',
    logoText: 'HAY DAY',
    logoColor: 'from-lime-500 to-green-700',
    category: 'Strategy',
    rating: 4.5,
    popular: false,
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80',
    bannerBg: 'from-lime-600 to-green-800',
    packages: [{ id: 'hd1', name: '130 Diamonds', price: 62000, bonus: '+100 Token' }]
  },
  {
    id: 'g28',
    name: 'Boom Beach',
    logoText: 'BOOM BEACH',
    logoColor: 'from-cyan-500 to-blue-700',
    category: 'Strategy',
    rating: 4.5,
    popular: false,
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=600&q=80',
    bannerBg: 'from-cyan-600 to-blue-800',
    packages: [{ id: 'bb1', name: '500 Diamonds', price: 62000, bonus: '+100 Token' }]
  },
  {
    id: 'g29',
    name: 'Need for Speed No Limits',
    logoText: 'NFS NO LIMITS',
    logoColor: 'from-fuchsia-600 to-pink-800',
    category: 'Action',
    rating: 4.7,
    popular: false,
    image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=600&q=80',
    bannerBg: 'from-fuchsia-700 to-pink-900',
    packages: [{ id: 'nfs1', name: '500 Gold', price: 65000, bonus: '+100 Token' }]
  },
  {
    id: 'g30',
    name: 'Rocket League',
    logoText: 'ROCKET LEAGUE',
    logoColor: 'from-blue-500 to-sky-700',
    category: 'Action',
    rating: 4.8,
    popular: false,
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=600&q=80',
    bannerBg: 'from-blue-600 to-sky-800',
    packages: [{ id: 'rl1', name: '1100 Credits', price: 130000, bonus: '+100 Token' }]
  }
];

export const APPS_AND_AI = [
  {
    id: 'app1',
    name: 'Instagram Galochka',
    type: 'Social / Verification',
    badge: 'Galochka VIP',
    isGalochka: true,
    rating: 5.0,
    popular: true,
    image: '/images/galochka.jpg',
    description: "Rasmiy ko'k galochka (Meta Verified) obunasi. Profilingizga 100% rasmiy tasdiqlangan maqom beradi.",
    packages: [
      { id: 'ig1', name: 'Meta Verified (1 Oy)', price: 180000, bonus: '+100 Token' },
      { id: 'ig2', name: 'Meta Verified (3 Oy)', price: 490000, bonus: '+100 Token' },
      { id: 'ig3', name: 'Meta Verified (1 Yillik VIP)', price: 1750000, bonus: '+100 Token' }
    ]
  },
  {
    id: 'app2',
    name: 'Telegram Premium',
    type: 'Messenger',
    badge: 'Top Sotuv',
    rating: 5.0,
    popular: true,
    image: '/images/telegram.jpg',
    description: "Telegram Premium yulduzcha statusi. 4GB fayllar, eksklyuziv stikerlar va audio matnga o'girish.",
    packages: [
      { id: 'tg1', name: '1 Oy Sovg\'a (Gift)', price: 45000, bonus: '+100 Token' },
      { id: 'tg2', name: '3 Oy Obuna', price: 125000, bonus: '+100 Token' },
      { id: 'tg3', name: '6 Oy Obuna', price: 210000, bonus: '+100 Token' },
      { id: 'tg4', name: '12 Oy Obuna (Eng arzon)', price: 340000, bonus: '+100 Token' }
    ]
  },
  {
    id: 'app3',
    name: 'Spotify Premium',
    type: 'Music Stream',
    badge: 'Popular',
    rating: 4.9,
    popular: true,
    image: 'https://images.unsplash.com/photo-1614680376408-81e91ffe3db7?auto=format&fit=crop&w=600&q=80',
    description: "Reklamasiz, oflayn rejimda yuqori sifatli musiqa tinglash.",
    packages: [
      { id: 'sp1', name: '1 Oy Individual', price: 28000, bonus: '+100 Token' },
      { id: 'sp2', name: '3 Oy Individual', price: 75000, bonus: '+100 Token' }
    ]
  },
  {
    id: 'app4',
    name: 'Netflix UHD 4K',
    type: 'Cinema',
    badge: '4K Ultra',
    rating: 4.9,
    popular: true,
    image: 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?auto=format&fit=crop&w=600&q=80',
    description: "Netflix 4K Ultra HD profil. Dunyo serial va filmlarini o'zbek/rus subtitrlari bilan tomosha qiling.",
    packages: [
      { id: 'nf1', name: '1 Oy Shaxsiy Profil', price: 38000, bonus: '+100 Token' },
      { id: 'nf2', name: '3 Oy Shaxsiy Profil', price: 105000, bonus: '+100 Token' }
    ]
  },
  {
    id: 'app5',
    name: 'ITV.uz Premium',
    type: 'Uzbekistan TV',
    badge: 'Milliy TV',
    rating: 4.8,
    popular: true,
    image: 'https://images.unsplash.com/photo-1593789198777-f29bc259780e?auto=format&fit=crop&w=600&q=80',
    description: "O'zbekistondagi eng yirik onlayn kinoteatr va 100+ telekanallar to'plami.",
    packages: [
      { id: 'itv1', name: '1 Oy Premium VIP', price: 22000, bonus: '+100 Token' },
      { id: 'itv2', name: '1 Yillik VIP', price: 190000, bonus: '+100 Token' }
    ]
  },
  {
    id: 'app6',
    name: 'ChatGPT Plus (GPT-4o)',
    type: 'AI Assistant',
    badge: 'AI Pro',
    rating: 5.0,
    popular: true,
    image: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=600&q=80',
    description: "GPT-4o, DALL-E 3 rasmlar yaratish, ovozli muloqot va cheksiz AI kod yozish.",
    packages: [{ id: 'gpt1', name: '1 Oy Plus Akkaunt', price: 240000, bonus: '+100 Token' }]
  },
  {
    id: 'app7',
    name: 'Midjourney Pro',
    type: 'AI Art',
    badge: 'AI Generator',
    rating: 5.0,
    popular: true,
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=600&q=80',
    description: "Dunyoning eng kuchli fotorealistik AI rasm yaratuvchisi.",
    packages: [{ id: 'mj1', name: 'Standard Plan (1 Oy)', price: 340000, bonus: '+100 Token' }]
  },
  {
    id: 'app8',
    name: 'Claude Pro (Anthropic)',
    type: 'AI Assistant',
    badge: 'AI Coding',
    rating: 4.9,
    popular: false,
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
    description: "Claude 3.5 Sonnet arxitekturasi bilan ishlovchi eng aqlli AI yordamchi.",
    packages: [{ id: 'cl1', name: '1 Oy Pro Akkaunt', price: 240000, bonus: '+100 Token' }]
  },
  {
    id: 'app9',
    name: 'CapCut Pro',
    type: 'Video Editor',
    badge: 'Editing',
    rating: 4.9,
    popular: true,
    image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=600&q=80',
    description: "Montajchilar va TikTok/Reels uchun barcha Pro efektlar va suhbat subtitrlari.",
    packages: [{ id: 'cc1', name: '1 Oy Pro Sub', price: 75000, bonus: '+100 Token' }]
  },
  {
    id: 'app10',
    name: 'Canva Pro',
    type: 'Graphic Design',
    badge: 'Pro Design',
    rating: 4.8,
    popular: false,
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=600&q=80',
    description: "Prezentatsiya, shablolar, background remover va cheksiz shriftlar.",
    packages: [{ id: 'cn1', name: '1 Oy Pro Edu/Team', price: 25000, bonus: '+100 Token' }]
  },
  {
    id: 'app11',
    name: 'Duolingo Super',
    type: 'Education',
    badge: 'Languages',
    rating: 4.7,
    popular: false,
    image: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=600&q=80',
    description: "Chet tillarini reklamasiz, cheksiz yuraklar bilan o'rganing.",
    packages: [{ id: 'duo1', name: '1 Yillik Super Duolingo', price: 140000, bonus: '+100 Token' }]
  },
  {
    id: 'app12',
    name: 'YouTube Premium',
    type: 'Video Stream',
    badge: 'Ad-Free',
    rating: 4.9,
    popular: true,
    image: 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?auto=format&fit=crop&w=600&q=80',
    description: "YouTube-da reklamalarsiz videolar va Youtube Music premium xizmati.",
    packages: [{ id: 'yt1', name: '6 Oy Shaxsiy Sub', price: 95000, bonus: '+100 Token' }]
  },
  {
    id: 'app13',
    name: 'ExpressVPN Premium',
    type: 'Security / VPN',
    badge: 'Fast VPN',
    rating: 4.8,
    popular: false,
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80',
    description: "Dunyo bo'ylab yuqori tezlikdagi xavfsiz internet ulanishi.",
    packages: [{ id: 'vpn1', name: '1 Oy Akkaunt', price: 45000, bonus: '+100 Token' }]
  },
  {
    id: 'app14',
    name: 'NordVPN Premium',
    type: 'Security / VPN',
    badge: 'Secure VPN',
    rating: 4.8,
    popular: false,
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80',
    description: "Xavfsiz va shifrlangan tarmoq.",
    packages: [{ id: 'nv1', name: '1 Yillik Premium', price: 180000, bonus: '+100 Token' }]
  },
  {
    id: 'app15',
    name: 'Discord Nitro',
    type: 'Social / Gaming',
    badge: 'Nitro Boost',
    rating: 4.9,
    popular: true,
    image: 'https://images.unsplash.com/photo-1614680376593-902f749f7ffc?auto=format&fit=crop&w=600&q=80',
    description: "Server boostlar, HD strim, istalgan emojilar va animatsiyalar.",
    packages: [{ id: 'dn1', name: '1 Oy Nitro Boost', price: 65000, bonus: '+100 Token' }]
  },
  {
    id: 'app16',
    name: 'Adobe Creative Cloud',
    type: 'Design & Video',
    badge: 'All Apps',
    rating: 4.9,
    popular: false,
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=600&q=80',
    description: "Photoshop, Illustrator, Premiere Pro va 20+ Adobe ilovalari to'liq obunasi.",
    packages: [{ id: 'adb1', name: '1 Oy Barcha Ilovalar', price: 290000, bonus: '+100 Token' }]
  },
  {
    id: 'app17',
    name: 'GitHub Copilot',
    type: 'AI Coding',
    badge: 'Developer',
    rating: 4.9,
    popular: false,
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80',
    description: "Dasturchilar uchun VS Code va IDE larda AI avto-to'ldirish.",
    packages: [{ id: 'gh1', name: '1 Oy Individual Sub', price: 110000, bonus: '+100 Token' }]
  },
  {
    id: 'app18',
    name: 'Notion AI',
    type: 'Productivity',
    badge: 'Notes AI',
    rating: 4.7,
    popular: false,
    image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=600&q=80',
    description: "Esdaliklar, loyihalar va matnlarni tartiblash uchun sun'iy intellekt.",
    packages: [{ id: 'nt1', name: '1 Oy Notion AI Add-on', price: 95000, bonus: '+100 Token' }]
  },
  {
    id: 'app19',
    name: 'Grammarly Premium',
    type: 'Education / Writing',
    badge: 'English AI',
    rating: 4.8,
    popular: false,
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=600&q=80',
    description: "Ingliz tili gramatika va uslubini mukammal tuzatuvchi AI.",
    packages: [{ id: 'grm1', name: '1 Oy Premium', price: 85000, bonus: '+100 Token' }]
  },
  {
    id: 'app20',
    name: 'Apple Music',
    type: 'Music Stream',
    badge: 'Lossless HD',
    rating: 4.8,
    popular: false,
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80',
    description: "Apple qurilmalari uchun yuqori ovoz sifatli musiqiy servis.",
    packages: [{ id: 'am1', name: '3 Oy Taklifnoma', price: 45000, bonus: '+100 Token' }]
  },
  {
    id: 'app21',
    name: 'Kinopoisk HD Premium',
    type: 'Cinema',
    badge: 'Filmlar',
    rating: 4.7,
    popular: false,
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=600&q=80',
    description: "Yandex Plus va Kinopoisk kinoteatri barcha seriallar bilan.",
    packages: [{ id: 'kp1', name: '1 Oy Yandex Plus', price: 25000, bonus: '+100 Token' }]
  }
];

export const INITIAL_MARKETPLACE_ACCOUNTS = [
  {
    id: 'acc1',
    title: 'Instagram 50k Obunachi + Ko\'k Galochkali Official Profil',
    type: 'Instagram',
    hasGalochka: true,
    price: 3200000,
    seller: 'UzMarket_VIP',
    verifiedSeller: true,
    stats: '52,400 obunachi, 98% o\'zbek auditoriya',
    image: '/images/galochka.jpg',
    description: 'Instagram Meta Verified rasmiy ko\'k galochkasi bor, kontent faol, reklama tushumi yuqori.'
  },
  {
    id: 'acc2',
    title: 'PUBG Mobile M416 Glacier Max + 14-Sezon Conqueror',
    type: 'PUBG Mobile',
    hasGalochka: false,
    price: 2500000,
    seller: 'PUBG_Pro_Uz',
    verifiedSeller: true,
    stats: 'Level 74, 5 ta Mifik Qurol, 65+ Mifik kiyim',
    image: '/images/pubg.jpg',
    description: 'Super top akkaunt! M416 Glacier max darajada. Twitter va Facebook ulangan, to\'liq beriladi.'
  },
  {
    id: 'acc3',
    title: 'YouTube 18,500 Sub Monetizatsiya Yoniq (USD Tushum)',
    type: 'YouTube',
    hasGalochka: false,
    price: 1950000,
    seller: 'MediaGroup_Uz',
    verifiedSeller: true,
    stats: '18.5k obunachi, AdSense ulangan',
    image: 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?auto=format&fit=crop&w=600&q=80',
    description: 'Tech va Gaming yo\'nalishidagi original kontentli YouTube kanal. Qoidabuzarlik yo\'q.'
  },
  {
    id: 'acc4',
    title: 'Free Fire V-Badge (V-Galochka) + Titan SCAR + Cobra MP40',
    type: 'Free Fire',
    hasGalochka: true,
    price: 1800000,
    seller: 'FF_Legend',
    verifiedSeller: true,
    stats: 'Level 72, 500k+ Like, V-Badge',
    image: '/images/freefire.jpg',
    description: 'V-Galochkasi bor rasmiy streamer akkaunti. Kamdan-kam uchraydigan eski pass va qurol skinlari.'
  },
  {
    id: 'acc5',
    title: 'Standoff 2 Karambit Gold + StatTrak Dragon Skinlar',
    type: 'Standoff 2',
    hasGalochka: false,
    price: 780000,
    seller: 'Standoff_Trade',
    verifiedSeller: false,
    stats: 'Gold Star, 1500+ soat',
    image: 'https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=600&q=80',
    description: 'Pichoq va qo\'lqop skinlari bilan to\'liq jihozlangan inventar.'
  },
  {
    id: 'acc6',
    title: 'Clash of Clans Town Hall 16 Max + 6-Inshootchi',
    type: 'Clash of Clans',
    hasGalochka: false,
    price: 1100000,
    seller: 'Chief_Coc',
    verifiedSeller: true,
    stats: 'TH16 Max, 4800 Gem, Supercell ID',
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=600&q=80',
    description: 'Devorlar va qahramonlar maksimal darajada yuksalgan.'
  }
];

export const WHEEL_PRIZES = [
  { id: 1, label: '50 TOKEN', type: 'token', amount: 50, color: '#3b82f6', textColor: '#ffffff' },
  { id: 2, label: 'TELEGRAM PREMIUM', type: 'item', name: '1 Oy Telegram Premium', color: '#8b5cf6', textColor: '#ffffff' },
  { id: 3, label: '100 TOKEN', type: 'token', amount: 100, color: '#10b981', textColor: '#ffffff' },
  { id: 4, label: '10,000 SO\'M CHEGIRMA', type: 'voucher', code: 'EDONATE10K', color: '#f59e0b', textColor: '#ffffff' },
  { id: 5, label: '60 PUBG UC', type: 'item', name: '60 PUBG UC Code', color: '#ef4444', textColor: '#ffffff' },
  { id: 6, label: '200 TOKEN', type: 'token', amount: 200, color: '#06b6d4', textColor: '#ffffff' },
  { id: 7, label: 'GALOCHKA 20% OFF', type: 'voucher', code: 'GALOCHKA20', color: '#ec4899', textColor: '#ffffff' },
  { id: 8, label: '500 TOKEN JACKPOT', type: 'token', amount: 500, color: '#eab308', textColor: '#000000' }
];
