// =========================================================================
// 1. SELF-HOSTED WEBP ATLAS (49 sprites: 8-room map, roles, facilities, icons)
// =========================================================================
const ASSET_URIS = {
  bg: './assets/lounge_8rooms_bg.webp',
  lucy_idle: './assets/lucy_idle.webp',
  lucy_walk: './assets/lucy_walk.webp',
  lucy_serve: './assets/lucy_serve.webp',
  lucy_serve_walk: './assets/lucy_serve_walk.webp',
  waiter: './assets/waiter.webp',
  staff_sales: './assets/staff_sales.webp',
  staff_madam: './assets/staff_madam.webp',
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
  prop_karaoke: './assets/prop_karaoke.webp',
  prop_valet: './assets/prop_valet.webp',
  prop_lighting: './assets/prop_lighting.webp',
  prop_sofa: './assets/prop_sofa.webp',
  prop_speaker: './assets/prop_speaker.webp',
  prop_vipdoor: './assets/prop_vipdoor.webp',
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
  const lastSfxAt = {};
  const CHORDS = [
    [261.63, 311.13, 392.00],
    [207.65, 261.63, 392.00],
    [174.61, 207.65, 311.13],
    [196.00, 246.94, 349.23]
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
      if (!enabled || !ctx || ctx.state !== 'running' || document.hidden) return;
      const now = ctx.currentTime, bar = Math.floor(step / 8) % 4, beat = step % 8;
      if (beat === 0 || beat === 3) {
        CHORDS[bar].forEach((f, i) => {
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.type = 'sine'; o.frequency.setValueAtTime(f, now + i * 0.01);
          g.gain.setValueAtTime(0.0001, now); g.gain.linearRampToValueAtTime(0.013, now + 0.04);
          g.gain.exponentialRampToValueAtTime(0.0001, now + 0.72);
          o.connect(g); g.connect(ctx.destination);
          o.onended = () => { o.disconnect(); g.disconnect(); };
          o.start(now + i * 0.01); o.stop(now + 0.76);
        });
      }
      if (beat === 0 || beat === 4 || beat === 6) {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'triangle'; o.frequency.setValueAtTime(BASS[bar], now);
        g.gain.setValueAtTime(0.025, now); g.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
        o.connect(g); g.connect(ctx.destination);
        o.onended = () => { o.disconnect(); g.disconnect(); };
        o.start(now); o.stop(now + 0.26);
      }
      step++;
    }, 260);
  }
  function stopBgm() { if (bgmTimer) { clearInterval(bgmTimer); bgmTimer = null; } }
  function play(sfx) {
    if (!enabled) return;
    const nowMs = performance.now();
    if (lastSfxAt[sfx] && nowMs - lastSfxAt[sfx] < 40) return;
    lastSfxAt[sfx] = nowMs;
    const c = init(); if (!c) return;
    const now = c.currentTime;
    const tone = (t, f1, f2, d, v, dl = 0) => {
      const o = c.createOscillator(), g = c.createGain();
      o.type = t; o.frequency.setValueAtTime(f1, now + dl);
      if (f2 !== f1) o.frequency.exponentialRampToValueAtTime(f2, now + dl + d);
      g.gain.setValueAtTime(v, now + dl); g.gain.exponentialRampToValueAtTime(0.0001, now + dl + d);
      o.connect(g); g.connect(c.destination);
      o.onended = () => { o.disconnect(); g.disconnect(); };
      o.start(now + dl); o.stop(now + dl + d + 0.02);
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
let MAX_CAM_Y = WORLD_H - VIEW_H;
const GAME_DURATION = 180; // 3-minute rich growth shift

const WP = {
  ENTRANCE:   { x: 146, y: 118 },
  LOBBY_BOT:  { x: 146, y: 278 },
  BAR_CORNER: { x: 360, y: 256 },
  BAR:        { x: 486, y: 254 },
  GIRL_HUB:   { x: 560, y: 268 },
  HALL_ARCH:  { x: 360, y: 368 },
  HALL_TOP:   { x: 360, y: 425 },
  HALL_MID:   { x: 360, y: 668 },
  HALL_R01:   { x: 360, y: 518 },
  HALL_R23:   { x: 360, y: 834 },
  HALL_R45:   { x: 360, y: 518 + 696 },
  HALL_R67:   { x: 360, y: 834 + 696 }
};

const WAIT_SLOTS = [
  { x: 146, y: 284 },
  { x: 146, y: 244 },
  { x: 146, y: 204 },
  { x: 146, y: 164 }
];

const GIRL_LOUNGE_SLOTS = [
  { x: 430, y: 266 }, { x: 472, y: 272 }, { x: 514, y: 266 }, { x: 556, y: 272 },
  { x: 598, y: 266 }, { x: 640, y: 272 }, { x: 452, y: 294 }, { x: 494, y: 294 },
  { x: 536, y: 294 }, { x: 578, y: 294 }, { x: 620, y: 294 }, { x: 662, y: 294 }
];

const SALES_DESK_SLOTS = [
  { x: 224, y: 236 },
  { x: 224, y: 186 }
];

const MADAM_PATROL_SLOTS = [
  { x: 360, y: 590 },
  { x: 360, y: 590 + 696 }
];

function build8RoomConfigs() {
  const base4 = [
    { name: '101호', side: 'L', row: 0, yOff: 0,   glow: 0xf43f5e, unlocked: true,  cost: 0,   hall: 'HALL_R01', mult: 1.0 },
    { name: '102호', side: 'R', row: 0, yOff: 0,   glow: 0x38bdf8, unlocked: false, cost: 75,  hall: 'HALL_R01', mult: 1.15 },
    { name: '103호', side: 'L', row: 1, yOff: 0,   glow: 0xfbbf24, unlocked: false, cost: 130, hall: 'HALL_R23', mult: 1.3 },
    { name: '104호', side: 'R', row: 1, yOff: 0,   glow: 0xc084fc, unlocked: false, cost: 200, hall: 'HALL_R23', mult: 1.45 },
    { name: '201호', side: 'L', row: 0, yOff: 696, glow: 0x10b981, unlocked: false, cost: 280, hall: 'HALL_R45', mult: 1.65 },
    { name: '202호', side: 'R', row: 0, yOff: 696, glow: 0xf472b6, unlocked: false, cost: 380, hall: 'HALL_R45', mult: 1.85 },
    { name: '203호', side: 'L', row: 1, yOff: 696, glow: 0x22d3ee, unlocked: false, cost: 500, hall: 'HALL_R67', mult: 2.1 },
    { name: '204호', side: 'R', row: 1, yOff: 696, glow: 0xfb7185, unlocked: false, cost: 640, hall: 'HALL_R67', mult: 2.4 }
  ];

  return base4.map((b, id) => {
    const isL = b.side === 'L';
    const ry = (b.row === 0 ? 354 : 702) + b.yOff;
    const tvY = (b.row === 0 ? 386 : 732) + b.yOff;
    const tabY = (b.row === 0 ? 510 : 844) + b.yOff;
    const doorY = (b.row === 0 ? 518 : 834) + b.yOff;
    const seatBaseY = (b.row === 0 ? 548 : 882) + b.yOff;
    const floor = id < 4 ? 1 : 2;

    // 1:1 Side-by-Side Couple Seating
    const maleSeats = isL
      ? [{ x: 80, y: seatBaseY + 4, flip: 1 }, { x: 142, y: seatBaseY + 124, flip: 1 }]
      : [{ x: 640, y: seatBaseY + 4, flip: -1 }, { x: 578, y: seatBaseY + 124, flip: -1 }];

    const girlSeats = isL
      ? [{ x: 80, y: seatBaseY + 64, flip: 1 }, { x: 202, y: seatBaseY + 124, flip: -1 }]
      : [{ x: 640, y: seatBaseY + 64, flip: -1 }, { x: 518, y: seatBaseY + 124, flip: 1 }];

    const choiceSpots = isL
      ? [{ x: 118, y: seatBaseY - 46 }, { x: 164, y: seatBaseY - 46 }, { x: 210, y: seatBaseY - 46 }]
      : [{ x: 510, y: seatBaseY - 46 }, { x: 556, y: seatBaseY - 46 }, { x: 602, y: seatBaseY - 46 }];

    return {
      id, name: b.name, floor, unlocked: b.unlocked, lockCost: b.cost, glowColor: b.glow, mult: b.mult,
      hallNode: b.hall,
      rect: { x: isL ? 18 : 436, y: ry, w: 266, h: b.row === 0 ? 336 : 338 },
      tv: { x: isL ? 112 : 506, y: tvY, w: 102, h: 45 },
      karaokePos: { x: isL ? 228 : 492, y: tvY + 66 },
      speakerPos: { x: isL ? 264 : 456, y: tvY + 70 },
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

const MALE_GUEST_CATALOG = [
  { key: 'guest_biz',    seatKey: 'seat_biz',   pay: 65,  count: 2, isVip: false, trouble: 0.08 },
  { key: 'guest_vip',    seatKey: 'seat_vip',   pay: 135, count: 2, isVip: true,  trouble: 0.08 },
  { key: 'guest_rowdy',  seatKey: 'seat_rowdy', pay: 85,  count: 2, isVip: false, trouble: 0.45 },
  { key: 'guest_rookie', seatKey: 'seat_biz',   pay: 55,  count: 1, isVip: false, trouble: 0.00 }
];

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

  if (typeof fromZone === 'number') {
    const r = ROOM_CONFIGS[fromZone];
    add(r.door); add(WP[r.hallNode]);
  } else if (fromZone === 'BAR' || fromZone === 'GIRL_HUB') {
    add(WP.BAR_CORNER); add(WP.HALL_ARCH);
  } else if (fromZone === 'QUEUE') {
    add(WP.LOBBY_BOT); add(WP.BAR_CORNER); add(WP.HALL_ARCH);
  }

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
    add(customEnd || WP.HALL_TOP);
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

function makeRingTex() {
  const c = document.createElement('canvas'); c.width = 96; c.height = 96;
  const g = c.getContext('2d');
  g.strokeStyle = '#ffffff';
  g.lineWidth = 8;
  g.beginPath(); g.arc(48, 48, 40, 0, Math.PI * 2); g.stroke();
  return PIXI.Texture.from(c);
}

function makeSeatRingTex() {
  const c = document.createElement('canvas'); c.width = 64; c.height = 64;
  const g = c.getContext('2d');
  g.fillStyle = 'rgba(236, 72, 153, 0.22)';
  g.strokeStyle = '#ec4899';
  g.lineWidth = 4;
  g.beginPath(); g.arc(32, 32, 24, 0, Math.PI * 2); g.fill(); g.stroke();
  return PIXI.Texture.from(c);
}

// Leak-free display tree cleanup (frees private PIXI.Text textures & PIXI.Graphics geometry without touching shared sprite atlases)
function destroyDisplayTree(obj) {
  if (!obj || obj.destroyed) return;
  if (obj.parent) obj.parent.removeChild(obj);
  if (obj.children && obj.children.length) {
    const kids = obj.children.slice();
    for (let i = 0; i < kids.length; i++) destroyDisplayTree(kids[i]);
  }
  if (obj instanceof PIXI.Text) {
    obj.destroy({ texture: true, baseTexture: true });
  } else if (obj instanceof PIXI.Graphics) {
    obj.destroy(true);
  } else {
    obj.destroy({ children: false, texture: false, baseTexture: false });
  }
}

function clearLayer(layer) {
  if (!layer || !layer.children || !layer.children.length) return;
  const kids = layer.children.slice();
  for (let i = 0; i < kids.length; i++) {
    const child = kids[i];
    if (child._pooled) {
      releaseSprite(child);
    } else {
      destroyDisplayTree(child);
    }
  }
}

// Sprite Pool + Cached Emote Texture Atlas (eliminates per-emote PIXI.Text GPU texture leaks!)
const spritePool = [];
const emoteTexCache = new Map();
const MAX_VFX = 64;
const MAX_COINS = 24;
const MAX_FLOATS = 22;

function acquireSprite(tex) {
  const sp = spritePool.length > 0 ? spritePool.pop() : new PIXI.Sprite(tex);
  sp.texture = tex;
  sp.visible = true;
  sp.alpha = 1;
  sp.tint = 0xffffff;
  sp.rotation = 0;
  sp.scale.set(1);
  sp.anchor.set(0.5);
  sp.blendMode = PIXI.BLEND_MODES.NORMAL;
  sp._pooled = true;
  return sp;
}

function releaseSprite(sp) {
  if (!sp || sp.destroyed) return;
  if (sp.parent) sp.parent.removeChild(sp);
  sp.visible = false;
  if (spritePool.length < 140) {
    spritePool.push(sp);
  } else {
    sp.destroy({ children: false, texture: false, baseTexture: false });
  }
}

function getEmoteTexture(sym, col, size) {
  const key = `${sym}|${col}|${size}`;
  let tex = emoteTexCache.get(key);
  if (tex) return tex;
  const pad = 12;
  const dim = Math.ceil(size * (sym.length > 1 ? 2.1 : 1.5)) + pad * 2;
  const h = Math.ceil(size * 1.5) + pad * 2;
  const c = document.createElement('canvas');
  c.width = dim; c.height = h;
  const g = c.getContext('2d');
  g.font = `900 ${size}px sans-serif`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.lineJoin = 'round';
  g.lineWidth = 4;
  g.strokeStyle = '#090e1a';
  g.strokeText(sym, dim / 2, h / 2);
  g.fillStyle = col;
  g.fillText(sym, dim / 2, h / 2);
  tex = PIXI.Texture.from(c);
  emoteTexCache.set(key, tex);
  return tex;
}

function preloadAll(onProgress) {
  const entries = Object.entries(ASSET_URIS);
  let loaded = 0;
  return Promise.all(entries.map(([k, uri]) => new Promise((res) => {
    const img = new Image();
    const done = () => {
      loaded += 1;
      if (onProgress) onProgress(Math.round((loaded / entries.length) * 100));
      res();
    };
    img.onload = () => { textures[k] = PIXI.Texture.from(img); done(); };
    img.onerror = () => done();
    img.src = uri;
  }))).then(() => {
    textures.shadow = makeShadowTex();
    textures.sparkle = makeSparkleTex();
    textures.mist = makeMistTex();
    textures.ring = makeRingTex();
    textures.seatRing = makeSeatRingTex();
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

// =========================================================================
// 5. UNIVERSAL ROLE CIRCULAR PIE LOADING GAUGE (Quantized Dirty-Cached!)
// =========================================================================
function drawActionPie(gfx, ratio, color = 0xfacc15, radius = 19) {
  if (ratio <= 0.01 || ratio >= 1) {
    if (gfx.visible) {
      gfx.visible = false;
      gfx.clear();
      gfx._pieKey = '';
    }
    return;
  }
  const step = Math.max(1, Math.min(23, Math.round(ratio * 24)));
  const key = `${step}|${color}|${radius}`;
  gfx.visible = true;
  if (gfx._pieKey === key) return;
  gfx._pieKey = key;

  gfx.clear();
  gfx.beginFill(0x0b1122, 0.8);
  gfx.lineStyle(2.2, 0xffffff, 0.42);
  gfx.drawCircle(0, 0, radius);
  gfx.endFill();

  const start = -Math.PI / 2;
  const end = start + Math.PI * 2 * (step / 24);
  gfx.lineStyle(0);
  gfx.beginFill(color, 0.96);
  gfx.moveTo(0, 0);
  gfx.arc(0, 0, radius - 3, start, end);
  gfx.lineTo(0, 0);
  gfx.endFill();

  gfx.lineStyle(2.5, 0xffffff, 0.78);
  gfx.arc(0, 0, radius - 1.5, start, end);
}

// Character Node with Centered Overhead Circular Pie Loading Bar!
function makeCharNode(texKey, scale = 0.40, opts = {}) {
  const root = new PIXI.Container();
  let halo = null, badge = null;

  if (opts.isVip || opts.isGirl || opts.isMadam) {
    halo = new PIXI.Sprite(opts.isGirl || opts.isMadam ? textures.sunburstPink : textures.sunburstGold);
    halo.anchor.set(0.5); halo.y = -46; halo.scale.set(0.6);
    halo.blendMode = PIXI.BLEND_MODES.ADD;
    halo.visible = Boolean(opts.isVip || opts.isMadam);
    root.addChild(halo);
  }

  const shadow = new PIXI.Sprite(textures.shadow);
  shadow.anchor.set(0.5); shadow.scale.set(0.62, 0.48); shadow.y = 2;
  root.addChild(shadow);

  const sprite = new PIXI.Sprite(textures[texKey]);
  sprite.anchor.set(0.5, 0.94); sprite.scale.set(scale);
  root.addChild(sprite);

  // Overhead Role Loading Pie (centered above head, Reference 3!)
  const workRing = new PIXI.Graphics();
  workRing.x = 0;
  workRing.y = -Math.round(230 * scale) - 22;
  workRing.visible = false;
  workRing._pieKey = '';
  root.addChild(workRing);

  if (opts.isVip) {
    badge = new PIXI.Container();
    badge.y = -Math.round(230 * scale) - 14;
    const ring = new PIXI.Graphics();
    ring.beginFill(0xfffbeb, 0.96); ring.lineStyle(3, 0xf59e0b); ring.drawCircle(0, 0, 20); ring.endFill();
    const seal = new PIXI.Sprite(textures.icon_seal); seal.anchor.set(0.5); seal.scale.set(0.28);
    const x2 = new PIXI.Sprite(getEmoteTexture('x2', '#fef08a', 12));
    x2.anchor.set(0.5); x2.x = 16; x2.y = 12;
    badge.addChild(ring, seal, x2);
    root.addChild(badge);
  } else if (opts.isGirl) {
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

function makeActionBubble(x, y) {
  const c = new PIXI.Container();
  c.x = x; c.y = y; c.visible = false;

  const sunburst = new PIXI.Sprite(textures.sunburstGold);
  sunburst.anchor.set(0.5); sunburst.scale.set(0.86);
  sunburst.blendMode = PIXI.BLEND_MODES.ADD;
  c.addChild(sunburst);

  // Sprite-based radar ring (zero per-frame Graphics.clear!)
  const radar = new PIXI.Sprite(textures.ring);
  radar.anchor.set(0.5); radar.y = -2;
  c.addChild(radar);

  const body = new PIXI.Graphics();
  c.addChild(body);

  const arc = new PIXI.Graphics();
  c.addChild(arc);

  const icon = new PIXI.Sprite(textures.icon_choice);
  icon.anchor.set(0.5); icon.scale.set(0.58); icon.y = -2;
  c.addChild(icon);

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

  return {
    c, sunburst, radar, body, arc, icon, numBadge, nbBg, nbTxt, hand,
    pop: 0, punch: 0, lastRing: null, lastArcKey: '', lastBadgeKey: ''
  };
}

function makeStraightTV(room) {
  const c = new PIXI.Container();
  const screen = new PIXI.Graphics(); c.addChild(screen);
  const glow = new PIXI.Sprite(room.id % 2 === 0 ? textures.glowRose : textures.glowCyan);
  glow.anchor.set(0.5); glow.x = room.tv.x + room.tv.w / 2; glow.y = room.tv.y + room.tv.h / 2;
  glow.scale.set(0.46, 0.32); glow.alpha = 0; glow.visible = false; glow.blendMode = PIXI.BLEND_MODES.ADD;
  c.addChild(glow);
  return { c, screen, glow, tv: room.tv, color: room.glowColor, wasActive: false, lastFrameBucket: -1 };
}

function drawStraightTV(tvObj, active, karaokeLv, fever, animTime, seed) {
  if (!active || karaokeLv <= 0) {
    if (tvObj.wasActive) {
      tvObj.screen.clear();
      tvObj.glow.alpha = 0;
      tvObj.glow.visible = false;
      tvObj.wasActive = false;
      tvObj.lastFrameBucket = -1;
    }
    return;
  }
  // Throttle animated VU equalizer to crisp 12Hz (5x fewer Graphics rebuilds, punchy LED look!)
  const bucket = Math.floor(animTime * 12);
  if (tvObj.wasActive && tvObj.lastFrameBucket === bucket) return;
  tvObj.wasActive = true;
  tvObj.lastFrameBucket = bucket;

  tvObj.screen.clear();
  const { x, y, w, h } = tvObj.tv;
  tvObj.screen.beginFill(fever ? 0x2e1065 : 0x091328, 0.94);
  tvObj.screen.drawRoundedRect(x, y, w, h, 3); tvObj.screen.endFill();
  const bars = karaokeLv >= 2 ? 10 : 7, gap = 2.5, bw = (w - gap * (bars + 1)) / bars;
  const pal = (fever || karaokeLv >= 3)
    ? [0xf43f5e, 0xfbbf24, 0x34d399, 0x38bdf8, 0xc084fc]
    : [tvObj.color, 0xfbbf24, 0x38bdf8, tvObj.color];
  for (let i = 0; i < bars; i++) {
    const bh = 6 + Math.abs(Math.sin(animTime * (fever ? 12 : 6.8 + karaokeLv) + i * 0.95 + seed * 2)) * (h - 10);
    tvObj.screen.beginFill(pal[i % pal.length], 0.96);
    tvObj.screen.drawRoundedRect(x + gap + i * (bw + gap), y + h - 3 - bh, bw, bh, 2);
    tvObj.screen.endFill();
  }
  tvObj.screen.beginFill(0xffffff, 0.14);
  tvObj.screen.drawPolygon([x + 2, y + 2, x + w * 0.55, y + 2, x + w * 0.28, y + h - 2, x + 2, y + h - 2]);
  tvObj.screen.endFill();
  tvObj.glow.visible = true;
  tvObj.glow.alpha = (fever ? 0.52 : 0.24 + karaokeLv * 0.08) + Math.sin(animTime * 8 + seed) * 0.08;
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

  return { c, sunburst, lockWrap, priceTxt, hand, lastCanBuy: null };
}

// =========================================================================
// 6. WORLD STATE + NEW ROLES (SALES MD, MADAM) & PHYSICAL FACILITIES
// =========================================================================
function createHostessEntity(idx) {
  const style = GIRL_STYLES[idx % GIRL_STYLES.length];
  const slot = GIRL_LOUNGE_SLOTS[idx % GIRL_LOUNGE_SLOTS.length];
  const node = makeCharNode(style.stand, 0.38, { isGirl: true });
  node.root.x = slot.x; node.root.y = slot.y; node.root.zIndex = Math.round(slot.y);
  layers.entities.addChild(node.root);

  return {
    uid: nextUid++, style, homeSlot: slot, node,
    x: slot.x, y: slot.y, zone: 'GIRL_HUB',
    state: 'idle', roomId: null, seatIdx: -1,
    path: [], walkPhase: Math.random() * 6, freeTimer: 0
  };
}

function createSalesEntity(idx) {
  const slot = SALES_DESK_SLOTS[idx % SALES_DESK_SLOTS.length];
  const node = makeCharNode('staff_sales', 0.40);
  node.root.x = slot.x; node.root.y = slot.y; node.root.zIndex = Math.round(slot.y);
  node.facing = -1;
  layers.entities.addChild(node.root);
  return {
    uid: nextUid++, node, x: slot.x, y: slot.y,
    cycleMax: idx === 0 ? 4.2 : 3.6,
    cycleTimer: 1.4 + idx * 0.8
  };
}

function createMadamEntity(idx) {
  const slot = MADAM_PATROL_SLOTS[idx % MADAM_PATROL_SLOTS.length];
  const node = makeCharNode('staff_madam', 0.41, { isMadam: true });
  node.root.x = slot.x; node.root.y = slot.y; node.root.zIndex = Math.round(slot.y);
  layers.entities.addChild(node.root);
  return {
    uid: nextUid++, node, x: slot.x, y: slot.y, homeSlot: slot,
    zone: 'HALL', path: [], walkPhase: 0,
    busyTimer: 0, busyMax: 0.62, task: null
  };
}

function createWorldState() {
  clearLayer(layers.entities);
  clearLayer(layers.tvs);
  clearLayer(layers.bubbles);
  clearLayer(layers.locks);
  clearLayer(layers.bars);
  clearLayer(layers.vfx);
  clearLayer(layers.lights);
  clearLayer(layers.links);

  const barGlow = new PIXI.Sprite(textures.glowAmber);
  barGlow.anchor.set(0.5); barGlow.x = 530; barGlow.y = 140;
  barGlow.scale.set(1.15, 0.78); barGlow.alpha = 0.40; barGlow.blendMode = PIXI.BLEND_MODES.ADD;
  layers.lights.addChild(barGlow);

  const doorFlare = new PIXI.Sprite(textures.glowAmber);
  doorFlare.anchor.set(0.5); doorFlare.x = 146; doorFlare.y = 95;
  doorFlare.scale.set(0.9); doorFlare.alpha = 0; doorFlare.visible = false; doorFlare.blendMode = PIXI.BLEND_MODES.ADD;
  layers.lights.addChild(doorFlare);

  const makeBeam = (x, col) => {
    const g = new PIXI.Graphics();
    g.beginFill(col, 0.14); g.moveTo(0, 0); g.lineTo(-115, 1080); g.lineTo(115, 1080); g.closePath();
    g.endFill(); g.x = x; g.y = -40; g.blendMode = PIXI.BLEND_MODES.ADD; g.visible = false;
    return g;
  };
  const beamL = makeBeam(120, 0xf43f5e);
  const beamR = makeBeam(600, 0xfbbf24);
  layers.lights.addChild(beamL, beamR);

  // Physical Lounge-Wide Facility Props (HIDDEN until player installs them!)
  const valetProp = new PIXI.Sprite(textures.prop_valet);
  valetProp.anchor.set(0.5, 0.9);
  valetProp.x = 204; valetProp.y = 160; valetProp.scale.set(0.36); valetProp.zIndex = 160;
  valetProp.visible = false;
  layers.entities.addChild(valetProp);

  const lightRigProp = new PIXI.Sprite(textures.prop_lighting);
  lightRigProp.anchor.set(0.5, 0.5);
  lightRigProp.x = 360; lightRigProp.y = 342; lightRigProp.scale.set(0.48); lightRigProp.zIndex = 342;
  lightRigProp.visible = false;
  layers.entities.addChild(lightRigProp);

  // 8 Rooms (ONLY Room 0 / 101호 is unlocked at start!)
  const rooms = ROOM_CONFIGS.map((cfg) => {
    const gTex = cfg.id % 4 === 0 ? textures.glowRose : cfg.id % 4 === 1 ? textures.glowCyan : cfg.id % 4 === 2 ? textures.glowAmber : textures.glowViolet;
    const glow = new PIXI.Sprite(gTex);
    glow.anchor.set(0.5); glow.x = cfg.rect.x + cfg.rect.w / 2; glow.y = cfg.rect.y + cfg.rect.h / 2;
    glow.scale.set(1.06, 0.98); glow.alpha = cfg.unlocked ? 0.20 : 0; glow.visible = cfg.unlocked; glow.blendMode = PIXI.BLEND_MODES.ADD;
    layers.lights.addChild(glow);

    const tv = makeStraightTV(cfg);
    layers.tvs.addChild(tv.c);

    // Physical Room Facility Sprites (HIDDEN until Karaoke / Speaker installed!)
    const karaokeProp = new PIXI.Sprite(textures.prop_karaoke);
    karaokeProp.anchor.set(0.5, 0.9);
    karaokeProp.x = cfg.karaokePos.x; karaokeProp.y = cfg.karaokePos.y;
    karaokeProp.scale.set(0.32); karaokeProp.zIndex = cfg.karaokePos.y;
    karaokeProp.visible = false;
    layers.entities.addChild(karaokeProp);

    const speakerProp = new PIXI.Sprite(textures.prop_speaker);
    speakerProp.anchor.set(0.5, 0.9);
    speakerProp.x = cfg.speakerPos.x; speakerProp.y = cfg.speakerPos.y;
    speakerProp.scale.set(0.31); speakerProp.zIndex = cfg.speakerPos.y;
    speakerProp.visible = false;
    layers.entities.addChild(speakerProp);

    // Room Star Badge (visible when room upgraded to Lv.2~3!)
    const starTxt = new PIXI.Text('', { fontFamily: 'sans-serif', fontSize: 13, fontWeight: '900', fill: '#fde047', stroke: '#451a03', strokeThickness: 3.5 });
    starTxt.anchor.set(0.5);
    starTxt.x = cfg.tv.x + cfg.tv.w / 2; starTxt.y = cfg.tv.y - 10;
    starTxt.visible = false;
    layers.bars.addChild(starTxt);

    // Foreground Table Depth Cutout
    const tableFg = new PIXI.Sprite(textures[cfg.tableFg.key]);
    tableFg.x = cfg.tableFg.x; tableFg.y = cfg.tableFg.y; tableFg.zIndex = cfg.tableFg.z;
    layers.entities.addChild(tableFg);

    const tableDrink = new PIXI.Sprite(textures.icon_whiskey);
    tableDrink.anchor.set(0.5, 0.85);
    tableDrink.x = cfg.tablePos.x; tableDrink.y = cfg.tablePos.y + 4;
    tableDrink.scale.set(0.36); tableDrink.zIndex = cfg.tableFg.z + 2; tableDrink.visible = false;
    layers.entities.addChild(tableDrink);

    // Sprite-based empty seat ring (zero per-frame Graphics.clear!)
    const emptySeatRing = new PIXI.Sprite(textures.seatRing);
    emptySeatRing.anchor.set(0.5);
    emptySeatRing.visible = false;
    layers.bars.addChild(emptySeatRing);

    // Sprite-based play progress bar (zero per-frame Graphics.clear!)
    const playBar = new PIXI.Container();
    playBar.x = cfg.tv.x + 17;
    playBar.y = cfg.tv.y + cfg.tv.h + 7;
    playBar.visible = false;
    const pbBg = new PIXI.Sprite(PIXI.Texture.WHITE);
    pbBg.width = 68; pbBg.height = 7; pbBg.tint = 0x090e1d; pbBg.alpha = 0.88;
    const pbFill = new PIXI.Sprite(PIXI.Texture.WHITE);
    pbFill.x = 1; pbFill.y = 1; pbFill.width = 1; pbFill.height = 5; pbFill.tint = 0x38bdf8; pbFill.alpha = 0.96;
    playBar.addChild(pbBg, pbFill);
    playBar.fill = pbFill;
    layers.bars.addChild(playBar);

    // Room Role Pie Gauge (shows during Choice lineup & active Playing!)
    const rolePie = new PIXI.Graphics();
    rolePie.visible = false;
    rolePie._pieKey = '';
    layers.bars.addChild(rolePie);

    const bubble = makeActionBubble(cfg.bubblePos.x, cfg.bubblePos.y);
    layers.bubbles.addChild(bubble.c);

    const lockOverlay = makeLockOverlay(cfg);
    lockOverlay.c.visible = !cfg.unlocked;
    layers.locks.addChild(lockOverlay.c);

    return {
      ...cfg,
      lv: cfg.unlocked ? 1 : 0, // 0 = locked, 1..3 = unlocked & upgraded!
      state: 'empty',
      guest: null,
      maleNodes: [],
      neededGirls: 0,
      assignedGirls: [],
      choiceGirls: [],
      choiceTimer: 0,
      choiceMaxTimer: 1.15,
      autoChoiceDelay: 0,
      timer: 0, maxTimer: 0,
      eventTimer: 0, maxEventTimer: 0,
      champagneTaps: 0, billAmount: 0, drinksServed: 0,
      glow, tv, karaokeProp, speakerProp, starTxt,
      tableFg, tableDrink, emptySeatRing, playBar, rolePie, bubble, lockOverlay
    };
  });

  const linkGfx = new PIXI.Graphics();
  linkGfx._hadLink = false;
  layers.links.addChild(linkGfx);

  const lucyNode = makeCharNode('lucy_idle', 0.43);
  lucyNode.root.x = WP.HALL_TOP.x; lucyNode.root.y = WP.HALL_TOP.y; lucyNode.root.zIndex = Math.round(lucyNode.root.y);
  layers.entities.addChild(lucyNode.root);

  const wNode = makeCharNode('waiter', 0.41);
  wNode.root.x = WP.BAR.x; wNode.root.y = WP.BAR.y; wNode.root.zIndex = Math.round(wNode.root.y);
  layers.entities.addChild(wNode.root);

  const girls = [0, 1, 2].map((i) => createHostessEntity(i));

  return {
    mode: 'intro', // intro | tutorial | playing | paused | ended
    elapsed: 0, animTime: 0, hudTimer: 0,
    camY: 0, targetCamY: 0,
    cash: 60, totalEarned: 60,
    combo: 0, maxCombo: 0, servedTeams: 0, rechoiceCount: 0, sealCount: 0,
    feverGauge: 15, feverTimer: 0,
    shakeTime: 0, shakePower: 0, doorFlareAlpha: 0,
    spawnTimer: 1.6, autoSeatTimer: 0.25,
    // Installable & Upgradable Facilities (0 = Not yet installed!)
    facilities: {
      karaoke: 0,   // Starts OFF! Install to turn on TV Karaoke + 3D Karaoke Machine!
      lighting: 0,  // Starts OFF! Install to add Club Spotlight Rig + Fever boost!
      speaker: 0,   // Starts OFF! Install to place 3D Gold Speakers in all open rooms!
      valet: 0,     // Starts OFF! Install to place VIP Valet Podium at lobby entrance!
      liquor: 1,    // Starts Lv.1 (Whiskey -> Champagne Tower)
      sofa: 1       // Starts Lv.1 (VIP Sofa & Table payout)
    },
    upgrades: { girls: 3, waiters: 1, sales: 0, madams: 0, openRooms: 1 },
    rooms, linkGfx, barGlow, doorFlare, beamL, beamR, valetProp, lightRigProp,
    waiting: [], walkingGuests: [], girls,
    lucy: {
      node: lucyNode, x: WP.HALL_TOP.x, y: WP.HALL_TOP.y,
      zone: 'HALL', path: [], walkPhase: 0, carryingDrink: false,
      busyTimer: 0, busyMax: 0.55, busyKind: 'serve', busyColor: 0xfacc15,
      pendingRoomId: undefined, task: null, priorityQueue: []
    },
    waiters: [{
      node: wNode, x: WP.BAR.x, y: WP.BAR.y,
      zone: 'BAR', path: [], walkPhase: 0,
      busyTimer: 0, busyMax: 0.55, busyKind: 'serve', busyColor: 0xfacc15,
      pendingRoomId: undefined, task: null
    }],
    salesTeam: [],
    madams: [],
    vfxList: [], coins: [], floats: [], stamps: []
  };
}

// Sync physical facility props on the PixiJS map whenever something is installed or unlocked!
function syncFacilityVisuals() {
  if (!game) return;
  game.valetProp.visible = game.facilities.valet > 0;
  game.lightRigProp.visible = game.facilities.lighting > 0;
  game.rooms.forEach((r) => {
    r.karaokeProp.visible = r.unlocked && game.facilities.karaoke > 0;
    r.speakerProp.visible = r.unlocked && game.facilities.speaker > 0;
    if (r.unlocked && r.lv >= 2) {
      r.starTxt.visible = true;
      const stars = '★'.repeat(r.lv);
      if (r.starTxt.text !== stars) r.starTxt.text = stars;
    } else {
      r.starTxt.visible = false;
    }
    refreshTableDrink(r);
  });
}

// =========================================================================
// 7. POOLED, ZERO-LEAK JUICY VISUAL EFFECTS
// =========================================================================
function triggerShake(power = 7, dur = 0.22) {
  game.shakePower = Math.max(game.shakePower, power);
  game.shakeTime = Math.max(game.shakeTime, dur);
}
function addFever(amt) {
  const mult = 1 + game.facilities.lighting * 0.35;
  if (game.feverTimer <= 0) game.feverGauge = Math.min(100, game.feverGauge + amt * mult);
}

function spawnSparkles(x, y, tint = 0xfbbf24, count = 12) {
  const roomLeft = MAX_VFX - game.vfxList.length;
  if (roomLeft <= 0) return;
  const n = Math.min(count, roomLeft, 18);
  for (let i = 0; i < n; i++) {
    const sp = acquireSprite(textures.sparkle);
    sp.x = x; sp.y = y; sp.tint = tint; sp.blendMode = PIXI.BLEND_MODES.ADD;
    const sc = 0.28 + Math.random() * 0.46; sp.scale.set(sc);
    const ang = (Math.PI * 2 * i) / n + Math.random() * 0.5;
    const spd = 75 + Math.random() * 155;
    layers.vfx.addChild(sp);
    game.vfxList.push({ sprite: sp, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 55, vr: (Math.random() - 0.5) * 9, life: 0.48 + Math.random() * 0.28, maxLife: 0.76, baseScale: sc });
  }
}

function spawnShockwave(x, y, color = 0xfbbf24, maxScale = 4.0) {
  if (game.vfxList.length >= MAX_VFX) return;
  const sp = acquireSprite(textures.ring);
  sp.x = x; sp.y = y; sp.tint = color; sp.alpha = 0.95;
  sp.scale.set(0.55);
  layers.vfx.addChild(sp);
  game.vfxList.push({ sprite: sp, vx: 0, vy: 0, vr: 0, life: 0.38, maxLife: 0.38, ripple: true, maxScale, baseScale: 0.55 });
}

function spawnIceMist(x, y) {
  if (game.vfxList.length >= MAX_VFX) return;
  const sp = acquireSprite(textures.mist);
  sp.x = x + (Math.random() - 0.5) * 26; sp.y = y - 10;
  sp.scale.set(0.35); sp.alpha = 0.42;
  layers.vfx.addChild(sp);
  game.vfxList.push({ sprite: sp, vx: (Math.random() - 0.5) * 14, vy: -26 - Math.random() * 16, vr: 0.4, life: 0.85, maxLife: 0.85, baseScale: 0.55, mist: true });
}

function spawnEmote(x, y, sym, col, size = 20) {
  if (game.floats.length >= MAX_FLOATS) return;
  const sp = acquireSprite(getEmoteTexture(sym, col, size));
  sp.x = x + (Math.random() - 0.5) * 26; sp.y = y - 50;
  layers.vfx.addChild(sp);
  game.floats.push({ sprite: sp, vy: -42, life: 0.92, maxLife: 0.92, sway: Math.random() * 6, isOwnedText: false });
}

function spawnCoinMagnet(x, y, count = 8) {
  const roomLeft = MAX_COINS - game.coins.length;
  if (roomLeft <= 0) return;
  const n = Math.min(count, roomLeft, 10);
  for (let i = 0; i < n; i++) {
    const sp = acquireSprite(textures.icon_coin);
    sp.x = x + (Math.random() - 0.5) * 44; sp.y = y + (Math.random() - 0.5) * 24;
    sp.scale.set(0.27); layers.vfx.addChild(sp);
    game.coins.push({
      sprite: sp, sx: sp.x, sy: sp.y,
      cx: sp.x + (Math.random() - 0.5) * 180, cy: sp.y - 120 - Math.random() * 85,
      tx: 115, ty: game.camY - 24, t: -i * 0.04, dur: 0.58 + Math.random() * 0.14
    });
  }
}

function spawnNumPop(x, y, text, color = '#fde68a', size = 28) {
  if (game.floats.length >= MAX_FLOATS) {
    const oldest = game.floats.shift();
    if (oldest) {
      if (oldest.isOwnedText) destroyDisplayTree(oldest.sprite);
      else releaseSprite(oldest.sprite);
    }
  }
  const t = new PIXI.Text(text, {
    fontFamily: 'monospace', fontSize: size, fontWeight: '900',
    fill: color, stroke: '#090e1a', strokeThickness: 5.5
  });
  t.anchor.set(0.5); t.x = x; t.y = y; layers.vfx.addChild(t);
  game.floats.push({ sprite: t, vy: -70, life: 1.0, maxLife: 1.0, isOwnedText: true });
}

function spawnSealStamp(x, y) {
  const sp = acquireSprite(textures.icon_seal);
  sp.x = x; sp.y = y - 16; sp.scale.set(2.4); sp.rotation = -0.18;
  layers.vfx.addChild(sp);
  game.stamps.push({ sp, life: 0.92, maxLife: 0.92 });
  spawnShockwave(x, y - 16, 0xfbbf24, 4.4);
}

// =========================================================================
// 8. CHARACTER ANIMATION & PATHING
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
  ent.node.root.x = ent.x; ent.node.root.y = ent.y;
  const rz = Math.round(ent.y);
  if (ent.node.root.zIndex !== rz) ent.node.root.zIndex = rz;
  return ent.path.length === 0;
}

// =========================================================================
// 9. CORE DRINKS-FIRST -> CHOICE -> COUPLE SEATING -> RE-CHOICE ENGINE
// =========================================================================
function getGlobalRevMult() {
  const f = game.facilities;
  return (1 + f.karaoke * 0.20) * (1 + (f.sofa - 1) * 0.25) * (1 + f.lighting * 0.12);
}

function spawnMaleGuest(forceVip = false, forcedIndex = -1) {
  const freeSlot = WAIT_SLOTS.findIndex((_, idx) => !game.waiting.some((g) => g.slotIdx === idx));
  if (freeSlot === -1) return false;

  const vipChance = 0.28 + game.facilities.valet * 0.12 + (game.facilities.sofa - 1) * 0.06;
  const roll = Math.random();
  let type = MALE_GUEST_CATALOG[0];
  if (forcedIndex >= 0 && MALE_GUEST_CATALOG[forcedIndex]) type = MALE_GUEST_CATALOG[forcedIndex];
  else if (forceVip || (game.elapsed > 7 && roll < vipChance)) type = MALE_GUEST_CATALOG[1];
  else if (roll < 0.72) type = MALE_GUEST_CATALOG[0];
  else if (roll < 0.88) type = MALE_GUEST_CATALOG[2];
  else type = MALE_GUEST_CATALOG[3];

  const node = makeCharNode(type.key, type.isVip ? 0.43 : 0.40, { isVip: type.isVip });
  node.root.x = WP.ENTRANCE.x; node.root.y = WP.ENTRANCE.y; node.root.zIndex = Math.round(node.root.y);
  layers.entities.addChild(node.root);

  game.doorFlareAlpha = type.isVip ? 1.0 : 0.55;
  game.doorFlare.visible = true;
  if (type.isVip) { AudioEngine.play('vip'); spawnSparkles(WP.ENTRANCE.x, WP.ENTRANCE.y + 10, 0xfbbf24, 14); }
  else AudioEngine.play('door');

  const slot = WAIT_SLOTS[freeSlot];
  game.waiting.push({
    uid: nextUid++, type, slotIdx: freeSlot, node,
    x: WP.ENTRANCE.x, y: WP.ENTRANCE.y,
    path: [{ x: slot.x, y: slot.y }],
    walkPhase: Math.random() * 6, waitAge: 0
  });
  return true;
}

function seatMaleGuestInRoom(guestUid, roomId, vipEscortBonus = false, bonusAmt = 55) {
  const idx = game.waiting.findIndex((g) => g.uid === guestUid);
  const room = game.rooms[roomId];
  if (idx === -1 || !room || !room.unlocked || room.state !== 'empty') return false;

  const g = game.waiting.splice(idx, 1)[0];
  g.node.workRing.visible = false;
  const liquorMult = 1 + (game.facilities.liquor - 1) * 0.28;
  const roomLvMult = 1 + Math.max(0, room.lv - 1) * 0.25;
  room.state = 'drink_first'; // Drinks ALWAYS enter first, THEN hostess choice!
  room.guest = g.type;
  room.neededGirls = g.type.count;
  room.assignedGirls = [];
  room.choiceGirls = [];
  room.autoChoiceDelay = 1.6;
  room.billAmount = Math.round(g.type.pay * room.mult * roomLvMult * liquorMult * getGlobalRevMult()) + (vipEscortBonus ? 75 : 0);
  room.drinksServed = 0;

  if (vipEscortBonus) {
    game.cash += bonusAmt; game.totalEarned += bonusAmt; addFever(20);
    AudioEngine.play('vip');
    spawnShockwave(g.x, g.y - 30, 0xfbbf24, 3.2);
    spawnCoinMagnet(g.x, g.y - 30, 7);
    spawnNumPop(g.x, g.y - 68, `+${bonusAmt}`, '#fef08a', 26);
  }

  const walkPath = buildPath('QUEUE', room.id, room, room.maleSeats[0]);
  game.walkingGuests.push({
    node: g.node, type: g.type, roomId: room.id,
    x: g.x, y: g.y, path: walkPath, walkPhase: g.walkPhase
  });
  return true;
}

function mountMaleSeatedPoses(room) {
  room.maleNodes.forEach((n) => destroyDisplayTree(n.root));
  room.maleNodes = [];
  if (!room.guest) return;
  for (let i = 0; i < room.guest.count; i++) {
    const st = room.maleSeats[i];
    const node = makeCharNode(room.guest.seatKey, 0.38);
    node.root.x = st.x; node.root.y = st.y; node.root.zIndex = Math.round(st.y);
    node.facing = st.flip; node.shadow.visible = false;
    layers.entities.addChild(node.root);
    room.maleNodes.push(node);
  }
}

function getAvailableGirls(preferExiting = false) {
  const exiting = game.girls.filter((g) => g.state === 'exiting_free');
  const idle = game.girls.filter((g) => g.state === 'idle');
  return preferExiting ? [...exiting, ...idle] : [...idle, ...exiting];
}

function startRoomChoice(room, playerTapped = false) {
  if (room.state !== 'need_choice') return false;
  const pool = getAvailableGirls(true);
  if (pool.length === 0) return false;

  const lineupCount = Math.min(pool.length, Math.max(room.neededGirls, 2 + (pool.length >= 3 ? 1 : 0)));
  const selectedLineup = pool.slice(0, lineupCount);

  room.state = 'choosing';
  room.choiceGirls = selectedLineup;
  room.choiceMaxTimer = 1.15;
  room.choiceTimer = room.choiceMaxTimer;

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

function resolveRoomChoice(room) {
  const lineup = room.choiceGirls;
  room.choiceGirls = [];
  if (!room.guest || lineup.length === 0) {
    room.state = 'need_choice';
    return;
  }

  let pickCount = 1;
  if (room.neededGirls >= 2) {
    if (game.servedTeams === 0 && lineup.length >= 2) {
      pickCount = 2; // First team matches full 2/2 couples for crisp onboarding & fast cashout!
    } else {
      const makePartial = lineup.length === 1 || Math.random() < 0.56;
      pickCount = makePartial ? 1 : 2;
    }
  }

  const chosen = lineup.slice(0, pickCount);
  const rejected = lineup.slice(pickCount);
  chosen.forEach((girl) => seatGirlInRoom(girl, room, false));
  rejected.forEach((girl) => sendGirlHome(girl));

  // Drinks already served in drink_first -> enter active Playing phase!
  const karaokeSpeed = 1 + game.facilities.karaoke * 0.18;
  room.state = 'playing';
  const baseDur = (game.servedTeams === 0) ? 3.2 : (3.5 + Math.random() * 1.1);
  room.timer = Math.max(2.0, baseDur / karaokeSpeed);
  room.maxTimer = room.timer;

  room.maleNodes.forEach((mn, idx) => {
    if (idx < pickCount) spawnEmote(mn.root.x, mn.root.y, '♥', '#f472b6', 24);
  });
  if (pickCount < room.neededGirls) {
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
  girl.node.sprite.texture = textures[girl.style.seat];
  girl.node.shadow.visible = false;
  girl.node.facing = st.flip;
  girl.node.root.x = st.x;
  girl.node.root.y = st.y;
  girl.node.root.zIndex = st.y;

  if (isRechoiceBonus) {
    game.rechoiceCount += 1;
    const spkMult = 1 + game.facilities.speaker * 0.25;
    const bonus = Math.round((game.feverTimer > 0 ? 110 : 60) * spkMult);
    game.cash += bonus; game.totalEarned += bonus;
    room.billAmount = Math.round(room.billAmount * 1.45);
    addFever(22);
    AudioEngine.play('rechoice');
    triggerShake(5.5, 0.2);
    spawnShockwave(st.x, st.y - 30, 0xec4899, 4.0);
    spawnSparkles(st.x, st.y - 30, 0xfbbf24, 20);
    spawnEmote(st.x, st.y - 20, '♥♥', '#f472b6', 26);
    spawnCoinMagnet(st.x, st.y - 30, 9);
    spawnNumPop(room.tablePos.x, room.tablePos.y - 54, `+${bonus}`, '#f9a8d4', 28);
  }
}

function triggerRechoiceForRoom(room, specificGirl = null) {
  if (!room.guest || room.assignedGirls.length >= room.neededGirls) return false;
  if (room.choiceGirls.length > 0) return false;

  let girl = specificGirl;
  if (!girl) {
    const exiting = game.girls.filter((g) => g.state === 'exiting_free');
    const idle = game.girls.filter((g) => g.state === 'idle');
    girl = exiting[0] || idle[0];
  }
  if (!girl) return false;

  girl.state = 'to_rechoice';
  girl.roomId = room.id;
  girl.freeTimer = 0;
  girl.node.halo.visible = true;
  girl.node.badge.visible = false;
  girl.node.sprite.texture = textures[girl.style.stand];
  girl.node.shadow.visible = true;
  const targetSeat = room.girlSeats[room.assignedGirls.length] || room.servePos;
  girl.path = buildPath(girl.zone, room.id, room, targetSeat);
  room.choiceGirls = [girl];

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
  const spd = (285 + (game.facilities.liquor - 1) * 32) * (game.feverTimer > 0 ? 1.55 : 1);
  game.girls.forEach((g) => {
    if (g.state === 'idle') {
      animateChar(g.node, false, g.walkPhase, game.animTime, false, false);
    } else if (g.state === 'to_choice') {
      const done = followPath(g, spd, dt);
      animateChar(g.node, !done, g.walkPhase, game.animTime, false, false);
      if (done) {
        g.state = 'posing';
        g.zone = g.roomId;
        g.node.facing = (g.roomId % 2 === 0) ? -1 : 1;
      }
    } else if (g.state === 'posing') {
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
// 10. STAFF AI (LUCY + WAITERS + NEW SALES MD + NEW MADAM WITH PIE LOADERS!)
// =========================================================================
function refreshTableDrink(room) {
  if (!room.guest || room.drinksServed <= 0) { room.tableDrink.visible = false; return; }
  room.tableDrink.visible = true;
  if (game.facilities.liquor >= 3) {
    room.tableDrink.texture = textures.prop_champagne; room.tableDrink.scale.set(0.45);
  } else {
    room.tableDrink.texture = textures.icon_whiskey; room.tableDrink.scale.set(game.facilities.liquor === 2 ? 0.44 : 0.36);
  }
}

function completeStaffTask(room) {
  const cx = room.tablePos.x, cy = room.tablePos.y - 24;
  const liquorMult = 1 + (game.facilities.liquor - 1) * 0.28;
  const roomLvMult = 1 + Math.max(0, room.lv - 1) * 0.25;
  if (room.state === 'drink_first') {
    room.drinksServed = 1;
    room.billAmount += Math.round(35 * room.mult * roomLvMult * liquorMult * getGlobalRevMult());
    refreshTableDrink(room);
    room.state = 'need_choice';
    room.autoChoiceDelay = 1.6;
    AudioEngine.play('serve');
    spawnSparkles(cx, cy, 0xfbbf24, 14);
    spawnShockwave(cx, cy, 0xfbbf24, 2.4);
  } else if (room.state === 'drink') {
    room.drinksServed += 1;
    room.billAmount += Math.round(35 * room.mult * roomLvMult * liquorMult * getGlobalRevMult());
    refreshTableDrink(room);
    room.state = 'playing'; room.timer = 3.2; room.maxTimer = 3.2;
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

  releaseRoomGirls(room);
  room.maleNodes.forEach((n) => destroyDisplayTree(n.root));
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
  syncHudDom(false);
}

function dispatchStaffToRoom(staff, isLucy, r) {
  const isDrinkTask = (r.state === 'drink_first' || r.state === 'drink');
  const atBar = Math.hypot(staff.x - WP.BAR.x, staff.y - WP.BAR.y) < 44;
  const needBar = isDrinkTask && (!isLucy || !staff.carryingDrink) && !atBar;
  if (isDrinkTask && atBar) {
    staff.zone = 'BAR';
    // Show visible Bar Drink-Prep Circular Pie Loader right at the Bar!
    staff.task = { roomId: r.id, step: 'bar_prep' };
    staff.path = [];
    staff.busyKind = 'bar_prep';
    staff.busyColor = 0xfacc15;
    staff.busyMax = Math.max(0.28, 0.48 / (game.feverTimer > 0 ? 1.4 : 1));
    staff.busyTimer = staff.busyMax;
    return;
  }
  staff.task = { roomId: r.id, step: needBar ? 'to_bar' : 'to_room' };
  staff.path = needBar ? buildPath(staff.zone, 'BAR') : buildPath(staff.zone, r.id, r);
}

function assignAutoTask(staff, isLucy) {
  const busyIds = new Set();
  if (game.lucy.task) busyIds.add(game.lucy.task.roomId);
  if (game.lucy.pendingRoomId !== undefined) busyIds.add(game.lucy.pendingRoomId);
  game.waiters.forEach((w) => {
    if (w.task) busyIds.add(w.task.roomId);
    if (w.pendingRoomId !== undefined) busyIds.add(w.pendingRoomId);
  });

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
  const speed = (isLucy ? 360 : 305) * (1 + (game.facilities.liquor - 1) * 0.14) * (game.feverTimer > 0 ? 1.65 : 1);
  if (staff.busyTimer > 0) {
    staff.busyTimer -= dt;
    const ratio = 1 - Math.max(0, staff.busyTimer / staff.busyMax);
    drawActionPie(staff.node.workRing, ratio, staff.busyColor || 0xfacc15, 19);
    animateChar(staff.node, false, staff.walkPhase, game.animTime, isLucy, staff.carryingDrink);
    if (staff.busyTimer <= 0) {
      drawActionPie(staff.node.workRing, 0);
      if (staff.busyKind === 'bar_prep' && staff.task) {
        const rm = game.rooms[staff.task.roomId];
        if (isLucy) staff.carryingDrink = true;
        spawnSparkles(WP.BAR.x, WP.BAR.y - 34, 0xfbbf24, 7);
        if (rm && ['drink_first', 'drink'].includes(rm.state)) {
          staff.task.step = 'to_room';
          staff.path = buildPath('BAR', rm.id, rm);
        } else {
          staff.task = null;
        }
      } else if (staff.pendingRoomId !== undefined) {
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
      staff.zone = 'BAR';
      staff.task.step = 'bar_prep';
      staff.busyKind = 'bar_prep';
      staff.busyColor = 0xfacc15;
      staff.busyMax = Math.max(0.28, 0.48 / (game.feverTimer > 0 ? 1.4 : 1));
      staff.busyTimer = staff.busyMax;
    } else {
      staff.zone = room.id;
      if (isLucy && (room.state === 'drink_first' || room.state === 'drink')) staff.carryingDrink = false;
      staff.pendingRoomId = room.id;
      staff.busyKind = 'room_work';
      staff.busyColor = room.state === 'dirty' ? 0x34d399 : room.state === 'trouble' ? 0xc084fc : 0xf59e0b;
      staff.busyMax = Math.max(0.32, (isLucy ? 0.52 : 0.62) / (game.feverTimer > 0 ? 1.4 : 1));
      staff.busyTimer = staff.busyMax;
      staff.task = null;
    }
  }
}

// NEW ROLE 1: Sales Promoter (영업진 MD) — Recruits & VIP-Escorts guests with Cyan Pie Loader!
function updateSalesTeam(dt) {
  game.salesTeam.forEach((s) => {
    animateChar(s.node, false, 0, game.animTime, false, false);
    const speedMult = game.feverTimer > 0 ? 1.4 : 1;
    s.cycleTimer -= dt * speedMult;
    const ratio = 1 - Math.max(0, s.cycleTimer / s.cycleMax);
    drawActionPie(s.node.workRing, ratio, 0x38bdf8, 18);

    if (s.cycleTimer <= 0) {
      s.cycleTimer = s.cycleMax;
      const emptyRoom = game.rooms.find((r) => r.unlocked && r.state === 'empty');
      if (emptyRoom && game.waiting.length > 0) {
        const vipFirst = game.waiting.find((g) => g.type.isVip) || game.waiting[0];
        seatMaleGuestInRoom(vipFirst.uid, emptyRoom.id, true, 35);
        spawnSparkles(s.x, s.y - 36, 0x38bdf8, 10);
      } else if (game.waiting.length < WAIT_SLOTS.length) {
        const spawned = spawnMaleGuest(Math.random() < 0.45);
        if (spawned) {
          spawnSparkles(s.x, s.y - 36, 0x38bdf8, 8);
          spawnEmote(s.x, s.y - 44, '★', '#7dd3fc', 20);
        }
      }
    }
  });
}

// NEW ROLE 2: Madam (마담) — Auto-Choice & Auto-Rechoice Manager with Hot-Pink Pie Loader!
function updateMadams(dt) {
  const spd = 320 * (game.feverTimer > 0 ? 1.5 : 1);
  game.madams.forEach((m) => {
    if (m.busyTimer > 0) {
      m.busyTimer -= dt;
      const ratio = 1 - Math.max(0, m.busyTimer / m.busyMax);
      drawActionPie(m.node.workRing, ratio, 0xec4899, 19);
      animateChar(m.node, false, m.walkPhase, game.animTime, false, false);
      if (m.busyTimer <= 0) {
        drawActionPie(m.node.workRing, 0);
        const rm = game.rooms[m.task.roomId];
        if (rm) {
          let acted = false;
          if (rm.state === 'need_choice') acted = startRoomChoice(rm, false);
          else if (rm.guest && rm.assignedGirls.length < rm.neededGirls && rm.choiceGirls.length === 0) {
            acted = triggerRechoiceForRoom(rm, null);
          }
          if (acted) {
            game.cash += 30; game.totalEarned += 30;
            spawnSparkles(rm.tablePos.x, rm.tablePos.y - 22, 0xec4899, 14);
            spawnNumPop(rm.tablePos.x, rm.tablePos.y - 48, '+30', '#f9a8d4', 22);
          }
        }
        m.task = null;
      }
      return;
    }

    if (!m.task) {
      const hasFree = getAvailableGirls(true).length > 0;
      if (hasFree) {
        const taken = new Set(game.madams.filter((o) => o.task).map((o) => o.task.roomId));
        // Priority 1: 1/2 partial room needing Re-Choice; Priority 2: need_choice room!
        const partial = game.rooms.find((r) =>
          r.unlocked && r.guest && !taken.has(r.id) &&
          r.state !== 'drink_first' && r.state !== 'need_choice' && r.state !== 'choosing' &&
          r.assignedGirls.length < r.neededGirls && r.choiceGirls.length === 0
        );
        const choiceRm = game.rooms.find((r) => r.unlocked && r.state === 'need_choice' && r.maleNodes.length > 0 && !taken.has(r.id));
        const target = partial || choiceRm;
        if (target) {
          m.task = { roomId: target.id };
          m.path = buildPath(m.zone, target.id, target, target.servePos);
        }
      }
      if (!m.task) {
        if (m.zone !== 'HALL' && m.path.length === 0) m.path = buildPath(m.zone, 'HALL', null, m.homeSlot);
        const done = followPath(m, spd * 0.8, dt);
        if (done) m.zone = 'HALL';
        animateChar(m.node, !done, m.walkPhase, game.animTime, false, false);
        return;
      }
    }

    const rm = game.rooms[m.task.roomId];
    const stillValid = rm && rm.guest && (rm.state === 'need_choice' || (rm.assignedGirls.length < rm.neededGirls && rm.choiceGirls.length === 0));
    if (!stillValid) { m.task = null; m.path = []; return; }

    const arrived = followPath(m, spd, dt);
    animateChar(m.node, !arrived, m.walkPhase, game.animTime, false, false);
    if (arrived) {
      m.zone = rm.id;
      m.busyMax = 0.62;
      m.busyTimer = m.busyMax;
    }
  });
}

// =========================================================================
// 11. VISUALS, ROOM ROLE PIES, CLICK-MAGNET BUBBLES & MAIN TICK
// =========================================================================
function drawDashedLine(g, x1, y1, x2, y2, col, offset) {
  const dist = Math.hypot(x2 - x1, y2 - y1);
  if (dist < 4) return;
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
  let firstExitingGirl = null;
  for (let i = 0; i < game.girls.length; i++) {
    if (game.girls[i].state === 'exiting_free') { firstExitingGirl = game.girls[i]; break; }
  }
  let alertF1 = false, alertF2 = false;
  if (game.linkGfx._hadLink) {
    game.linkGfx.clear();
    game.linkGfx._hadLink = false;
  }

  // Ambient Club Spotlight Beams when Lighting facility is installed OR Fever active!
  const showBeams = game.feverTimer > 0 || game.facilities.lighting > 0;
  game.beamL.visible = showBeams; game.beamR.visible = showBeams;
  if (showBeams) {
    const beamAlpha = game.feverTimer > 0 ? 1.0 : 0.35 + game.facilities.lighting * 0.16;
    game.beamL.alpha = beamAlpha; game.beamR.alpha = beamAlpha;
    game.beamL.rotation = -0.35 + Math.sin(game.animTime * (game.feverTimer > 0 ? 2.8 : 1.4)) * 0.42;
    game.beamR.rotation = 0.35 - Math.sin(game.animTime * (game.feverTimer > 0 ? 3.1 : 1.6)) * 0.42;
  }

  const visTop = game.camY - 90;
  const visBot = game.camY + VIEW_H + 90;
  const isFever = game.feverTimer > 0;

  game.rooms.forEach((r) => {
    const onScreen = (r.rect.y + r.rect.h >= visTop) && (r.rect.y <= visBot);

    if (!r.unlocked) {
      r.glow.visible = false;
      r.tv.c.visible = false;
      r.rolePie.visible = false;
      const canBuy = game.mode === 'playing' && game.cash >= r.lockCost;
      if (canBuy && r.floor === 2 && r.rect.y > game.camY + VIEW_H - 80) alertF2 = true;
      const lo = r.lockOverlay;
      if (!onScreen) {
        lo.c.visible = false;
        return;
      }
      lo.c.visible = true;
      lo.sunburst.visible = canBuy; lo.hand.visible = canBuy;
      if (lo.lastCanBuy !== canBuy) {
        lo.lastCanBuy = canBuy;
        lo.priceTxt.style.fill = canBuy ? '#4ade80' : '#fde68a';
        if (!canBuy) { lo.lockWrap.rotation = 0; lo.lockWrap.scale.set(1); }
      }
      if (canBuy) {
        lo.sunburst.rotation += dt * 1.4;
        lo.lockWrap.rotation = Math.sin(game.animTime * 11) * 0.14;
        lo.lockWrap.scale.set(1.06 + Math.sin(game.animTime * 7) * 0.06);
        const tap = Math.abs(Math.sin(game.animTime * 6.5));
        lo.hand.y = r.rect.y + r.rect.h / 2 + 34 - tap * 14;
      }
      return;
    }

    const occupied = Boolean(r.guest);
    const isPartialNeed = occupied && r.state !== 'drink_first' && r.state !== 'need_choice' && r.state !== 'choosing' &&
                          r.assignedGirls.length < r.neededGirls && r.choiceGirls.length === 0;

    // Active Interactive Bubble mode (evaluated before culling so offscreen 1F/2F alerts stay exact!)
    let bMode = null;
    if (r.state === 'trouble') bMode = { tex: 'icon_trouble', sun: 'sunburstRed', ring: 0xef4444, badge: null, segs: false };
    else if (r.state === 'champagne_rush') bMode = { tex: 'prop_champagne', sun: 'sunburstGold', ring: 0xf59e0b, badge: String(5 - r.champagneTaps), segs: true };
    else if (r.state === 'bill_seal') bMode = { tex: 'icon_seal', sun: 'sunburstGold', ring: 0x10b981, badge: null, segs: false };
    else if (r.state === 'drink_first' && r.maleNodes.length > 0) bMode = { tex: 'icon_whiskey', sun: 'sunburstGold', ring: 0xf59e0b, badge: null, segs: false, hideHand: true, scale: 0.76 };
    else if (r.state === 'need_choice' && r.maleNodes.length > 0 && hasFreeGirl) bMode = { tex: 'icon_choice', sun: 'sunburstPink', ring: 0xec4899, badge: `0/${r.neededGirls}`, segs: false };
    else if (isPartialNeed && hasFreeGirl) bMode = { tex: 'icon_choice', sun: 'sunburstPink', ring: 0xec4899, badge: `${r.assignedGirls.length}/${r.neededGirls}`, segs: false, isRechoice: true };

    if (bMode && !bMode.hideHand) {
      if (r.floor === 1 && r.rect.y + r.rect.h < game.camY + 80) alertF1 = true;
      if (r.floor === 2 && r.rect.y > game.camY + VIEW_H - 80) alertF2 = true;
    }

    // Cull offscreen rooms completely from GPU draw & animation math!
    r.glow.visible = onScreen;
    r.tv.c.visible = onScreen;
    if (!onScreen) {
      r.emptySeatRing.visible = false;
      r.playBar.visible = false;
      r.rolePie.visible = false;
      r.bubble.c.visible = false;
      return;
    }

    // TV Karaoke Equalizer (12Hz throttled & dirty-cached!)
    drawStraightTV(r.tv, occupied && r.assignedGirls.length > 0, game.facilities.karaoke, isFever, game.animTime, r.id);

    // Subtle speaker bass thump when playing & speakers installed!
    if (r.speakerProp.visible) {
      const thump = (occupied && r.assignedGirls.length > 0) ? 1 + Math.abs(Math.sin(game.animTime * 11 + r.id)) * 0.07 : 1;
      r.speakerProp.scale.set(0.31 * thump);
    }

    const sofaBoost = (game.facilities.sofa - 1) * 0.07;
    if (r.state === 'trouble') { r.glow.tint = 0xff2244; r.glow.alpha = 0.48 + Math.sin(game.animTime * 16) * 0.24; }
    else if (occupied) { r.glow.tint = 0xffffff; r.glow.alpha = Math.min(0.65, (isFever ? 0.54 : 0.30 + sofaBoost) + Math.sin(game.animTime * 5 + r.id) * 0.09); }
    else { r.glow.tint = 0xffffff; r.glow.alpha = 0.14 + sofaBoost * 0.5; }

    r.maleNodes.forEach((n, idx) => {
      const gr = Math.sin(game.animTime * (isFever ? 9 : 5.5) + r.id * 2 + idx);
      n.sprite.scale.set(n.facing * n.baseScale * (1 + gr * 0.024), n.baseScale * (1 - gr * 0.024));
      n.sprite.rotation = r.state === 'trouble' ? Math.sin(game.animTime * 22) * 0.12 : gr * 0.03;
      n.sprite.y = -Math.abs(gr) * 2;
    });

    const noteProb = (isFever ? 0.035 : 0.014) + game.facilities.speaker * 0.006;
    if (occupied && r.assignedGirls.length > 0 && Math.random() < noteProb) {
      const syms = r.state === 'trouble' ? ['!', '⚡'] : (game.facilities.karaoke > 0 ? ['♪', '♫', '♥', '✦'] : ['♥', '✦']);
      const cols = r.state === 'trouble' ? ['#f87171', '#fbbf24'] : ['#fde68a', '#f472b6', '#7dd3fc', '#c084fc'];
      const k = Math.floor(Math.random() * syms.length);
      spawnEmote(r.tablePos.x, r.tablePos.y - 26, syms[k], cols[k % cols.length]);
    }
    if (r.tableDrink.visible && Math.random() < 0.035) spawnIceMist(r.tablePos.x, r.tablePos.y - 10);

    // Sprite-based empty seat indicator (zero Graphics.clear!)
    if (isPartialNeed) {
      const es = r.girlSeats[r.assignedGirls.length];
      r.emptySeatRing.visible = true;
      r.emptySeatRing.x = es.x;
      r.emptySeatRing.y = es.y - 34;
      r.emptySeatRing.alpha = 0.55 + Math.sin(game.animTime * 8) * 0.35;
      if (firstExitingGirl) {
        drawDashedLine(game.linkGfx, firstExitingGirl.x, firstExitingGirl.y - 30, r.bubblePos.x, r.bubblePos.y, 0xf472b6, game.animTime * 48);
        game.linkGfx._hadLink = true;
      }
    } else {
      r.emptySeatRing.visible = false;
    }

    // Sprite-based play console bar (zero Graphics.clear!)
    if (r.state === 'playing' && r.maxTimer > 0) {
      r.playBar.visible = true;
      const pct = Math.max(0, Math.min(1, 1 - r.timer / r.maxTimer));
      r.playBar.fill.width = Math.max(1, 66 * pct);
      r.playBar.fill.tint = isFever ? 0xfbbf24 : 0x38bdf8;
    } else {
      r.playBar.visible = false;
    }

    // Room Circular Pie Gauge (quantized dirty-cached!)
    if (r.state === 'choosing' && r.choiceMaxTimer > 0) {
      const ratio = 1 - Math.max(0, r.choiceTimer / r.choiceMaxTimer);
      r.rolePie.x = r.tablePos.x;
      r.rolePie.y = r.tv.y + 52;
      drawActionPie(r.rolePie, Math.max(0.08, ratio), 0xf472b6, 19);
    } else if (r.state === 'playing' && r.maxTimer > 0 && !bMode) {
      const ratio = 1 - Math.max(0, r.timer / r.maxTimer);
      r.rolePie.x = r.tablePos.x + (r.id % 2 === 0 ? 44 : -44);
      r.rolePie.y = r.tablePos.y - 34;
      drawActionPie(r.rolePie, ratio, isFever ? 0xfacc15 : 0x38bdf8, 17);
    } else if (r.rolePie.visible) {
      drawActionPie(r.rolePie, 0);
    }

    const b = r.bubble;
    if (!bMode) {
      b.c.visible = false; b.pop = 0; b.punch = 0;
    } else {
      b.c.visible = true;

      b.pop = Math.min(1, b.pop + dt * 7);
      b.punch = Math.max(0, b.punch - dt * 5);
      const hb = 1 + Math.sin(game.animTime * 8.5 + r.id) * 0.075;
      const bob = Math.sin(game.animTime * 5.5 + r.id) * 5;
      const sx = r.state === 'trouble' ? Math.sin(game.animTime * 28) * 4.5 : 0;

      b.c.x = r.bubblePos.x + sx; b.c.y = r.bubblePos.y + bob;
      b.c.scale.set(b.pop * hb * (1 + b.punch * 0.34) * (bMode.scale || 1));

      if (b.sunburst.texture !== textures[bMode.sun]) b.sunburst.texture = textures[bMode.sun];
      b.sunburst.rotation += dt * 1.9;

      // Sprite-based radar ripple (zero Graphics.clear!)
      if (!bMode.hideHand) {
        const rt = (game.animTime * 1.35 + r.id * 0.3) % 1;
        b.radar.visible = true;
        b.radar.tint = bMode.ring;
        b.radar.alpha = (1 - rt) * 0.9;
        b.radar.scale.set((36 + rt * 34) / 40);
      } else {
        b.radar.visible = false;
      }

      // Draw static white speech bubble body ONLY when ring color changes!
      if (b.lastRing !== bMode.ring) {
        b.lastRing = bMode.ring;
        b.body.clear();
        b.body.beginFill(0x000000, 0.38); b.body.drawCircle(0, 5, 38); b.body.endFill();
        b.body.beginFill(0xfffbeb, 0.99); b.body.lineStyle(3.5, bMode.ring, 1);
        b.body.drawCircle(0, -2, 37);
        b.body.moveTo(-10, 33); b.body.lineTo(0, 47); b.body.lineTo(10, 33);
        b.body.endFill();
      }

      if (b.icon.texture !== textures[bMode.tex]) b.icon.texture = textures[bMode.tex];

      // Redraw progress arc ONLY when quantized step or tap count changes!
      let arcKey = '';
      if (bMode.segs) {
        arcKey = `seg|${r.champagneTaps}`;
      } else if ((r.state === 'bill_seal' || r.state === 'trouble') && r.maxEventTimer > 0) {
        const ratio = Math.max(0, Math.min(1, r.eventTimer / r.maxEventTimer));
        const step = Math.round(ratio * 32);
        arcKey = `tm|${step}|${ratio < 0.3 ? 1 : 0}|${bMode.ring}`;
      }
      if (b.lastArcKey !== arcKey) {
        b.lastArcKey = arcKey;
        b.arc.clear();
        if (bMode.segs) {
          for (let s = 0; s < 5; s++) {
            const a0 = -Math.PI / 2 + (s * Math.PI * 2) / 5 + 0.08;
            const a1 = -Math.PI / 2 + ((s + 1) * Math.PI * 2) / 5 - 0.08;
            const filled = s < r.champagneTaps;
            b.arc.lineStyle(6, filled ? 0xfbbf24 : 0x1e293b, filled ? 1 : 0.55);
            b.arc.arc(0, -2, 42, a0, a1);
          }
        } else if (arcKey) {
          const ratio = Math.max(0, Math.min(1, r.eventTimer / r.maxEventTimer));
          b.arc.lineStyle(5, ratio < 0.3 ? 0xef4444 : bMode.ring, 1);
          b.arc.arc(0, -2, 42, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ratio);
        }
      }

      // Redraw badge pill ONLY when badge text/color changes!
      if (bMode.badge) {
        b.numBadge.visible = true;
        const badgeKey = `${bMode.badge}|${bMode.isRechoice ? 1 : 0}`;
        if (b.lastBadgeKey !== badgeKey) {
          b.lastBadgeKey = badgeKey;
          b.nbTxt.text = bMode.badge;
          const bw = bMode.badge.length > 1 ? 38 : 28;
          b.nbBg.clear();
          b.nbBg.beginFill(bMode.isRechoice ? 0xec4899 : 0xf43f5e);
          b.nbBg.lineStyle(2.2, 0xfef08a);
          b.nbBg.drawRoundedRect(-bw / 2, -13, bw, 26, 13);
          b.nbBg.endFill();
        }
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

  syncFloorAlerts(alertF1, alertF2);
}

function updateTick(deltaFrames) {
  // Allow up to 0.10s per frame so transient mobile dips NEVER turn gameplay into slow-motion!
  const dt = Math.min(0.1, deltaFrames / 60);
  game.animTime += dt;

  game.camY += (game.targetCamY - game.camY) * Math.min(1, dt * 11);
  layers.world.y = -game.camY;

  const barVis = game.camY < 340;
  game.barGlow.visible = barVis;
  if (barVis) game.barGlow.alpha = 0.36 + Math.sin(game.animTime * 3.2) * 0.1;
  if (game.doorFlareAlpha > 0) {
    game.doorFlareAlpha = Math.max(0, game.doorFlareAlpha - dt * 1.4);
    game.doorFlare.alpha = game.doorFlareAlpha * 0.85;
    if (game.doorFlareAlpha <= 0) game.doorFlare.visible = false;
  }

  if (game.mode !== 'playing') {
    animateChar(game.lucy.node, false, 0, game.animTime, true, false);
    game.waiters.forEach((w) => animateChar(w.node, false, 0, game.animTime, false, false));
    game.girls.forEach((g) => animateChar(g.node, false, 0, game.animTime, false, false));
    game.salesTeam.forEach((s) => animateChar(s.node, false, 0, game.animTime, false, false));
    game.madams.forEach((m) => animateChar(m.node, false, 0, game.animTime, false, false));
    return;
  }

  game.elapsed += dt;
  if (game.elapsed >= GAME_DURATION) { finishGame(); return; }

  if (game.feverTimer > 0) {
    game.feverTimer = Math.max(0, game.feverTimer - dt);
    game.feverGauge = (game.feverTimer / 15) * 100;
  }

  if (game.shakeTime > 0) {
    game.shakeTime -= dt;
    const mag = game.shakePower * (game.shakeTime / 0.25);
    layers.world.x = (Math.random() - 0.5) * mag * 2;
    layers.world.y = -game.camY + (Math.random() - 0.5) * mag * 2;
  } else {
    layers.world.x = 0;
  }

  // Spawn Male Guests proportionally to open rooms + Valet bonus
  game.spawnTimer -= dt;
  if (game.spawnTimer <= 0) {
    spawnMaleGuest(false);
    const openCnt = game.upgrades.openRooms;
    const valetSpeed = Math.max(0.45, 1 - game.facilities.valet * 0.22);
    game.spawnTimer = (Math.max(1.4, 4.4 - openCnt * 0.4) * valetSpeed) + Math.random() * 0.7;
  }

  // Waiting line + Reception Check-in Pie Loader on front guest when a room is open!
  game.autoSeatTimer -= dt;
  const openEmptyRoom = game.rooms.find((r) => r.unlocked && r.state === 'empty');
  for (let i = game.waiting.length - 1; i >= 0; i--) {
    const g = game.waiting[i];
    const arrived = followPath(g, 225, dt);
    animateChar(g.node, !arrived, g.walkPhase, game.animTime, false, false);
    g.waitAge += dt;
    if (openEmptyRoom && i === 0 && !g.type.isVip && arrived) {
      drawActionPie(g.node.workRing, Math.min(0.95, g.waitAge / 0.6), 0xfbbf24, 16);
    } else if (g.node.workRing.visible) {
      drawActionPie(g.node.workRing, 0);
    }
  }
  if (game.autoSeatTimer <= 0 && game.waiting.length > 0 && openEmptyRoom) {
    const cand = game.waiting.find((g) => (!g.type.isVip && g.waitAge > 0.5) || (g.type.isVip && g.waitAge > 6.5));
    if (cand) { seatMaleGuestInRoom(cand.uid, openEmptyRoom.id, false); game.autoSeatTimer = 0.55; }
  }

  // Walking male guests into rooms
  for (let i = game.walkingGuests.length - 1; i >= 0; i--) {
    const wg = game.walkingGuests[i];
    const done = followPath(wg, 330, dt);
    animateChar(wg.node, !done, wg.walkPhase, game.animTime, false, false);
    if (done) {
      destroyDisplayTree(wg.node.root);
      game.walkingGuests.splice(i, 1);
      const rm = game.rooms[wg.roomId];
      if (rm && rm.guest) mountMaleSeatedPoses(rm);
    }
  }

  // Room State Machine
  game.rooms.forEach((r) => {
    if (!r.unlocked) return;

    if (r.state === 'need_choice') {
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
    } else if (r.state === 'champagne_rush' || r.state === 'bill_seal' || r.state === 'trouble') {
      r.eventTimer -= dt;
      if (r.eventTimer <= 0) r.state = 'bill_auto';
    }
  });

  updateGirls(dt);
  updateStaff(game.lucy, true, dt);
  game.waiters.forEach((w) => updateStaff(w, false, dt));
  updateSalesTeam(dt);
  updateMadams(dt);
  updateRoomsVisuals(dt);

  // Update Pooled VFX (zero GPU texture leaks!)
  for (let i = game.vfxList.length - 1; i >= 0; i--) {
    const v = game.vfxList[i]; v.life -= dt;
    const t = Math.max(0, v.life / v.maxLife);
    if (v.ripple) { v.sprite.scale.set(v.baseScale * (1 + (1 - t) * (v.maxScale || 2.5))); v.sprite.alpha = t * 0.9; }
    else if (v.mist) { v.sprite.x += v.vx * dt; v.sprite.y += v.vy * dt; v.sprite.scale.set(v.baseScale * (1.3 - t * 0.5)); v.sprite.alpha = t * 0.36; }
    else { v.sprite.x += v.vx * dt; v.sprite.y += v.vy * dt; v.vy += 200 * dt; v.sprite.rotation += v.vr * dt; v.sprite.alpha = t; v.sprite.scale.set(v.baseScale * (0.45 + t * 0.55)); }
    if (v.life <= 0) { releaseSprite(v.sprite); game.vfxList.splice(i, 1); }
  }
  for (let i = game.coins.length - 1; i >= 0; i--) {
    const cn = game.coins[i]; cn.t += dt / cn.dur; if (cn.t < 0) continue;
    const p = Math.min(1, cn.t), inv = 1 - p;
    cn.sprite.x = inv * inv * cn.sx + 2 * inv * p * cn.cx + p * p * cn.tx;
    cn.sprite.y = inv * inv * cn.sy + 2 * inv * p * cn.cy + p * p * cn.ty;
    cn.sprite.scale.set(0.27 * (1 - p * 0.3)); cn.sprite.rotation += dt * 10;
    if (p >= 1) { releaseSprite(cn.sprite); game.coins.splice(i, 1); }
  }
  for (let i = game.floats.length - 1; i >= 0; i--) {
    const f = game.floats[i]; f.life -= dt; f.sprite.y += f.vy * dt; f.vy *= 0.95;
    if (f.sway !== undefined) f.sprite.x += Math.sin(game.animTime * 6 + f.sway) * 0.5;
    f.sprite.alpha = Math.min(1, (f.life / f.maxLife) * 1.6);
    if (f.life <= 0) {
      if (f.isOwnedText) destroyDisplayTree(f.sprite);
      else releaseSprite(f.sprite);
      game.floats.splice(i, 1);
    }
  }
  for (let i = game.stamps.length - 1; i >= 0; i--) {
    const st = game.stamps[i]; st.life -= dt;
    const el = st.maxLife - st.life;
    st.sp.scale.set(el < 0.13 ? 2.4 - (el / 0.13) * 1.4 : 1.0);
    st.sp.alpha = Math.min(1, st.life * 2.5);
    if (st.life <= 0) { releaseSprite(st.sp); game.stamps.splice(i, 1); }
  }

  // Throttle HUD DOM updates to ~8Hz instead of 60Hz (cashouts & clicks sync immediately!)
  game.hudTimer += dt;
  if (game.hudTimer >= 0.12) {
    game.hudTimer = 0;
    syncHudDom(false);
  }
}

// =========================================================================
// 12. STAGE TAP ACTIONS
// =========================================================================
function handleWorldTap(wx, wy) {
  if (game.mode !== 'playing') return;
  AudioEngine.init();
  spawnShockwave(wx, wy, 0xfbbf24, 1.7);

  for (const g of game.girls) {
    if (g.state === 'exiting_free' && Math.hypot(wx - g.x, wy - (g.y - 45)) <= 56) {
      const partialRoom = game.rooms.find((r) => r.unlocked && r.guest && r.assignedGirls.length < r.neededGirls && r.choiceGirls.length === 0);
      if (partialRoom) { triggerRechoiceForRoom(partialRoom, g); return; }
    }
  }

  for (const r of game.rooms) {
    if (r.unlocked && r.bubble.c.visible && Math.hypot(wx - r.bubble.c.x, wy - r.bubble.c.y) <= 62) {
      handleRoomTapAction(r);
      return;
    }
  }

  for (const g of game.waiting) {
    if (Math.hypot(wx - g.x, wy - (g.y - 44)) <= 56) {
      const empty = game.rooms.find((r) => r.unlocked && r.state === 'empty');
      if (empty) seatMaleGuestInRoom(g.uid, empty.id, g.type.isVip);
      return;
    }
  }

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
    syncHudDom(false);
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
  if (r.guest && r.assignedGirls.length < r.neededGirls && r.choiceGirls.length === 0) {
    r.bubble.punch = 1.0;
    triggerRechoiceForRoom(r, null);
  }
}

function tryUnlockRoom(room) {
  if (room.unlocked) return false;
  if (game.cash < room.lockCost) { AudioEngine.play('alert'); triggerShake(4, 0.14); return false; }
  game.cash -= room.lockCost;
  room.unlocked = true;
  room.lv = 1;
  room.lockOverlay.c.visible = false;
  game.upgrades.openRooms = game.rooms.filter((r) => r.unlocked).length;
  syncFacilityVisuals();
  addFever(20);
  AudioEngine.play('upgrade'); triggerShake(9, 0.3);
  const cx = room.rect.x + room.rect.w / 2, cy = room.rect.y + room.rect.h / 2;
  spawnShockwave(cx, cy, 0xfbbf24, 5.0);
  spawnSparkles(cx, cy, 0xfbbf24, 26); spawnSparkles(cx, cy, room.glowColor, 18);
  if (room.floor === 2) setFloor(2);
  syncHudDom(true);
  return true;
}

function tryUpgradeRoom(room) {
  if (!room.unlocked) return tryUnlockRoom(room);
  if (room.lv >= 3) return false;
  const cost = room.lv === 1 ? 120 + room.id * 35 : 240 + room.id * 55;
  if (game.cash < cost) { AudioEngine.play('alert'); triggerShake(4, 0.14); return false; }
  game.cash -= cost;
  room.lv += 1;
  syncFacilityVisuals();
  AudioEngine.play('upgrade'); triggerShake(6, 0.22);
  const cx = room.rect.x + room.rect.w / 2, cy = room.rect.y + room.rect.h / 2;
  spawnShockwave(cx, cy, 0xfde047, 4.2);
  spawnSparkles(cx, cy, 0xfde047, 22);
  spawnNumPop(cx, cy - 30, `Lv.${room.lv} ★`, '#fef08a', 26);
  syncHudDom(true);
  return true;
}

function setFloor(floorNum) {
  game.targetCamY = floorNum === 2 ? MAX_CAM_Y : 0;
  const h = getHudRefs();
  const isF2 = floorNum === 2;
  hudCache.isF2 = isF2;
  h.floor1.classList.toggle('floor-active', !isF2);
  h.floor2.classList.toggle('floor-active', isF2);
}

// =========================================================================
// 13. TABBED INSTALL & UPGRADE CATALOG & DRAWER ENGINE (Reference 4!)
// =========================================================================
const drawerState = {
  open: false,
  tab: 'facility', // facility | staff | rooms
  selectedId: 'karaoke',
  firstInstallDone: false,
  lastSig: ''
};

function getCatalogForTab(tab) {
  if (tab === 'facility') {
    const f = game.facilities;
    return [
      {
        id: 'karaoke', name: '노래방 기기', short: '노래방', icon: './assets/prop_karaoke.webp',
        lv: f.karaoke, max: 3, costs: [45, 110, 210],
        desc: '모든 오픈 룸에 3D 노래방 기기와 TV 이퀄라이저를 설치합니다.',
        effect: f.karaoke === 0 ? 'TV 점등 · 수익 +20% · 속도 +18%' : `다음: 수익 +${(f.karaoke + 1) * 20}% · 속도 +${(f.karaoke + 1) * 18}%`,
        buy: () => {
          f.karaoke += 1; syncFacilityVisuals();
          game.rooms.filter((r) => r.unlocked).forEach((r) => {
            spawnShockwave(r.karaokePos.x, r.karaokePos.y - 18, 0x38bdf8, 3.2);
            spawnSparkles(r.karaokePos.x, r.karaokePos.y - 18, 0xfbbf24, 16);
          });
        }
      },
      {
        id: 'lighting', name: '클럽 조명', short: '조명', icon: './assets/prop_lighting.webp',
        lv: f.lighting, max: 3, costs: [60, 130, 240],
        desc: '중앙 아치에 클럽 스포트라이트를 설치해 피버와 팁을 늘립니다.',
        effect: f.lighting === 0 ? '스포트라이트 ON · 피버 +35%' : `다음: 피버 +${(f.lighting + 1) * 35}% · 팁 +${(f.lighting + 1) * 12}%`,
        buy: () => {
          f.lighting += 1; syncFacilityVisuals();
          spawnShockwave(360, 342, 0xf472b6, 4.4); spawnSparkles(360, 342, 0xfbbf24, 22);
        }
      },
      {
        id: 'speaker', name: '하이엔드 음향', short: '스피커', icon: './assets/prop_speaker.webp',
        lv: f.speaker, max: 3, costs: [70, 150, 260],
        desc: '모든 룸에 골드 스피커를 배치해 재초이스 보너스를 높입니다.',
        effect: f.speaker === 0 ? '룸 스피커 배치 · 재초이스 +25%' : `다음: 재초이스 보너스 +${(f.speaker + 1) * 25}%`,
        buy: () => {
          f.speaker += 1; syncFacilityVisuals();
          game.rooms.filter((r) => r.unlocked).forEach((r) => spawnSparkles(r.speakerPos.x, r.speakerPos.y - 14, 0x38bdf8, 12));
        }
      },
      {
        id: 'valet', name: 'VIP 발렛존', short: '발렛존', icon: './assets/prop_valet.webp',
        lv: f.valet, max: 3, costs: [85, 170, 290],
        desc: '로비 입구에 발렛 포디움을 설치해 VIP 손님을 빠르게 모십니다.',
        effect: f.valet === 0 ? '발렛존 설치 · 입장 +22% · VIP UP' : `다음: 입장 속도 +${(f.valet + 1) * 22}% · VIP 확률 UP`,
        buy: () => {
          f.valet += 1; syncFacilityVisuals();
          spawnShockwave(204, 150, 0xfbbf24, 3.6); spawnSparkles(204, 150, 0xfbbf24, 18);
        }
      },
      {
        id: 'liquor', name: '프리미엄 주류', short: '양주바', icon: './assets/prop_champagne.webp',
        lv: f.liquor, max: 4, costs: [0, 90, 190, 320],
        desc: '위스키에서 샴페인 타워로 진화해 주대 매출과 속도를 올립니다.',
        effect: `다음: 주대 +${f.liquor * 28}% · 이동속도 +${f.liquor * 14}%`,
        buy: () => {
          f.liquor += 1; syncFacilityVisuals();
          spawnShockwave(WP.BAR.x, WP.BAR.y - 20, 0xfbbf24, 3.8); spawnSparkles(WP.BAR.x, WP.BAR.y - 24, 0xfbbf24, 24);
        }
      },
      {
        id: 'sofa', name: 'VIP 소파·테이블', short: 'VIP소파', icon: './assets/prop_sofa.webp',
        lv: f.sofa, max: 3, costs: [0, 100, 210],
        desc: '전 룸 인테리어 등급을 높여 기본 테이블 객단가를 강화합니다.',
        effect: `다음: 전 룸 기본 수익 +${f.sofa * 25}%`,
        buy: () => {
          f.sofa += 1; syncFacilityVisuals();
          game.rooms.filter((r) => r.unlocked).forEach((r) => spawnSparkles(r.tablePos.x, r.tablePos.y - 16, 0xfbbf24, 14));
        }
      }
    ];
  }

  if (tab === 'staff') {
    const u = game.upgrades;
    return [
      {
        id: 'sales', name: '영업진 (MD)', short: '영업진', icon: './assets/staff_sales.webp',
        lv: u.sales, max: 2, costs: [55, 160],
        desc: '로비 데스크에 상주해 손님을 직접 호출하고 VIP를 에스코트합니다.',
        effect: u.sales === 0 ? '로비 MD 배치 · 에스코트 +35' : 'MD 2명 체제 · 호출 속도 대폭 상승',
        unit: '명',
        buy: () => {
          const md = createSalesEntity(game.salesTeam.length);
          game.salesTeam.push(md);
          u.sales = game.salesTeam.length;
          spawnShockwave(md.x, md.y - 24, 0x38bdf8, 3.4);
          spawnSparkles(md.x, md.y - 24, 0x38bdf8, 18);
        }
      },
      {
        id: 'madam', name: '마담 (총괄)', short: '마담', icon: './assets/staff_madam.webp',
        lv: u.madams, max: 2, costs: [115, 260],
        desc: '복도를 순찰하며 초이스·1/2 재초이스를 자동 관리하고 보너스를 줍니다.',
        effect: u.madams === 0 ? '자동 초이스/재초이스 · 매칭 +30' : '2층까지 동시 총괄 마담 배치',
        unit: '명',
        buy: () => {
          const mdm = createMadamEntity(game.madams.length);
          game.madams.push(mdm);
          u.madams = game.madams.length;
          spawnShockwave(mdm.x, mdm.y - 24, 0xec4899, 3.6);
          spawnSparkles(mdm.x, mdm.y - 24, 0xec4899, 20);
        }
      },
      {
        id: 'girls', name: '아가씨 영입', short: '아가씨', icon: './assets/icon_recruit.webp',
        lv: u.girls, max: 12,
        costOverride: u.girls >= 12 ? 0 : 65 + (u.girls - 3) * 45,
        desc: '초이스 대기 아가씨를 추가해 여러 룸을 동시에 풀매칭합니다.',
        effect: `현재 ${u.girls}명 -> ${Math.min(12, u.girls + 1)}명 영입`,
        unit: '명',
        buy: () => {
          const g = createHostessEntity(game.girls.length);
          game.girls.push(g);
          u.girls = game.girls.length;
          spawnShockwave(g.x, g.y - 24, 0xf472b6, 3.0);
          spawnSparkles(g.x, g.y - 24, 0xf472b6, 16);
        }
      },
      {
        id: 'waiter', name: '웨이터 채용', short: '웨이터', icon: './assets/waiter.webp',
        lv: u.waiters, max: 4,
        costOverride: u.waiters >= 4 ? 0 : 85 + (u.waiters - 1) * 105,
        desc: '양주 선배치, 자동 정산, 테이블 정리를 동시에 처리합니다.',
        effect: `현재 ${u.waiters}명 -> ${Math.min(4, u.waiters + 1)}명 채용`,
        unit: '명',
        buy: () => {
          u.waiters += 1;
          const wNode = makeCharNode('waiter', 0.41);
          wNode.root.x = WP.BAR.x - (u.waiters - 1) * 16; wNode.root.y = WP.BAR.y; wNode.root.zIndex = wNode.root.y;
          layers.entities.addChild(wNode.root);
          game.waiters.push({
            node: wNode, x: wNode.root.x, y: wNode.root.y, zone: 'BAR',
            path: [], walkPhase: 0, busyTimer: 0, busyMax: 0.52,
            busyKind: 'serve', busyColor: 0xfacc15, pendingRoomId: undefined, task: null
          });
          spawnShockwave(WP.BAR.x, WP.BAR.y - 20, 0x38bdf8, 3.2);
        }
      }
    ];
  }

  // Tab 3: All 8 Rooms (101호 ~ 204호)
  return game.rooms.map((r) => {
    const cost = !r.unlocked ? r.lockCost : (r.lv === 1 ? 120 + r.id * 35 : r.lv === 2 ? 240 + r.id * 55 : 0);
    return {
      id: `room_${r.id}`, name: `${r.name} (${r.floor}F)`, short: r.name, icon: './assets/prop_vipdoor.webp',
      lv: r.lv, max: 3, costOverride: cost,
      desc: !r.unlocked
        ? `${r.floor}층 신규 VIP 룸을 오픈해 동시 손님 수용량을 늘립니다.`
        : `${r.name} 인테리어를 강화해 테이블 수익 배율을 높입니다.`,
      effect: !r.unlocked
        ? `신규 룸 오픈 · 기본 배율 x${r.mult.toFixed(2)}`
        : `다음: ${r.name} 수익 +25% (Lv.${Math.min(3, r.lv + 1)} ★)`,
      buy: () => { tryUpgradeRoom(r); },
      isRoom: true,
      roomObj: r
    };
  });
}

function getItemCost(item) {
  if (item.lv >= item.max) return 0;
  if (item.costOverride !== undefined) return item.costOverride;
  return item.costs[item.lv] || 0;
}

const FAC_COSTS = {
  karaoke: [45, 110, 210],
  lighting: [60, 130, 240],
  speaker: [70, 150, 260],
  valet: [85, 170, 290],
  liquor: [0, 90, 190, 320],
  sofa: [0, 100, 210]
};
const STAFF_COSTS = { sales: [55, 160], madams: [115, 260] };

// Zero-allocation affordability check (replaces 1,080+/sec catalog object allocations!)
function tabHasAffordable(tab) {
  if (!game || game.mode !== 'playing') return false;
  const cash = game.cash;
  if (tab === 'facility') {
    const f = game.facilities;
    return (f.karaoke < 3 && cash >= FAC_COSTS.karaoke[f.karaoke])
        || (f.lighting < 3 && cash >= FAC_COSTS.lighting[f.lighting])
        || (f.speaker < 3 && cash >= FAC_COSTS.speaker[f.speaker])
        || (f.valet < 3 && cash >= FAC_COSTS.valet[f.valet])
        || (f.liquor < 4 && cash >= FAC_COSTS.liquor[f.liquor])
        || (f.sofa < 3 && cash >= FAC_COSTS.sofa[f.sofa]);
  }
  if (tab === 'staff') {
    const u = game.upgrades;
    return (u.sales < 2 && cash >= STAFF_COSTS.sales[u.sales])
        || (u.madams < 2 && cash >= STAFF_COSTS.madams[u.madams])
        || (u.girls < 12 && cash >= 65 + (u.girls - 3) * 45)
        || (u.waiters < 4 && cash >= 85 + (u.waiters - 1) * 105);
  }
  for (let i = 0; i < game.rooms.length; i++) {
    const r = game.rooms[i];
    if (r.lv >= 3) continue;
    const cost = !r.unlocked ? r.lockCost : (r.lv === 1 ? 120 + r.id * 35 : 240 + r.id * 55);
    if (cash >= cost) return true;
  }
  return false;
}

function getCompletionPct() {
  const f = game.facilities;
  const facNow = f.karaoke + f.lighting + f.speaker + f.valet + f.liquor + f.sofa;
  const facMax = 3 + 3 + 3 + 3 + 4 + 3; // 19
  const stNow = game.upgrades.girls + game.upgrades.waiters + game.upgrades.sales + game.upgrades.madams;
  const stMax = 12 + 4 + 2 + 2; // 20
  const rmNow = game.rooms.reduce((acc, r) => acc + r.lv, 0);
  const rmMax = 24;
  return Math.min(100, Math.round(((facNow + stNow + rmNow) / (facMax + stMax + rmMax)) * 100));
}

let drawerCloseTimer = null;

function openDrawer(tab) {
  if (!game || (game.mode !== 'playing' && game.mode !== 'tutorial')) return;
  if (drawerCloseTimer) { clearTimeout(drawerCloseTimer); drawerCloseTimer = null; }
  AudioEngine.play('tap');
  drawerState.open = true;
  drawerState.tab = tab;
  const items = getCatalogForTab(tab);
  // Auto-select first affordable uninstalled item, or first item!
  const smart = items.find((i) => i.lv === 0 && game.cash >= getItemCost(i))
             || items.find((i) => i.lv < i.max && game.cash >= getItemCost(i))
             || items[0];
  if (smart) drawerState.selectedId = smart.id;
  const drawerEl = document.getElementById('install-drawer');
  const bgEl = document.getElementById('drawer-backdrop');
  drawerEl.classList.remove('hidden', 'drawer-closing');
  bgEl.classList.remove('hidden', 'backdrop-closing');
  renderDrawer(true);
}

function closeDrawer(instant = false) {
  const drawerEl = document.getElementById('install-drawer');
  const bgEl = document.getElementById('drawer-backdrop');
  if (!drawerState.open && !instant) return;
  drawerState.open = false;
  if (drawerCloseTimer) { clearTimeout(drawerCloseTimer); drawerCloseTimer = null; }
  if (instant) {
    drawerEl.classList.add('hidden');
    drawerEl.classList.remove('drawer-closing');
    bgEl.classList.add('hidden');
    bgEl.classList.remove('backdrop-closing');
    return;
  }
  drawerEl.classList.add('drawer-closing');
  bgEl.classList.add('backdrop-closing');
  drawerCloseTimer = setTimeout(() => {
    drawerEl.classList.add('hidden');
    drawerEl.classList.remove('drawer-closing');
    bgEl.classList.add('hidden');
    bgEl.classList.remove('backdrop-closing');
    drawerCloseTimer = null;
  }, 190);
}

function renderDrawer(force = false) {
  if (!drawerState.open || !game) return;
  const items = getCatalogForTab(drawerState.tab);
  let sel = items.find((i) => i.id === drawerState.selectedId);
  if (!sel) { sel = items[0]; drawerState.selectedId = sel.id; }

  const sig = `${drawerState.tab}|${drawerState.selectedId}|${game.cash}|${getCompletionPct()}|${items.map((i) => i.lv).join(',')}`;
  if (!force && sig === drawerState.lastSig) return;
  drawerState.lastSig = sig;

  document.querySelectorAll('.drawer-tab').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === drawerState.tab);
  });

  const titles = { facility: '라운지 시설 설치', staff: '인력 채용 및 배치', rooms: 'VIP 룸 확장 (1F~2F)' };
  document.getElementById('drawer-cat-title').textContent = titles[drawerState.tab];

  const pct = getCompletionPct();
  document.getElementById('drawer-pct').textContent = `${pct}%`;
  document.getElementById('drawer-progress-fill').style.width = `${pct}%`;
  document.getElementById('drawer-stat-mult').textContent = `수익 x${getGlobalRevMult().toFixed(2)}`;
  const totalStaff = game.upgrades.girls + game.upgrades.waiters + game.upgrades.sales + game.upgrades.madams;
  document.getElementById('drawer-stat-staff').textContent = `인력 ${totalStaff}명`;
  document.getElementById('drawer-stat-rooms').textContent = `룸 ${game.upgrades.openRooms}/8`;

  // Detail Card
  const cost = getItemCost(sel);
  const isMax = sel.lv >= sel.max;
  const isUninstalled = sel.lv === 0;
  const canBuy = !isMax && game.cash >= cost && game.mode === 'playing';

  document.getElementById('detail-name').textContent = sel.name;
  const lvPill = document.getElementById('detail-lv-pill');
  lvPill.classList.toggle('lv-uninstalled', isUninstalled);
  if (isMax) lvPill.textContent = 'MAX';
  else if (isUninstalled) lvPill.textContent = sel.isRoom ? '잠김' : (drawerState.tab === 'staff' ? '미채용' : '미설치');
  else lvPill.textContent = sel.unit ? `${sel.lv}${sel.unit}` : `레벨 ${sel.lv}`;

  document.getElementById('detail-icon').src = sel.icon;
  document.getElementById('detail-desc').textContent = sel.desc;
  document.getElementById('detail-effect').textContent = isMax ? '최고 등급 달성 완료!' : sel.effect;

  const buyBtn = document.getElementById('btn-detail-buy');
  buyBtn.disabled = !canBuy;
  document.getElementById('detail-cost').textContent = isMax ? 'MAX' : String(cost);
  document.getElementById('detail-action-txt').textContent = isMax
    ? '완료'
    : isUninstalled
      ? (sel.isRoom ? '오픈' : drawerState.tab === 'staff' ? '채용' : '설치')
      : (drawerState.tab === 'staff' ? '추가' : '강화');

  document.getElementById('drawer-guide-arrow').classList.toggle('hidden', drawerState.firstInstallDone || !canBuy);

  // Square Icon Tile Grid (Reference 4: Installed vs Dark + Uninstalled!)
  const grid = document.getElementById('drawer-tile-grid');
  grid.innerHTML = '';
  items.forEach((it) => {
    const itCost = getItemCost(it);
    const itUninst = it.lv === 0;
    const itCan = it.lv < it.max && game.cash >= itCost && game.mode === 'playing';
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = `tile-item${itUninst ? ' tile-uninstalled' : ''}${it.id === sel.id ? ' tile-selected' : ''}`;

    const lvLabel = it.lv >= it.max
      ? 'MAX'
      : itUninst
        ? `${itCost}`
        : (it.unit ? `${it.lv}/${it.max}` : `Lv.${it.lv}`);

    tile.innerHTML = `
      ${itCan ? '<span class="tile-can-dot">▲</span>' : ''}
      <img src="${it.icon}" alt="" class="tile-img" />
      <span class="tile-name">${it.short || it.name.split(' ')[0]}</span>
      ${itUninst ? '<span class="tile-plus-badge">+</span>' : ''}
      <span class="tile-lv-bar">${lvLabel}</span>
    `;
    tile.addEventListener('click', () => {
      AudioEngine.play('tap');
      drawerState.selectedId = it.id;
      if (it.isRoom && it.roomObj) setFloor(it.roomObj.floor);
      renderDrawer(true);
    });
    grid.appendChild(tile);
  });
}

function buySelectedDrawerItem() {
  if (!game || game.mode !== 'playing') return;
  const items = getCatalogForTab(drawerState.tab);
  const sel = items.find((i) => i.id === drawerState.selectedId);
  if (!sel || sel.lv >= sel.max) return;
  const cost = getItemCost(sel);
  if (game.cash < cost) { AudioEngine.play('alert'); return; }

  drawerState.firstInstallDone = true;
  if (sel.isRoom) {
    sel.buy(); // Room handler deducts cash & plays VFX
  } else {
    game.cash -= cost;
    sel.buy();
    AudioEngine.play('upgrade');
    triggerShake(5.5, 0.2);
  }
  syncHudDom(true);
}

// =========================================================================
// 14. CACHED & DIRTY-CHECKED HUD SYNC (Zero 60fps DOM Thrashing!)
// =========================================================================
let HUD = null;
const hudCache = {};

function getHudRefs() {
  if (HUD) return HUD;
  HUD = {
    clock: document.getElementById('hud-clock'),
    cash: document.getElementById('hud-cash'),
    girlsFree: document.getElementById('hud-girls-free'),
    timeBar: document.getElementById('hud-time-bar'),
    floor1: document.getElementById('btn-floor-1'),
    floor2: document.getElementById('btn-floor-2'),
    alertF1: document.getElementById('alert-f1'),
    alertF2: document.getElementById('alert-f2'),
    feverFill: document.getElementById('fever-fill'),
    feverBtn: document.getElementById('btn-fever'),
    feverLbl: document.getElementById('fever-btn-label'),
    cntFacility: document.getElementById('cnt-facility'),
    cntStaff: document.getElementById('cnt-staff'),
    cntRooms: document.getElementById('cnt-rooms'),
    tabFacility: document.getElementById('dock-tab-facility'),
    dotFacility: document.getElementById('dot-facility'),
    tabStaff: document.getElementById('dock-tab-staff'),
    dotStaff: document.getElementById('dot-staff'),
    tabRooms: document.getElementById('dock-tab-rooms'),
    dotRooms: document.getElementById('dot-rooms')
  };
  return HUD;
}

function syncFloorAlerts(alertF1, alertF2) {
  const h = getHudRefs();
  if (hudCache.alertF1 !== alertF1) {
    hudCache.alertF1 = alertF1;
    h.alertF1.classList.toggle('hidden', !alertF1);
  }
  if (hudCache.alertF2 !== alertF2) {
    hudCache.alertF2 = alertF2;
    h.alertF2.classList.toggle('hidden', !alertF2);
  }
}

function syncHudDom(forceDrawer = false) {
  const h = getHudRefs();
  const mins = Math.floor((game.elapsed / GAME_DURATION) * 660);
  const hh = (18 + Math.floor(mins / 60)) % 24;
  const mm = Math.floor((mins % 60) / 5) * 5;
  const clockStr = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
  if (hudCache.clock !== clockStr) { hudCache.clock = clockStr; h.clock.textContent = clockStr; }

  if (hudCache.cash !== game.cash) { hudCache.cash = game.cash; h.cash.textContent = game.cash.toLocaleString(); }

  let freeGirls = 0;
  for (let i = 0; i < game.girls.length; i++) {
    const st = game.girls[i].state;
    if (st === 'idle' || st === 'exiting_free') freeGirls++;
  }
  const girlsStr = `${freeGirls}/${game.girls.length}`;
  if (hudCache.girlsStr !== girlsStr) { hudCache.girlsStr = girlsStr; h.girlsFree.textContent = girlsStr; }

  const timeScale = Math.min(1, game.elapsed / GAME_DURATION).toFixed(3);
  if (hudCache.timeScale !== timeScale) {
    hudCache.timeScale = timeScale;
    h.timeBar.style.transform = `scaleX(${timeScale})`;
  }

  const isF2 = MAX_CAM_Y > 0 && game.camY >= MAX_CAM_Y * 0.5;
  if (hudCache.isF2 !== isF2) {
    hudCache.isF2 = isF2;
    h.floor1.classList.toggle('floor-active', !isF2);
    h.floor2.classList.toggle('floor-active', isF2);
  }

  const feverScale = Math.max(0, Math.min(1, game.feverGauge / 100)).toFixed(2);
  if (hudCache.feverScale !== feverScale) {
    hudCache.feverScale = feverScale;
    h.feverFill.style.transform = `scaleX(${feverScale})`;
  }

  let fState, fDisabled, fText, fHot;
  if (game.feverTimer > 0) {
    fText = `${Math.ceil(game.feverTimer)}s`; fDisabled = true; fHot = true; fState = `act|${fText}`;
  } else if (game.feverGauge >= 100 && game.mode === 'playing') {
    fText = 'FEVER!'; fDisabled = false; fHot = true; fState = 'ready';
  } else {
    fText = 'x2'; fDisabled = true; fHot = false; fState = 'idle';
  }
  if (hudCache.fState !== fState) {
    hudCache.fState = fState;
    h.feverBtn.disabled = fDisabled;
    h.feverLbl.textContent = fText;
    h.feverBtn.classList.toggle('fever-hot', fHot);
  }

  // 3-Tab Bottom Dock Counters & Affordability Glow (zero allocations!)
  const f = game.facilities;
  const facInstalled = (f.karaoke > 0 ? 1 : 0) + (f.lighting > 0 ? 1 : 0) + (f.speaker > 0 ? 1 : 0)
                     + (f.valet > 0 ? 1 : 0) + (f.liquor > 0 ? 1 : 0) + (f.sofa > 0 ? 1 : 0);
  const totalStaff = game.upgrades.girls + game.upgrades.waiters + game.upgrades.sales + game.upgrades.madams;
  const openRooms = game.upgrades.openRooms;

  if (hudCache.facInstalled !== facInstalled) { hudCache.facInstalled = facInstalled; h.cntFacility.textContent = `${facInstalled}/6`; }
  if (hudCache.totalStaff !== totalStaff) { hudCache.totalStaff = totalStaff; h.cntStaff.textContent = `${totalStaff}명`; }
  if (hudCache.openRooms !== openRooms) { hudCache.openRooms = openRooms; h.cntRooms.textContent = `${openRooms}/8`; }

  const canFac = tabHasAffordable('facility');
  const canStf = tabHasAffordable('staff');
  const canRm  = tabHasAffordable('rooms');
  if (hudCache.canFac !== canFac) {
    hudCache.canFac = canFac;
    h.tabFacility.classList.toggle('dock-can-buy', canFac);
    h.dotFacility.classList.toggle('hidden', !canFac);
  }
  if (hudCache.canStf !== canStf) {
    hudCache.canStf = canStf;
    h.tabStaff.classList.toggle('dock-can-buy', canStf);
    h.dotStaff.classList.toggle('hidden', !canStf);
  }
  if (hudCache.canRm !== canRm) {
    hudCache.canRm = canRm;
    h.tabRooms.classList.toggle('dock-can-buy', canRm);
    h.dotRooms.classList.toggle('hidden', !canRm);
  }

  if (drawerState.open) renderDrawer(forceDrawer);
}

// =========================================================================
// 15. CHARACTER SPEECH-BUBBLE TUTORIAL GUIDE (Reference 2!)
// =========================================================================
const TUTORIAL_STEPS = [
  {
    portrait: './assets/lucy_serve_walk.webp',
    visualHtml: '<span class="tut-chip"><img src="./assets/prop_vipdoor.webp" alt="" />101호 -> 8룸 확장</span>',
    text: '작은 1번 룸부터 시작해서 강남 최고의 8룸 메가 라운지를 만들어 보세요!',
    pointDock: false
  },
  {
    portrait: './assets/lucy_serve.webp',
    visualHtml: '<span class="tut-chip"><img src="./assets/icon_whiskey.webp" alt="" />1. 술 선배치</span><span style="font-weight:900;color:#94a3b8;">-></span><span class="tut-chip"><img src="./assets/icon_choice.webp" alt="" />2. 초이스 · 커플 착석</span>',
    text: '손님이 착석하면 먼저 양주 세팅이 들어가고, 그다음 아가씨 초이스와 1:1 커플 착석이 진행됩니다!',
    pointDock: false
  },
  {
    portrait: './assets/lucy_idle.webp',
    visualHtml: '<span class="tut-chip"><span class="tut-pie-demo"></span>역할별 로딩바</span><span class="tut-chip"><img src="./assets/icon_choice.webp" alt="" />1/2 재초이스</span>',
    text: '캐릭터 머리 위 원형 로딩바로 진행 상태를 확인하고, 1/2 빈자리가 생기면 방에서 나온 아가씨를 재초이스하세요!',
    pointDock: false
  },
  {
    portrait: './assets/lucy_serve_walk.webp',
    visualHtml: '<span class="tut-chip"><img src="./assets/prop_karaoke.webp" alt="" />노래방</span><span class="tut-chip"><img src="./assets/staff_sales.webp" alt="" />영업진</span><span class="tut-chip"><img src="./assets/staff_madam.webp" alt="" />마담</span>',
    text: '하단 [시설 설치]·[인력 채용]·[룸 확장]에서 노래방 기기·영업진·마담·조명을 직접 설치해 매출을 키워보세요!',
    pointDock: true
  }
];

let tutIndex = 0;
let tutReturnMode = 'start_fresh';

function openTutorial(returnMode = 'start_fresh') {
  closeDrawer();
  tutIndex = 0;
  tutReturnMode = returnMode;
  if (game) game.mode = 'tutorial';
  document.getElementById('overlay-pause').classList.add('hidden');
  document.getElementById('tutorial-overlay').classList.remove('hidden');
  renderTutorialStep();
}

function renderTutorialStep() {
  const s = TUTORIAL_STEPS[tutIndex];
  document.getElementById('tut-portrait').src = s.portrait;
  document.getElementById('tut-step-badge').textContent = `${tutIndex + 1} / ${TUTORIAL_STEPS.length}`;
  document.getElementById('tut-visual').innerHTML = s.visualHtml;
  document.getElementById('tut-text').textContent = s.text;
  document.getElementById('tut-dock-arrow').classList.toggle('hidden', !s.pointDock);
  document.getElementById('tutorial-overlay').classList.toggle('tut-lift', Boolean(s.pointDock));
}

function advanceTutorial() {
  AudioEngine.play('tap');
  if (tutIndex < TUTORIAL_STEPS.length - 1) {
    tutIndex += 1;
    renderTutorialStep();
  } else {
    finishTutorial();
  }
}

function finishTutorial() {
  try { localStorage.setItem('luna_tut_v2', '1'); } catch (e) {}
  document.getElementById('tutorial-overlay').classList.add('hidden');
  if (tutReturnMode === 'start_fresh') {
    beginLiveShift();
  } else if (game) {
    game.mode = 'playing';
    if (AudioEngine.isEnabled()) AudioEngine.startBgm();
    syncHudDom();
  }
}

// =========================================================================
// 16. LIVE GLOBAL REVENUE LEADERBOARD (Supabase + localStorage Fallback, 0원)
// =========================================================================
const Leaderboard = (() => {
  const SB_URL = 'https://cxgvharfkzdqiiquroqz.supabase.co';
  const SB_KEY = 'sb_publishable_N5Xy5DP47wg4vOuK9Vu1Yg_crTzHNpH';
  const RANK_SLUG = 'ls_comm_tycoon_rank';
  const RANK_EVENT = 'tycoon_rank';
  const LS_ENTRIES = 'luna_tycoon_ranks_v1';
  const LS_MY_IDS = 'luna_tycoon_my_ids_v1';
  const LS_LAST_NAME = 'luna_tycoon_last_name_v1';

  const STARTER_RIVALS = [
    { id: 'npc_1', name: '강남전설 루시', revenue: 4200, rooms: 8, rechoices: 14, grade: 'S', date: '명예', isNpc: true },
    { id: 'npc_2', name: '바빌론 VIP',   revenue: 2950, rooms: 8, rechoices: 10, grade: 'S', date: '명예', isNpc: true },
    { id: 'npc_3', name: '역삼 에이스',   revenue: 1980, rooms: 6, rechoices: 7,  grade: 'A', date: '명예', isNpc: true },
    { id: 'npc_4', name: '논현 마스터',   revenue: 1280, rooms: 4, rechoices: 4,  grade: 'A', date: '명예', isNpc: true },
    { id: 'npc_5', name: '오픈 루키',     revenue: 680,  rooms: 2, rechoices: 2,  grade: 'B', date: '명예', isNpc: true }
  ];

  let cachedList = [...STARTER_RIVALS];
  let lastSubmittedId = null;

  function escHtml(s) {
    return String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function kstDate() {
    try { return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Seoul' }).format(new Date()); }
    catch (e) { return new Date().toISOString().slice(0, 10); }
  }
  function shortDate(iso) {
    if (!iso || iso === '명예') return '명예';
    const m = String(iso).match(/\d{4}-(\d{2})-(\d{2})/);
    return m ? `${m[1]}/${m[2]}` : String(iso).slice(0, 5);
  }
  function gradeColor(g) {
    return g === 'S' ? '#fbbf24' : g === 'A' ? '#34d399' : g === 'B' ? '#38bdf8' : '#c084fc';
  }
  function readJson(key, fallback) {
    try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; }
    catch (e) { return fallback; }
  }
  function writeJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }
  function getMyIds() { return new Set(readJson(LS_MY_IDS, [])); }
  function addMyId(id) {
    const arr = readJson(LS_MY_IDS, []);
    if (!arr.includes(id)) { arr.push(id); writeJson(LS_MY_IDS, arr.slice(-40)); }
  }
  function getLastName() {
    try { return localStorage.getItem(LS_LAST_NAME) || ''; } catch (e) { return ''; }
  }
  function setLastName(nm) {
    try { localStorage.setItem(LS_LAST_NAME, nm); } catch (e) {}
  }

  function mergeAndSort(remoteItems) {
    const localItems = readJson(LS_ENTRIES, []);
    const byId = new Map();
    [...STARTER_RIVALS, ...localItems, ...remoteItems].forEach((it) => {
      if (!it || !it.id || !it.name) return;
      const rev = Math.max(0, Math.min(999999, Math.round(Number(it.revenue) || 0)));
      byId.set(it.id, {
        id: String(it.id),
        name: String(it.name).trim().slice(0, 16),
        revenue: rev,
        rooms: Math.max(1, Math.min(8, Math.round(Number(it.rooms) || 1))),
        rechoices: Math.max(0, Math.round(Number(it.rechoices) || 0)),
        grade: ['S', 'A', 'B', 'C'].includes(it.grade) ? it.grade : 'C',
        date: shortDate(it.date || it.created_at),
        isNpc: Boolean(it.isNpc)
      });
    });
    cachedList = [...byId.values()]
      .sort((a, b) => (b.revenue - a.revenue) || (b.rooms - a.rooms) || (b.rechoices - a.rechoices))
      .slice(0, 30);
    updateIntroTop1Chip();
    return cachedList;
  }

  function updateIntroTop1Chip() {
    const chip = document.getElementById('intro-top1-chip');
    if (!chip || !cachedList.length) return;
    const top1 = cachedList[0];
    chip.textContent = `1위 ${top1.revenue.toLocaleString()}만`;
  }

  async function fetchRanks() {
    try {
      const url = `${SB_URL}/rest/v1/boston_click_events?select=id,user_agent,clicked_date,created_at&slug=eq.${RANK_SLUG}&event_type=eq.${RANK_EVENT}&order=created_at.desc&limit=150`;
      const res = await fetch(url, {
        headers: { apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}` }
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const rows = await res.json();
      const parsed = [];
      (rows || []).forEach((r) => {
        try {
          const d = JSON.parse(r.user_agent || '{}');
          if (d && d.name && Number.isFinite(Number(d.revenue))) {
            parsed.push({
              id: d.id || r.id,
              name: d.name,
              revenue: Number(d.revenue),
              rooms: Number(d.rooms || 1),
              rechoices: Number(d.rechoices || 0),
              grade: d.grade || 'C',
              date: r.clicked_date || r.created_at
            });
          }
        } catch (e) {}
      });
      return mergeAndSort(parsed);
    } catch (e) {
      return mergeAndSort([]);
    }
  }

  async function submitScore(rawName, payload) {
    const cleanName = String(rawName || '').trim().slice(0, 16);
    if (!cleanName) return { ok: false, reason: '이름을 입력해 주세요.' };
    setLastName(cleanName);

    const recId = `rk_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const today = kstDate();
    const record = {
      v: 1,
      id: recId,
      name: cleanName,
      revenue: Math.max(0, Math.round(Number(payload.revenue) || 0)),
      rooms: Math.max(1, Math.min(8, Math.round(Number(payload.rooms) || 1))),
      rechoices: Math.max(0, Math.round(Number(payload.rechoices) || 0)),
      grade: payload.grade || 'C',
      date: today
    };

    // Save locally immediately so UI updates instantly even offline
    const localItems = readJson(LS_ENTRIES, []);
    localItems.push(record);
    writeJson(LS_ENTRIES, localItems.slice(-40));
    addMyId(recId);
    lastSubmittedId = recId;
    mergeAndSort([record]);

    // Sync to live global Supabase leaderboard
    let syncedRemote = false;
    try {
      const res = await fetch(`${SB_URL}/rest/v1/boston_click_events`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: SB_KEY,
          Authorization: `Bearer ${SB_KEY}`,
          Prefer: 'return=minimal'
        },
        body: JSON.stringify({
          slug: RANK_SLUG,
          event_type: RANK_EVENT,
          clicked_date: today,
          user_agent: JSON.stringify(record)
        })
      });
      syncedRemote = res.ok;
    } catch (e) {}

    const rankIdx = cachedList.findIndex((x) => x.id === recId);
    const rankPos = rankIdx >= 0 ? rankIdx + 1 : getProjectedRank(record.revenue);
    fetchRanks().then(() => {
      if (!document.getElementById('overlay-end').classList.contains('hidden')) renderEndingTop5();
    });
    return { ok: true, rankPos, record, syncedRemote };
  }

  function getProjectedRank(revenue) {
    let pos = 1;
    for (const r of cachedList) {
      if (r.revenue > revenue) pos += 1;
    }
    return pos;
  }

  function renderRowHtml(item, idx, myIds) {
    const pos = idx + 1;
    const isMine = myIds.has(item.id) || item.id === lastSubmittedId;
    const topCls = pos <= 3 ? ` top-${pos}` : '';
    const mineCls = isMine ? ' rank-mine' : '';
    return `
      <div class="rank-row${topCls}${mineCls}">
        <div class="rank-num">#${pos}</div>
        <div class="rank-info">
          <div class="rank-name-line">
            <span class="rank-player-name">${escHtml(item.name)}</span>
            ${isMine ? '<span class="rank-my-tag">MY</span>' : ''}
          </div>
          <div class="rank-sub-meta">룸 ${item.rooms}/8 · 재초이스 ${item.rechoices}회 · ${escHtml(item.date)}</div>
        </div>
        <div class="rank-score-col">
          <span class="rank-rev-val">${item.revenue.toLocaleString()}만</span>
          <span class="rank-grade-pill" style="background:${gradeColor(item.grade)}">${escHtml(item.grade)}</span>
        </div>
      </div>
    `;
  }

  function renderModal() {
    const myIds = getMyIds();
    const podium = document.getElementById('rank-podium');
    const listEl = document.getElementById('rank-list');
    const myValEl = document.getElementById('rank-my-val');

    const top3 = cachedList.slice(0, 3);
    const order = [1, 0, 2]; // 2nd (left), 1st (center elevated), 3rd (right)
    podium.innerHTML = order.map((idx) => {
      const it = top3[idx];
      if (!it) return '<div class="podium-card"><div class="podium-rank">-</div><div class="podium-name">도전 대기</div></div>';
      const rankNum = idx + 1;
      return `
        <div class="podium-card p-${rankNum}">
          <div class="podium-rank">${rankNum}위</div>
          <div class="podium-name">${escHtml(it.name)}</div>
          <div class="podium-rev">${it.revenue.toLocaleString()}만</div>
          <div class="podium-sub">룸 ${it.rooms}/8 · ${escHtml(it.grade)}등급</div>
        </div>
      `;
    }).join('');

    listEl.innerHTML = cachedList.map((it, i) => renderRowHtml(it, i, myIds)).join('');

    const myIdx = cachedList.findIndex((it) => myIds.has(it.id));
    if (myIdx >= 0) {
      const best = cachedList[myIdx];
      myValEl.textContent = `${best.name} · ${best.revenue.toLocaleString()}만 (전체 ${myIdx + 1}위)`;
    } else {
      const localBest = readJson(LS_ENTRIES, []).sort((a, b) => b.revenue - a.revenue)[0];
      myValEl.textContent = localBest
        ? `${localBest.name} · ${Number(localBest.revenue).toLocaleString()}만`
        : '영업 마감 후 이름을 등록해 보세요!';
    }
  }

  function renderEndingTop5() {
    const myIds = getMyIds();
    const box = document.getElementById('end-top5-list');
    if (!box) return;
    box.innerHTML = cachedList.slice(0, 5).map((it, i) => renderRowHtml(it, i, myIds)).join('');
  }

  return {
    fetchRanks, submitScore, getProjectedRank, renderModal, renderEndingTop5,
    getLastName, getList: () => cachedList
  };
})();

let rankPrevMode = null;

async function openRankModal() {
  AudioEngine.play('tap');
  closeDrawer(true);
  if (game && game.mode === 'playing') {
    rankPrevMode = 'playing';
    game.mode = 'paused';
  } else {
    rankPrevMode = null;
  }
  document.getElementById('rank-modal').classList.remove('hidden');
  Leaderboard.renderModal();
  await Leaderboard.fetchRanks();
  Leaderboard.renderModal();
}

function closeRankModal() {
  document.getElementById('rank-modal').classList.add('hidden');
  if (rankPrevMode === 'playing' && game && game.mode === 'paused') {
    game.mode = 'playing';
    if (AudioEngine.isEnabled()) AudioEngine.startBgm();
  }
  rankPrevMode = null;
}

// =========================================================================
// 17. ENDING & SHAREABLE PNG
// =========================================================================
function getEnding() {
  if (game.upgrades.openRooms >= 6 || game.totalEarned >= 2600) return { grade: 'S', title: '강남 8룸 메가 라운지', color: '#fbbf24' };
  if (game.upgrades.openRooms >= 4 || game.totalEarned >= 1400) return { grade: 'A', title: '단골 만석 · 에이스 라운지', color: '#34d399' };
  if (game.upgrades.openRooms >= 2 || game.totalEarned >= 700) return { grade: 'B', title: '성장형 강남 라운지', color: '#38bdf8' };
  return { grade: 'C', title: '오픈 루키 라운지', color: '#c084fc' };
}

function drawShareCard(ending, rankName = '', rankPos = 0) {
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
  const topTag = rankName ? `RANK #${rankPos} · ${rankName}` : 'LUNA LOUNGE TYCOON · 8 ROOMS';
  g.fillStyle = '#fde68a'; g.font = '800 15px sans-serif'; g.fillText(topTag, 152, 92);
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
  g.fillText('bychoi-space.github.io/luna-lounge-tycoon', sw / 2, sh - 34);
}

async function finishGame() {
  closeDrawer(true);
  game.mode = 'ended';
  game.rankSubmitted = false;
  AudioEngine.stopBgm(); AudioEngine.play('cash');
  document.getElementById('overlay-pause').classList.add('hidden');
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

  // Reset free custom nickname registration form
  const nameInput = document.getElementById('rank-name-input');
  const submitBtn = document.getElementById('btn-rank-submit');
  const rankMsg = document.getElementById('end-rank-msg');
  nameInput.value = Leaderboard.getLastName();
  nameInput.disabled = false;
  submitBtn.disabled = false;
  submitBtn.textContent = '랭킹 등록';
  rankMsg.classList.add('hidden');

  drawShareCard(ending);
  document.getElementById('overlay-end').classList.remove('hidden');
  syncHudDom();

  const paintBanner = () => {
    if (!game || game.rankSubmitted) return;
    const proj = Leaderboard.getProjectedRank(game.totalEarned);
    const banner = document.getElementById('end-rank-banner');
    if (proj === 1) banner.textContent = '축하합니다! 전체 1위 신기록 달성!';
    else if (proj <= 3) banner.textContent = `전체 ${proj}위 TOP 3 진입! 이름을 남겨주세요`;
    else banner.textContent = `예상 순위 전체 ${proj}위 · 이름을 남겨 기록하세요`;
    Leaderboard.renderEndingTop5();
  };
  paintBanner();
  await Leaderboard.fetchRanks();
  paintBanner();
}

function beginLiveShift() {
  game.mode = 'playing';
  AudioEngine.init(); AudioEngine.startBgm();
  document.getElementById('btn-pause').classList.remove('hidden');
  document.getElementById('floor-nav').classList.remove('hidden');
  setFloor(1);
  spawnMaleGuest(false, 0);
  setTimeout(() => { if (game && game.mode === 'playing') spawnMaleGuest(true); }, 1800);
  syncHudDom(true);
}

function startNewRun(showGuideIfFirst = true) {
  AudioEngine.init();
  closeDrawer(true);
  closeRankModal();
  drawerState.firstInstallDone = false;
  Object.keys(hudCache).forEach((k) => { delete hudCache[k]; });
  game = createWorldState();
  syncFacilityVisuals();
  syncHudDom(true);
  document.getElementById('overlay-pause').classList.add('hidden');
  document.getElementById('overlay-end').classList.add('hidden');

  const intro = document.getElementById('intro-screen');
  if (!intro.classList.contains('hidden')) {
    intro.classList.add('intro-fade');
    setTimeout(() => intro.classList.add('hidden'), 340);
  }

  let seen = false;
  try { seen = Boolean(localStorage.getItem('luna_tut_v2')); } catch (e) {}

  if (showGuideIfFirst && !seen) {
    openTutorial('start_fresh');
  } else {
    beginLiveShift();
  }
}

// =========================================================================
// 18. BOOT PIXIJS 7 + DYNAMIC 100DVH FIT + UI & SWIPE BINDINGS
// =========================================================================
async function boot() {
  await preloadAll((pct) => {
    const fill = document.getElementById('intro-load-fill');
    const txt = document.getElementById('intro-load-text');
    if (fill) fill.style.width = `${pct}%`;
    if (txt) txt.textContent = `라운지 오픈 준비 중... ${pct}%`;
  });

  const mount = document.getElementById('pixi-mount');
  const initRect = mount.getBoundingClientRect();
  if (initRect.width > 0 && initRect.height > 0) {
    VIEW_H = Math.max(540, Math.min(WORLD_H, Math.round(VIEW_W * (initRect.height / initRect.width))));
    MAX_CAM_Y = Math.max(0, WORLD_H - VIEW_H);
  }

  // Cap WebGL backing resolution cleanly to actual phone physical pixels (max 1.15x of 720px = ~828px wide, >2x CSS sharpness!)
  // Eliminates 4x MSAA & 3.78MP oversampling that stalled mobile GPUs
  const cssStageW = Math.max(320, initRect.width || window.innerWidth || 390);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const targetRes = Math.min(1.15, Math.max(1, Number(((cssStageW * dpr) / VIEW_W).toFixed(2))));

  app = new PIXI.Application({
    width: VIEW_W, height: VIEW_H, backgroundColor: 0x090d1a,
    antialias: false, resolution: targetRes,
    autoDensity: false, powerPreference: 'high-performance'
  });
  mount.innerHTML = ''; mount.appendChild(app.view);

  function fitViewport() {
    const rect = mount.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nextH = Math.max(540, Math.min(WORLD_H, Math.round(VIEW_W * (rect.height / rect.width))));
    if (nextH !== VIEW_H || Math.round(app.renderer.screen.height) !== nextH) {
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

  // Crisp Mobile Touch-Drag Scroll vs Tap Detection (18px thumb jitter tolerance + pointerId tracking)
  let dragActive = false, dragMoved = false, activePointerId = null;
  let startClientX = 0, startClientY = 0, startCamY = 0, cachedStageRect = null;
  app.view.addEventListener('pointerdown', (evt) => {
    if (!game || game.mode !== 'playing') return;
    if (drawerState.open) { closeDrawer(); return; }
    dragActive = true; dragMoved = false; activePointerId = evt.pointerId;
    startClientX = evt.clientX; startClientY = evt.clientY;
    startCamY = game.targetCamY;
    cachedStageRect = app.view.getBoundingClientRect();
  });
  window.addEventListener('pointermove', (evt) => {
    if (!dragActive || evt.pointerId !== activePointerId || !game || game.mode !== 'playing') return;
    const dxPx = evt.clientX - startClientX;
    const dyPx = evt.clientY - startClientY;
    if (!dragMoved && (Math.abs(dyPx) > 18 || Math.hypot(dxPx, dyPx) > 22)) dragMoved = true;
    if (dragMoved && MAX_CAM_Y > 0) {
      const rect = cachedStageRect || app.view.getBoundingClientRect();
      const dyWorld = (dyPx / Math.max(1, rect.height)) * VIEW_H;
      game.targetCamY = Math.max(0, Math.min(MAX_CAM_Y, startCamY - dyWorld));
    }
  }, { passive: true });
  window.addEventListener('pointerup', (evt) => {
    if (!dragActive || evt.pointerId !== activePointerId) return;
    dragActive = false; activePointerId = null;
    if (!dragMoved && game && game.mode === 'playing') {
      const rect = cachedStageRect || app.view.getBoundingClientRect();
      const wx = ((evt.clientX - rect.left) / Math.max(1, rect.width)) * VIEW_W;
      const wy = ((evt.clientY - rect.top) / Math.max(1, rect.height)) * VIEW_H + game.camY;
      handleWorldTap(wx, wy);
    }
    cachedStageRect = null;
  });
  window.addEventListener('pointercancel', (evt) => {
    if (evt.pointerId === activePointerId) { dragActive = false; activePointerId = null; cachedStageRect = null; }
  });
  app.view.addEventListener('wheel', (evt) => {
    if (!game || game.mode !== 'playing') return;
    evt.preventDefault();
    game.targetCamY = Math.max(0, Math.min(MAX_CAM_Y, game.targetCamY + evt.deltaY * 0.65));
  }, { passive: false });

  game = createWorldState();
  syncFacilityVisuals();
  syncHudDom(true);
  app.ticker.add((delta) => updateTick(delta));

  // Reveal OPEN + Live Ranking button on Intro Splash & pre-fetch live #1 score!
  document.getElementById('intro-load-wrap').classList.add('hidden');
  document.getElementById('btn-start').classList.remove('hidden');
  document.getElementById('btn-intro-rank').classList.remove('hidden');
  Leaderboard.fetchRanks();
}

// Button & Gesture Bindings
document.getElementById('btn-start').addEventListener('click', () => startNewRun(true));
document.getElementById('btn-replay').addEventListener('click', () => startNewRun(false));
document.getElementById('btn-restart-mid').addEventListener('click', () => startNewRun(false));

// Leaderboard Open/Close/Submit Bindings
document.getElementById('btn-intro-rank').addEventListener('click', openRankModal);
document.getElementById('btn-rank').addEventListener('click', openRankModal);
document.getElementById('btn-rank-pause').addEventListener('click', openRankModal);
document.getElementById('btn-end-full-rank').addEventListener('click', openRankModal);
document.getElementById('btn-rank-close').addEventListener('click', closeRankModal);
document.getElementById('rank-backdrop').addEventListener('click', closeRankModal);
document.getElementById('btn-rank-refresh').addEventListener('click', async () => {
  AudioEngine.play('tap');
  await Leaderboard.fetchRanks();
  Leaderboard.renderModal();
});
document.getElementById('btn-finish-now').addEventListener('click', () => {
  if (game && (game.mode === 'paused' || game.mode === 'playing')) finishGame();
});

document.getElementById('end-rank-form').addEventListener('submit', async (evt) => {
  evt.preventDefault();
  if (!game || game.rankSubmitted) return;
  const input = document.getElementById('rank-name-input');
  const btn = document.getElementById('btn-rank-submit');
  const msg = document.getElementById('end-rank-msg');
  const name = input.value.trim();
  if (!name) {
    msg.textContent = '랭킹에 남길 이름을 입력해 주세요.';
    msg.style.color = '#fbbf24';
    msg.classList.remove('hidden');
    input.focus();
    return;
  }

  btn.disabled = true;
  btn.textContent = '등록 중...';
  const ending = getEnding();
  const res = await Leaderboard.submitScore(name, {
    revenue: game.totalEarned,
    rooms: game.upgrades.openRooms,
    rechoices: game.rechoiceCount,
    grade: ending.grade
  });

  if (res.ok) {
    game.rankSubmitted = true;
    input.disabled = true;
    btn.textContent = '등록 완료';
    AudioEngine.play('upgrade');
    msg.style.color = '#6ee7b7';
    msg.textContent = `등록 완료! [${res.record.name}] 전체 ${res.rankPos}위 기록!`;
    msg.classList.remove('hidden');
    document.getElementById('end-rank-banner').textContent = `전체 ${res.rankPos}위 등록 완료!`;
    Leaderboard.renderEndingTop5();
    drawShareCard(ending, res.record.name, res.rankPos);
  } else {
    btn.disabled = false;
    btn.textContent = '랭킹 등록';
    msg.style.color = '#f87171';
    msg.textContent = res.reason || '등록에 실패했습니다.';
    msg.classList.remove('hidden');
  }
});

// Guide & Floor Controls
document.getElementById('btn-guide').addEventListener('click', () => {
  if (!game || game.mode === 'intro') return;
  openTutorial('resume');
});
document.getElementById('btn-guide-pause').addEventListener('click', () => openTutorial('resume'));
document.getElementById('tut-card').addEventListener('click', advanceTutorial);
document.getElementById('btn-tut-skip').addEventListener('click', finishTutorial);

document.getElementById('btn-floor-1').addEventListener('click', () => setFloor(1));
document.getElementById('btn-floor-2').addEventListener('click', () => setFloor(2));

// Drawer Open, Upper-Area Tap-to-Dismiss & Swipe-Down Dismiss
document.getElementById('dock-tab-facility').addEventListener('click', () => openDrawer('facility'));
document.getElementById('dock-tab-staff').addEventListener('click', () => openDrawer('staff'));
document.getElementById('dock-tab-rooms').addEventListener('click', () => openDrawer('rooms'));
document.getElementById('btn-drawer-close').addEventListener('click', () => closeDrawer());
document.getElementById('drawer-backdrop').addEventListener('click', () => {
  AudioEngine.play('tap');
  closeDrawer();
});
document.querySelectorAll('.drawer-tab').forEach((btn) => {
  btn.addEventListener('click', () => openDrawer(btn.dataset.tab));
});
document.getElementById('btn-detail-buy').addEventListener('click', buySelectedDrawerItem);

// Swipe down on drawer header tabs to dismiss smoothly on mobile
(() => {
  const header = document.getElementById('drawer-tabs-row');
  let sy = null;
  header.addEventListener('pointerdown', (e) => { sy = e.clientY; });
  window.addEventListener('pointermove', (e) => {
    if (sy !== null && drawerState.open && e.clientY - sy > 42) {
      sy = null;
      AudioEngine.play('tap');
      closeDrawer();
    }
  });
  window.addEventListener('pointerup', () => { sy = null; });
})();

// Fever, Audio, Pause, Save Card
document.getElementById('btn-fever').addEventListener('click', () => {
  if (game.mode !== 'playing' || game.feverGauge < 100 || game.feverTimer > 0) return;
  game.feverTimer = 15; AudioEngine.play('fever'); triggerShake(10, 0.35);
  spawnShockwave(360, game.camY + VIEW_H * 0.48, 0xf43f5e, 7);
  spawnSparkles(360, game.camY + VIEW_H * 0.48, 0xfbbf24, 34);
  spawnNumPop(360, game.camY + VIEW_H * 0.44, 'x2 FEVER!', '#fef08a', 38);
  syncHudDom();
});

document.getElementById('btn-audio').addEventListener('click', () => {
  const on = AudioEngine.toggle();
  document.getElementById('svg-sound-on').classList.toggle('hidden', !on);
  document.getElementById('svg-sound-off').classList.toggle('hidden', on);
});
document.getElementById('btn-pause').addEventListener('click', () => {
  if (game && game.mode === 'playing') {
    closeDrawer(true);
    game.mode = 'paused';
    AudioEngine.stopBgm();
    document.getElementById('overlay-pause').classList.remove('hidden');
  }
});
document.getElementById('btn-resume').addEventListener('click', () => {
  if (game && game.mode === 'paused') {
    game.mode = 'playing';
    if (AudioEngine.isEnabled()) AudioEngine.startBgm();
    document.getElementById('overlay-pause').classList.add('hidden');
  }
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