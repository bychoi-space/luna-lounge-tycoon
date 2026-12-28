// =========================================================================
    // 1. EMBEDDED WEBP ATLAS (41 sprites total: 8-room map, 4 hostesses, 4 male guests, icons)
    // =========================================================================
    const ASSET_URIS = {
      bg: './assets/lounge_8rooms_bg.webp',
      lucy_idle: './assets/lucy_idle.webp',
      lucy_walk: './assets/lucy_walk.webp',
      lucy_serve: './assets/lucy_serve.webp',
      lucy_serve_walk: './assets/lucy_serve_walk.webp',
      waiter: './assets/waiter.webp',
      guest_vip: './assets/guest_vip.webp',
      guest_biz: './assets/guest_biz.webp',
      guest_rookie: './assets/guest_rookie.webp',
      guest_rowdy: './assets/guest_rowdy.webp',
      seat_vip: './assets/seat_vip.webp',
      seat_biz: './assets/seat_biz.webp',
      seat_rowdy: './assets/seat_rowdy.webp',
      girl_wine: './assets/guest_party.webp',
      seat_wine: './assets/seat_party.webp',
      girl_ivory: './assets/girl_ivory.webp',
      seat_ivory: './assets/seat_ivory.webp',
      girl_blue: './assets/girl_blue.webp',
      seat_blue: './assets/seat_blue.webp',
      girl_mint: './assets/girl_mint.webp',
      seat_mint: './assets/seat_mint.webp',
      icon_whiskey: './assets/icon_whiskey.webp',
      icon_seal: './assets/icon_seal.webp',
      icon_trouble: './assets/icon_trouble.webp',
      prop_champagne: './assets/prop_champagne.webp',
      icon_lock: './assets/icon_lock.webp',
      icon_fever: './assets/icon_fever.webp',
      icon_coin: './assets/icon_coin.webp',
      icon_hand: './assets/icon_hand.webp',
      icon_choice: './assets/icon_choice.webp',
      icon_recruit: './assets/icon_recruit.webp',
      table_0: './assets/table8_0.webp', table_1: './assets/table8_1.webp',
      table_2: './assets/table8_2.webp', table_3: './assets/table8_3.webp',
      table_4: './assets/table8_4.webp', table_5: './assets/table8_5.webp',
      table_6: './assets/table8_6.webp', table_7: './assets/table8_7.webp'
    };

    // =========================================================================
    // 2. LOUNGE BGM & JUICY SFX ENGINE (Web Audio API, 0원)
    // =========================================================================
    const AudioEngine = (() => {
      let ctx = null, enabled = true, bgmTimer = null, step = 0;
      const CHORDS = [
        [261.63, 311.13, 392.00, 466.16, 587.33],
        [207.65, 261.63, 311.13, 392.00, 466.16],
        [174.61, 207.65, 261.63, 311.13, 392.00],
        [196.00, 246.94, 293.66, 349.23, 440.00]
      ];
      const BASS = [130.81, 103.83, 87.31, 98.00];

      function init() {
        if (!enabled) return null;
        if (!ctx) { const AC = window.AudioContext || window.webkitAudioContext; if (AC) ctx = new AC(); }
        if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
        return ctx;
      }
      function startBgm() {
        if (bgmTimer || !enabled) return;
        init();
        bgmTimer = setInterval(() => {
          if (!enabled || !ctx || ctx.state !== 'running') return;
          const now = ctx.currentTime, bar = Math.floor(step / 8) % 4, beat = step % 8;
          if (beat === 0 || beat === 3) {
            CHORDS[bar].forEach((f, i) => {
              const o = ctx.createOscillator(), g = ctx.createGain();
              o.type = 'sine'; o.frequency.setValueAtTime(f, now + i * 0.01);
              g.gain.setValueAtTime(0.0001, now); g.gain.linearRampToValueAtTime(0.012, now + 0.04);
              g.gain.exponentialRampToValueAtTime(0.0001, now + 0.78);
              o.connect(g); g.connect(ctx.destination);
              o.start(now + i * 0.01); o.stop(now + 0.82);
            });
          }
          if (beat === 0 || beat === 4 || beat === 6) {
            const o = ctx.createOscillator(), g = ctx.createGain();
            o.type = 'triangle'; o.frequency.setValueAtTime(BASS[bar], now);
            g.gain.setValueAtTime(0.025, now); g.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
            o.connect(g); g.connect(ctx.destination); o.start(now); o.stop(now + 0.27);
          }
          step++;
        }, 250);
      }
      function stopBgm() { if (bgmTimer) { clearInterval(bgmTimer); bgmTimer = null; } }
      function play(sfx) {
        const c = init(); if (!c || !enabled) return;
        const now = c.currentTime;
        const tone = (t, f1, f2, d, v, dl = 0) => {
          const o = c.createOscillator(), g = c.createGain();
          o.type = t; o.frequency.setValueAtTime(f1, now + dl);
          if (f2 !== f1) o.frequency.exponentialRampToValueAtTime(f2, now + dl + d);
          g.gain.setValueAtTime(v, now + dl); g.gain.exponentialRampToValueAtTime(0.0001, now + dl + d);
          o.connect(g); g.connect(c.destination); o.start(now + dl); o.stop(now + dl + d + 0.02);
        };
        if (sfx === 'tap') tone('triangle', 680, 960, 0.06, 0.06);
        else if (sfx === 'heart') { tone('sine', 784, 1046, 0.10, 0.07); tone('sine', 1046, 1568, 0.16, 0.075, 0.06); }
        else if (sfx === 'rechoice') [587, 784, 988, 1318].forEach((f, i) => tone('sine', f, f * 1.02, 0.14, 0.075, i * 0.045));
        else if (sfx === 'pop') { tone('sine', 460, 1280, 0.09, 0.09); tone('triangle', 1340, 1780, 0.08, 0.06, 0.04); }
        else if (sfx === 'stamp') { tone('triangle', 175, 70, 0.14, 0.14); tone('sine', 880, 1320, 0.15, 0.08, 0.05); tone('sine', 1760, 1760, 0.2, 0.06, 0.11); }
        else if (sfx === 'door') { tone('sine', 784, 784, 0.10, 0.04); tone('sine', 1046.5, 1046.5, 0.16, 0.05, 0.06); }
        else if (sfx === 'vip') [659, 880, 1108, 1318].forEach((f, i) => tone('sine', f, f, 0.16, 0.065, i * 0.05));
        else if (sfx === 'serve') { tone('sine', 587, 784, 0.08, 0.05); tone('sine', 880, 1175, 0.12, 0.05, 0.05); }
        else if (sfx === 'cash') [1046, 1318, 1568, 2093].forEach((f, i) => tone('triangle', f, f, 0.14, 0.07, i * 0.045));
        else if (sfx === 'upgrade') [523, 659, 784, 1046, 1318].forEach((f, i) => tone('triangle', f, f * 1.03, 0.17, 0.07, i * 0.05));
        else if (sfx === 'alert') { tone('sawtooth', 330, 210, 0.11, 0.04); tone('sawtooth', 295, 185, 0.14, 0.04, 0.12); }
        else if (sfx === 'fever') [440, 554, 659, 880, 1108, 1318].forEach((f, i) => tone('sawtooth', f, f * 1.04, 0.18, 0.045, i * 0.045));
      }
      return {
        init, play, startBgm, stopBgm,
        toggle() { enabled = !enabled; if (enabled) { init(); startBgm(); } else stopBgm(); return enabled; },
        isEnabled: () => enabled
      };
    })();

    // =========================================================================
    // 3. 8-ROOM VERTICAL MAP (720 x 1776) & WAYPOINT GRAPH
    // =========================================================================
    const VIEW_W = 720;
    let VIEW_H = 1080;
    const WORLD_H = 1776;
    let MAX_CAM_Y = WORLD_H - VIEW_H; // Dynamically updated by fitViewport()
    const GAME_DURATION = 180; // 3-minute rich growth session for 1 -> 8 rooms!

    const WP = {
      ENTRANCE:   { x: 146, y: 118 },
      LOBBY_BOT:  { x: 146, y: 278 },
      BAR_CORNER: { x: 360, y: 256 },
      BAR:        { x: 486, y: 254 },
      GIRL_HUB:   { x: 560, y: 268 },
      HALL_ARCH:  { x: 360, y: 368 },
      HALL_TOP:   { x: 360, y: 425 },
      HALL_R01:   { x: 360, y: 518 },
      HALL_R23:   { x: 360, y: 834 },
      HALL_R45:   { x: 360, y: 518 + 696 },
      HALL_R67:   { x: 360, y: 834 + 696 }
    };

    // Straight vertical red-carpet waiting line for MALE guests
    const WAIT_SLOTS = [
      { x: 146, y: 284 },
      { x: 146, y: 244 },
      { x: 146, y: 204 },
      { x: 146, y: 164 }
    ];

    // Hostess waiting lounge positions (top right bar lounge area)
    const GIRL_LOUNGE_SLOTS = [
      { x: 430, y: 266 }, { x: 472, y: 272 }, { x: 514, y: 266 }, { x: 556, y: 272 },
      { x: 598, y: 266 }, { x: 640, y: 272 }, { x: 452, y: 294 }, { x: 494, y: 294 },
      { x: 536, y: 294 }, { x: 578, y: 294 }, { x: 620, y: 294 }, { x: 662, y: 294 }
    ];

    function build8RoomConfigs() {
      const base4 = [
        // 1F (yShift = 0)
        { side: 'L', row: 0, yOff: 0,   glow: 0xf43f5e, unlocked: true,  cost: 0,   hall: 'HALL_R01', mult: 1.0 },
        { side: 'R', row: 0, yOff: 0,   glow: 0x38bdf8, unlocked: false, cost: 75,  hall: 'HALL_R01', mult: 1.15 },
        { side: 'L', row: 1, yOff: 0,   glow: 0xfbbf24, unlocked: false, cost: 130, hall: 'HALL_R23', mult: 1.3 },
        { side: 'R', row: 1, yOff: 0,   glow: 0xc084fc, unlocked: false, cost: 200, hall: 'HALL_R23', mult: 1.45 },
        // 2F (yShift = +696)
        { side: 'L', row: 0, yOff: 696, glow: 0x10b981, unlocked: false, cost: 280, hall: 'HALL_R45', mult: 1.65 },
        { side: 'R', row: 0, yOff: 696, glow: 0xf472b6, unlocked: false, cost: 380, hall: 'HALL_R45', mult: 1.85 },
        { side: 'L', row: 1, yOff: 696, glow: 0x22d3ee, unlocked: false, cost: 500, hall: 'HALL_R67', mult: 2.1 },
        { side: 'R', row: 1, yOff: 696, glow: 0xfb7185, unlocked: false, cost: 640, hall: 'HALL_R67', mult: 2.4 }
      ];

      return base4.map((b, id) => {
        const isL = b.side === 'L';
        const ry = (b.row === 0 ? 354 : 702) + b.yOff;
        const tvY = (b.row === 0 ? 386 : 732) + b.yOff;
        const tabY = (b.row === 0 ? 510 : 844) + b.yOff;
        const doorY = (b.row === 0 ? 518 : 834) + b.yOff;
        const seatBaseY = (b.row === 0 ? 548 : 882) + b.yOff;
        const floor = id < 4 ? 1 : 2;

        // Side-by-Side Couple Seating:
        // Couple 1 (idx 0) sits side-by-side on the outer vertical sofa;
        // Couple 2 (idx 1) sits side-by-side on the bottom horizontal sofa!
        const maleSeats = isL
          ? [{ x: 80, y: seatBaseY + 4, flip: 1 }, { x: 142, y: seatBaseY + 124, flip: 1 }]
          : [{ x: 640, y: seatBaseY + 4, flip: -1 }, { x: 578, y: seatBaseY + 124, flip: -1 }];

        const girlSeats = isL
          ? [{ x: 80, y: seatBaseY + 64, flip: 1 }, { x: 202, y: seatBaseY + 124, flip: -1 }]
          : [{ x: 640, y: seatBaseY + 64, flip: -1 }, { x: 518, y: seatBaseY + 124, flip: 1 }];

        // Choice lineup spots in the open carpet space between TV and table!
        const choiceSpots = isL
          ? [{ x: 118, y: seatBaseY - 46 }, { x: 164, y: seatBaseY - 46 }, { x: 210, y: seatBaseY - 46 }]
          : [{ x: 510, y: seatBaseY - 46 }, { x: 556, y: seatBaseY - 46 }, { x: 602, y: seatBaseY - 46 }];

        return {
          id, floor, unlocked: b.unlocked, lockCost: b.cost, glowColor: b.glow, mult: b.mult,
          hallNode: b.hall,
          rect: { x: isL ? 18 : 436, y: ry, w: 266, h: b.row === 0 ? 336 : 338 },
          tv: { x: isL ? 112 : 506, y: tvY, w: 102, h: 45 },
          door: { x: isL ? 278 : 442, y: doorY },
          servePos: { x: isL ? 236 : 484, y: doorY - 14 },
          maleSeats, girlSeats, choiceSpots,
          tableFg: { key: `table_${id}`, x: isL ? 124 : 516, y: tabY, z: tabY + 96 },
          tablePos: { x: isL ? 164 : 556, y: tabY + 52 },
          bubblePos: { x: isL ? 164 : 556, y: tabY + 4 }
        };
      });
    }

    const ROOM_CONFIGS = build8RoomConfigs();

    // MALE Guests ONLY (80% pairs so 1/2 partial choice & re-choice rotation shines!)
    const MALE_GUEST_CATALOG = [
      { key: 'guest_biz',    seatKey: 'seat_biz',   pay: 65,  count: 2, isVip: false, trouble: 0.08 },
      { key: 'guest_vip',    seatKey: 'seat_vip',   pay: 135, count: 2, isVip: true,  trouble: 0.08 },
      { key: 'guest_rowdy',  seatKey: 'seat_rowdy', pay: 85,  count: 2, isVip: false, trouble: 0.45 },
      { key: 'guest_rookie', seatKey: 'seat_biz',   pay: 55,  count: 1, isVip: false, trouble: 0.00 }
    ];

    // 4 Distinct Hostess Girl Profiles
    const GIRL_STYLES = [
      { stand: 'girl_wine',  seat: 'seat_wine',  accent: 0xf43f5e },
      { stand: 'girl_ivory', seat: 'seat_ivory', accent: 0xfbbf24 },
      { stand: 'girl_blue',  seat: 'seat_blue',  accent: 0x38bdf8 },
      { stand: 'girl_mint',  seat: 'seat_mint',  accent: 0x34d399 }
    ];

    function buildPath(fromZone, toZone, roomObj, customEnd) {
      if (fromZone === toZone && !customEnd) return [];
      const pts = [];
      const add = (p) => {
        if (!pts.length || Math.hypot(pts[pts.length - 1].x - p.x, pts[pts.length - 1].y - p.y) > 8) {
          pts.push({ x: p.x, y: p.y });
        }
      };

      // Exit current zone onto central corridor spine x = 360
      if (typeof fromZone === 'number') {
        const r = ROOM_CONFIGS[fromZone];
        add(r.door); add(WP[r.hallNode]);
      } else if (fromZone === 'BAR' || fromZone === 'GIRL_HUB') {
        add(WP.BAR_CORNER); add(WP.HALL_ARCH);
      } else if (fromZone === 'QUEUE') {
        add(WP.LOBBY_BOT); add(WP.BAR_CORNER); add(WP.HALL_ARCH);
      }

      // Traverse straight central vertical corridor
      if (toZone === 'BAR') {
        add(WP.HALL_ARCH); add(WP.BAR_CORNER); add(WP.BAR);
      } else if (toZone === 'GIRL_HUB') {
        add(WP.HALL_ARCH); add(WP.BAR_CORNER); add(customEnd || WP.GIRL_HUB);
      } else if (typeof toZone === 'number') {
        const dest = roomObj || ROOM_CONFIGS[toZone];
        add(WP[dest.hallNode]);
        add(dest.door);
        add(customEnd || dest.servePos);
      } else {
        add(WP.HALL_TOP);
      }
      return pts;
    }

    // =========================================================================
    // 4. PIXIJS 7 PROCEDURAL TEXTURES & BUILDERS
    // =========================================================================
    let app = null, textures = {}, layers = {}, game = null, nextUid = 1;

    function makeRadialGlow(hex, radius = 160) {
      const c = document.createElement('canvas'); c.width = radius * 2; c.height = radius * 2;
      const g = c.getContext('2d');
      const r = (hex >> 16) & 255, gr = (hex >> 8) & 255, b = hex & 255;
      const grad = g.createRadialGradient(radius, radius, 6, radius, radius, radius);
      grad.addColorStop(0, `rgba(${r},${gr},${b},0.62)`);
      grad.addColorStop(0.5, `rgba(${r},${gr},${b},0.18)`);
      grad.addColorStop(1, `rgba(${r},${gr},${b},0)`);
      g.fillStyle = grad; g.fillRect(0, 0, radius * 2, radius * 2);
      return PIXI.Texture.from(c);
    }

    function makeSunburstTex(rgba = 'rgba(254, 240, 138, 0.65)') {
      const c = document.createElement('canvas'); c.width = 200; c.height = 200;
      const g = c.getContext('2d'); g.translate(100, 100);
      for (let i = 0; i < 12; i++) {
        g.save(); g.rotate((Math.PI * 2 * i) / 12);
        const grad = g.createLinearGradient(0, 0, 0, -96);
        grad.addColorStop(0, rgba); grad.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = grad; g.beginPath(); g.moveTo(0, 0); g.lineTo(-13, -96); g.lineTo(13, -96); g.closePath(); g.fill();
        g.restore();
      }
      return PIXI.Texture.from(c);
    }

    function makeShadowTex() {
      const c = document.createElement('canvas'); c.width = 96; c.height = 42;
      const g = c.getContext('2d');
      const grad = g.createRadialGradient(48, 21, 4, 48, 21, 44);
      grad.addColorStop(0, 'rgba(0,0,0,0.52)'); grad.addColorStop(0.65, 'rgba(0,0,0,0.2)'); grad.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = grad; g.fillRect(0, 0, 96, 42);
      return PIXI.Texture.from(c);
    }

    function makeSparkleTex() {
      const c = document.createElement('canvas'); c.width = 36; c.height = 36;
      const g = c.getContext('2d'); g.fillStyle = '#ffffff';
      g.beginPath(); g.moveTo(18, 2); g.quadraticCurveTo(18, 18, 34, 18);
      g.quadraticCurveTo(18, 18, 18, 34); g.quadraticCurveTo(18, 18, 2, 18);
      g.quadraticCurveTo(18, 18, 18, 2); g.fill();
      return PIXI.Texture.from(c);
    }

    function makeMistTex() {
      const c = document.createElement('canvas'); c.width = 64; c.height = 64;
      const g = c.getContext('2d');
      const grad = g.createRadialGradient(32, 32, 2, 32, 32, 30);
      grad.addColorStop(0, 'rgba(224,242,254,0.45)'); grad.addColorStop(1, 'rgba(224,242,254,0)');
      g.fillStyle = grad; g.fillRect(0, 0, 64, 64);
      return PIXI.Texture.from(c);
    }

    function preloadAll() {
      return Promise.all(Object.entries(ASSET_URIS).map(([k, uri]) => new Promise((res) => {
        const img = new Image();
        img.onload = () => { textures[k] = PIXI.Texture.from(img); res(); };
        img.onerror = () => res();
        img.src = uri;
      }))).then(() => {
        textures.shadow = makeShadowTex();
        textures.sparkle = makeSparkleTex();
        textures.mist = makeMistTex();
        textures.sunburstGold = makeSunburstTex('rgba(254, 240, 138, 0.68)');
        textures.sunburstPink = makeSunburstTex('rgba(244, 114, 182, 0.72)');
        textures.sunburstRed  = makeSunburstTex('rgba(252, 165, 165, 0.70)');
        textures.glowAmber  = makeRadialGlow(0xfbbf24, 155);
        textures.glowRose   = makeRadialGlow(0xf43f5e, 160);
        textures.glowCyan   = makeRadialGlow(0x38bdf8, 160);
        textures.glowViolet = makeRadialGlow(0xc084fc, 160);
        textures.glowGreen  = makeRadialGlow(0x10b981, 160);
      });
    }

    // Zero-Text Character Node (Optional VVIP Crown or Exiting-Girl Rotation Heart Badge!)
    function makeCharNode(texKey, scale = 0.40, opts = {}) {
      const root = new PIXI.Container();
      let halo = null, badge = null;

      if (opts.isVip || opts.isGirl) {
        halo = new PIXI.Sprite(opts.isGirl ? textures.sunburstPink : textures.sunburstGold);
        halo.anchor.set(0.5); halo.y = -46; halo.scale.set(0.6);
        halo.blendMode = PIXI.BLEND_MODES.ADD;
        halo.visible = Boolean(opts.isVip);
        root.addChild(halo);
      }

      const shadow = new PIXI.Sprite(textures.shadow);
      shadow.anchor.set(0.5); shadow.scale.set(0.62, 0.48); shadow.y = 2;
      root.addChild(shadow);

      const sprite = new PIXI.Sprite(textures[texKey]);
      sprite.anchor.set(0.5, 0.94); sprite.scale.set(scale);
      root.addChild(sprite);

      const workRing = new PIXI.Graphics();
      workRing.x = 24; workRing.y = -Math.round(230 * scale) + 16; workRing.visible = false;
      root.addChild(workRing);

      if (opts.isVip) {
        badge = new PIXI.Container();
        badge.y = -Math.round(230 * scale) - 14;
        const ring = new PIXI.Graphics();
        ring.beginFill(0xfffbeb, 0.96); ring.lineStyle(3, 0xf59e0b); ring.drawCircle(0, 0, 20); ring.endFill();
        const seal = new PIXI.Sprite(textures.icon_seal); seal.anchor.set(0.5); seal.scale.set(0.28);
        const x2 = new PIXI.Text('x2', { fontFamily: 'sans-serif', fontSize: 11, fontWeight: '900', fill: '#fef08a', stroke: '#78350f', strokeThickness: 3 });
        x2.anchor.set(0.5); x2.x = 16; x2.y = 12;
        badge.addChild(ring, seal, x2);
        root.addChild(badge);
      } else if (opts.isGirl) {
        // Hidden until girl exits a finished room & can be Re-Choiced into a 1/2 partial room!
        badge = new PIXI.Container();
        badge.y = -Math.round(230 * scale) - 16;
        badge.visible = false;
        const ring = new PIXI.Graphics();
        ring.beginFill(0xfff1f2, 0.98); ring.lineStyle(3, 0xec4899); ring.drawCircle(0, 0, 21); ring.endFill();
        const ic = new PIXI.Sprite(textures.icon_choice); ic.anchor.set(0.5); ic.scale.set(0.32);
        badge.addChild(ring, ic);
        root.addChild(badge);
      }

      return { root, shadow, sprite, workRing, baseScale: scale, facing: 1, halo, badge };
    }

    // Pure-Icon Click-Magnet Action Bubble (Sunburst + Radar + Ratio Badge like "1/2" + Tapping Hand)
    function makeActionBubble(x, y) {
      const c = new PIXI.Container();
      c.x = x; c.y = y; c.visible = false;

      const sunburst = new PIXI.Sprite(textures.sunburstGold);
      sunburst.anchor.set(0.5); sunburst.scale.set(0.86);
      sunburst.blendMode = PIXI.BLEND_MODES.ADD;
      c.addChild(sunburst);

      const radar = new PIXI.Graphics();
      c.addChild(radar);

      const body = new PIXI.Graphics();
      c.addChild(body);

      const arc = new PIXI.Graphics();
      c.addChild(arc);

      const icon = new PIXI.Sprite(textures.icon_choice);
      icon.anchor.set(0.5); icon.scale.set(0.58); icon.y = -2;
      c.addChild(icon);

      // Pure numeric/ratio pill ("0/2", "1/2", "3") — ZERO Korean words!
      const numBadge = new PIXI.Container();
      numBadge.x = 28; numBadge.y = -28; numBadge.visible = false;
      const nbBg = new PIXI.Graphics();
      const nbTxt = new PIXI.Text('1/2', { fontFamily: 'monospace', fontSize: 13, fontWeight: '900', fill: '#ffffff' });
      nbTxt.anchor.set(0.5);
      numBadge.addChild(nbBg, nbTxt);
      c.addChild(numBadge);

      const hand = new PIXI.Sprite(textures.icon_hand);
      hand.anchor.set(0.45, 0.9);
      hand.x = 34; hand.y = 42; hand.scale.set(0.56); hand.rotation = -0.22;
      c.addChild(hand);

      return { c, sunburst, radar, body, arc, icon, numBadge, nbBg, nbTxt, hand, pop: 0, punch: 0 };
    }

    function makeStraightTV(room) {
      const c = new PIXI.Container();
      const screen = new PIXI.Graphics(); c.addChild(screen);
      const glow = new PIXI.Sprite(room.id % 2 === 0 ? textures.glowRose : textures.glowCyan);
      glow.anchor.set(0.5); glow.x = room.tv.x + room.tv.w / 2; glow.y = room.tv.y + room.tv.h / 2;
      glow.scale.set(0.46, 0.32); glow.alpha = 0; glow.blendMode = PIXI.BLEND_MODES.ADD;
      c.addChild(glow);
      return { c, screen, glow, tv: room.tv, color: room.glowColor };
    }

    function drawStraightTV(tvObj, active, fever, animTime, seed) {
      tvObj.screen.clear();
      if (!active) { tvObj.glow.alpha = 0; return; }
      const { x, y, w, h } = tvObj.tv;
      tvObj.screen.beginFill(fever ? 0x2e1065 : 0x091328, 0.94);
      tvObj.screen.drawRoundedRect(x, y, w, h, 3); tvObj.screen.endFill();
      const bars = 8, gap = 3, bw = (w - gap * (bars + 1)) / bars;
      const pal = fever ? [0xf43f5e, 0xfbbf24, 0x34d399, 0x38bdf8, 0xc084fc] : [tvObj.color, 0xfbbf24, 0x38bdf8, tvObj.color];
      for (let i = 0; i < bars; i++) {
        const bh = 6 + Math.abs(Math.sin(animTime * (fever ? 12 : 6.8) + i * 0.95 + seed * 2)) * (h - 10);
        tvObj.screen.beginFill(pal[i % pal.length], 0.95);
        tvObj.screen.drawRoundedRect(x + gap + i * (bw + gap), y + h - 3 - bh, bw, bh, 2);
        tvObj.screen.endFill();
      }
      tvObj.screen.beginFill(0xffffff, 0.14);
      tvObj.screen.drawPolygon([x + 2, y + 2, x + w * 0.55, y + 2, x + w * 0.28, y + h - 2, x + 2, y + h - 2]);
      tvObj.screen.endFill();
      tvObj.glow.alpha = (fever ? 0.52 : 0.28) + Math.sin(animTime * 8 + seed) * 0.08;
    }

    function makeLockOverlay(room) {
      const c = new PIXI.Container();
      const { x, y, w, h } = room.rect;
      const dim = new PIXI.Graphics();
      dim.beginFill(0x050914, 0.64); dim.lineStyle(2.5, room.glowColor, 0.45);
      dim.drawRoundedRect(x, y, w, h, 8); dim.endFill();
      c.addChild(dim);

      const cx = x + w / 2, cy = y + h / 2;
      const sunburst = new PIXI.Sprite(textures.sunburstGold);
      sunburst.anchor.set(0.5); sunburst.x = cx; sunburst.y = cy - 10;
      sunburst.scale.set(1.08); sunburst.visible = false; sunburst.blendMode = PIXI.BLEND_MODES.ADD;
      c.addChild(sunburst);

      const lockWrap = new PIXI.Container();
      lockWrap.x = cx; lockWrap.y = cy - 12;
      const lockIcon = new PIXI.Sprite(textures.icon_lock);
      lockIcon.anchor.set(0.5); lockIcon.scale.set(0.76);
      lockWrap.addChild(lockIcon); c.addChild(lockWrap);

      const pill = new PIXI.Container(); pill.x = cx; pill.y = cy + 52;
      const pBg = new PIXI.Graphics();
      pBg.beginFill(0x11172d, 0.96); pBg.lineStyle(2.5, 0xfbbf24, 0.95);
      pBg.drawRoundedRect(-52, -18, 104, 36, 18); pBg.endFill();
      const coin = new PIXI.Sprite(textures.icon_coin); coin.anchor.set(0.5); coin.scale.set(0.24); coin.x = -24;
      const priceTxt = new PIXI.Text(String(room.lockCost), { fontFamily: 'monospace', fontSize: 19, fontWeight: '900', fill: '#fde68a' });
      priceTxt.anchor.set(0.5); priceTxt.x = 12; priceTxt.y = 1;
      pill.addChild(pBg, coin, priceTxt); c.addChild(pill);

      const hand = new PIXI.Sprite(textures.icon_hand);
      hand.anchor.set(0.45, 0.9); hand.x = cx + 44; hand.y = cy + 36;
      hand.scale.set(0.54); hand.rotation = -0.2; hand.visible = false;
      c.addChild(hand);

      return { c, sunburst, lockWrap, priceTxt, hand };
    }

    // =========================================================================
    // 5. WORLD CREATION (1 Open Room + 3 Initial Hostesses + 1 Auto Waiter!)
    // =========================================================================
    function createHostessEntity(idx) {
      const style = GIRL_STYLES[idx % GIRL_STYLES.length];
      const slot = GIRL_LOUNGE_SLOTS[idx % GIRL_LOUNGE_SLOTS.length];
      const node = makeCharNode(style.stand, 0.38, { isGirl: true });
      node.root.x = slot.x; node.root.y = slot.y; node.root.zIndex = slot.y;
      layers.entities.addChild(node.root);

      return {
        uid: nextUid++,
        style,
        homeSlot: slot,
        node,
        x: slot.x, y: slot.y,
        zone: 'GIRL_HUB',
        state: 'idle', // idle | to_choice | posing | to_seat | seated | exiting_free | returning
        roomId: null,
        seatIdx: -1,
        path: [],
        walkPhase: Math.random() * 6,
        freeTimer: 0 // Window when exiting a finished room to be Re-Choiced!
      };
    }

    function createWorldState() {
      layers.entities.removeChildren();
      layers.tvs.removeChildren();
      layers.bubbles.removeChildren();
      layers.locks.removeChildren();
      layers.bars.removeChildren();
      layers.vfx.removeChildren();
      layers.lights.removeChildren();
      layers.links.removeChildren();

      const barGlow = new PIXI.Sprite(textures.glowAmber);
      barGlow.anchor.set(0.5); barGlow.x = 530; barGlow.y = 140;
      barGlow.scale.set(1.3, 0.85); barGlow.alpha = 0.40; barGlow.blendMode = PIXI.BLEND_MODES.ADD;
      layers.lights.addChild(barGlow);

      const doorFlare = new PIXI.Sprite(textures.glowAmber);
      doorFlare.anchor.set(0.5); doorFlare.x = 146; doorFlare.y = 95;
      doorFlare.scale.set(0.95); doorFlare.alpha = 0; doorFlare.blendMode = PIXI.BLEND_MODES.ADD;
      layers.lights.addChild(doorFlare);

      const makeBeam = (x, col) => {
        const g = new PIXI.Graphics();
        g.beginFill(col, 0.14); g.moveTo(0, 0); g.lineTo(-140, WORLD_H + 100); g.lineTo(140, WORLD_H + 100); g.closePath();
        g.endFill(); g.x = x; g.y = -40; g.blendMode = PIXI.BLEND_MODES.ADD; g.visible = false;
        return g;
      };
      const beamL = makeBeam(120, 0xf43f5e);
      const beamR = makeBeam(600, 0xfbbf24);
      layers.lights.addChild(beamL, beamR);

      // 8 Rooms (ONLY Room 0 is unlocked at start!)
      const rooms = ROOM_CONFIGS.map((cfg) => {
        const gTex = cfg.id % 4 === 0 ? textures.glowRose : cfg.id % 4 === 1 ? textures.glowCyan : cfg.id % 4 === 2 ? textures.glowAmber : textures.glowViolet;
        const glow = new PIXI.Sprite(gTex);
        glow.anchor.set(0.5); glow.x = cfg.rect.x + cfg.rect.w / 2; glow.y = cfg.rect.y + cfg.rect.h / 2;
        glow.scale.set(1.22, 1.12); glow.alpha = cfg.unlocked ? 0.22 : 0.04; glow.blendMode = PIXI.BLEND_MODES.ADD;
        layers.lights.addChild(glow);

        const tv = makeStraightTV(cfg);
        layers.tvs.addChild(tv.c);

        // Foreground Table Depth Cutout
        const tableFg = new PIXI.Sprite(textures[cfg.tableFg.key]);
        tableFg.x = cfg.tableFg.x; tableFg.y = cfg.tableFg.y; tableFg.zIndex = cfg.tableFg.z;
        layers.entities.addChild(tableFg);

        const tableDrink = new PIXI.Sprite(textures.icon_whiskey);
        tableDrink.anchor.set(0.5, 0.85);
        tableDrink.x = cfg.tablePos.x; tableDrink.y = cfg.tablePos.y + 4;
        tableDrink.scale.set(0.36); tableDrink.zIndex = cfg.tableFg.z + 2; tableDrink.visible = false;
        layers.entities.addChild(tableDrink);

        // Empty Hostess Seat Visual Pulse Ring (shows clearly when 1/2 partial match!)
        const emptySeatRing = new PIXI.Graphics();
        emptySeatRing.visible = false;
        layers.bars.addChild(emptySeatRing);

        const playBar = new PIXI.Graphics();
        playBar.visible = false;
        layers.bars.addChild(playBar);

        const bubble = makeActionBubble(cfg.bubblePos.x, cfg.bubblePos.y);
        layers.bubbles.addChild(bubble.c);

        const lockOverlay = makeLockOverlay(cfg);
        lockOverlay.c.visible = !cfg.unlocked;
        layers.locks.addChild(lockOverlay.c);

        return {
          ...cfg,
          // States: empty | drink_first | need_choice | choosing | drink | playing | champagne_rush | trouble | bill_seal | bill_auto | dirty
          state: 'empty',
          guest: null,
          maleNodes: [],
          neededGirls: 0,
          assignedGirls: [], // hostess entities seated in this room!
          choiceGirls: [],   // hostess entities currently walking in / posing for choice!
          choiceTimer: 0,
          autoChoiceDelay: 0,
          timer: 0, maxTimer: 0,
          eventTimer: 0, maxEventTimer: 0,
          champagneTaps: 0, billAmount: 0, drinksServed: 0,
          glow, tv, tableFg, tableDrink, emptySeatRing, playBar, bubble, lockOverlay
        };
      });

      // Dynamic Re-Choice Connection Link Graphics (connects exiting girl to 1/2 room!)
      const linkGfx = new PIXI.Graphics();
      layers.links.addChild(linkGfx);

      // Lucy
      const lucyNode = makeCharNode('lucy_idle', 0.43);
      lucyNode.root.x = WP.HALL_TOP.x; lucyNode.root.y = WP.HALL_TOP.y; lucyNode.root.zIndex = lucyNode.root.y;
      layers.entities.addChild(lucyNode.root);

      // Initial Waiter 1
      const wNode = makeCharNode('waiter', 0.41);
      wNode.root.x = WP.BAR.x; wNode.root.y = WP.BAR.y; wNode.root.zIndex = wNode.root.y;
      layers.entities.addChild(wNode.root);

      // Initial 3 Hostess Girls waiting in top-right lounge!
      const girls = [0, 1, 2].map((i) => createHostessEntity(i));

      return {
        mode: 'start',
        elapsed: 0, animTime: 0,
        camY: 0, targetCamY: 0,
        cash: 60, totalEarned: 60,
        combo: 0, maxCombo: 0, servedTeams: 0, rechoiceCount: 0, sealCount: 0,
        feverGauge: 15, feverTimer: 0,
        shakeTime: 0, shakePower: 0, doorFlareAlpha: 0,
        spawnTimer: 1.6, autoSeatTimer: 0.25,
        upgrades: { girls: 3, waiters: 1, openRooms: 1, menuLv: 1 },
        rooms, linkGfx, barGlow, doorFlare, beamL, beamR,
        waiting: [], walkingGuests: [], girls,
        lucy: {
          node: lucyNode, x: WP.HALL_TOP.x, y: WP.HALL_TOP.y,
          zone: 'HALL', path: [], walkPhase: 0, carryingDrink: false,
          busyTimer: 0, busyMax: 0.24, task: null, priorityQueue: []
        },
        waiters: [{
          node: wNode, x: WP.BAR.x, y: WP.BAR.y,
          zone: 'BAR', path: [], walkPhase: 0, busyTimer: 0, busyMax: 0.32, task: null
        }],
        vfxList: [], coins: [], floats: [], stamps: []
      };
    }

    // =========================================================================
    // 6. JUICY ZERO-TEXT VISUAL EFFECTS
    // =========================================================================
    function triggerShake(power = 7, dur = 0.22) {
      game.shakePower = Math.max(game.shakePower, power);
      game.shakeTime = Math.max(game.shakeTime, dur);
    }
    function addFever(amt) { if (game.feverTimer <= 0) game.feverGauge = Math.min(100, game.feverGauge + amt); }

    function spawnSparkles(x, y, tint = 0xfbbf24, count = 12) {
      for (let i = 0; i < count; i++) {
        const sp = new PIXI.Sprite(textures.sparkle);
        sp.anchor.set(0.5); sp.x = x; sp.y = y; sp.tint = tint; sp.blendMode = PIXI.BLEND_MODES.ADD;
        const sc = 0.28 + Math.random() * 0.46; sp.scale.set(sc);
        const ang = (Math.PI * 2 * i) / count + Math.random() * 0.5;
        const spd = 75 + Math.random() * 155;
        layers.vfx.addChild(sp);
        game.vfxList.push({ sprite: sp, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 55, vr: (Math.random() - 0.5) * 9, life: 0.5 + Math.random() * 0.32, maxLife: 0.82, baseScale: sc });
      }
    }

    function spawnShockwave(x, y, color = 0xfbbf24, maxScale = 4.0) {
      const g = new PIXI.Graphics();
      g.lineStyle(5, color, 0.95); g.drawCircle(0, 0, 22); g.x = x; g.y = y;
      layers.vfx.addChild(g);
      game.vfxList.push({ sprite: g, vx: 0, vy: 0, vr: 0, life: 0.40, maxLife: 0.40, ripple: true, maxScale, baseScale: 1 });
    }

    function spawnIceMist(x, y) {
      const sp = new PIXI.Sprite(textures.mist);
      sp.anchor.set(0.5); sp.x = x + (Math.random() - 0.5) * 26; sp.y = y - 10;
      sp.scale.set(0.35); sp.alpha = 0.42; layers.vfx.addChild(sp);
      game.vfxList.push({ sprite: sp, vx: (Math.random() - 0.5) * 14, vy: -26 - Math.random() * 16, vr: 0.4, life: 0.85, maxLife: 0.85, baseScale: 0.55, mist: true });
    }

    function spawnEmote(x, y, sym, col, size = 20) {
      const t = new PIXI.Text(sym, { fontFamily: 'sans-serif', fontSize: size, fontWeight: '900', fill: col, stroke: '#090e1a', strokeThickness: 3.5 });
      t.anchor.set(0.5); t.x = x + (Math.random() - 0.5) * 26; t.y = y - 50;
      layers.vfx.addChild(t);
      game.floats.push({ sprite: t, vy: -42, life: 0.95, maxLife: 0.95, sway: Math.random() * 6 });
    }

    function spawnCoinMagnet(x, y, count = 8) {
      for (let i = 0; i < count; i++) {
        const sp = new PIXI.Sprite(textures.icon_coin);
        sp.anchor.set(0.5); sp.x = x + (Math.random() - 0.5) * 44; sp.y = y + (Math.random() - 0.5) * 24;
        sp.scale.set(0.27); layers.vfx.addChild(sp);
        game.coins.push({
          sprite: sp, sx: sp.x, sy: sp.y,
          cx: sp.x + (Math.random() - 0.5) * 180, cy: sp.y - 120 - Math.random() * 85,
          tx: 115, ty: game.camY - 24, t: -i * 0.04, dur: 0.6 + Math.random() * 0.16
        });
      }
    }

    function spawnNumPop(x, y, text, color = '#fde68a', size = 28) {
      const t = new PIXI.Text(text, {
        fontFamily: 'monospace', fontSize: size, fontWeight: '900',
        fill: color, stroke: '#090e1a', strokeThickness: 6,
        dropShadow: true, dropShadowDistance: 2, dropShadowAlpha: 0.7
      });
      t.anchor.set(0.5); t.x = x; t.y = y; layers.vfx.addChild(t);
      game.floats.push({ sprite: t, vy: -70, life: 1.05, maxLife: 1.05 });
    }

    function spawnSealStamp(x, y) {
      const sp = new PIXI.Sprite(textures.icon_seal);
      sp.anchor.set(0.5); sp.x = x; sp.y = y - 16; sp.scale.set(2.4); sp.rotation = -0.18;
      layers.vfx.addChild(sp);
      game.stamps.push({ sp, life: 0.95, maxLife: 0.95 });
      spawnShockwave(x, y - 16, 0xfbbf24, 4.6);
    }

    // =========================================================================
    // 7. CHARACTER ANIMATION & PATHING
    // =========================================================================
    function animateChar(node, isMoving, walkPhase, animTime, isLucy, carryingDrink) {
      const base = node.baseScale;
      if (isLucy) {
        const stepFrame = isMoving && Math.sin(walkPhase) > 0;
        const targetTex = carryingDrink
          ? (stepFrame ? textures.lucy_serve_walk : textures.lucy_serve)
          : (stepFrame ? textures.lucy_walk : textures.lucy_idle);
        if (node.sprite.texture !== targetTex) node.sprite.texture = targetTex;
      }
      if (node.halo && node.halo.visible) node.halo.rotation += 0.03;
      if (node.badge && node.badge.visible) {
        const beat = 1 + Math.sin(animTime * 9) * 0.12;
        node.badge.scale.set(beat);
      }

      if (isMoving) {
        const hop = Math.abs(Math.sin(walkPhase));
        node.sprite.scale.set(node.facing * base * (1 - hop * 0.045), base * (1 + hop * 0.075));
        node.sprite.y = -hop * 10; node.sprite.rotation = Math.sin(walkPhase) * 0.065;
        node.shadow.scale.set(0.62 - hop * 0.12, 0.48 - hop * 0.09);
      } else {
        const b = Math.sin(animTime * 4.2 + node.root.x * 0.05);
        node.sprite.scale.set(node.facing * base * (1 + b * 0.018), base * (1 - b * 0.018));
        node.sprite.y = 0; node.sprite.rotation = 0;
        node.shadow.scale.set(0.62, 0.48);
      }
    }

    function drawWorkRing(node, ratio) {
      node.workRing.clear();
      if (ratio <= 0 || ratio >= 1) { node.workRing.visible = false; return; }
      node.workRing.visible = true;
      node.workRing.beginFill(0x090e1a, 0.85); node.workRing.drawCircle(0, 0, 14); node.workRing.endFill();
      node.workRing.lineStyle(4, 0xfbbf24, 1);
      node.workRing.arc(0, 0, 11, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ratio);
    }

    function followPath(ent, speed, dt) {
      if (!ent.path || ent.path.length === 0) return true;
      const target = ent.path[0];
      const dx = target.x - ent.x, dy = target.y - ent.y;
      const dist = Math.hypot(dx, dy);
      if (Math.abs(dx) > 3) ent.node.facing = dx >= 0 ? 1 : -1;
      if (dist <= speed * dt + 3) {
        ent.x = target.x; ent.y = target.y; ent.path.shift();
      } else {
        ent.x += (dx / dist) * speed * dt;
        ent.y += (dy / dist) * speed * dt;
        ent.walkPhase += dt * 15;
      }
      ent.node.root.x = ent.x; ent.node.root.y = ent.y; ent.node.root.zIndex = ent.y;
      return ent.path.length === 0;
    }

    // =========================================================================
    // 8. CORE CHOICE & ROTATION RE-CHOICE ENGINE!!
    // =========================================================================
    function spawnMaleGuest(forceVip = false, forcedIndex = -1) {
      const freeSlot = WAIT_SLOTS.findIndex((_, idx) => !game.waiting.some((g) => g.slotIdx === idx));
      if (freeSlot === -1) return;

      const roll = Math.random();
      let type = MALE_GUEST_CATALOG[0]; // 2-man business
      if (forcedIndex >= 0 && MALE_GUEST_CATALOG[forcedIndex]) type = MALE_GUEST_CATALOG[forcedIndex];
      else if (forceVip || (game.elapsed > 8 && roll < 0.28)) type = MALE_GUEST_CATALOG[1]; // 2-man VVIP
      else if (roll < 0.68) type = MALE_GUEST_CATALOG[0]; // 2-man business
      else if (roll < 0.86) type = MALE_GUEST_CATALOG[2]; // 2-man rowdy
      else type = MALE_GUEST_CATALOG[3]; // 1-man rookie

      const node = makeCharNode(type.key, type.isVip ? 0.43 : 0.40, { isVip: type.isVip });
      node.root.x = WP.ENTRANCE.x; node.root.y = WP.ENTRANCE.y; node.root.zIndex = node.root.y;
      layers.entities.addChild(node.root);

      game.doorFlareAlpha = type.isVip ? 1.0 : 0.55;
      if (type.isVip) { AudioEngine.play('vip'); spawnSparkles(WP.ENTRANCE.x, WP.ENTRANCE.y + 10, 0xfbbf24, 14); }
      else AudioEngine.play('door');

      const slot = WAIT_SLOTS[freeSlot];
      game.waiting.push({
        uid: nextUid++, type, slotIdx: freeSlot, node,
        x: WP.ENTRANCE.x, y: WP.ENTRANCE.y,
        path: [{ x: slot.x, y: slot.y }],
        walkPhase: Math.random() * 6, waitAge: 0
      });
    }

    function seatMaleGuestInRoom(guestUid, roomId, vipEscortBonus = false) {
      const idx = game.waiting.findIndex((g) => g.uid === guestUid);
      const room = game.rooms[roomId];
      if (idx === -1 || !room || !room.unlocked || room.state !== 'empty') return false;

      const g = game.waiting.splice(idx, 1)[0];
      const menuMult = 1 + (game.upgrades.menuLv - 1) * 0.28;
      room.state = 'drink_first'; // Drinks ALWAYS go in first, THEN hostess choice!
      room.guest = g.type;
      room.neededGirls = g.type.count; // 1 or 2!
      room.assignedGirls = [];
      room.choiceGirls = [];
      room.autoChoiceDelay = 1.6;
      room.billAmount = Math.round(g.type.pay * room.mult * menuMult) + (vipEscortBonus ? 75 : 0);
      room.drinksServed = 0;

      if (vipEscortBonus) {
        game.cash += 55; game.totalEarned += 55; addFever(22);
        AudioEngine.play('vip');
        spawnShockwave(g.x, g.y - 30, 0xfbbf24, 3.2);
        spawnCoinMagnet(g.x, g.y - 30, 7);
        spawnNumPop(g.x, g.y - 68, '+55', '#fef08a', 26);
      }

      const walkPath = buildPath('QUEUE', room.id, room, room.maleSeats[0]);
      game.walkingGuests.push({
        node: g.node, type: g.type, roomId: room.id,
        x: g.x, y: g.y, path: walkPath, walkPhase: g.walkPhase
      });
      return true;
    }

    function mountMaleSeatedPoses(room) {
      room.maleNodes.forEach((n) => layers.entities.removeChild(n.root));
      room.maleNodes = [];
      if (!room.guest) return;
      for (let i = 0; i < room.guest.count; i++) {
        const st = room.maleSeats[i];
        const node = makeCharNode(room.guest.seatKey, 0.38);
        node.root.x = st.x; node.root.y = st.y; node.root.zIndex = st.y;
        node.facing = st.flip; node.shadow.visible = false;
        layers.entities.addChild(node.root);
        room.maleNodes.push(node);
      }
    }

    // Find available hostesses: Prioritize JUST-EXITED girls (from other finished rooms!) for Re-Choice!
    function getAvailableGirls(preferExiting = false) {
      const exiting = game.girls.filter((g) => g.state === 'exiting_free');
      const idle = game.girls.filter((g) => g.state === 'idle');
      return preferExiting ? [...exiting, ...idle] : [...idle, ...exiting];
    }

    // Start Initial Choice Show (2~3 girls walk into the room & line up!)
    function startRoomChoice(room, playerTapped = false) {
      if (room.state !== 'need_choice') return false;
      const pool = getAvailableGirls(true);
      if (pool.length === 0) return false;

      const lineupCount = Math.min(pool.length, Math.max(room.neededGirls, 2 + (pool.length >= 3 ? 1 : 0)));
      const selectedLineup = pool.slice(0, lineupCount);

      room.state = 'choosing';
      room.choiceGirls = selectedLineup;
      room.choiceTimer = 1.0; // Snappy lineup pose, then male guests pick!

      selectedLineup.forEach((girl, idx) => {
        girl.state = 'to_choice';
        girl.roomId = room.id;
        girl.freeTimer = 0;
        girl.node.halo.visible = false;
        girl.node.badge.visible = false;
        girl.node.sprite.texture = textures[girl.style.stand];
        girl.node.shadow.visible = true;
        const spot = room.choiceSpots[idx % room.choiceSpots.length];
        girl.path = buildPath(girl.zone, room.id, room, spot);
      });

      if (playerTapped) {
        addFever(12);
        AudioEngine.play('heart');
        spawnShockwave(room.bubblePos.x, room.bubblePos.y, 0xec4899, 3.0);
      }
      return true;
    }

    // Resolve Choice Show! (Team 1 matches full couples fast; Team 2+ creates realistic 1/2 partial match ~58% for Re-Choice!)
    function resolveRoomChoice(room) {
      const lineup = room.choiceGirls;
      room.choiceGirls = [];
      if (!room.guest || lineup.length === 0) {
        room.state = 'need_choice';
        return;
      }

      // Decide how many girls get chosen right now!
      let pickCount = 1;
      if (room.neededGirls >= 2) {
        if (game.servedTeams === 0 && lineup.length >= 2) {
          pickCount = 2; // Opening team gets full 2/2 couple match & fast cashout to unlock Room 2!
        } else {
          const makePartial = lineup.length === 1 || Math.random() < 0.58;
          pickCount = makePartial ? 1 : 2;
        }
      }

      const chosen = lineup.slice(0, pickCount);
      const rejected = lineup.slice(pickCount);

      // Seat chosen girls right beside their male partners as side-by-side couples!
      chosen.forEach((girl) => seatGirlInRoom(girl, room, false));

      // Send unchosen girls back to waiting lounge!
      rejected.forEach((girl) => sendGirlHome(girl));

      // Drinks are already on the table (drink_first completed!) -> go straight into playing!
      room.state = 'playing';
      room.timer = (game.servedTeams === 0) ? 3.2 : (3.4 + Math.random() * 1.2);
      room.maxTimer = room.timer;

      // Visual feedback: Hearts over male guests!
      room.maleNodes.forEach((mn, idx) => {
        if (idx < pickCount) spawnEmote(mn.root.x, mn.root.y, '♥', '#f472b6', 24);
      });
      if (pickCount < room.neededGirls) {
        // 1/2 Partial match! Highlight the missing 2nd couple seat!
        AudioEngine.play('tap');
      } else {
        AudioEngine.play('heart');
        spawnSparkles(room.tablePos.x, room.tablePos.y - 20, 0xf472b6, 14);
      }
    }

    function seatGirlInRoom(girl, room, isRechoiceBonus) {
      const seatIdx = room.assignedGirls.length;
      if (seatIdx >= room.girlSeats.length) return;
      const st = room.girlSeats[seatIdx];
      room.assignedGirls.push(girl);

      girl.state = 'seated';
      girl.roomId = room.id;
      girl.seatIdx = seatIdx;
      girl.zone = room.id;
      girl.path = [];
      girl.freeTimer = 0;
      girl.node.halo.visible = false;
      girl.node.badge.visible = false;
      girl.node.sprite.texture = textures[girl.style.seat]; // Dedicated SEATED pose!
      girl.node.shadow.visible = false;
      girl.node.facing = st.flip;
      girl.node.root.x = st.x;
      girl.node.root.y = st.y;
      girl.node.root.zIndex = st.y;

      if (isRechoiceBonus) {
        game.rechoiceCount += 1;
        const bonus = (game.feverTimer > 0 ? 110 : 60);
        game.cash += bonus; game.totalEarned += bonus;
        room.billAmount = Math.round(room.billAmount * 1.45);
        addFever(24);
        AudioEngine.play('rechoice');
        triggerShake(5.5, 0.2);
        spawnShockwave(st.x, st.y - 30, 0xec4899, 4.0);
        spawnSparkles(st.x, st.y - 30, 0xfbbf24, 20);
        spawnEmote(st.x, st.y - 20, '♥♥', '#f472b6', 26);
        spawnCoinMagnet(st.x, st.y - 30, 9);
        spawnNumPop(room.tablePos.x, room.tablePos.y - 54, `+${bonus}`, '#f9a8d4', 28);
      }
    }

    // [KILLER FEATURE] Re-introduce a Girl (preferring one JUST EXITED from another room!) to a 1/2 Partial Room!
    function triggerRechoiceForRoom(room, specificGirl = null) {
      if (!room.guest || room.assignedGirls.length >= room.neededGirls) return false;
      if (room.choiceGirls.length > 0) return false;

      let girl = specificGirl;
      if (!girl) {
        // First priority: A girl who just came out of another room!
        const exiting = game.girls.filter((g) => g.state === 'exiting_free');
        const idle = game.girls.filter((g) => g.state === 'idle');
        girl = exiting[0] || idle[0];
      }
      if (!girl) return false;

      const cameFromOtherRoom = (girl.state === 'exiting_free');
      girl.state = 'to_rechoice';
      girl.roomId = room.id;
      girl.freeTimer = 0;
      girl.node.halo.visible = true;
      girl.node.badge.visible = false;
      girl.node.sprite.texture = textures[girl.style.stand];
      girl.node.shadow.visible = true;
      const targetSeat = room.girlSeats[room.assignedGirls.length] || room.servePos;
      girl.path = buildPath(girl.zone, room.id, room, targetSeat);
      girl.fromRotation = cameFromOtherRoom;
      room.choiceGirls = [girl]; // Reserve so we don't double-send!

      AudioEngine.play('heart');
      spawnShockwave(girl.x, girl.y - 30, 0xec4899, 2.8);
      return true;
    }

    function sendGirlHome(girl) {
      girl.state = 'returning';
      girl.roomId = null;
      girl.seatIdx = -1;
      girl.freeTimer = 0;
      girl.node.halo.visible = false;
      girl.node.badge.visible = false;
      girl.node.sprite.texture = textures[girl.style.stand];
      girl.node.shadow.visible = true;
      girl.path = buildPath(girl.zone, 'GIRL_HUB', null, girl.homeSlot);
    }

    // When a room checks out, its seated girls exit into the hallway as "JUST FREED" (ready for Re-Choice!)
    function releaseRoomGirls(room) {
      const released = [...room.assignedGirls];
      room.assignedGirls = [];
      const hasPartialRoom = game.rooms.some((r) => r.id !== room.id && r.unlocked && r.guest && r.assignedGirls.length < r.neededGirls && r.choiceGirls.length === 0);

      released.forEach((girl, idx) => {
        girl.roomId = null;
        girl.seatIdx = -1;
        girl.node.sprite.texture = textures[girl.style.stand];
        girl.node.shadow.visible = true;

        if (hasPartialRoom || game.upgrades.openRooms >= 2) {
          // Walk out into central hallway & glow with golden rotation heart badge for Re-Choice!
          girl.state = 'exiting_free';
          girl.freeTimer = 6.0;
          girl.node.halo.visible = true;
          girl.node.badge.visible = true;
          const hallPt = WP[room.hallNode];
          girl.path = [
            { x: room.door.x, y: room.door.y },
            { x: hallPt.x + (idx === 0 ? -16 : 16), y: hallPt.y + (idx === 0 ? -12 : 18) }
          ];
          girl.zone = 'HALL';
        } else {
          sendGirlHome(girl);
        }
      });
    }

    function updateGirls(dt) {
      const spd = (285 + (game.upgrades.menuLv - 1) * 32) * (game.feverTimer > 0 ? 1.55 : 1);
      game.girls.forEach((g) => {
        if (g.state === 'idle') {
          animateChar(g.node, false, g.walkPhase, game.animTime, false, false);
        } else if (g.state === 'to_choice') {
          const done = followPath(g, spd, dt);
          animateChar(g.node, !done, g.walkPhase, game.animTime, false, false);
          if (done) {
            g.state = 'posing';
            g.zone = g.roomId;
            g.node.facing = (g.roomId % 2 === 0) ? -1 : 1; // Face male guests!
          }
        } else if (g.state === 'posing') {
          // Cute lively wave/hop while showing for choice!
          const hop = Math.abs(Math.sin(game.animTime * 9 + g.uid));
          g.node.sprite.y = -hop * 6;
          g.node.sprite.rotation = Math.sin(game.animTime * 9 + g.uid) * 0.08;
        } else if (g.state === 'to_rechoice') {
          const done = followPath(g, spd * 1.3, dt);
          animateChar(g.node, !done, g.walkPhase, game.animTime, false, false);
          if (Math.random() < 0.25) spawnSparkles(g.x, g.y - 10, 0xf472b6, 1);
          if (done) {
            const room = game.rooms[g.roomId];
            if (room && room.guest && room.assignedGirls.length < room.neededGirls) {
              room.choiceGirls = [];
              seatGirlInRoom(g, room, true);
            } else {
              sendGirlHome(g);
            }
          }
        } else if (g.state === 'seated') {
          const groove = Math.sin(game.animTime * (game.feverTimer > 0 ? 9 : 6) + g.uid);
          g.node.sprite.scale.set(g.node.facing * g.node.baseScale * (1 + groove * 0.025), g.node.baseScale * (1 - groove * 0.025));
          g.node.sprite.rotation = groove * 0.035;
          g.node.sprite.y = -Math.abs(groove) * 2.5;
        } else if (g.state === 'exiting_free') {
          const arrivedHall = followPath(g, spd, dt);
          animateChar(g.node, !arrivedHall, g.walkPhase, game.animTime, false, false);
          if (arrivedHall) {
            g.freeTimer -= dt;
            if (g.freeTimer <= 0) sendGirlHome(g);
          }
        } else if (g.state === 'returning') {
          const done = followPath(g, spd, dt);
          animateChar(g.node, !done, g.walkPhase, game.animTime, false, false);
          if (done) { g.state = 'idle'; g.zone = 'GIRL_HUB'; }
        }
      });
    }

    // =========================================================================
    // 9. STAFF AI & ROOM LIFECYCLE
    // =========================================================================
    function refreshTableDrink(room) {
      if (!room.guest || room.drinksServed <= 0) { room.tableDrink.visible = false; return; }
      room.tableDrink.visible = true;
      if (game.upgrades.menuLv >= 3) {
        room.tableDrink.texture = textures.prop_champagne; room.tableDrink.scale.set(0.45);
      } else {
        room.tableDrink.texture = textures.icon_whiskey; room.tableDrink.scale.set(game.upgrades.menuLv === 2 ? 0.44 : 0.36);
      }
    }

    function completeStaffTask(room) {
      const cx = room.tablePos.x, cy = room.tablePos.y - 24;
      const menuMult = 1 + (game.upgrades.menuLv - 1) * 0.28;
      if (room.state === 'drink_first') {
        room.drinksServed = 1;
        room.billAmount += Math.round(35 * room.mult * menuMult);
        refreshTableDrink(room);
        room.state = 'need_choice';
        room.autoChoiceDelay = 1.6;
        AudioEngine.play('serve');
        spawnSparkles(cx, cy, 0xfbbf24, 14);
        spawnShockwave(cx, cy, 0xfbbf24, 2.4);
      } else if (room.state === 'drink') {
        room.drinksServed += 1;
        room.billAmount += Math.round(35 * room.mult * menuMult);
        refreshTableDrink(room);
        room.state = 'playing'; room.timer = 3.2 + Math.random() * 1.0; room.maxTimer = room.timer;
        AudioEngine.play('serve');
        spawnSparkles(cx, cy, 0xfbbf24, 12);
      } else if (room.state === 'trouble') {
        room.state = 'playing'; room.timer = 2.4; room.maxTimer = 2.4;
        room.billAmount += 35; addFever(16);
        AudioEngine.play('serve');
        spawnShockwave(cx, cy, 0xc084fc, 3.0);
        spawnNumPop(cx, cy - 20, '+35', '#e9d5ff', 24);
      } else if (room.state === 'bill_auto' || room.state === 'bill_seal') {
        finalizeBill(room, false);
      } else if (room.state === 'dirty') {
        room.state = 'empty'; room.tableDrink.visible = false;
        spawnSparkles(cx, cy, 0xe2e8f0, 8);
      }
    }

    function finalizeBill(room, playerStamped) {
      if (!room.guest) return;
      const cx = room.tablePos.x, cy = room.tablePos.y - 24;
      const fullMatchMult = (room.assignedGirls.length >= room.neededGirls) ? 1.15 : 0.7;
      const feverMult = game.feverTimer > 0 ? 2 : 1;
      const stampMult = playerStamped ? 1.45 : 1.0;
      const comboAdd = Math.min(game.combo * 5, 45);
      const total = Math.round((room.billAmount * fullMatchMult + comboAdd) * stampMult * feverMult);

      game.cash += total; game.totalEarned += total;
      game.servedTeams += 1; game.combo += 1;
      if (game.combo > game.maxCombo) game.maxCombo = game.combo;
      addFever(playerStamped ? 24 : 10);

      // Release girls into hallway as "exiting_free" for Rotation Re-Choice!
      releaseRoomGirls(room);

      room.maleNodes.forEach((n) => layers.entities.removeChild(n.root));
      room.maleNodes = [];
      room.guest = null; room.neededGirls = 0; room.state = 'dirty';

      if (playerStamped) {
        game.sealCount += 1;
        AudioEngine.play('stamp'); triggerShake(7.5, 0.25);
        spawnSealStamp(cx, cy);
        spawnCoinMagnet(cx, cy, 13);
        spawnSparkles(cx, cy, 0xfbbf24, 22);
        spawnNumPop(cx, cy - 68, `+${total}`, '#6ee7b7', 31);
      } else {
        AudioEngine.play('cash');
        spawnCoinMagnet(cx, cy, game.feverTimer > 0 ? 10 : 6);
        spawnNumPop(cx, cy - 22, `+${total}`, '#fde68a', 24);
      }
    }

    function dispatchStaffToRoom(staff, isLucy, r) {
      const isDrinkTask = (r.state === 'drink_first' || r.state === 'drink');
      const atBar = Math.hypot(staff.x - WP.BAR.x, staff.y - WP.BAR.y) < 44;
      const needBar = isDrinkTask && (!isLucy || !staff.carryingDrink) && !atBar;
      if (isDrinkTask && atBar) {
        staff.zone = 'BAR';
        if (isLucy) staff.carryingDrink = true;
        spawnSparkles(WP.BAR.x, WP.BAR.y - 34, 0xfbbf24, 6);
      }
      staff.task = { roomId: r.id, step: needBar ? 'to_bar' : 'to_room' };
      staff.path = needBar ? buildPath(staff.zone, 'BAR') : buildPath(staff.zone, r.id, r);
    }

    function assignAutoTask(staff, isLucy) {
      const busyIds = new Set();
      if (game.lucy.task) busyIds.add(game.lucy.task.roomId);
      game.waiters.forEach((w) => { if (w.task) busyIds.add(w.task.roomId); });

      if (isLucy && staff.priorityQueue.length > 0) {
        const rid = staff.priorityQueue.shift();
        const r = game.rooms[rid];
        if (r && r.unlocked && ['drink_first', 'drink', 'trouble', 'bill_auto', 'dirty'].includes(r.state) && (r.state !== 'drink_first' || r.maleNodes.length > 0)) {
          dispatchStaffToRoom(staff, isLucy, r);
          return;
        }
      }
      const order = isLucy ? ['drink_first', 'bill_auto', 'drink', 'dirty'] : ['drink_first', 'dirty', 'drink', 'bill_auto'];
      for (const st of order) {
        const cand = game.rooms.find((r) => r.unlocked && r.state === st && !busyIds.has(r.id) && (st !== 'drink_first' || r.maleNodes.length > 0));
        if (cand) {
          dispatchStaffToRoom(staff, isLucy, cand);
          return;
        }
      }
    }

    function updateStaff(staff, isLucy, dt) {
      const speed = (isLucy ? 350 : 295) * (1 + (game.upgrades.menuLv - 1) * 0.18) * (game.feverTimer > 0 ? 1.7 : 1);
      if (staff.busyTimer > 0) {
        staff.busyTimer -= dt;
        drawWorkRing(staff.node, 1 - Math.max(0, staff.busyTimer / staff.busyMax));
        animateChar(staff.node, false, staff.walkPhase, game.animTime, isLucy, staff.carryingDrink);
        if (staff.busyTimer <= 0) {
          drawWorkRing(staff.node, 0);
          if (staff.pendingRoomId !== undefined) {
            const r = game.rooms[staff.pendingRoomId];
            if (r) completeStaffTask(r);
            staff.pendingRoomId = undefined;
          }
        }
        return;
      }
      if (!staff.task) {
        assignAutoTask(staff, isLucy);
        if (!staff.task) {
          const home = isLucy ? 'HALL' : 'BAR';
          if (staff.zone !== home && staff.path.length === 0) { staff.path = buildPath(staff.zone, home); }
          const done = followPath(staff, speed * 0.85, dt);
          if (done) staff.zone = home;
          animateChar(staff.node, !done, staff.walkPhase, game.animTime, isLucy, staff.carryingDrink);
          return;
        }
      }
      const room = game.rooms[staff.task.roomId];
      if (!room || !['drink_first', 'drink', 'trouble', 'bill_auto', 'bill_seal', 'dirty'].includes(room.state)) {
        staff.task = null; staff.path = []; return;
      }
      const arrived = followPath(staff, speed, dt);
      animateChar(staff.node, !arrived, staff.walkPhase, game.animTime, isLucy, staff.carryingDrink);
      if (arrived) {
        if (staff.task.step === 'to_bar') {
          staff.zone = 'BAR'; if (isLucy) staff.carryingDrink = true;
          spawnSparkles(WP.BAR.x, WP.BAR.y - 34, 0xfbbf24, 6);
          staff.task.step = 'to_room'; staff.path = buildPath('BAR', room.id, room);
        } else {
          staff.zone = room.id; if (isLucy && (room.state === 'drink_first' || room.state === 'drink')) staff.carryingDrink = false;
          staff.pendingRoomId = room.id;
          staff.busyMax = Math.max(0.16, (isLucy ? 0.24 : 0.32) / (game.feverTimer > 0 ? 1.5 : 1));
          staff.busyTimer = staff.busyMax; staff.task = null;
        }
      }
    }

    // =========================================================================
    // 10. VISUALS, CLICK-BAIT ANIMATIONS & RE-CHOICE CONNECTION GUIDE
    // =========================================================================
    function drawDashedLine(g, x1, y1, x2, y2, col, offset) {
      const dist = Math.hypot(x2 - x1, y2 - y1);
      const dx = (x2 - x1) / dist, dy = (y2 - y1) / dist;
      const step = 18;
      g.lineStyle(4, col, 0.85);
      for (let d = offset % step; d < dist; d += step) {
        const d2 = Math.min(dist, d + 9);
        g.moveTo(x1 + dx * d, y1 + dy * d);
        g.lineTo(x1 + dx * d2, y1 + dy * d2);
      }
    }

    function updateRoomsVisuals(dt) {
      const hasFreeGirl = getAvailableGirls(true).length > 0;
      const exitingGirls = game.girls.filter((g) => g.state === 'exiting_free');
      let alertF1 = false, alertF2 = false;

      // Clear dynamic Re-Choice link line
      game.linkGfx.clear();

      game.rooms.forEach((r) => {
        if (!r.unlocked) {
          r.glow.alpha = 0.04; drawStraightTV(r.tv, false, false, game.animTime, r.id);
          const canBuy = game.mode === 'playing' && game.cash >= r.lockCost;
          const lo = r.lockOverlay;
          lo.sunburst.visible = canBuy; lo.hand.visible = canBuy;
          if (canBuy) {
            if (r.floor === 2 && r.rect.y > game.camY + VIEW_H - 80) alertF2 = true;
            lo.sunburst.rotation += dt * 1.4;
            lo.lockWrap.rotation = Math.sin(game.animTime * 11) * 0.14;
            lo.lockWrap.scale.set(1.06 + Math.sin(game.animTime * 7) * 0.06);
            lo.priceTxt.style.fill = '#4ade80';
            const tap = Math.abs(Math.sin(game.animTime * 6.5));
            lo.hand.y = r.rect.y + r.rect.h / 2 + 34 - tap * 14;
          } else {
            lo.lockWrap.rotation = 0; lo.lockWrap.scale.set(1); lo.priceTxt.style.fill = '#fde68a';
          }
          return;
        }

        const isFever = game.feverTimer > 0;
        const occupied = Boolean(r.guest);
        drawStraightTV(r.tv, occupied && r.assignedGirls.length > 0, isFever, game.animTime, r.id);

        if (r.state === 'trouble') { r.glow.tint = 0xff2244; r.glow.alpha = 0.48 + Math.sin(game.animTime * 16) * 0.24; }
        else if (occupied) { r.glow.tint = 0xffffff; r.glow.alpha = (isFever ? 0.54 : 0.34) + Math.sin(game.animTime * 5 + r.id) * 0.09; }
        else { r.glow.tint = 0xffffff; r.glow.alpha = 0.14; }

        // Seated male guests subtle groove
        r.maleNodes.forEach((n, idx) => {
          const gr = Math.sin(game.animTime * (isFever ? 9 : 5.5) + r.id * 2 + idx);
          n.sprite.scale.set(n.facing * n.baseScale * (1 + gr * 0.024), n.baseScale * (1 - gr * 0.024));
          n.sprite.rotation = r.state === 'trouble' ? Math.sin(game.animTime * 22) * 0.12 : gr * 0.03;
          n.sprite.y = -Math.abs(gr) * 2;
        });

        if (occupied && r.assignedGirls.length > 0 && Math.random() < (isFever ? 0.04 : 0.018)) {
          const syms = r.state === 'trouble' ? ['!', '⚡'] : ['♪', '♥', '✦'];
          const cols = r.state === 'trouble' ? ['#f87171', '#fbbf24'] : ['#fde68a', '#f472b6', '#7dd3fc'];
          const k = Math.floor(Math.random() * syms.length);
          spawnEmote(r.tablePos.x, r.tablePos.y - 26, syms[k], cols[k]);
        }
        if (r.tableDrink.visible && Math.random() < 0.05) spawnIceMist(r.tablePos.x, r.tablePos.y - 10);

        // Is this room missing a 2nd hostess (1/2 Partial Match)?
        const isPartialNeed = occupied && r.state !== 'drink_first' && r.state !== 'need_choice' && r.state !== 'choosing' &&
                              r.assignedGirls.length < r.neededGirls && r.choiceGirls.length === 0;

        // Draw glowing pink dashed circle on the EMPTY 2nd hostess couple sofa seat!
        r.emptySeatRing.clear();
        if (isPartialNeed) {
          r.emptySeatRing.visible = true;
          const es = r.girlSeats[r.assignedGirls.length];
          const p = 0.55 + Math.sin(game.animTime * 8) * 0.35;
          r.emptySeatRing.lineStyle(3.5, 0xec4899, p);
          r.emptySeatRing.beginFill(0xec4899, 0.16);
          r.emptySeatRing.drawCircle(es.x, es.y - 34, 23);
          r.emptySeatRing.endFill();

          // Draw animated glowing dashed link from exiting hallway girl to this 1/2 room!
          if (exitingGirls.length > 0) {
            drawDashedLine(game.linkGfx, exitingGirls[0].x, exitingGirls[0].y - 30, r.bubblePos.x, r.bubblePos.y, 0xf472b6, game.animTime * 48);
          }
        } else {
          r.emptySeatRing.visible = false;
        }

        // Play progress bar (neatly mounted on TV media console — zero collision with bottom-sofa couple!)
        r.playBar.clear();
        if (r.state === 'playing' && r.maxTimer > 0) {
          r.playBar.visible = true;
          const pct = Math.max(0, Math.min(1, 1 - r.timer / r.maxTimer));
          const bx = r.tv.x + 17, by = r.tv.y + r.tv.h + 7;
          r.playBar.beginFill(0x090e1d, 0.88); r.playBar.drawRoundedRect(bx, by, 68, 7, 3.5); r.playBar.endFill();
          r.playBar.beginFill(isFever ? 0xfbbf24 : 0x38bdf8, 0.96); r.playBar.drawRoundedRect(bx + 1, by + 1, 66 * pct, 5, 2.5); r.playBar.endFill();
        } else {
          r.playBar.visible = false;
        }

        // Determine Active Interactive Bubble (Priority: Trouble > Champagne > Seal > Drink First > Need Choice > 1/2 Re-Choice!)
        let bMode = null;
        if (r.state === 'trouble') bMode = { tex: 'icon_trouble', sun: 'sunburstRed', ring: 0xef4444, badge: null, segs: false };
        else if (r.state === 'champagne_rush') bMode = { tex: 'prop_champagne', sun: 'sunburstGold', ring: 0xf59e0b, badge: String(5 - r.champagneTaps), segs: true };
        else if (r.state === 'bill_seal') bMode = { tex: 'icon_seal', sun: 'sunburstGold', ring: 0x10b981, badge: null, segs: false };
        else if (r.state === 'drink_first' && r.maleNodes.length > 0) bMode = { tex: 'icon_whiskey', sun: 'sunburstGold', ring: 0xf59e0b, badge: null, segs: false, hideHand: true, scale: 0.78 };
        else if (r.state === 'need_choice' && r.maleNodes.length > 0 && hasFreeGirl) bMode = { tex: 'icon_choice', sun: 'sunburstPink', ring: 0xec4899, badge: `0/${r.neededGirls}`, segs: false };
        else if (isPartialNeed && hasFreeGirl) bMode = { tex: 'icon_choice', sun: 'sunburstPink', ring: 0xec4899, badge: `${r.assignedGirls.length}/${r.neededGirls}`, segs: false, isRechoice: true };

        const b = r.bubble;
        if (!bMode) {
          b.c.visible = false; b.pop = 0; b.punch = 0;
        } else {
          b.c.visible = true;
          if (!bMode.hideHand) {
            if (r.floor === 1 && r.rect.y + r.rect.h < game.camY + 80) alertF1 = true;
            if (r.floor === 2 && r.rect.y > game.camY + VIEW_H - 80) alertF2 = true;
          }

          b.pop = Math.min(1, b.pop + dt * 7);
          b.punch = Math.max(0, b.punch - dt * 5);
          const hb = 1 + Math.sin(game.animTime * 8.5 + r.id) * 0.075;
          const bob = Math.sin(game.animTime * 5.5 + r.id) * 5;
          const sx = r.state === 'trouble' ? Math.sin(game.animTime * 28) * 4.5 : 0;

          b.c.x = r.bubblePos.x + sx; b.c.y = r.bubblePos.y + bob;
          b.c.scale.set(b.pop * hb * (1 + b.punch * 0.34) * (bMode.scale || 1));

          b.sunburst.texture = textures[bMode.sun];
          b.sunburst.rotation += dt * 1.9;

          const rt = (game.animTime * 1.35 + r.id * 0.3) % 1;
          b.radar.clear();
          if (!bMode.hideHand) {
            b.radar.lineStyle(3.5, bMode.ring, (1 - rt) * 0.9);
            b.radar.drawCircle(0, -2, 36 + rt * 34);
          }

          b.body.clear();
          b.body.beginFill(0x000000, 0.38); b.body.drawCircle(0, 5, 38); b.body.endFill();
          b.body.beginFill(0xfffbeb, 0.99); b.body.lineStyle(3.5, bMode.ring, 1);
          b.body.drawCircle(0, -2, 37);
          b.body.moveTo(-10, 33); b.body.lineTo(0, 47); b.body.lineTo(10, 33);
          b.body.endFill();

          b.icon.texture = textures[bMode.tex];

          b.arc.clear();
          if (bMode.segs) {
            for (let s = 0; s < 5; s++) {
              const a0 = -Math.PI / 2 + (s * Math.PI * 2) / 5 + 0.08;
              const a1 = -Math.PI / 2 + ((s + 1) * Math.PI * 2) / 5 - 0.08;
              const filled = s < r.champagneTaps;
              b.arc.lineStyle(6, filled ? 0xfbbf24 : 0x1e293b, filled ? 1 : 0.55);
              b.arc.arc(0, -2, 42, a0, a1);
            }
          } else if (['bill_seal', 'trouble'].includes(r.state) && r.maxEventTimer > 0) {
            const ratio = Math.max(0, Math.min(1, r.eventTimer / r.maxEventTimer));
            b.arc.lineStyle(5, ratio < 0.3 ? 0xef4444 : bMode.ring, 1);
            b.arc.arc(0, -2, 42, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ratio);
          }

          if (bMode.badge) {
            b.numBadge.visible = true;
            b.nbTxt.text = bMode.badge;
            const bw = bMode.badge.length > 1 ? 38 : 28;
            b.nbBg.clear();
            b.nbBg.beginFill(bMode.isRechoice ? 0xec4899 : 0xf43f5e);
            b.nbBg.lineStyle(2.2, 0xfef08a);
            b.nbBg.drawRoundedRect(-bw / 2, -13, bw, 26, 13);
            b.nbBg.endFill();
          } else {
            b.numBadge.visible = false;
          }

          b.hand.visible = !bMode.hideHand;
          if (b.hand.visible) {
            const tapAnim = Math.abs(Math.sin(game.animTime * 7.5));
            b.hand.y = 42 - tapAnim * 16; b.hand.scale.set(0.56 - tapAnim * 0.05);
          }
        }
      });

      document.getElementById('alert-f1').classList.toggle('hidden', !alertF1);
      document.getElementById('alert-f2').classList.toggle('hidden', !alertF2);
    }

    function updateTick(deltaFrames) {
      const dt = Math.min(0.05, deltaFrames / 60);
      game.animTime += dt;

      // Smooth Vertical Camera Interpolation (1F <-> 2F)
      game.camY += (game.targetCamY - game.camY) * Math.min(1, dt * 11);
      layers.world.y = -game.camY;

      game.barGlow.alpha = 0.36 + Math.sin(game.animTime * 3.2) * 0.1;
      if (game.doorFlareAlpha > 0) {
        game.doorFlareAlpha = Math.max(0, game.doorFlareAlpha - dt * 1.4);
        game.doorFlare.alpha = game.doorFlareAlpha * 0.85;
      }

      if (game.mode !== 'playing') {
        animateChar(game.lucy.node, false, 0, game.animTime, true, false);
        game.waiters.forEach((w) => animateChar(w.node, false, 0, game.animTime, false, false));
        game.girls.forEach((g) => animateChar(g.node, false, 0, game.animTime, false, false));
        return;
      }

      game.elapsed += dt;
      if (game.elapsed >= GAME_DURATION) { finishGame(); return; }

      if (game.feverTimer > 0) {
        game.feverTimer = Math.max(0, game.feverTimer - dt);
        game.feverGauge = (game.feverTimer / 15) * 100;
        game.beamL.visible = true; game.beamR.visible = true;
        game.beamL.rotation = -0.35 + Math.sin(game.animTime * 2.8) * 0.48;
        game.beamR.rotation = 0.35 - Math.sin(game.animTime * 3.1) * 0.48;
        if (game.feverTimer <= 0) { game.beamL.visible = false; game.beamR.visible = false; }
      }

      if (game.shakeTime > 0) {
        game.shakeTime -= dt;
        const mag = game.shakePower * (game.shakeTime / 0.25);
        layers.world.x = (Math.random() - 0.5) * mag * 2;
        layers.world.y = -game.camY + (Math.random() - 0.5) * mag * 2;
      } else {
        layers.world.x = 0;
      }

      // Spawn Male Guests proportionally to unlocked rooms (1 -> 8 rooms!)
      game.spawnTimer -= dt;
      if (game.spawnTimer <= 0) {
        spawnMaleGuest(false);
        const openCnt = game.upgrades.openRooms;
        game.spawnTimer = Math.max(1.5, 4.4 - openCnt * 0.4) + Math.random() * 0.8;
      }

      // Auto-seat waiting male guests smoothly into empty rooms
      game.autoSeatTimer -= dt;
      for (let i = game.waiting.length - 1; i >= 0; i--) {
        const g = game.waiting[i];
        const arrived = followPath(g, 220, dt);
        animateChar(g.node, !arrived, g.walkPhase, game.animTime, false, false);
        g.waitAge += dt;
      }
      if (game.autoSeatTimer <= 0 && game.waiting.length > 0) {
        const emptyRoom = game.rooms.find((r) => r.unlocked && r.state === 'empty');
        if (emptyRoom) {
          const cand = game.waiting.find((g) => (!g.type.isVip && g.waitAge > 0.35) || (g.type.isVip && g.waitAge > 6.5));
          if (cand) { seatMaleGuestInRoom(cand.uid, emptyRoom.id, false); game.autoSeatTimer = 0.55; }
        }
      }

      // Walking male guests into rooms -> mount seated male poses
      for (let i = game.walkingGuests.length - 1; i >= 0; i--) {
        const wg = game.walkingGuests[i];
        const done = followPath(wg, 325, dt);
        animateChar(wg.node, !done, wg.walkPhase, game.animTime, false, false);
        if (done) {
          layers.entities.removeChild(wg.node.root);
          game.walkingGuests.splice(i, 1);
          const rm = game.rooms[wg.roomId];
          if (rm && rm.guest) mountMaleSeatedPoses(rm);
        }
      }

      // Room Choice & Event State Machine
      game.rooms.forEach((r) => {
        if (!r.unlocked) return;

        if (r.state === 'need_choice') {
          // Wait until male guest physically arrives & drinks are on the table
          if (r.maleNodes.length > 0) {
            r.autoChoiceDelay -= dt;
            if (r.autoChoiceDelay <= 0) {
              if (!startRoomChoice(r, false)) r.autoChoiceDelay = 1.2;
            }
          }
        } else if (r.state === 'choosing') {
          const allArrived = r.choiceGirls.every((g) => g.state === 'posing');
          if (allArrived) {
            r.choiceTimer -= dt;
            if (r.choiceTimer <= 0) resolveRoomChoice(r);
          }
        } else if (r.state === 'playing') {
          r.timer -= dt;
          if (r.timer <= 0) {
            if (game.servedTeams < 2) {
              // Opening 2 teams check out crisp & fast so player earns coins immediately to unlock Rooms 2~3!
              r.state = 'bill_seal'; r.eventTimer = 4.5; r.maxEventTimer = 4.5;
              AudioEngine.play('door');
            } else if (r.drinksServed === 1) {
              const isFull = r.assignedGirls.length >= r.neededGirls;
              const roll = Math.random();
              if (isFull && roll < 0.42) {
                r.state = 'champagne_rush'; r.champagneTaps = 0; r.eventTimer = 6.0; r.maxEventTimer = 6.0;
                AudioEngine.play('vip');
              } else if (roll < 0.42 + (r.guest ? r.guest.trouble + 0.1 : 0.15)) {
                r.state = 'trouble'; r.eventTimer = 6.5; r.maxEventTimer = 6.5;
                AudioEngine.play('alert'); triggerShake(4, 0.14);
              } else {
                r.state = 'bill_seal'; r.eventTimer = 6.0; r.maxEventTimer = 6.0;
                AudioEngine.play('door');
              }
            } else {
              if (Math.random() < 0.65) { r.state = 'bill_seal'; r.eventTimer = 5.5; r.maxEventTimer = 5.5; AudioEngine.play('door'); }
              else r.state = 'bill_auto';
            }
          }
        } else if (['champagne_rush', 'bill_seal', 'trouble'].includes(r.state)) {
          r.eventTimer -= dt;
          if (r.eventTimer <= 0) r.state = 'bill_auto';
        }
      });

      updateGirls(dt);
      updateStaff(game.lucy, true, dt);
      game.waiters.forEach((w) => updateStaff(w, false, dt));
      updateRoomsVisuals(dt);

      // Update VFX
      for (let i = game.vfxList.length - 1; i >= 0; i--) {
        const v = game.vfxList[i]; v.life -= dt;
        const t = Math.max(0, v.life / v.maxLife);
        if (v.ripple) { v.sprite.scale.set(1 + (1 - t) * (v.maxScale || 2.5)); v.sprite.alpha = t * 0.9; }
        else if (v.mist) { v.sprite.x += v.vx * dt; v.sprite.y += v.vy * dt; v.sprite.scale.set(v.baseScale * (1.3 - t * 0.5)); v.sprite.alpha = t * 0.36; }
        else { v.sprite.x += v.vx * dt; v.sprite.y += v.vy * dt; v.vy += 200 * dt; v.sprite.rotation += v.vr * dt; v.sprite.alpha = t; v.sprite.scale.set(v.baseScale * (0.45 + t * 0.55)); }
        if (v.life <= 0) { layers.vfx.removeChild(v.sprite); game.vfxList.splice(i, 1); }
      }
      for (let i = game.coins.length - 1; i >= 0; i--) {
        const cn = game.coins[i]; cn.t += dt / cn.dur; if (cn.t < 0) continue;
        const p = Math.min(1, cn.t), inv = 1 - p;
        cn.sprite.x = inv * inv * cn.sx + 2 * inv * p * cn.cx + p * p * cn.tx;
        cn.sprite.y = inv * inv * cn.sy + 2 * inv * p * cn.cy + p * p * cn.ty;
        cn.sprite.scale.set(0.27 * (1 - p * 0.3)); cn.sprite.rotation += dt * 10;
        if (p >= 1) { layers.vfx.removeChild(cn.sprite); game.coins.splice(i, 1); }
      }
      for (let i = game.floats.length - 1; i >= 0; i--) {
        const f = game.floats[i]; f.life -= dt; f.sprite.y += f.vy * dt; f.vy *= 0.95;
        if (f.sway !== undefined) f.sprite.x += Math.sin(game.animTime * 6 + f.sway) * 0.5;
        f.sprite.alpha = Math.min(1, (f.life / f.maxLife) * 1.6);
        if (f.life <= 0) { layers.vfx.removeChild(f.sprite); game.floats.splice(i, 1); }
      }
      for (let i = game.stamps.length - 1; i >= 0; i--) {
        const st = game.stamps[i]; st.life -= dt;
        const el = st.maxLife - st.life;
        st.sp.scale.set(el < 0.13 ? 2.4 - (el / 0.13) * 1.4 : 1.0);
        st.sp.alpha = Math.min(1, st.life * 2.5);
        if (st.life <= 0) { layers.vfx.removeChild(st.sp); game.stamps.splice(i, 1); }
      }

      syncHudDom();
    }

    // =========================================================================
    // 11. STAGE TAP + VERTICAL DRAG CAMERA (1F <-> 2F!)
    // =========================================================================
    function handleWorldTap(wx, wy) {
      if (game.mode !== 'playing') return;
      AudioEngine.init();
      spawnShockwave(wx, wy, 0xfbbf24, 1.7);

      // 1) Tap a JUST-EXITED Hostess Girl in hallway -> instantly send her to a 1/2 partial room!
      for (const g of game.girls) {
        if (g.state === 'exiting_free' && Math.hypot(wx - g.x, wy - (g.y - 45)) <= 56) {
          const partialRoom = game.rooms.find((r) => r.unlocked && r.guest && r.assignedGirls.length < r.neededGirls && r.choiceGirls.length === 0);
          if (partialRoom) { triggerRechoiceForRoom(partialRoom, g); return; }
        }
      }

      // 2) Tap Action Bubbles (Choice, 1/2 Re-Choice, Champagne Rush, Seal Stamp, Trouble!)
      for (const r of game.rooms) {
        if (r.unlocked && r.bubble.c.visible && Math.hypot(wx - r.bubble.c.x, wy - r.bubble.c.y) <= 62) {
          handleRoomTapAction(r);
          return;
        }
      }

      // 3) Tap Waiting Male Guest (VVIP Escort x2!)
      for (const g of game.waiting) {
        if (Math.hypot(wx - g.x, wy - (g.y - 44)) <= 56) {
          const empty = game.rooms.find((r) => r.unlocked && r.state === 'empty');
          if (empty) seatMaleGuestInRoom(g.uid, empty.id, g.type.isVip);
          return;
        }
      }

      // 4) Tap Room Body
      for (const r of game.rooms) {
        const b = r.rect;
        if (wx >= b.x && wx <= b.x + b.w && wy >= b.y && wy <= b.y + b.h) {
          if (!r.unlocked) { tryUnlockRoom(r); return; }
          if (r.bubble.c.visible) { handleRoomTapAction(r); return; }
          if (r.state === 'empty' && game.waiting.length > 0) {
            const vipFirst = game.waiting.find((g) => g.type.isVip) || game.waiting[0];
            seatMaleGuestInRoom(vipFirst.uid, r.id, vipFirst.type.isVip);
            return;
          }
          if (r.state === 'playing') {
            r.timer = Math.max(0.2, r.timer - 1.2);
            AudioEngine.play('tap');
            spawnEmote(r.tablePos.x, r.tablePos.y - 24, '♥', '#f472b6');
          }
          return;
        }
      }
    }

    function handleRoomTapAction(r) {
      const cx = r.tablePos.x, cy = r.tablePos.y - 24;
      if (r.state === 'trouble') {
        r.bubble.punch = 1.0;
        if (!game.lucy.priorityQueue.includes(r.id)) game.lucy.priorityQueue.unshift(r.id);
        AudioEngine.play('tap'); spawnShockwave(cx, cy - 10, 0xc084fc, 2.8);
        if (game.lucy.task && game.lucy.task.roomId !== r.id && !game.lucy.carryingDrink) { game.lucy.task = null; game.lucy.path = []; }
        return;
      }
      if (r.state === 'champagne_rush') {
        r.champagneTaps += 1; r.bubble.punch = 1.0;
        const popCash = game.feverTimer > 0 ? 32 : 18;
        game.cash += popCash; game.totalEarned += popCash; addFever(6);
        AudioEngine.play('pop'); triggerShake(3.5, 0.09);
        spawnSparkles(cx, cy - 30, 0xfef08a, 10); spawnCoinMagnet(cx, cy - 20, 3);
        spawnNumPop(cx + (Math.random() - 0.5) * 44, cy - 42, `+${popCash}`, '#fef08a', 24);
        if (r.champagneTaps >= 5) {
          const finale = game.feverTimer > 0 ? 130 : 75;
          game.cash += finale; game.totalEarned += finale;
          r.drinksServed += 1; refreshTableDrink(r);
          r.state = 'playing'; r.timer = 2.2; r.maxTimer = 2.2;
          AudioEngine.play('upgrade'); triggerShake(7.5, 0.24);
          spawnShockwave(cx, cy - 20, 0xfbbf24, 4.4); spawnSparkles(cx, cy - 20, 0xfbbf24, 24);
          spawnCoinMagnet(cx, cy - 20, 11); spawnNumPop(cx, cy - 60, `+${finale}`, '#6ee7b7', 32);
        }
        return;
      }
      if (r.state === 'bill_seal') {
        finalizeBill(r, true);
        return;
      }
      if (r.state === 'drink_first') {
        r.bubble.punch = 1.0;
        AudioEngine.play('tap');
        spawnSparkles(cx, cy - 10, 0xfbbf24, 6);
        const alreadyHandled = (game.lucy.task && game.lucy.task.roomId === r.id) || game.waiters.some((w) => w.task && w.task.roomId === r.id);
        if (!alreadyHandled && !game.lucy.priorityQueue.includes(r.id)) game.lucy.priorityQueue.unshift(r.id);
        return;
      }
      if (r.state === 'need_choice') {
        r.bubble.punch = 1.0;
        startRoomChoice(r, true);
        return;
      }
      // 1/2 Partial Room -> Re-Introduce Exiting / Available Girl!
      if (r.guest && r.assignedGirls.length < r.neededGirls && r.choiceGirls.length === 0) {
        r.bubble.punch = 1.0;
        triggerRechoiceForRoom(r, null);
      }
    }

    function tryUnlockRoom(room) {
      if (room.unlocked) return;
      if (game.cash < room.lockCost) { AudioEngine.play('alert'); triggerShake(4, 0.14); return; }
      game.cash -= room.lockCost;
      room.unlocked = true;
      room.lockOverlay.c.visible = false;
      game.upgrades.openRooms = game.rooms.filter((r) => r.unlocked).length;
      addFever(20);
      AudioEngine.play('upgrade'); triggerShake(9, 0.3);
      const cx = room.rect.x + room.rect.w / 2, cy = room.rect.y + room.rect.h / 2;
      spawnShockwave(cx, cy, 0xfbbf24, 5.0);
      spawnSparkles(cx, cy, 0xfbbf24, 26); spawnSparkles(cx, cy, room.glowColor, 18);
      // Smoothly pan camera to 2F when unlocking 5th room!
      if (room.floor === 2) setFloor(2);
      syncHudDom();
    }

    function setFloor(floorNum) {
      game.targetCamY = floorNum === 2 ? MAX_CAM_Y : 0;
      document.getElementById('btn-floor-1').classList.toggle('floor-active', floorNum === 1);
      document.getElementById('btn-floor-2').classList.toggle('floor-active', floorNum === 2);
    }

    // =========================================================================
    // 12. HUD & DOCK SYNC
    // =========================================================================
    function getCosts() {
      const nextLocked = game.rooms.find((r) => !r.unlocked);
      return {
        girl: 65 + (game.upgrades.girls - 3) * 45,
        waiter: 90 + (game.upgrades.waiters - 1) * 110,
        room: nextLocked ? nextLocked.lockCost : 0,
        menu: 95 + (game.upgrades.menuLv - 1) * 120
      };
    }

    function syncHudDom() {
      const mins = Math.floor((game.elapsed / GAME_DURATION) * 660);
      const hh = (18 + Math.floor(mins / 60)) % 24;
      const mm = Math.floor((mins % 60) / 5) * 5;
      document.getElementById('hud-clock').textContent = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
      document.getElementById('hud-cash').textContent = game.cash.toLocaleString();
      const freeGirls = game.girls.filter((g) => g.state === 'idle' || g.state === 'exiting_free').length;
      document.getElementById('hud-girls-free').textContent = `${freeGirls}/${game.girls.length}`;
      document.getElementById('hud-time-bar').style.width = `${Math.min(100, (game.elapsed / GAME_DURATION) * 100).toFixed(1)}%`;

      const isF2 = MAX_CAM_Y > 0 && game.camY >= MAX_CAM_Y * 0.5;
      document.getElementById('btn-floor-1').classList.toggle('floor-active', !isF2);
      document.getElementById('btn-floor-2').classList.toggle('floor-active', isF2);

      document.getElementById('fever-fill').style.width = `${Math.round(game.feverGauge)}%`;
      const fBtn = document.getElementById('btn-fever'), fLbl = document.getElementById('fever-btn-label');
      if (game.feverTimer > 0) { fBtn.disabled = true; fLbl.textContent = `${Math.ceil(game.feverTimer)}s`; fBtn.classList.add('fever-hot'); }
      else if (game.feverGauge >= 100 && game.mode === 'playing') { fBtn.disabled = false; fLbl.textContent = 'FEVER!'; fBtn.classList.add('fever-hot'); }
      else { fBtn.disabled = true; fLbl.textContent = 'x2'; fBtn.classList.remove('fever-hot'); }

      const c = getCosts(), playing = game.mode === 'playing';
      const setUpg = (id, arrId, lblId, costId, lvlTxt, costVal, isMax) => {
        const el = document.getElementById(id);
        document.getElementById(lblId).textContent = lvlTxt;
        document.getElementById(costId).textContent = isMax ? 'MAX' : String(costVal);
        const can = playing && !isMax && game.cash >= costVal;
        el.disabled = !can; el.classList.toggle('upg-ready', can);
        document.getElementById(arrId).classList.toggle('hidden', !can);
      };

      setUpg('upg-girl',   'arrow-girl',   'lbl-girl',   'cost-girl',   `${game.upgrades.girls}/12`,  c.girl,   game.upgrades.girls >= 12);
      setUpg('upg-waiter', 'arrow-waiter', 'lbl-waiter', 'cost-waiter', `${game.upgrades.waiters}/4`, c.waiter, game.upgrades.waiters >= 4);
      setUpg('upg-room',   'arrow-room',   'lbl-room',   'cost-room',   `${game.upgrades.openRooms}/8`, c.room, game.upgrades.openRooms >= 8);
      setUpg('upg-menu',   'arrow-menu',   'lbl-menu',   'cost-menu',   `Lv${game.upgrades.menuLv}`,  c.menu,   game.upgrades.menuLv >= 4);
    }

    document.getElementById('btn-floor-1').addEventListener('click', () => setFloor(1));
    document.getElementById('btn-floor-2').addEventListener('click', () => setFloor(2));

    document.getElementById('btn-fever').addEventListener('click', () => {
      if (game.mode !== 'playing' || game.feverGauge < 100 || game.feverTimer > 0) return;
      game.feverTimer = 15; AudioEngine.play('fever'); triggerShake(10, 0.35);
      spawnShockwave(360, game.camY + VIEW_H * 0.48, 0xf43f5e, 7);
      spawnSparkles(360, game.camY + VIEW_H * 0.48, 0xfbbf24, 34);
      spawnNumPop(360, game.camY + VIEW_H * 0.44, 'x2 FEVER!', '#fef08a', 38);
      syncHudDom();
    });

    document.getElementById('upg-girl').addEventListener('click', () => {
      const cost = getCosts().girl;
      if (game.cash < cost || game.upgrades.girls >= 12) return;
      game.cash -= cost;
      const newGirl = createHostessEntity(game.girls.length);
      game.girls.push(newGirl);
      game.upgrades.girls = game.girls.length;
      AudioEngine.play('heart');
      spawnShockwave(newGirl.x, newGirl.y - 24, 0xf472b6, 3.0);
      spawnSparkles(newGirl.x, newGirl.y - 24, 0xf472b6, 16);
      syncHudDom();
    });

    document.getElementById('upg-waiter').addEventListener('click', () => {
      const cost = getCosts().waiter;
      if (game.cash < cost || game.upgrades.waiters >= 4) return;
      game.cash -= cost; game.upgrades.waiters += 1;
      const wNode = makeCharNode('waiter', 0.41);
      wNode.root.x = WP.BAR.x - (game.upgrades.waiters - 1) * 16; wNode.root.y = WP.BAR.y; wNode.root.zIndex = wNode.root.y;
      layers.entities.addChild(wNode.root);
      game.waiters.push({ node: wNode, x: wNode.root.x, y: wNode.root.y, zone: 'BAR', path: [], walkPhase: 0, busyTimer: 0, busyMax: 0.32, task: null });
      AudioEngine.play('upgrade'); spawnShockwave(WP.BAR.x, WP.BAR.y - 20, 0x38bdf8, 3.2);
      syncHudDom();
    });

    document.getElementById('upg-room').addEventListener('click', () => {
      const nextLocked = game.rooms.find((r) => !r.unlocked);
      if (nextLocked) tryUnlockRoom(nextLocked);
    });

    document.getElementById('upg-menu').addEventListener('click', () => {
      const cost = getCosts().menu;
      if (game.cash < cost || game.upgrades.menuLv >= 4) return;
      game.cash -= cost; game.upgrades.menuLv += 1;
      game.rooms.forEach((r) => refreshTableDrink(r));
      AudioEngine.play('upgrade'); triggerShake(6, 0.22);
      spawnShockwave(WP.BAR.x, WP.BAR.y - 20, 0xfbbf24, 3.8);
      spawnSparkles(WP.BAR.x, WP.BAR.y - 25, 0xfbbf24, 24);
      syncHudDom();
    });

    // =========================================================================
    // 13. ENDING & SHAREABLE PNG
    // =========================================================================
    function getEnding() {
      if (game.upgrades.openRooms >= 6 || game.totalEarned >= 2600) return { grade: 'S', title: '강남 8룸 메가 라운지', color: '#fbbf24' };
      if (game.upgrades.openRooms >= 4 || game.totalEarned >= 1400) return { grade: 'A', title: '단골 만석 · 에이스 라운지', color: '#34d399' };
      if (game.upgrades.openRooms >= 2 || game.totalEarned >= 700) return { grade: 'B', title: '성장형 강남 라운지', color: '#38bdf8' };
      return { grade: 'C', title: '오픈 루키 라운지', color: '#c084fc' };
    }

    function drawShareCard(ending) {
      const c = document.getElementById('share-canvas'), g = c.getContext('2d');
      const sw = c.width, sh = c.height;
      const grad = g.createLinearGradient(0, 0, sw, sh);
      grad.addColorStop(0, '#0a0f22'); grad.addColorStop(1, '#23163d');
      g.fillStyle = grad; g.fillRect(0, 0, sw, sh);
      g.fillStyle = ending.color; g.fillRect(0, 0, sw, 8);
      g.fillStyle = 'rgba(13, 19, 38, 0.85)'; g.strokeStyle = 'rgba(251, 191, 36, 0.45)'; g.lineWidth = 2;
      g.beginPath(); g.roundRect(22, 24, sw - 44, sh - 48, 20); g.fill(); g.stroke();
      g.fillStyle = ending.color; g.beginPath(); g.arc(92, 114, 42, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#090e1a'; g.font = '900 44px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(ending.grade, 92, 116);
      g.textBaseline = 'alphabetic'; g.textAlign = 'left';
      g.fillStyle = '#fde68a'; g.font = '700 14px sans-serif'; g.fillText('LUNA LOUNGE TYCOON · 8 ROOMS', 152, 92);
      g.fillStyle = '#ffffff'; g.font = '900 26px sans-serif'; g.fillText(ending.title, 152, 130);

      const boxes = [
        { k: 'REVENUE', v: `${game.totalEarned.toLocaleString()}만` },
        { k: 'RE-CHOICE', v: `${game.rechoiceCount}회` },
        { k: 'ROOMS', v: `${game.upgrades.openRooms}/8` }
      ];
      boxes.forEach((b, i) => {
        const bx = 44 + i * 188;
        g.fillStyle = 'rgba(8, 12, 24, 0.88)'; g.strokeStyle = 'rgba(251, 191, 36, 0.25)'; g.lineWidth = 1.5;
        g.beginPath(); g.roundRect(bx, 180, 174, 74, 14); g.fill(); g.stroke();
        g.textAlign = 'center'; g.fillStyle = '#94a3b8'; g.font = '700 12px sans-serif'; g.fillText(b.k, bx + 87, 206);
        g.fillStyle = '#fbbf24'; g.font = '900 22px monospace'; g.fillText(b.v, bx + 87, 238);
      });
      g.fillStyle = '#94a3b8'; g.font = '600 13px sans-serif'; g.textAlign = 'center';
      g.fillText('lunasecret.kr', sw / 2, sh - 34);
    }

    function finishGame() {
      game.mode = 'ended'; AudioEngine.stopBgm(); AudioEngine.play('cash');
      document.getElementById('btn-pause').classList.add('hidden');
      document.getElementById('floor-nav').classList.add('hidden');
      const ending = getEnding();
      document.getElementById('end-grade').textContent = ending.grade;
      document.getElementById('end-grade').style.background = ending.color;
      document.getElementById('end-title').textContent = ending.title;
      document.getElementById('end-revenue').textContent = `${game.totalEarned.toLocaleString()}만`;
      document.getElementById('end-rechoices').textContent = `${game.rechoiceCount}`;
      document.getElementById('end-rooms').textContent = `${game.upgrades.openRooms}/8`;
      document.getElementById('save-msg').classList.add('hidden');
      drawShareCard(ending);
      document.getElementById('overlay-end').classList.remove('hidden');
      syncHudDom();
    }

    function startNewRun() {
      AudioEngine.init(); AudioEngine.startBgm();
      game = createWorldState();
      game.mode = 'playing';
      document.getElementById('overlay-start').classList.add('hidden');
      document.getElementById('overlay-pause').classList.add('hidden');
      document.getElementById('overlay-end').classList.add('hidden');
      document.getElementById('btn-pause').classList.remove('hidden');
      document.getElementById('floor-nav').classList.remove('hidden');
      setFloor(1);
      // Opening Room 1 team: guaranteed 2-man Business pair for instant couple demo & fast cashout!
      spawnMaleGuest(false, 0);
      setTimeout(() => { if (game && game.mode === 'playing') spawnMaleGuest(true); }, 1800);
      syncHudDom();
    }

    // =========================================================================
    // 14. BOOT PIXIJS 7 + DYNAMIC 100DVH FIT + DRAG-TO-SCROLL / TAP
    // =========================================================================
    async function boot() {
      await preloadAll();
      const mount = document.getElementById('pixi-mount');
      const initRect = mount.getBoundingClientRect();
      if (initRect.width > 0 && initRect.height > 0) {
        VIEW_H = Math.max(540, Math.min(WORLD_H, Math.round(VIEW_W * (initRect.height / initRect.width))));
        MAX_CAM_Y = Math.max(0, WORLD_H - VIEW_H);
      }

      app = new PIXI.Application({
        width: VIEW_W, height: VIEW_H, backgroundColor: 0x090d1a,
        antialias: true, resolution: Math.min(window.devicePixelRatio || 1, 2),
        autoDensity: true, powerPreference: 'high-performance'
      });
      mount.innerHTML = ''; mount.appendChild(app.view);

      function fitViewport() {
        const rect = mount.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const nextH = Math.max(540, Math.min(WORLD_H, Math.round(VIEW_W * (rect.height / rect.width))));
        if (nextH !== VIEW_H || app.renderer.height !== nextH) {
          VIEW_H = nextH;
          MAX_CAM_Y = Math.max(0, WORLD_H - VIEW_H);
          app.renderer.resize(VIEW_W, VIEW_H);
          if (game) {
            game.camY = Math.max(0, Math.min(MAX_CAM_Y, game.camY));
            game.targetCamY = Math.max(0, Math.min(MAX_CAM_Y, game.targetCamY));
          }
        }
      }
      fitViewport();
      window.addEventListener('resize', fitViewport);
      window.addEventListener('orientationchange', () => setTimeout(fitViewport, 120));
      if (window.visualViewport) window.visualViewport.addEventListener('resize', fitViewport);
      if (typeof ResizeObserver !== 'undefined') new ResizeObserver(fitViewport).observe(mount);

      const world = new PIXI.Container();
      const mapLayer = new PIXI.Container();
      const bgSprite = new PIXI.Sprite(textures.bg);
      bgSprite.width = VIEW_W; bgSprite.height = WORLD_H;
      mapLayer.addChild(bgSprite);

      const tvs = new PIXI.Container();
      const lights = new PIXI.Container();
      const bars = new PIXI.Container();
      const entities = new PIXI.Container();
      entities.sortableChildren = true;
      const locks = new PIXI.Container();
      const links = new PIXI.Container();
      const bubbles = new PIXI.Container();
      const vfx = new PIXI.Container();

      world.addChild(mapLayer, tvs, lights, bars, entities, locks, links, bubbles, vfx);
      app.stage.addChild(world);
      layers = { world, mapLayer, tvs, lights, bars, entities, locks, links, bubbles, vfx };

      // Smooth Vertical Touch-Drag Scroll vs Tap Detection!
      let dragActive = false, dragMoved = false, startClientX = 0, startClientY = 0, startCamY = 0;
      app.view.addEventListener('pointerdown', (evt) => {
        if (!game || game.mode !== 'playing') return;
        dragActive = true; dragMoved = false;
        startClientX = evt.clientX; startClientY = evt.clientY;
        startCamY = game.targetCamY;
      });
      window.addEventListener('pointermove', (evt) => {
        if (!dragActive || !game || game.mode !== 'playing') return;
        const rect = app.view.getBoundingClientRect();
        const dyPx = evt.clientY - startClientY;
        if (Math.abs(dyPx) > 10 || Math.abs(evt.clientX - startClientX) > 10) dragMoved = true;
        if (dragMoved) {
          const dyWorld = (dyPx / rect.height) * VIEW_H;
          game.targetCamY = Math.max(0, Math.min(MAX_CAM_Y, startCamY - dyWorld));
        }
      });
      window.addEventListener('pointerup', (evt) => {
        if (!dragActive) return;
        dragActive = false;
        if (!dragMoved && game && game.mode === 'playing') {
          const rect = app.view.getBoundingClientRect();
          const wx = ((evt.clientX - rect.left) / rect.width) * VIEW_W;
          const wy = ((evt.clientY - rect.top) / rect.height) * VIEW_H + game.camY;
          handleWorldTap(wx, wy);
        }
      });

      // Mouse wheel vertical scroll support on desktop!
      app.view.addEventListener('wheel', (evt) => {
        if (!game || game.mode !== 'playing') return;
        evt.preventDefault();
        game.targetCamY = Math.max(0, Math.min(MAX_CAM_Y, game.targetCamY + evt.deltaY * 0.65));
      }, { passive: false });

      game = createWorldState();
      syncHudDom();
      app.ticker.add((delta) => updateTick(delta));
    }

    document.getElementById('btn-start').addEventListener('click', startNewRun);
    document.getElementById('btn-replay').addEventListener('click', startNewRun);
    document.getElementById('btn-restart-mid').addEventListener('click', startNewRun);
    document.getElementById('btn-audio').addEventListener('click', () => {
      const on = AudioEngine.toggle();
      document.getElementById('svg-sound-on').classList.toggle('hidden', !on);
      document.getElementById('svg-sound-off').classList.toggle('hidden', on);
    });
    document.getElementById('btn-pause').addEventListener('click', () => {
      if (game && game.mode === 'playing') { game.mode = 'paused'; AudioEngine.stopBgm(); document.getElementById('overlay-pause').classList.remove('hidden'); }
    });
    document.getElementById('btn-resume').addEventListener('click', () => {
      if (game && game.mode === 'paused') { game.mode = 'playing'; if (AudioEngine.isEnabled()) AudioEngine.startBgm(); document.getElementById('overlay-pause').classList.add('hidden'); }
    });
    document.getElementById('btn-save-card').addEventListener('click', () => {
      const msg = document.getElementById('save-msg');
      try {
        const url = document.getElementById('share-canvas').toDataURL('image/png');
        const a = document.createElement('a'); a.href = url; a.download = `luna-lounge-8rooms-${game.totalEarned}.png`;
        document.body.appendChild(a); a.click(); a.remove();
        msg.textContent = 'PNG 저장 완료!';
      } catch (e) { msg.textContent = '미리보기 창에서는 저장이 제한될 수 있습니다.'; }
      msg.classList.remove('hidden');
    });

    boot();
  