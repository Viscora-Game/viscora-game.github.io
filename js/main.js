/**
 * CyberCore Interactive - Main Application Script
 */

// ==========================================================================
// 1. OYUN VERİTABANI (GAMES DATA)
// ==========================================================================
const GAMES_DATABASE = {
  viscora: {
    id: 'viscora',
    title: 'VISCORA',
    subtitle: '2D Physical Precision Platformer',
    category: '2D Platformer',
    status: 'Yayında (Google Play & Web)',
    statusClass: 'badge-live',
    cover: 'assets/images/viscora_cover.jpg',
    icon: 'assets/images/viscora_icon.png',
    screenshots: [
      'assets/images/viscora_cover.jpg',
      'assets/images/viscora_icon.png'
    ],
    overview: 'Viscora, milisaniyelik reflekslerin ve saf fizik tabanlı hareket mekaniklerinin ön planda olduğu zorlu bir 2D hassasiyet platformer oyunudur. Oyuncu, yerçekimi ivmesi, duvar tırmanışı, zıplama tamponlama (jump buffering) ve coyote time gibi e-spor düzeyinde hassas mekaniklerle tasarlanmış bölümlerde engelleri aşarak en hızlı süreye ulaşmaya çalışır.',
    lore: 'Viscora evreni; mekanik kulelerin, sivri dişli tuzakların ve siber anomali labirentlerinin arasında geçen amansız bir mücadeleyi konu alır. Her aşama oyuncunun kas hafızasını ve ritmik tepki hızını test eder.',
    techStack: [
      'HTML5 Canvas 2D',
      'Vanilla JavaScript (ES6+)',
      'FastAPI (Python Backend)',
      'Capacitor & Android Native (AAB/APK)',
      'Web Audio API',
      'PWA & Offline Cache'
    ],
    controls: [
      { key: 'A / D veya ◄ / ►', action: 'Yatay Hareket & Koşma' },
      { key: 'Space / W / ▲', action: 'Hassas Zıplama & Duvar Sıçraması' },
      { key: 'S / ▼', action: 'Hızlı Alçalma & Kayma' },
      { key: 'R', action: 'Bölümü Yeniden Başlat (Hızlı Reset)' },
      { key: 'Dokunmatik', action: 'Mobil Sanal D-Pad & Zıplama Butonu' }
    ],
    highlights: [
      'Gecikmesiz 60 FPS Canvas render mimarisi',
      'Gerçek zamanlı küresel skor tablosu (Leaderboard)',
      'Çentikli telefon ekranları için CSS Safe Area desteği',
      'Google Play Store onaylı Android Native yayın mimarisi'
    ],
    links: [
      { label: '🌐 Canlı Web Sürümü (www.viscoragame.com)', url: 'https://www.viscoragame.com/', primary: true },
      { label: '📱 Google Play Store Sayfası', url: 'https://play.google.com/store/apps/dev?id=5656382228588702142', primary: false }
    ]
  },

  'maze-of-fear': {
    id: 'maze-of-fear',
    title: 'Maze of Fear',
    subtitle: 'PSX Retro 3D First-Person Survival Horror',
    category: '3D & Korku',
    status: 'Tamamlandı / 60 FPS WebGL',
    statusClass: 'badge-live',
    cover: 'assets/images/maze_of_fear_feature.png',
    icon: 'assets/images/maze_of_fear_icon.png',
    screenshots: [
      'assets/images/maze_of_fear_cover.png',
      'assets/images/maze_of_fear_feature.png',
      'assets/images/maze_of_fear_logo.png'
    ],
    overview: 'Maze of Fear, 90\'ların efsanevi PlayStation 1 hayatta kalma-korku klasiklerinin (Silent Hill, Resident Evil) estetiğini modern WebGL teknolojileriyle doğrudan tarayıcıya taşıyan birinci şahıs bir labirent oyunudur. Zifiri karanlık koridorlarda yalnızca askeri el fenerinin zayıf huzmesine güvenebilirsiniz.',
    lore: 'Kendinizi nemli duvarlar, çürüyen sarmaşıklar ve boğucu gri bir sis tabakasının ortasında buluyorsunuz. Havanın kasveti ve uzaktan gelen tekinsiz fısıltılar, labirentin yaşayan bir organizma gibi sizi yutmaya çalıştığını hissettiriyor. Çıkış kapılarını açacak anahtarları bulmalı, enerjinizi (stamina) yönetmeli ve karanlıktaki varlıklara yakalanmadan kaçmalısınız.',
    techStack: [
      'Three.js (WebGL 3D Engine)',
      'NearestFilter PSX Dokuları',
      'Dinamik Spot Işık & Gölge Motoru',
      'Gerçek Zamanlı Sis & Ambient Occlusion',
      'Web Audio 3D Mekansal Ses',
      'Dinamik Fener Sallantısı (Flashlight Sway & Bobbing)'
    ],
    controls: [
      { key: 'W / A / S / D', action: 'Karakter Hareketi' },
      { key: 'Mouse', action: 'Görüş Açısı & Fener Yönlendirme' },
      { key: 'F', action: 'Taktik El Feneri Aç / Kapat' },
      { key: 'Shift', action: 'Koşma (Stamina Tüketir)' },
      { key: 'E / Space', action: 'Etkileşim (Sandık, Kapı, Anahtar)' },
      { key: 'M', action: 'Labirent Haritası (Eşya Bulunduysa)' }
    ],
    highlights: [
      'Sıfır eklenti ile tarayıcıda doğrudan 60 FPS WebGL akıcılığı',
      'Stamina tükenince başlayan gerçekçi nefes nefese kalma ve yavaşlama',
      'Koridorları boydan boya kapatan demir parmaklıklı barikatlar ve kilit bulmacaları',
      'PSX estetiğini yansıtan piksel-filtreli özel render boru hattı'
    ],
    links: [
      { label: '🎮 Oyunu Doğrudan Oyna / Test Sahnesi', url: '../Maze of Fear/index.html', primary: true },
      { label: '📄 Hikaye & Lore Dosyası', url: '#', primary: false }
    ]
  },

  'esle-gitsin': {
    id: 'esle-gitsin',
    title: 'Eşle Gitsin 3D !',
    subtitle: 'Match & Go! 3D - Fizik & Kart Eşleme Bulmacası',
    category: 'Bulmaca & 3D',
    status: 'Google Play & PC Yayında',
    statusClass: 'badge-live',
    cover: 'assets/images/esle_gitsin_feature.png',
    icon: 'assets/images/esle_gitsin_icon.png',
    screenshots: [
      'assets/images/esle_gitsin_pc.jpg',
      'assets/images/esle_gitsin_ss1.png',
      'assets/images/esle_gitsin_ss2.png'
    ],
    overview: 'Eşle Gitsin 3D (Match & Go! 3D), dinamik 3D kart eşleme, fizik etkileşimleri ve zengin meta-oyun mekaniklerini bir araya getiren canlı bir bulmaca oyunudur. Oyuncular 5 yuvalı tepsileri dolmadan aynı kartları eşleştirerek tahtayı temizlemeye çalışır.',
    lore: 'Klasik eşleştirme mekaniklerini şans çarkı, bulmaca günlüğü, sürpriz sandıklar ve acil durum güçlendiricileri (İpucu, +1 Ek Yuva, Karıştırma) ile harmanlayarak bağımlılık yapan ve hem mobilde hem Google Play Games PC ortamında çalışan kapsamlı bir yapım.',
    techStack: [
      'Three.js / WebGL 3D',
      'MongoDB Canlı Veritabanı & Lider Tablosu',
      'Google Play Games PC Entegrasyonu',
      'TWA & Native AdMob Mimarisi',
      'Çok Dilli Sistem (Türkçe, Almanca, Fransızca, Portekizce vb.)',
      'PWA Çevrimdışı Bellekleme'
    ],
    controls: [
      { key: 'Sol Tık / Dokunma', action: '3D Kartı Tepsiye Seç' },
      { key: 'Sürükle', action: '3D Kart Yığınını İncele' },
      { key: 'Booster 1', action: 'Otomatik Eşleşme İpucu' },
      { key: 'Booster 2', action: '+1 Ek Yuva Açma' },
      { key: 'Booster 3', action: 'Tüm Kartları Karıştırma' }
    ],
    highlights: [
      'Google Play Games PC onaylı masaüstü performansı',
      '2 Farklı Oyun Modu: Rahatlatıcı Klasik ve Heyecanlı Zaman Modu',
      'Karakter Günlüğü ve Koleksiyon albümü',
      'Yüksek çözünürlüklü dokular ve optimize edilmiş bellek yönetimi'
    ],
    links: [
      { label: '📱 Google Play Store Sayfası', url: 'https://play.google.com/store/apps/dev?id=5656382228588702142', primary: true },
      { label: '🖥️ Google Play Games PC Sürümü', url: 'https://play.google.com/store/apps/dev?id=5656382228588702142', primary: false }
    ]
  },

  'tower-defense': {
    id: 'tower-defense',
    title: 'Taktik Çağ Savunması',
    subtitle: '2D Top-Down Tactical Tower Defense Engine',
    category: 'Strateji',
    status: '🔒 Geliştirme Aşamasında (Yakında)',
    statusClass: 'badge-upcoming',
    cover: 'assets/images/coming_soon_tower_defense.svg',
    icon: 'assets/images/cybercore_logo.png',
    screenshots: [
      'assets/images/coming_soon_tower_defense.svg'
    ],
    overview: 'Taktik Çağ Savunması, modüler yöneticileri (GameManager, WaveManager, EnemyManager, TowerManager), çöp toplayıcısız (GC-free) 150 parçacıklı efekt havuzunu ve Web Audio API osilatörleriyle çalışan jeneratif chiptune müzik motorunu barındıran gelişmiş bir kule savunma oyunudur.',
    lore: 'Kraliyet Kalesi\'ne doğru akın eden 20 kademeli zırhlı birlikler, hava filoları ve devasa boss akınlarına karşı vadi, çöl, kar, bataklık, lav ve krallık temalı 6 farklı savaş alanında taktik kuleler inşa edin.',
    techStack: [
      'Vanilla ES6 Modüler Mimari',
      'Canvas 2D Yüksek Performanslı Render',
      'Web Audio API Prosedürel Ses Sentezleyicisi',
      'GC-Free Decal & Particle Pooling (150 Havuz)',
      'CSS Safe Area & Responsive Tasarım'
    ],
    controls: [
      { key: 'Fare Sol Tık / Dokunma', action: 'Kule Yerleştirme ve Lv1-10 Yükseltme' },
      { key: 'F1 veya D Tuşu', action: 'Gerçek Zamanlı Debug & Performans HUD' },
      { key: '1 - 6', action: 'Hızlı Kule Seçimi' }
    ],
    highlights: [
      '20 Kademeli dalga tasarımı ve Final Boss dövüşü',
      'Seviyeye göre dinamik jeneratif arka plan müziği sentezi',
      'Kule seviyesine göre değişen namlu geri tepmesi (recoil) ve alev efektleri'
    ],
    links: [
      { label: '⚡ Geliştirme Süreci Devam Ediyor (Yakında)', url: '#games', primary: true }
    ]
  },

  'proje-osman': {
    id: 'proje-osman',
    title: 'Anomali Protokolü',
    subtitle: 'Atmosferik Psikolojik Gözlem & Anomali Tespiti',
    category: 'Bulmaca & 3D',
    status: '🔒 Gizli Protokol / Yakında',
    statusClass: 'badge-upcoming',
    cover: 'assets/images/coming_soon_anomali.svg',
    icon: 'assets/images/cybercore_logo.png',
    screenshots: [
      'assets/images/coming_soon_anomali.svg'
    ],
    overview: 'Yüksek çözünürlüklü görüntü analizleri, anomali işaretleme protokolleri ve gizem dolu olay örgüleriyle oyuncunun dikkat ve algısını zorlayan deneysel bir dedektiflik/gözlem projesi.',
    lore: 'Siber gözlem kameralarındaki ufak bozulmalar, gölgelerin yer değiştirmesi ve ortam seslerindeki mikroskobik sapmalar büyük bir anomali zincirinin habercisi.',
    techStack: [
      'JavaScript ES6+',
      'HD Görüntü Analiz Motoru',
      'Olay Güdümlü (Event-Driven) Arayüz Mimarisi'
    ],
    controls: [
      { key: 'Fare & Zoom', action: 'Fotoğraf İnceleme ve Odaklanma' },
      { key: 'Sol Tık', action: 'Anomali İşaretleme ve Raporlama' }
    ],
    highlights: [
      'Gerçekçi kamera filtreleri ve gren efektleri',
      'Katmanlı dedektiflik hikaye anlatımı'
    ],
    links: [
      { label: '🔍 Protokol Dosyası Kilitli (Yakında)', url: '#games', primary: true }
    ]
  },

  'jelly-climb': {
    id: 'jelly-climb',
    title: 'Jelly Climb',
    subtitle: 'Vertical Slingshot Arcade & Procedural Boss Climb',
    category: 'Arcade & Mobil',
    status: 'iOS & Android / Yayında',
    statusClass: 'badge-live',
    cover: 'assets/images/jelly_climb_cover.png',
    icon: 'assets/images/jelly_climb_icon.png',
    screenshots: [
      'assets/images/jelly_climb_cover.png',
      'assets/images/jelly_climb_ss1.png',
      'assets/images/jelly_climb_ss2.png',
      'assets/images/jelly_climb_ss3.png'
    ],
    overview: 'Jelly Climb, 9:16 dikey mobil ekranlar için geliştirilmiş; duvardan duvara yapışkan sapan mekaniği (slingshot), hacim korumalı esneme fiziği (squash & stretch), çift modlu MongoDB küresel sıralama sistemi ve prosedürel seviye jeneratörü barındıran hızlı ve tatmin edici bir arcade tırmanış oyunudur.',
    lore: 'Biyolüminesans jöle karakterinizle derin mağaralardan (Cavern) başlayıp Mor Vadi, Bulutlar, Buzul Zirvesi ve Kozmos katmanlarına tırmanın! Yükselen kızgın magmadan kaçın, dikenli tuzakları ve buz duvarlarını aşın, dev Boss Craggo ile yüzleşin!',
    techStack: [
      'HTML5 Canvas 2D Yüksek Performans',
      'Capacitor (iOS App Store & Android TWA)',
      'MongoDB Canlı Çift Modlu Skor Tablosu',
      'Sticky Slingshot & Squash Physics',
      'Web Audio API Jeneratif Synth',
      'Haptic Feedback Titreşim API'
    ],
    controls: [
      { key: 'Sürükle & Bırak', action: 'Sapan Fırlatma ve Yön Nişangahı' },
      { key: 'Tempo Çarpanı (x1-x5)', action: 'Hızlı Fırlatma Serileriyle Hızlanma' },
      { key: 'Close Call', action: 'Tuzakların Yanından Geçince Ağır Çekim' }
    ],
    highlights: [
      '2 Farklı Oyun Modu: Sonsuz Klasik Tırmanış ve Yükselen Magma (Rising Floor)',
      'Devasa Boss Savaşı: Craggo ve özel saldırı fazları',
      '5 Biyolüminesans renk paleti ve 6 açılabilir gardırop aksesuarı',
      'iOS App Store ve Google Play uyumlu yerel Capacitor mimarisi'
    ],
    links: [
      { label: '🎮 Oyunu Test Et / Yerel Sunucu', url: '../New Game/index.html', primary: true }
    ]
  },

  'word-and-world': {
    id: 'word-and-world',
    title: 'Word & World',
    subtitle: 'Kelime Avı ve Dünya Keşfi Oyunu',
    category: 'Bulmaca & Trivia',
    status: 'Web & Mobil / Yayında',
    statusClass: 'badge-live',
    cover: 'assets/images/word_world_cover.png',
    icon: 'assets/images/word_world_icon.png',
    screenshots: [
      'assets/images/word_world_cover.png',
      'assets/images/word_world_ss1.jpg',
      'assets/images/word_world_ss2.jpg',
      'assets/images/word_world_ss3.png'
    ],
    overview: 'Word & World, Wordle mekaniğinden ilham alan; taktiksel futbol sahaları, kült sinema, bilim, coğrafya, doğa ve gastronomi ile zenginleştirilmiş premium 3D casual mobil kelime ve genel kültür bulmaca oyunudur.',
    lore: '8 Büyük Keşif Dünyası ve 32 alt kategoride toplam 275+ zengin seviye! Şampiyonlar Ligi ve efsane ilk 11 futbol sahalarından Oscar ödüllü başyapıtlara, kuantum fiziğinden dünya mutfaklarına uzanan entelektüel ve sürükleyici bir keşif serüveni.',
    techStack: [
      'React 19 & Modern Component Mimari',
      'Tailwind CSS v4 Yüksek Performans UI',
      'Vite Hızlı Derleme Altyapısı',
      'Canvas Confetti Parçacık Kutlamaları',
      'Responsive Mobile-First PWA Mimarisi'
    ],
    controls: [
      { key: 'Klavye / Sanal Tuşlar', action: 'Harf Girişi ve Kelime Tahmini' },
      { key: 'Taktik Saha İnceleme', action: 'Futbolcu Dizilişine Göre Takım Tahmini' },
      { key: 'İpucu Kartları', action: 'Kültürel & Ansiklopedik Bilgi Notu Açma' }
    ],
    highlights: [
      '20 Efsane İlk 11 taktik sahası ve takım tahmin modu',
      '8 Büyük Dünya: Spor, Sinema, Tarih, Bilim, Coğrafya, Doğa, Müzik, Mutfak',
      '275+ Zengin Seviye ve özel ansiklopedik başarı kartları',
      'Göz alıcı modern tipografi ve dinamik kutlama efektleri'
    ],
    links: [
      { label: '🌍 Oyunu Başlat / Web Demo', url: '../Kelime Avı Oyunu/index.html', primary: true }
    ]
  },

  'survi-run': {
    id: 'survi-run',
    title: 'Survi Run',
    subtitle: 'Fast-Paced Horde Survival Roguelite',
    category: 'Strateji & Roguelite',
    status: 'Erken Erişim / Alpha',
    statusClass: 'badge-rc',
    cover: 'assets/images/survi_run_cover.svg',
    icon: 'assets/images/survi_run_hero.png',
    screenshots: [
      'assets/images/survi_run_cover.svg'
    ],
    overview: 'Survi Run, dalga dalga gelen yüzlerce düşman sürüsü arasında hayatta kalmaya çalıştığınız, dinamik yetenek seçimleri ve akıcı dövüş dinamikleri barındıran hızlı tempolu bir 2D Horde Roguelite oyunudur.',
    lore: 'Arenada hayatta kalmak için savaş sanatları (Warfare), hareket kabiliyeti (Mobility) ve savunma (Defense) ağaçlarını doğru kombine etmeli, seviye atladıkça yeni pasif güçlendirmeleri seçerek boss akınlarını püskürtmelisiniz.',
    techStack: [
      'TypeScript & Katı Tip Güvenliği',
      'Vite Geliştirme Ortamı',
      'HTML5 Canvas 2D Horde AI Motoru',
      'Optimize Sürü Algoritması (Boids / Swarm)'
    ],
    controls: [
      { key: 'W / A / S / D veya Sanal Joystick', action: 'Karakter Yönlendirme & Kaçınma' },
      { key: 'Otomatik Hedefleme', action: 'En Yakın Düşmana Akıllı Taarruz' }
    ],
    highlights: [
      'Ekranda aynı anda yüzlerce düşman varken 60 FPS akıcılık',
      'Üç ana yetenek dalı: Taarruz, Çeviklik ve Zırh',
      'Hızlı ve bağımlılık yapan roguelite ilerleme döngüsü'
    ],
    links: [
      { label: '⚔️ Alfa Sürümünü Test Et', url: '../Survi Run/index.html', primary: true }
    ]
  },

  'martiva': {
    id: 'martiva',
    title: 'MARTIVA',
    subtitle: 'Mobil Idle / Tycoon Süpermarket Simülasyonu',
    category: 'Tycoon & Simülasyon',
    status: 'Oynanabilir Demo',
    statusClass: 'badge-live',
    cover: 'assets/images/martiva_cover.svg',
    icon: 'assets/images/cybercore_logo.png',
    screenshots: [
      'assets/images/martiva_cover.svg'
    ],
    overview: 'MARTIVA, küçük ve samimi bir mahalle bakkalından başlayıp zamanla dev bir hipermarket zincirine dönüştüğünüz rahatlatıcı, renkli ve tatmin edici bir 2.5D izometrik idle/tycoon simülasyonudur.',
    lore: 'Reyonları doldurun, kasa kuyruklarını yönetin, kasiyerler (Ahmet, Zeynep, Can) işe alarak mağazanızı otomatikleştirin ve kazandığınız gelirle yeni gurme, teknoloji ve fırın reyonları inşa edin!',
    techStack: [
      'HTML5 Canvas 2.5D İzometrik Render',
      'Vanilla JavaScript (ES6+)',
      'Müşteri Davranış Ağaçları (Behavior AI)',
      'Web Audio API Rahatlatıcı Mağaza Sesleri'
    ],
    controls: [
      { key: 'Sol Tık / Dokunma', action: 'Reyon İkmal & Kasa Hızlandırma' },
      { key: 'Menü Butonları', action: 'Yükseltmeler, Personel & Yeni Reyon Açılışı' }
    ],
    highlights: [
      'Düşünce balonlarıyla hareket eden sevimli müşteri yapay zekası',
      'Reyon doluluk seviyelerine göre dinamik azalan ürün grafikleri',
      'Otomasyona geçiş ve pasif gelir mekanikleri'
    ],
    links: [
      { label: '🛒 Süpermarketi Yönet', url: '../Mini Game/index.html', primary: true }
    ]
  }
};

// ==========================================================================
// 2. BLOG & DEVLOG VERİTABANI (ARTICLES DATA)
// ==========================================================================
const ARTICLES_DATABASE = {
  'psx-horror-devlog': {
    id: 'psx-horror-devlog',
    title: 'Three.js ile PSX Tarzı Retro Korku Atmosferi Yaratmak: Maze of Fear',
    category: 'WebGL & Üç Boyut',
    date: '2026 - Geliştirici Günlüğü',
    readTime: '6 dk okuma',
    excerpt: 'Modern grafik motorlarının aşırı parlak ve kusursuz dünyasından sıyrılarak, 90\'ların PlayStation 1 estetiğini (NearestFilter dokular, dinamik fener gölgeleri ve boğucu sis) Three.js ile tarayıcıda 60 FPS nasıl modelledik?',
    content: `
      <h3>1. Neden PSX (PlayStation 1) Estetiği?</h3>
      <p>Modern oyun dünyasında fotorealizm çoğu zaman klostrofobik korku hissini azaltabiliyor. 90'ların sonundaki Silent Hill ve Resident Evil gibi oyunlar, donanım yetersizliklerinden doğan sis ve düşük çözünürlüklü dokuları bir avantaja dönüştürerek oyuncunun hayal gücünü harekete geçiriyordu. <strong>Maze of Fear</strong> projesinde amacımız tam olarak bu nostaljik gerilimi Three.js ile WebGL üzerinde yeniden inşa etmekti.</p>

      <h3>2. NearestFilter Dokular ve Piksel Hissi</h3>
      <p>Modern GPU'lar varsayılan olarak lineer filtreleme (LinearFilter) uygular ve dokuları yumuşatır. PS1 pikselliğini yakalamak için tüm kaplamalarda magFilter ve minFilter değerlerini şu şekilde ayarladık:</p>
      <pre><code>texture.magFilter = THREE.NearestFilter;
texture.minFilter = THREE.NearestFilter;
texture.generateMipmaps = false;</code></pre>
      <p>Bu sayede oyuncu duvarlara ve sarmaşıklara yaklaştığında o ikonik, ham piksel dokusunu birebir hissetmektedir.</p>

      <h3>3. Taktik El Feneri ve Dinamik Gölge Hesaplamaları</h3>
      <p>Labirentte oyuncunun tek dostu elindeki fenerdir. Three.js içinde bir <code>SpotLight</code> kaynağı oluşturup kamera hiyerarşisine bağladık. Ancak fenerin robotik bir şekilde doğrudan kamerayı takip etmesi doğallığı bozuyordu. Bunu çözmek için <strong>Flashlight Sway (Fener Süzülmesi)</strong> ve yürürken <strong>Head Bobbing (Kafa Sallantısı)</strong> matematiksel salınımlarını ekledik:</p>
      <pre><code>// Fener gecikmeli süzülme fonksiyonu (Lerp)
spotLight.target.position.lerp(desiredTargetPos, 0.08);</code></pre>

      <h3>4. Performans: Sıfır Eklenti, Saf WebGL ile 60 FPS</h3>
      <p>Gereksiz poligon yüklerinden kaçınarak, koridor parçalarını modüler düşük poligonlu mesh'ler halinde birleştirdik ve Three.js InstancedMesh yapısıyla tek bir çizim çağrısında (draw call) ekrana bastık. Sonuç: Zayıf mobil cihazlarda bile kusursuz 60 FPS akıcılık.</p>
    `
  },

  'platformer-physics': {
    id: 'platformer-physics',
    title: '2D Platform Oyunlarında Kusursuz Kontrol Hissi ve Hassas Fizik Matematiği: Viscora',
    category: 'Oyun Fiziği',
    date: '2026 - Geliştirici Günlüğü',
    readTime: '5 dk okuma',
    excerpt: 'Celeste ve Super Meat Boy gibi kült platform oyunlarının arkasındaki sır: Coyote Time, Jump Buffering, değişken zıplama yüksekliği ve duvardan sekme (Wall Jump) mekaniklerinin saf JavaScript ile kodlanması.',
    content: `
      <h3>1. Fizik Motorunun Doğuşu</h3>
      <p>Bir 2D platform oyununu sıradan bir oyundan ayıran şey grafiklerinden önce <em>kontrollerin tepki hızı (input latency)</em> ve oyuncunun karakteri parmaklarının bir uzantısı gibi hissetmesidir. Viscora'da hazır bir fizik motoru (Box2D vb.) kullanmak yerine, tamamen sıfırdan piksellere duyarlı bir hareket mimarisi inşa ettik.</p>

      <h3>2. Coyote Time ve Jump Buffering</h3>
      <p>Oyuncular bir platformun kenarından düştüklerinde genellikle birkaç milisaniye geç tepki verirler. Eğer zıplama tuşuna basıldığında karakter havadaysa ve zıplayamazsa oyuncu bunu "haksızlık" olarak algılar:</p>
      <ul>
        <li><strong>Coyote Time:</strong> Platformdan düştükten sonraki ilk 100-150 milisaniye boyunca oyuncunun hala zıplamasına izin verilir.</li>
        <li><strong>Jump Buffering:</strong> Yere inmeden 100 milisaniye önce zıplama tuşuna basılırsa, karakter yere değer değmez zıplama otomatik tetiklenir.</li>
      </ul>

      <h3>3. Duvar Mekaniği (Wall Slide & Wall Jump)</h3>
      <p>Viscora'da karakter dikey duvarlara temas ettiğinde yerçekimi ivmesi 0.3 katına düşürülür ve bir sürtünme parçacığı yayılır. Duvardan zıplarken hem ters yöne yatay bir itiş kuvveti hem de dikey ivme uygulanarak akıcı bir parkur akışı elde edilir.</p>
    `
  },

  'web-to-googleplay': {
    id: 'web-to-googleplay',
    title: 'Web Tabanlı 3D Oyunları Google Play Store ve PC\'ye Taşıma: Eşle Gitsin 3D Macerası',
    category: 'Yayınlama & Mobil',
    date: '2026 - Rehber & Analiz',
    readTime: '7 dk okuma',
    excerpt: 'Three.js ve HTML5 ile geliştirilen bir 3D oyunu Google Play Store için AAB (Android App Bundle), TWA ve Google Play Games PC uyumlu yerel bir yapıya dönüştürmenin kritik adımları.',
    content: `
      <h3>1. Neden Hibrit / Web Yaklaşımı?</h3>
      <p>Modern web teknolojileri (WebGL, WebAssembly, Web Audio) sayesinde tarayıcı oyunları masaüstü motorlarıyla yarışacak grafik seviyesine ulaştı. Tek bir kod tabanıyla hem web tarayıcılarında anında oynanabilir olmak hem de Google Play Store'da yerel bir uygulama gibi mağazada bulunmak muazzam bir geliştirme avantajı sağlıyor.</p>

      <h3>2. TWA (Trusted Web Activity) ve Capacitor Entegrasyonu</h3>
      <p>Eşle Gitsin 3D ve Viscora projelerimizde web derlemesini Google Play Store gereksinimlerine (Target SDK 34+, 64-bit desteği, dijital varlık bağlantıları - assetlinks.json) tam uyumlu hale getirdik. <code>.well-known/assetlinks.json</code> doğrulaması ile adres çubuğu tamamen gizlenerek tam ekran (immersive fullscreen) yerel oyun deneyimi sağlandı.</p>

      <h3>3. Google Play Games PC Desteği</h3>
      <p>Oyunun fare ve klavye kontrollerine anında uyum sağlaması, pencere boyutu değişimlerini dinamik karşılaması ve 16:9 yatay ekran oranında kusursuz ölçeklenmesi sayesinde Google Play Games PC sertifikasyonunu başarıyla tamamladık.</p>
    `
  }
};

// ==========================================================================
// 3. UYGULAMA BAŞLATICI VE OLAY DİNLEYİCİLERİ
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initAudio();
  initPortfolioFilters();
  initModals();
  initContactForm();
  initCVPrint();
});

// ==========================================================================
// 4. SES SİSTEMİ (HOLLYWOOD ÇINLAMASI & UI SOUNDS)
// ==========================================================================
let audioPlayer = null;
let isAudioMuted = false;

function initAudio() {
  const audioToggleBtn = document.getElementById('audio-toggle-btn');
  const heroLogoWrapper = document.getElementById('hero-logo-box');
  const soundIcon = document.getElementById('sound-icon');

  audioPlayer = new Audio('assets/audio/cybercore_sound_2_hollywood.wav');
  audioPlayer.volume = 0.65;

  function playStudioSound() {
    if (isAudioMuted) return;
    try {
      audioPlayer.currentTime = 0;
      const playPromise = audioPlayer.play();
      if (playPromise !== undefined) {
        playPromise.then(() => {
          if (audioToggleBtn) {
            audioToggleBtn.classList.add('playing');
            setTimeout(() => {
              audioToggleBtn.classList.remove('playing');
            }, 2500);
          }
        }).catch(err => {
          console.warn('Audio autoplay blocked or user interaction required:', err);
        });
      }
    } catch (e) {
      console.error('Sound play error:', e);
    }
  }

  if (heroLogoWrapper) {
    heroLogoWrapper.addEventListener('click', () => {
      playStudioSound();
      triggerLogoFlash();
    });
  }

  if (audioToggleBtn) {
    audioToggleBtn.addEventListener('click', () => {
      isAudioMuted = !isAudioMuted;
      if (isAudioMuted) {
        audioPlayer.pause();
        audioPlayer.currentTime = 0;
        soundIcon.textContent = '🔇';
        audioToggleBtn.title = 'Sesi Aç';
      } else {
        soundIcon.textContent = '🔊';
        audioToggleBtn.title = 'Sesi Kapat';
        playStudioSound();
      }
    });
  }
}

function triggerLogoFlash() {
  const logo = document.querySelector('.hero-vector-logo');
  if (!logo) return;
  logo.style.transform = 'scale(1.15)';
  logo.style.filter = 'drop-shadow(0 0 45px #00f2fe) drop-shadow(0 0 80px #0284c7)';
  setTimeout(() => {
    logo.style.transform = '';
    logo.style.filter = '';
  }, 400);
}

// ==========================================================================
// 5. NAVBAR VE GEZİNME
// ==========================================================================
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Kaydırma ile arka plan bulanıklığı ve gölge
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    highlightCurrentSection();
  });

  // Mobil hamburger menü
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
      });
    });
  }

  function highlightCurrentSection() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.scrollY + 120;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop;
      const sectionId = current.getAttribute('id');
      const targetLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

      if (targetLink) {
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          navLinks.forEach(l => l.classList.remove('active'));
          targetLink.classList.add('active');
        }
      }
    });
  }
}

// ==========================================================================
// 6. PORTFOLYO FİLTRELEME
// ==========================================================================
function initPortfolioFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const gameCards = document.querySelectorAll('.game-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      gameCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 20);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 200);
        }
      });
    });
  });
}

// ==========================================================================
// 7. MODAL PENCERELERİ (OYUN & BLOG DETAY)
// ==========================================================================
function initModals() {
  const modalOverlay = document.getElementById('modal-overlay');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalBody = document.getElementById('modal-body-content');

  if (!modalOverlay || !modalCloseBtn) return;

  function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  modalCloseBtn.addEventListener('click', closeModal);

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      closeModal();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
      closeModal();
    }
  });

  // Oyun Detay Butonları
  document.querySelectorAll('[data-game-modal]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const gameId = btn.getAttribute('data-game-modal');
      const game = GAMES_DATABASE[gameId];
      if (game) {
        renderGameModal(game);
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  // Blog Kartları
  document.querySelectorAll('[data-article-modal]').forEach(card => {
    card.addEventListener('click', (e) => {
      e.preventDefault();
      const articleId = card.getAttribute('data-article-modal');
      const article = ARTICLES_DATABASE[articleId];
      if (article) {
        renderArticleModal(article);
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  function renderGameModal(game) {
    const controlsHtml = game.controls.map(c => `
      <div class="control-item">
        <span class="control-key">${c.key}</span>
        <span class="control-action">${c.action}</span>
      </div>
    `).join('');

    const techBadgesHtml = game.techStack.map(t => `
      <span class="tech-badge">${t}</span>
    `).join('');

    const highlightsHtml = game.highlights.map(h => `
      <li style="margin-bottom: 6px;">▹ ${h}</li>
    `).join('');

    const linksHtml = game.links.map(l => `
      <a href="${l.url}" ${l.url.startsWith('http') ? 'target="_blank" rel="noopener"' : ''} class="${l.primary ? 'btn-primary' : 'btn-secondary'}">
        ${l.label}
      </a>
    `).join('');

    const galleryHtml = game.screenshots.map(src => `
      <img src="${src}" alt="${game.title} Ekran Görüntüsü" class="modal-gallery-img">
    `).join('');

    modalBody.innerHTML = `
      <div class="modal-header-banner">
        <img src="${game.cover}" alt="${game.title}" class="modal-banner-img">
      </div>
      <div class="modal-content-inner">
        <span class="card-category-tag" style="position: static; display: inline-block; margin-bottom: 12px;">${game.category}</span>
        <h2 class="modal-title">${game.title}</h2>
        <div class="modal-subtitle">${game.subtitle} &nbsp;•&nbsp; <span class="${game.statusClass}">${game.status}</span></div>

        <div class="modal-section-title">Oyun Özeti & Oynanış</div>
        <p class="modal-text">${game.overview}</p>

        <div class="modal-section-title">Evren & Atmosfer</div>
        <p class="modal-text">${game.lore}</p>

        <div class="modal-section-title">🎮 Kontroller & Tuş Şeması</div>
        <div class="modal-controls-grid">
          ${controlsHtml}
        </div>

        <div class="modal-section-title">🛠️ Teknik Altyapı & Mimarisi</div>
        <div class="tech-badges-list" style="margin-top: 10px;">
          ${techBadgesHtml}
        </div>

        <div class="modal-section-title">✨ Öne Çıkan Özellikler</div>
        <ul style="list-style: none; color: #cbd5e1; font-size: 0.95rem; margin-top: 8px;">
          ${highlightsHtml}
        </ul>

        <div class="modal-section-title">📸 Görsel Galeri</div>
        <div class="modal-gallery-row">
          ${galleryHtml}
        </div>

        <div class="modal-footer-cta">
          ${linksHtml}
        </div>
      </div>
    `;
  }

  function renderArticleModal(article) {
    modalBody.innerHTML = `
      <div class="modal-content-inner" style="padding-top: 50px;">
        <span class="blog-tag" style="margin-bottom: 14px; display: inline-block;">${article.category}</span>
        <h2 class="modal-title" style="font-size: 1.85rem; line-height: 1.3;">${article.title}</h2>
        <div class="blog-meta" style="margin: 14px 0 25px;">
          <span class="blog-date">📅 ${article.date}</span>
          <span class="blog-date">⏱️ ${article.readTime}</span>
        </div>
        <div class="modal-text" style="border-top: 1px solid var(--border-card); padding-top: 25px; line-height: 1.85;">
          ${article.content}
        </div>
        <div class="modal-footer-cta" style="margin-top: 30px;">
          <button class="btn-secondary" onclick="document.getElementById('modal-overlay').classList.remove('active')">
            Pencereyi Kapat
          </button>
        </div>
      </div>
    `;
  }
}

// ==========================================================================
// 8. İLETİŞİM FORMU (CANLI GERİ BİLDİRİM & EMAIL ENTEGRASYONU)
// ==========================================================================
function initContactForm() {
  const form = document.getElementById('developer-contact-form');
  const alertBox = document.getElementById('contact-form-alert');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('form-name').value.trim();
    const email = document.getElementById('form-email').value.trim();
    const target = document.getElementById('form-target') ? document.getElementById('form-target').value : 'personal';
    const subject = document.getElementById('form-subject').value.trim();
    const message = document.getElementById('form-message').value.trim();

    // Seçilen hedefe göre alıcı e-posta ve etiket belirle
    const isStudio = (target === 'studio');
    const destEmail = isStudio ? 'viscoragames@gmail.com' : 'hamzakarkin67@gmail.com';
    const destLabel = isStudio ? 'CyberCore Interactive Stüdyosu' : 'Hamza Eren Karkın';
    const subjectPrefix = isStudio ? '[CyberCore Stüdyo & Oyun]' : '[Kişisel & Kariyer]';

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalContent = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> <span>E-Posta Gönderiliyor...</span>';

    try {
      // FormSubmit AJAX API üzerinden seçilen e-posta adresine gönder
      const response = await fetch(`https://formsubmit.co/ajax/${destEmail}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          'Departman / Hedef': destLabel,
          'Gönderen': name,
          'E-Posta': email,
          '_subject': `${subjectPrefix} ${subject}`,
          'Mesaj': message,
          '_captcha': 'false',
          '_template': 'table'
        })
      });

      const data = await response.json();

      if (response.ok && data.success !== 'false') {
        form.reset();
        if (alertBox) {
          alertBox.style.display = 'block';
          alertBox.innerHTML = `
            <div style="background: rgba(16, 185, 129, 0.15); border: 1px solid #10b981; color: #a7f3d0; padding: 14px 18px; border-radius: 10px; margin-top: 15px; font-size: 0.95rem; line-height: 1.5;">
              ✓ <strong>Harika ${name}!</strong> Mesajınız başarıyla <strong>${destLabel}</strong> gelen kutusuna (<code>${destEmail}</code>) iletildi. En kısa sürede yanıtlanacaktır.
            </div>
          `;
          setTimeout(() => {
            alertBox.style.display = 'none';
          }, 9000);
        }
      } else {
        throw new Error(data.message || 'Gönderim tamamlanamadı.');
      }
    } catch (err) {
      console.warn('FormSubmit AJAX iletimi yapılamadı, doğrudan e-posta istemcisi tetikleniyor:', err);

      // Fallback: Kullanıcının cihazındaki varsayılan e-posta istemcisini aç
      const mailtoUrl = `mailto:${destEmail}?subject=${encodeURIComponent(subjectPrefix + ' ' + subject)}&body=${encodeURIComponent('Ad Soyad: ' + name + '\nE-posta: ' + email + '\nDepartman: ' + destLabel + '\n\nMesaj:\n' + message)}`;
      window.location.href = mailtoUrl;

      if (alertBox) {
        alertBox.style.display = 'block';
        alertBox.innerHTML = `
          <div style="background: rgba(56, 189, 248, 0.15); border: 1px solid var(--cyan); color: #bae6fd; padding: 14px 18px; border-radius: 10px; margin-top: 15px; font-size: 0.95rem; line-height: 1.5;">
            ℹ️ E-posta uygulamanız açıldı. Ayrıca mesajınızı doğrudan <a href="mailto:${destEmail}" style="color: var(--cyan); font-weight: 700; text-decoration: underline;">${destEmail}</a> adresine iletebilirsiniz.
          </div>
        `;
      }
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalContent;
    }
  });
}

// ==========================================================================
// 9. CV YAZDIRMA VE PDF İNDİRME
// ==========================================================================
function initCVPrint() {
  const printBtns = document.querySelectorAll('.btn-print-cv');
  printBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      window.print();
    });
  });
}

// Global panoya kopyalama yardımcısı
window.copyToClipboard = function(text, element) {
  navigator.clipboard.writeText(text).then(() => {
    const original = element.textContent;
    element.textContent = 'Kopyalandı!';
    setTimeout(() => {
      element.textContent = original;
    }, 2000);
  }).catch(err => {
    console.warn('Copy failed:', err);
  });
};
