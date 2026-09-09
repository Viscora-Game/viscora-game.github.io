/**
 * ============================================================================
 * VISCORA INTERACTIVE CURSOR & CLICKER BURST SYSTEM
 * ============================================================================
 * CyberCore Interactive - Viscora Oyun Mekaniğinden İlham Alan
 * Yeşil, Mavi ve Pembe Fizik Topları & İnteraktif İmleç Motoru.
 */

(function () {
  'use strict';

  // Viscora İkonik Renk Paleti (Yeşil, Mavi, Pembe)
  const VISCORA_COLORS = [
    { name: 'green', hex: '#00ff88', glow: 'rgba(0, 255, 136, 0.9)', core: '#e6fffa' },
    { name: 'blue',  hex: '#00f2fe', glow: 'rgba(0, 242, 254, 0.9)', core: '#f0fdf4' },
    { name: 'pink',  hex: '#ff2a85', glow: 'rgba(255, 42, 133, 0.9)', core: '#fff1f2' }
  ];

  // Canvas Oluşturma ve DOM'a Ekleme
  const canvas = document.createElement('canvas');
  canvas.id = 'viscora-cursor-canvas';
  canvas.style.position = 'fixed';
  canvas.style.top = '0';
  canvas.style.left = '0';
  canvas.style.width = '100vw';
  canvas.style.height = '100vh';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '999999';
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);
  let dpr = window.devicePixelRatio || 1;

  function resizeCanvas() {
    dpr = window.devicePixelRatio || 1;
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  // Fare ve İmleç Durumu
  const mouse = {
    x: width / 2,
    y: height / 2,
    targetX: width / 2,
    targetY: height / 2,
    vx: 0,
    vy: 0,
    prevX: width / 2,
    prevY: height / 2,
    isHovering: false,
    isDown: false,
    isVisible: false,
    radius: 9,
    targetRadius: 9,
    colorIndex: 0,
    colorTimer: 0,
    squashX: 1,
    squashY: 1
  };

  // Parçacık Havuzları
  const trailParticles = [];
  const burstBalls = [];

  // Fare Hareket Takibi
  window.addEventListener('mousemove', (e) => {
    mouse.targetX = e.clientX;
    mouse.targetY = e.clientY;
    mouse.isVisible = true;

    // Etkileşimli element kontrolü (Link, Buton, Kart vb.)
    const target = e.target;
    if (
      target.closest('a, button, input, textarea, select, .game-card, .blog-card, .btn-primary, .btn-secondary, .filter-btn, .hero-logo-wrapper')
    ) {
      mouse.isHovering = true;
      mouse.targetRadius = 18;
    } else {
      mouse.isHovering = false;
      mouse.targetRadius = 9;
    }
  });

  window.addEventListener('mouseleave', () => {
    mouse.isVisible = false;
  });

  window.addEventListener('mouseenter', () => {
    mouse.isVisible = true;
  });

  // Tıklama Olayı (Juicy Clicker Burst)
  function createBurst(originX, originY, count = 16) {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.4 - 0.2);
      const speed = Math.random() * 7 + 3.5;
      const color = VISCORA_COLORS[Math.floor(Math.random() * VISCORA_COLORS.length)];
      const radius = Math.random() * 5 + 4.5; // Viscora boyutlarında toplar

      burstBalls.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5, // Hafif yukarı fırlama
        radius: radius,
        baseRadius: radius,
        color: color,
        alpha: 1,
        life: 1,
        decay: Math.random() * 0.02 + 0.015,
        gravity: 0.22,
        bounces: 0,
        maxBounces: 2
      });
    }

    // Tıklamada imleci bir sonraki renge geçir
    mouse.colorIndex = (mouse.colorIndex + 1) % VISCORA_COLORS.length;
    mouse.squashX = 1.4;
    mouse.squashY = 0.6;
  }

  window.addEventListener('mousedown', (e) => {
    mouse.isDown = true;
    createBurst(e.clientX, e.clientY, 15);
  });

  window.addEventListener('mouseup', () => {
    mouse.isDown = false;
  });

  // Mobil / Dokunmatik Desteği
  window.addEventListener('touchstart', (e) => {
    if (e.touches.length > 0) {
      const touch = e.touches[0];
      createBurst(touch.clientX, touch.clientY, 12);
    }
  }, { passive: true });

  // Hareket İzi (Viscora Trail)
  let trailColorCounter = 0;
  function spawnTrail(x, y) {
    trailColorCounter++;
    const color = VISCORA_COLORS[trailColorCounter % VISCORA_COLORS.length];
    trailParticles.push({
      x: x + (Math.random() * 4 - 2),
      y: y + (Math.random() * 4 - 2),
      radius: Math.random() * 4 + 3,
      color: color,
      alpha: 0.75,
      decay: 0.035
    });
  }

  // Animasyon Döngüsü (60 FPS)
  function loop() {
    ctx.clearRect(0, 0, width, height);

    // 1. İmleç Fizik Hesaplamaları (Lerp & Squash)
    const dx = mouse.targetX - mouse.x;
    const dy = mouse.targetY - mouse.y;
    mouse.x += dx * 0.22;
    mouse.y += dy * 0.22;

    const moveDist = Math.hypot(mouse.x - mouse.prevX, mouse.y - mouse.prevY);
    if (moveDist > 2 && mouse.isVisible) {
      spawnTrail(mouse.x, mouse.y);
    }
    mouse.prevX = mouse.x;
    mouse.prevY = mouse.y;

    // Radius Lerp
    mouse.radius += (mouse.targetRadius - mouse.radius) * 0.18;

    // Squash & Stretch Spring
    mouse.squashX += (1 - mouse.squashX) * 0.2;
    mouse.squashY += (1 - mouse.squashY) * 0.2;

    // Renk Döngüsü (Zamanla usulca yeşil -> mavi -> pembe geçişi)
    mouse.colorTimer += 0.015;
    const activeColor = VISCORA_COLORS[mouse.colorIndex];

    // 2. Hareket İzi Parçacıklarını Çiz (Trail)
    for (let i = trailParticles.length - 1; i >= 0; i--) {
      const p = trailParticles[i];
      p.alpha -= p.decay;
      p.radius *= 0.94;

      if (p.alpha <= 0 || p.radius < 0.5) {
        trailParticles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.shadowColor = p.color.hex;
      ctx.shadowBlur = 8;
      ctx.fillStyle = p.color.hex;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 3. Tıklama Fiziğiyle Patlayan Viscora Topları (Burst Balls)
    for (let i = burstBalls.length - 1; i >= 0; i--) {
      const b = burstBalls[i];
      b.x += b.vx;
      b.y += b.vy;
      b.vy += b.gravity;
      b.vx *= 0.98;
      b.alpha -= b.decay;

      // Ekran Altından Sekme (Viscora Zıplama Fiziği)
      if (b.y + b.radius >= height && b.bounces < b.maxBounces) {
        b.y = height - b.radius;
        b.vy = -b.vy * 0.6;
        b.vx *= 0.85;
        b.bounces++;
      }

      if (b.alpha <= 0) {
        burstBalls.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, b.alpha);
      ctx.shadowColor = b.color.glow;
      ctx.shadowBlur = 14;

      // Dış Neon Çeper
      ctx.fillStyle = b.color.hex;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
      ctx.fill();

      // İç Parlak Çekirdek (Viscora Glow Core)
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(b.x - b.radius * 0.25, b.y - b.radius * 0.25, b.radius * 0.4, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    // 4. Ana Viscora Oyuncu Topu İmleci (Mouse Follower)
    if (mouse.isVisible) {
      ctx.save();
      ctx.translate(mouse.x, mouse.y);
      ctx.scale(mouse.squashX, mouse.squashY);

      // Hover durumunda dış taktik hedef halkası
      if (mouse.isHovering) {
        ctx.beginPath();
        ctx.arc(0, 0, mouse.radius * 1.55, 0, Math.PI * 2);
        ctx.strokeStyle = activeColor.hex;
        ctx.lineWidth = 1.5;
        ctx.shadowColor = activeColor.glow;
        ctx.shadowBlur = 12;
        ctx.stroke();

        // 4 Köşe Hedef Noktası
        const offset = mouse.radius * 1.55;
        ctx.fillStyle = activeColor.hex;
        ctx.fillRect(-offset - 2, -1, 4, 2);
        ctx.fillRect(offset - 2, -1, 4, 2);
        ctx.fillRect(-1, -offset - 2, 2, 4);
        ctx.fillRect(-1, offset - 2, 2, 4);
      }

      // Ana Top Dış Parlama
      ctx.shadowColor = activeColor.glow;
      ctx.shadowBlur = mouse.isHovering ? 22 : 14;
      ctx.fillStyle = activeColor.hex;
      ctx.beginPath();
      ctx.arc(0, 0, mouse.radius, 0, Math.PI * 2);
      ctx.fill();

      // İç Beyaz Yansıma / Parlaklık (Viscora 2D Karakter Küresi)
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-mouse.radius * 0.3, -mouse.radius * 0.3, mouse.radius * 0.38, 0, Math.PI * 2);
      ctx.fill();

      // İnce İkinci Işık Noktası
      ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
      ctx.beginPath();
      ctx.arc(mouse.radius * 0.28, mouse.radius * 0.3, mouse.radius * 0.18, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    requestAnimationFrame(loop);
  }

  // Sayfa yüklendiğinde başlat
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loop);
  } else {
    loop();
  }

})();
