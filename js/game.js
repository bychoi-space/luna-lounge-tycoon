// =========================================================================
// 1. SELF-HOSTED 3D TOY WEBP ATLAS (5 Unique Venues + 4-Way Chars + Crate)
// =========================================================================
const ASSET_URIS = {
  bg_0: './assets/stage1_bg.webp',
  bg_1: './assets/stage2_bg.webp',
  bg_2: './assets/stage3_bg.webp',
  bg_3: './assets/stage4_bg.webp',
  bg_4: './assets/stage5_bg.webp',
  lucy_idle: './assets/lucy_idle.webp',
  lucy_serve: './assets/lucy_serve.webp',
  lucy_back: './assets/lucy_back.webp',
  waiter: './assets/waiter.webp',
  waiter_idle: './assets/waiter_idle.webp',
  waiter_back: './assets/waiter_back.webp',
  staff_sales: './assets/staff_sales.webp',
  staff_madam: './assets/staff_madam.webp',
  madam_back: './assets/madam_back.webp',
  guest_vip: './assets/guest_vip.webp',
  guest_vip_back: './assets/guest_vip_back.webp',
  guest_biz: './assets/guest_biz.webp',
  guest_biz_back: './assets/guest_biz_back.webp',
  guest_rookie: './assets/guest_rookie.webp',
  guest_rowdy: './assets/guest_rowdy.webp',
  guest_rowdy_back: './assets/guest_rowdy_back.webp',
  seat_vip: './assets/seat_vip.webp',
  seat_biz: './assets/seat_biz.webp',
  seat_rowdy: './assets/seat_rowdy.webp',
  girl_wine: './assets/guest_party.webp',
  girl_wine_back: './assets/girl_wine_back.webp',
  seat_wine: './assets/seat_party.webp',
  girl_ivory: './assets/girl_ivory.webp',
  girl_ivory_back: './assets/girl_ivory_back.webp',
  seat_ivory: './assets/seat_ivory.webp',
  girl_blue: './assets/girl_blue.webp',
  girl_blue_back: './assets/girl_blue_back.webp',
  seat_blue: './assets/seat_blue.webp',
  girl_mint: './assets/girl_mint.webp',
  girl_mint_back: './assets/girl_mint_back.webp',
  seat_mint: './assets/seat_mint.webp',
  crate_vip: './assets/crate_vip.webp',
  car_vip_black: './assets/car_vip_black.webp',
  car_red: './assets/car_red.webp',
  car_white: './assets/car_white.webp',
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
  icon_diamond: './assets/icon_diamond.webp',
  icon_hand: './assets/icon_hand.webp',
  icon_choice: './assets/icon_choice.webp',
  icon_recruit: './assets/icon_recruit.webp',
  s1_t0: './assets/s1_t0.webp',
  s2_t0: './assets/s2_t0.webp', s2_t1: './assets/s2_t1.webp',
  s3_t0: './assets/s3_t0.webp', s3_t1: './assets/s3_t1.webp', s3_t2: './assets/s3_t2.webp', s3_t3: './assets/s3_t3.webp',
  s4_t0: './assets/s4_t0.webp', s4_t1: './assets/s4_t1.webp', s4_t2: './assets/s4_t2.webp', s4_t3: './assets/s4_t3.webp', s4_t4: './assets/s4_t4.webp', s4_t5: './assets/s4_t5.webp',
  s5_t0: './assets/s5_t0.webp', s5_t1: './assets/s5_t1.webp', s5_t2: './assets/s5_t2.webp', s5_t3: './assets/s5_t3.webp', s5_t4: './assets/s5_t4.webp', s5_t5: './assets/s5_t5.webp', s5_t6: './assets/s5_t6.webp', s5_t7: './assets/s5_t7.webp'
};

// Eatventure-Style Compact 3~4 Char Number Formatter (950, 1.25K, 24.5K, 1.5M, 2.8B)
function formatCompact(raw) {
  const n = Math.round(Number(raw) || 0);
  const abs = Math.abs(n);
  const sign = n < 0 ? '-' : '';
  if (abs < 1000) return `${sign}${abs}`;
  const units = [
    [1e12, 'T'],
    [1e9, 'B'],
    [1e6, 'M'],
    [1e3, 'K']
  ];
  for (let i = 0; i < units.length; i++) {
    const [div, suf] = units[i];
    if (abs >= div) {
      const val = abs / div;
      const dec = val < 10 ? 2 : (val < 100 ? 1 : 0);
      return `${sign}${val.toFixed(dec).replace(/\.?0+$/, '')}${suf}`;
    }
  }
  return `${sign}${abs}`;
}

// =========================================================================
// 2. MELODIC TRAP MP3 BGM + TACTILE FOLEY & MARIMBA WEBAUDIO ENGINE (v7.0)
// =========================================================================
const AudioEngine = (() => {
  let ctx = null, master = null, noiseBuf = null, enabled = true, bgmEl = null, bgmWanted = false;
  const lastSfxAt = {};
  const PENTATONIC = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51, 1567.98, 1760.0, 2093.0];

  function ensureBgm() {
    if (!bgmEl) {
      bgmEl = new Audio('./assets/bgm_lounge_trap.mp3?v=20261230c');
      bgmEl.loop = true;
      bgmEl.preload = 'auto';
      bgmEl.volume = 0.36;
    }
    return bgmEl;
  }

  function init() {
    if (!enabled) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        ctx = new AC();
        const comp = ctx.createDynamicsCompressor();
        comp.threshold.setValueAtTime(-16, ctx.currentTime);
        comp.knee.setValueAtTime(18, ctx.currentTime);
        comp.ratio.setValueAtTime(6, ctx.currentTime);
        comp.attack.setValueAtTime(0.004, ctx.currentTime);
        comp.release.setValueAtTime(0.12, ctx.currentTime);
        comp.connect(ctx.destination);
        master = comp;

        // Reusable short white-noise buffer for tactile crate poof / stamp / fizz Foley
        const sr = ctx.sampleRate || 44100;
        const len = Math.floor(sr * 0.24);
        noiseBuf = ctx.createBuffer(1, len, sr);
        const data = noiseBuf.getChannelData(0);
        for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      }
    }
    if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }

  function startBgm() {
    bgmWanted = true;
    if (!enabled || document.hidden) return;
    init();
    const a = ensureBgm();
    if (a.paused) a.play().catch(() => {});
  }

  function stopBgm() {
    bgmWanted = false;
    if (bgmEl && !bgmEl.paused) bgmEl.pause();
  }

  function syncAudioButtons() {
    const on = enabled;
    const onSvg = document.getElementById('svg-sound-on');
    const offSvg = document.getElementById('svg-sound-off');
    if (onSvg) onSvg.classList.toggle('hidden', !on);
    if (offSvg) offSvg.classList.toggle('hidden', on);
    const introBtn = document.getElementById('btn-intro-sound');
    if (introBtn) introBtn.style.opacity = on ? '1' : '0.45';
  }

  document.addEventListener('visibilitychange', () => {
    if (!bgmEl) return;
    if (document.hidden) {
      if (!bgmEl.paused) bgmEl.pause();
    } else if (bgmWanted && enabled) {
      bgmEl.play().catch(() => {});
    }
  });

  function play(sfx, pitchMul = 1.0) {
    if (!enabled) return;
    const nowMs = performance.now();
    const minGap = (sfx === 'levelup' || sfx === 'coin') ? 26 : 36;
    if (lastSfxAt[sfx] && nowMs - lastSfxAt[sfx] < minGap) return;
    lastSfxAt[sfx] = nowMs;
    const c = init(); if (!c || !master) return;
    const now = c.currentTime;

    const tone = (t, f1, f2, d, v, dl = 0) => {
      const o = c.createOscillator(), g = c.createGain();
      o.type = t;
      o.frequency.setValueAtTime(Math.max(40, f1), now + dl);
      if (f2 !== f1) o.frequency.exponentialRampToValueAtTime(Math.max(40, f2), now + dl + d);
      g.gain.setValueAtTime(0.0001, now + dl);
      g.gain.linearRampToValueAtTime(v, now + dl + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dl + d);
      o.connect(g); g.connect(master);
      o.onended = () => { o.disconnect(); g.disconnect(); };
      o.start(now + dl); o.stop(now + dl + d + 0.02);
    };

    const noise = (freqStart, freqEnd, q, d, v, dl = 0) => {
      if (!noiseBuf) return;
      const src = c.createBufferSource(), flt = c.createBiquadFilter(), g = c.createGain();
      src.buffer = noiseBuf;
      flt.type = 'bandpass';
      flt.frequency.setValueAtTime(freqStart, now + dl);
      if (freqEnd !== freqStart) flt.frequency.exponentialRampToValueAtTime(freqEnd, now + dl + d);
      flt.Q.setValueAtTime(q, now + dl);
      g.gain.setValueAtTime(v, now + dl);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dl + d);
      src.connect(flt); flt.connect(g); g.connect(master);
      src.onended = () => { src.disconnect(); flt.disconnect(); g.disconnect(); };
      src.start(now + dl); src.stop(now + dl + d + 0.02);
    };

    if (sfx === 'tap') {
      tone('sine', 520 * pitchMul, 880 * pitchMul, 0.045, 0.11);
      tone('triangle', 1240 * pitchMul, 920 * pitchMul, 0.024, 0.05);
    } else if (sfx === 'levelup') {
      // Woody ascending marimba pentatonic note (press-and-hold dopamine!)
      const idx = Math.max(0, Math.min(PENTATONIC.length - 1, Math.round((pitchMul - 1) * 22)));
      const f = PENTATONIC[idx];
      tone('sine', f, f * 1.005, 0.13, 0.16);
      tone('triangle', f * 4.0, f * 3.92, 0.032, 0.075);
      tone('sine', f * 2.0, f * 2.0, 0.08, 0.06, 0.01);
    } else if (sfx === 'coin' || sfx === 'cash') {
      // Bright arcade coin clink cascade!
      const jitter = 0.96 + Math.random() * 0.09;
      tone('sine', 2349 * jitter, 2349 * jitter, 0.085, 0.095, 0);
      tone('triangle', 3520 * jitter, 3540 * jitter, 0.11, 0.08, 0.032);
      if (sfx === 'cash') {
        tone('sine', 4186 * jitter, 4210 * jitter, 0.16, 0.075, 0.065);
      }
    } else if (sfx === 'serve') {
      // Crisp glass clink + upbeat 2-note chime
      tone('sine', 1568 * pitchMul, 1580 * pitchMul, 0.07, 0.085);
      tone('triangle', 2637 * pitchMul, 2650 * pitchMul, 0.055, 0.055, 0.012);
      tone('sine', 1046.5 * pitchMul, 1318.5 * pitchMul, 0.09, 0.08, 0.042);
    } else if (sfx === 'instant') {
      // Snappy electric Instant-Serve zip!
      tone('triangle', 660, 1760, 0.075, 0.11);
      tone('sine', 2093, 2637, 0.09, 0.08, 0.04);
    } else if (sfx === 'perfect') {
      // Shimmering Golden PERFECT x3 harp cascade!
      [1046.5, 1318.5, 1568, 1975.5, 2349.3].forEach((f, i) => {
        tone('sine', f, f * 1.01, 0.22, 0.10, i * 0.028);
        tone('triangle', f * 2, f * 2, 0.09, 0.04, i * 0.028);
      });
      tone('sine', 523.25, 523.25, 0.24, 0.11, 0);
    } else if (sfx === 'crate' || sfx === 'pop') {
      // Chunky Eatventure Crate Burst: bass thud + cloud poof noise + bell pop!
      tone('sine', 210, 62, 0.11, 0.22);
      noise(750, 2400, 1.4, 0.10, 0.16, 0.008);
      tone('triangle', 988, 1568, 0.11, 0.11, 0.032);
      tone('sine', 1976, 2093, 0.12, 0.075, 0.058);
    } else if (sfx === 'milestone') {
      tone('sine', 261.6, 523.25, 0.16, 0.15);
      [659.25, 783.99, 1046.5, 1318.5, 1567.98, 2093].forEach((f, i) => {
        tone('triangle', f, f * 1.015, 0.22, 0.095, i * 0.036);
      });
    } else if (sfx === 'stamp') {
      // Deep rubber stamp THUD + metallic cash-register DING!
      tone('sine', 165, 48, 0.13, 0.24);
      noise(420, 180, 1.2, 0.06, 0.14);
      tone('sine', 2637, 2637, 0.22, 0.10, 0.055);
      tone('triangle', 3951, 3951, 0.16, 0.06, 0.062);
    } else if (sfx === 'heart') {
      tone('sine', 784, 1046.5, 0.10, 0.10);
      tone('sine', 1046.5, 1568, 0.14, 0.10, 0.052);
    } else if (sfx === 'rechoice') {
      [587.3, 784, 987.8, 1318.5, 1568].forEach((f, i) => tone('sine', f, f * 1.01, 0.16, 0.095, i * 0.038));
    } else if (sfx === 'door') {
      tone('sine', 880, 880, 0.08, 0.055);
      tone('sine', 1174.7, 1174.7, 0.13, 0.065, 0.05);
    } else if (sfx === 'vip') {
      [659.25, 880, 1108.7, 1318.5, 1760].forEach((f, i) => tone('sine', f, f, 0.16, 0.09, i * 0.04));
    } else if (sfx === 'upgrade') {
      tone('sine', 392, 523.25, 0.12, 0.13);
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => tone('triangle', f, f * 1.02, 0.18, 0.095, i * 0.04));
    } else if (sfx === 'alert') {
      tone('sawtooth', 310, 210, 0.09, 0.06);
      tone('sawtooth', 275, 185, 0.11, 0.06, 0.095);
    } else if (sfx === 'fever') {
      noise(1200, 3200, 1.0, 0.12, 0.10);
      [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98].forEach((f, i) => tone('triangle', f, f * 1.03, 0.18, 0.085, i * 0.036));
    }
  }

  return {
    init, play, startBgm, stopBgm, syncAudioButtons,
    toggle() {
      enabled = !enabled;
      if (enabled) {
        init();
        if (bgmWanted || (game && game.mode === 'playing')) startBgm();
      } else {
        if (bgmEl && !bgmEl.paused) bgmEl.pause();
      }
      syncAudioButtons();
      return enabled;
    },
    isEnabled: () => enabled
  };
})();

// =========================================================================
// 3. 8-ROOM 3D TOY DIORAMA MAP (720 x 1998) & EXACT WAYPOINT GRAPH
// =========================================================================
const VIEW_W = 720;
let VIEW_H = 1140;
let WORLD_H = 1280;
let MAX_CAM_Y = 0;
const ROOM_MILESTONES = [5, 10, 15, 20, 25];
const PIGGY_CAP = 15;
const PIGGY_MIN_OPEN = 6;
const META_LS_KEY = 'luna_tycoon_v4_meta';

const STAGES = [
  {
    id: 0, code: '1-1', name: '역삼 미니 부스', district: '강남구',
    maxRooms: 1, goalLv: 25, startCash: 20, rewardGems: 15, parSec: 95,
    initWaiters: 0, initGirls: 0,
    baseWalkSpeed: 235, baseServeDur: 0.72, baseSpawnSec: 2.1, basePlayDur: 2.2,
    maxSpeedLv: 3, maxInviteLv: 3, maxInstantLv: 2, maxPerfectLv: 2, maxGirls: 3, maxWaiters: 2,
    allowSales: false, allowMadam: false,
    allowKaraoke: false, allowLighting: false, allowSpeaker: false, allowValet: false,
    icon: './assets/venue_s1.webp', lotX: 46, lotY: 81, mapMaxY: 1280,
    subtitle: '루시 혼자 시작하는 1룸 부스 · 직원 상자 개봉!'
  },
  {
    id: 1, code: '1-2', name: '논현 부티크 바', district: '강남구',
    maxRooms: 2, goalLv: 25, startCash: 65, rewardGems: 20, parSec: 125,
    initWaiters: 0, initGirls: 1,
    baseWalkSpeed: 255, baseServeDur: 0.64, baseSpawnSec: 1.85, basePlayDur: 2.1,
    maxSpeedLv: 4, maxInviteLv: 4, maxInstantLv: 3, maxPerfectLv: 3, maxGirls: 5, maxWaiters: 3,
    allowSales: true, allowMadam: false,
    allowKaraoke: true, allowLighting: false, allowSpeaker: false, allowValet: false,
    icon: './assets/venue_s2.webp', lotX: 55, lotY: 65, mapMaxY: 1280,
    subtitle: '월넛 우드 2룸 부티크 바 · 영업진·노래방!'
  },
  {
    id: 2, code: '1-3', name: '선릉 하이퍼블릭', district: '강남구',
    maxRooms: 4, goalLv: 25, startCash: 210, rewardGems: 28, parSec: 165,
    initWaiters: 1, initGirls: 2,
    baseWalkSpeed: 275, baseServeDur: 0.56, baseSpawnSec: 1.55, basePlayDur: 2.0,
    maxSpeedLv: 5, maxInviteLv: 5, maxInstantLv: 3, maxPerfectLv: 3, maxGirls: 8, maxWaiters: 4,
    allowSales: true, allowMadam: true,
    allowKaraoke: true, allowLighting: true, allowSpeaker: true, allowValet: false,
    icon: './assets/venue_s2.webp', lotX: 48, lotY: 50, mapMaxY: 1244,
    subtitle: '모던 마블 4룸 하이퍼블릭 · 마담·조명·음향!'
  },
  {
    id: 3, code: '1-4', name: '삼성동 쩜오 라운지', district: '강남구',
    maxRooms: 6, goalLv: 25, startCash: 650, rewardGems: 35, parSec: 215,
    initWaiters: 1, initGirls: 3,
    baseWalkSpeed: 295, baseServeDur: 0.50, baseSpawnSec: 1.35, basePlayDur: 1.9,
    maxSpeedLv: 5, maxInviteLv: 5, maxInstantLv: 3, maxPerfectLv: 3, maxGirls: 10, maxWaiters: 5,
    allowSales: true, allowMadam: true,
    allowKaraoke: true, allowLighting: true, allowSpeaker: true, allowValet: true,
    icon: './assets/venue_s3.webp', lotX: 54, lotY: 34, mapMaxY: 1518,
    subtitle: '샴페인 골드 6룸 쩜오 · 2F 엘리베이터 개통!'
  },
  {
    id: 4, code: '1-5', name: '강남 메가 클럽', district: '강남구',
    maxRooms: 8, goalLv: 25, startCash: 2000, rewardGems: 50, parSec: 265,
    initWaiters: 2, initGirls: 4,
    baseWalkSpeed: 315, baseServeDur: 0.44, baseSpawnSec: 1.15, basePlayDur: 1.8,
    maxSpeedLv: 5, maxInviteLv: 6, maxInstantLv: 3, maxPerfectLv: 3, maxGirls: 12, maxWaiters: 6,
    allowSales: true, allowMadam: true,
    allowKaraoke: true, allowLighting: true, allowSpeaker: true, allowValet: true,
    icon: './assets/venue_s3.webp', lotX: 49, lotY: 18, mapMaxY: 1840,
    subtitle: '로열 펜트하우스 8룸 풀타워 클럽!'
  }
];

const RESEARCH_DEFS = [
  { key: 'rev',       title: '영구 수입 증폭',  sub: '모든 스테이지 수입 +25%', icon: './assets/icon_coin.webp',  maxLv: 8, baseCost: 15, stepCost: 12 },
  { key: 'speed',     title: '영구 신속 교육',  sub: '모든 스태프 이동·서빙 속도 +12%', icon: './assets/icon_speed.webp', maxLv: 6, baseCost: 12, stepCost: 10 },
  { key: 'startCash', title: '오픈 자금 지원',  sub: '새 스테이지 시작 자금 +50%', icon: './assets/prop_vipdoor.webp', maxLv: 5, baseCost: 10, stepCost: 10 }
];

function defaultMetaState() {
  return {
    stageIdx: 0,
    season: 1,
    gems: 10,
    piggyGems: 0,
    careerEarned: 0,
    careerRechoices: 0,
    maxRoomsReached: 1,
    boost2xTimer: 0,
    boost5xTimer: 0,
    freeBoostCd: 0,
    research: { rev: 0, speed: 0, startCash: 0 }
  };
}

function loadMetaState() {
  const base = defaultMetaState();
  try {
    const raw = JSON.parse(localStorage.getItem(META_LS_KEY) || 'null');
    if (raw && typeof raw === 'object') {
      base.stageIdx = Math.max(0, Math.min(STAGES.length - 1, Math.floor(Number(raw.stageIdx) || 0)));
      base.season = Math.max(1, Math.floor(Number(raw.season) || 1));
      base.gems = Math.max(0, Math.floor(Number(raw.gems) ?? 10));
      base.piggyGems = Math.max(0, Math.min(PIGGY_CAP, Math.floor(Number(raw.piggyGems) || 0)));
      base.careerEarned = Math.max(0, Math.floor(Number(raw.careerEarned) || 0));
      base.careerRechoices = Math.max(0, Math.floor(Number(raw.careerRechoices) || 0));
      base.maxRoomsReached = Math.max(1, Math.min(8, Math.floor(Number(raw.maxRoomsReached) || 1)));
      base.boost2xTimer = Math.max(0, Number(raw.boost2xTimer) || 0);
      base.boost5xTimer = Math.max(0, Number(raw.boost5xTimer) || 0);
      base.freeBoostCd = Math.max(0, Number(raw.freeBoostCd) || 0);
      if (raw.research && typeof raw.research === 'object') {
        base.research.rev = Math.max(0, Math.min(8, Math.floor(Number(raw.research.rev) || 0)));
        base.research.speed = Math.max(0, Math.min(6, Math.floor(Number(raw.research.speed) || 0)));
        base.research.startCash = Math.max(0, Math.min(5, Math.floor(Number(raw.research.startCash) || 0)));
      }
    }
  } catch (e) {}
  return base;
}

let metaState = loadMetaState();
function saveMetaState() {
  try { localStorage.setItem(META_LS_KEY, JSON.stringify(metaState)); } catch (e) {}
}
function resetMetaState() {
  metaState = defaultMetaState();
  saveMetaState();
}
function getCurrentStageCfg() {
  return STAGES[Math.max(0, Math.min(STAGES.length - 1, metaState.stageIdx))];
}
function getStageDisplayCode(stageIdx = metaState.stageIdx) {
  return `${metaState.season}-${stageIdx + 1}`;
}
function getRoomMaxLv() {
  return (game && game.stage) ? game.stage.goalLv : getCurrentStageCfg().goalLv;
}
function getActiveBoostMult() {
  let m = 1;
  if (metaState.boost2xTimer > 0) m *= 2;
  if (metaState.boost5xTimer > 0) m *= 5;
  if (game && game.feverTimer > 0) m *= 2;
  return m;
}

// =========================================================================
// 3B. 5 COMPLETELY UNIQUE 3D TOY STAGE VENUE ARCHITECTURES (EXACT GRIDS!)
// =========================================================================
function buildAllStageLayouts() {
  // Stage 1-1: Outdoor Sunlit Alley Pink Mini Booth (1 Room!)
  const layout0 = {
    bgKey: 'bg_0', worldH: 1280, bgColor: 0x9b958b,
    barGlowPos: { x: 472, y: 356 }, doorFlarePos: { x: 260, y: 245 },
    valetPos: { x: 178, y: 312 }, lightRigPos: { x: 360, y: 208 },
    street: {
      carLanes: [
        { y: 76, dir: 1, dropX: 260, allowVip: true },
        { y: 1234, dir: -1, allowVip: false }
      ],
      pedLanes: [
        { y: 158, minX: -48, maxX: 768 },
        { y: 1028, minX: -48, maxX: 768 }
      ]
    },
    wp: {
      ENTRANCE:   { x: 260, y: 248 },
      LOBBY_BOT:  { x: 344, y: 492 },
      BAR_CORNER: { x: 478, y: 492 },
      BAR:        { x: 472, y: 496 },
      GIRL_HUB:   { x: 522, y: 556 },
      HALL_ARCH:  { x: 512, y: 520 },
      HALL_TOP:   { x: 512, y: 580 },
      HALL_R01:   { x: 512, y: 678 }
    },
    waitSlots: [{ x: 240, y: 452 }, { x: 196, y: 452 }, { x: 284, y: 452 }, { x: 332, y: 458 }],
    girlSlots: [{ x: 510, y: 544 }, { x: 554, y: 562 }, { x: 516, y: 604 }, { x: 554, y: 620 }],
    salesSlots: [{ x: 346, y: 348 }],
    madamSlots: [{ x: 512, y: 635 }],
    rooms: [{
      id: 0, name: '101호', floor: 1, unlocked: true, lockCost: 0, glowColor: 0xf43f5e, mult: 1.0,
      hallNode: 'HALL_R01',
      rect: { x: 138, y: 548, w: 320, h: 344 },
      tv: { x: 244, y: 566, w: 108, h: 28 },
      karaokePos: { x: 388, y: 618 }, speakerPos: { x: 198, y: 618 },
      door: { x: 458, y: 678 }, servePos: { x: 396, y: 678 },
      maleSeats: [{ x: 196, y: 696, flip: 1 }, { x: 256, y: 842, flip: 1 }],
      girlSeats: [{ x: 196, y: 764, flip: 1 }, { x: 344, y: 842, flip: -1 }],
      choiceSpots: [{ x: 266, y: 650 }, { x: 318, y: 650 }, { x: 368, y: 650 }],
      tableFg: { key: 's1_t0', x: 252, y: 734, z: 788 },
      tablePos: { x: 300, y: 760 },
      bubblePos: { x: 300, y: 716 },
      upBadgePos: { x: 244, y: 732 }
    }]
  };

  // Stage 1-2: Walnut Wood & Emerald Boutique Cocktail Bar (2 Rooms!)
  const layout1 = {
    bgKey: 'bg_1', worldH: 1280, bgColor: 0xd5cbc0,
    barGlowPos: { x: 530, y: 318 }, doorFlarePos: { x: 212, y: 198 },
    valetPos: { x: 128, y: 268 }, lightRigPos: { x: 360, y: 152 },
    street: {
      carLanes: [
        { y: 52, dir: 1, dropX: 212, allowVip: true },
        { y: 1246, dir: -1, allowVip: false }
      ],
      pedLanes: [
        { y: 1202, minX: -48, maxX: 768 }
      ]
    },
    wp: {
      ENTRANCE:   { x: 212, y: 198 },
      LOBBY_BOT:  { x: 294, y: 446 },
      BAR_CORNER: { x: 360, y: 482 },
      BAR:        { x: 462, y: 484 },
      GIRL_HUB:   { x: 536, y: 492 },
      HALL_ARCH:  { x: 360, y: 518 },
      HALL_TOP:   { x: 360, y: 625 },
      HALL_R01:   { x: 360, y: 905 }
    },
    waitSlots: [{ x: 242, y: 320 }, { x: 242, y: 270 }, { x: 298, y: 320 }, { x: 298, y: 270 }],
    girlSlots: [
      { x: 490, y: 492 }, { x: 536, y: 492 }, { x: 582, y: 492 },
      { x: 512, y: 460 }, { x: 560, y: 460 }, { x: 608, y: 492 }
    ],
    salesSlots: [{ x: 156, y: 348 }, { x: 336, y: 350 }],
    madamSlots: [{ x: 360, y: 740 }],
    rooms: [
      {
        id: 0, name: '101호', floor: 1, unlocked: true, lockCost: 0, glowColor: 0x10b981, mult: 1.0,
        hallNode: 'HALL_R01',
        rect: { x: 54, y: 725, w: 236, h: 335 },
        tv: { x: 126, y: 744, w: 108, h: 32 },
        karaokePos: { x: 242, y: 810 }, speakerPos: { x: 110, y: 810 },
        door: { x: 288, y: 905 }, servePos: { x: 244, y: 905 },
        maleSeats: [{ x: 114, y: 924, flip: 1 }, { x: 152, y: 1026, flip: 1 }],
        girlSeats: [{ x: 114, y: 980, flip: 1 }, { x: 222, y: 1026, flip: -1 }],
        choiceSpots: [{ x: 132, y: 846 }, { x: 182, y: 846 }, { x: 230, y: 846 }],
        tableFg: { key: 's2_t0', x: 158, y: 898, z: 988 },
        tablePos: { x: 188, y: 940 },
        bubblePos: { x: 188, y: 904 },
        upBadgePos: { x: 152, y: 906 }
      },
      {
        id: 1, name: '102호', floor: 1, unlocked: false, lockCost: 75, glowColor: 0xf59e0b, mult: 1.25,
        hallNode: 'HALL_R01',
        rect: { x: 430, y: 725, w: 236, h: 335 },
        tv: { x: 486, y: 744, w: 108, h: 32 },
        karaokePos: { x: 478, y: 810 }, speakerPos: { x: 610, y: 810 },
        door: { x: 432, y: 905 }, servePos: { x: 476, y: 905 },
        maleSeats: [{ x: 606, y: 924, flip: -1 }, { x: 568, y: 1026, flip: -1 }],
        girlSeats: [{ x: 606, y: 980, flip: -1 }, { x: 498, y: 1026, flip: 1 }],
        choiceSpots: [{ x: 490, y: 846 }, { x: 538, y: 846 }, { x: 588, y: 846 }],
        tableFg: { key: 's2_t1', x: 502, y: 898, z: 988 },
        tablePos: { x: 532, y: 940 },
        bubblePos: { x: 532, y: 904 },
        upBadgePos: { x: 568, y: 906 }
      }
    ]
  };

  // Stage 1-3: Modern Marble Pastel Hyperpublic (4 Rooms!)
  const s3Base = [
    { name: '101호', side: 'L', row: 0, glow: 0xf43f5e, unlocked: true,  cost: 0,   hall: 'HALL_R01', mult: 1.0 },
    { name: '102호', side: 'R', row: 0, glow: 0x38bdf8, unlocked: false, cost: 75,  hall: 'HALL_R01', mult: 1.2 },
    { name: '103호', side: 'L', row: 1, glow: 0xf59e0b, unlocked: false, cost: 140, hall: 'HALL_R23', mult: 1.45 },
    { name: '104호', side: 'R', row: 1, glow: 0xa855f7, unlocked: false, cost: 220, hall: 'HALL_R23', mult: 1.7 }
  ];
  const layout2 = {
    bgKey: 'bg_2', worldH: 1244, bgColor: 0xebe3d5,
    barGlowPos: { x: 550, y: 175 }, doorFlarePos: { x: 198, y: 80 },
    valetPos: { x: 122, y: 152 }, lightRigPos: { x: 358, y: 72 },
    street: null,
    wp: {
      ENTRANCE:   { x: 198, y: 88 },
      LOBBY_BOT:  { x: 198, y: 392 },
      BAR_CORNER: { x: 360, y: 392 },
      BAR:        { x: 525, y: 298 },
      GIRL_HUB:   { x: 560, y: 358 },
      HALL_ARCH:  { x: 360, y: 440 },
      HALL_TOP:   { x: 360, y: 500 },
      HALL_R01:   { x: 360, y: 644 },
      HALL_R23:   { x: 360, y: 1020 }
    },
    waitSlots: [{ x: 198, y: 386 }, { x: 198, y: 344 }, { x: 198, y: 302 }, { x: 268, y: 344 }],
    girlSlots: [
      { x: 468, y: 342 }, { x: 514, y: 346 }, { x: 560, y: 342 }, { x: 606, y: 346 },
      { x: 650, y: 342 }, { x: 468, y: 384 }, { x: 514, y: 388 }, { x: 560, y: 384 },
      { x: 606, y: 388 }, { x: 650, y: 384 }
    ],
    salesSlots: [{ x: 282, y: 196 }, { x: 112, y: 242 }],
    madamSlots: [{ x: 360, y: 600 }, { x: 360, y: 920 }],
    rooms: s3Base.map((b, id) => {
      const isL = b.side === 'L';
      const ry = b.row === 0 ? 428 : 804;
      const tvY = b.row === 0 ? 444 : 820;
      const tabY = b.row === 0 ? 624 : 1000;
      const doorY = b.row === 0 ? 644 : 1020;
      const seatBaseY = b.row === 0 ? 620 : 996;
      const tablePos = { x: isL ? 152 : 568, y: tabY + 46 };
      return {
        id, name: b.name, floor: 1, unlocked: b.unlocked, lockCost: b.cost, glowColor: b.glow, mult: b.mult,
        hallNode: b.hall,
        rect: { x: isL ? 26 : 464, y: ry, w: 230, h: 368 },
        tv: { x: isL ? 92 : 518, y: tvY, w: 110, h: 44 },
        karaokePos: { x: isL ? 216 : 504, y: tvY + 72 },
        speakerPos: { x: isL ? 66 : 654, y: tvY + 72 },
        door: { x: isL ? 266 : 454, y: doorY },
        servePos: { x: isL ? 222 : 498, y: doorY - 8 },
        maleSeats: isL ? [{ x: 84, y: seatBaseY + 34, flip: 1 }, { x: 118, y: seatBaseY + 146, flip: 1 }]
                       : [{ x: 636, y: seatBaseY + 34, flip: -1 }, { x: 602, y: seatBaseY + 146, flip: -1 }],
        girlSeats: isL ? [{ x: 84, y: seatBaseY + 100, flip: 1 }, { x: 186, y: seatBaseY + 146, flip: -1 }]
                       : [{ x: 636, y: seatBaseY + 100, flip: -1 }, { x: 534, y: seatBaseY + 146, flip: 1 }],
        choiceSpots: isL ? [{ x: 102, y: seatBaseY - 46 }, { x: 152, y: seatBaseY - 46 }, { x: 202, y: seatBaseY - 46 }]
                         : [{ x: 518, y: seatBaseY - 46 }, { x: 568, y: seatBaseY - 46 }, { x: 618, y: seatBaseY - 46 }],
        tableFg: { key: `s3_t${id}`, x: isL ? 122 : 538, y: tabY, z: tabY + 86 },
        tablePos,
        bubblePos: { x: tablePos.x, y: tabY + 8 },
        upBadgePos: { x: tablePos.x + (isL ? -36 : 36), y: tabY + 8 }
      };
    })
  };

  // Stage 1-4: Champagne-Gold Luxury 6-Room Jjumo Lounge (1F 4 + 2F 2!)
  const s4Base = [
    { name: '101호', side: 'L', row: 0, glow: 0xe11d48, unlocked: true,  cost: 0,   hall: 'HALL_R01', mult: 1.0,  floor: 1 },
    { name: '102호', side: 'R', row: 0, glow: 0x2563eb, unlocked: false, cost: 85,  hall: 'HALL_R01', mult: 1.25, floor: 1 },
    { name: '103호', side: 'L', row: 1, glow: 0x10b981, unlocked: false, cost: 160, hall: 'HALL_R23', mult: 1.5,  floor: 1 },
    { name: '104호', side: 'R', row: 1, glow: 0xf59e0b, unlocked: false, cost: 260, hall: 'HALL_R23', mult: 1.8,  floor: 1 },
    { name: '201호', side: 'L', row: 2, glow: 0xa855f7, unlocked: false, cost: 380, hall: 'HALL_R45', mult: 2.2,  floor: 2 },
    { name: '202호', side: 'R', row: 2, glow: 0x14b8a6, unlocked: false, cost: 520, hall: 'HALL_R45', mult: 2.6,  floor: 2 }
  ];
  const s4RowYs = [548, 850, 1150];
  const layout3 = {
    bgKey: 'bg_3', worldH: 1518, bgColor: 0xdad3c7,
    barGlowPos: { x: 525, y: 260 }, doorFlarePos: { x: 195, y: 175 },
    valetPos: { x: 118, y: 216 }, lightRigPos: { x: 360, y: 140 },
    street: {
      carLanes: [
        { y: 46, dir: 1, dropX: 195, allowVip: true }
      ],
      pedLanes: []
    },
    wp: {
      ENTRANCE:   { x: 195, y: 178 },
      LOBBY_BOT:  { x: 204, y: 522 },
      BAR_CORNER: { x: 360, y: 522 },
      BAR:        { x: 482, y: 492 },
      GIRL_HUB:   { x: 540, y: 496 },
      HALL_ARCH:  { x: 360, y: 548 },
      HALL_TOP:   { x: 360, y: 605 },
      HALL_R01:   { x: 360, y: 736 },
      HALL_R23:   { x: 360, y: 1038 },
      HALL_R45:   { x: 360, y: 1338 }
    },
    waitSlots: [{ x: 204, y: 486 }, { x: 204, y: 438 }, { x: 204, y: 390 }, { x: 204, y: 342 }],
    girlSlots: [
      { x: 422, y: 488 }, { x: 468, y: 492 }, { x: 514, y: 488 }, { x: 560, y: 492 }, { x: 606, y: 488 },
      { x: 444, y: 516 }, { x: 490, y: 516 }, { x: 536, y: 516 }, { x: 582, y: 516 }, { x: 620, y: 516 }
    ],
    salesSlots: [{ x: 274, y: 268 }, { x: 336, y: 318 }],
    madamSlots: [{ x: 360, y: 685 }, { x: 360, y: 1255 }],
    rooms: s4Base.map((b, id) => {
      const isL = b.side === 'L';
      const ry = s4RowYs[b.row];
      const tvY = ry + 16;
      const tabY = ry + 148;
      const doorY = ry + 188;
      const tablePos = { x: isL ? 177 : 543, y: tabY + 42 };
      return {
        id, name: b.name, floor: b.floor, unlocked: b.unlocked, lockCost: b.cost, glowColor: b.glow, mult: b.mult,
        hallNode: b.hall,
        rect: { x: isL ? 64 : 448, y: ry, w: 208, h: 296 },
        tv: { x: isL ? 124 : 494, y: tvY, w: 102, h: 30 },
        karaokePos: { x: isL ? 236 : 484, y: tvY + 58 },
        speakerPos: { x: isL ? 96 : 624, y: tvY + 58 },
        door: { x: isL ? 274 : 446, y: doorY },
        servePos: { x: isL ? 234 : 486, y: doorY },
        maleSeats: isL ? [{ x: 104, y: ry + 162, flip: 1 }, { x: 136, y: ry + 264, flip: 1 }]
                       : [{ x: 616, y: ry + 162, flip: -1 }, { x: 584, y: ry + 264, flip: -1 }],
        girlSeats: isL ? [{ x: 104, y: ry + 220, flip: 1 }, { x: 202, y: ry + 264, flip: -1 }]
                       : [{ x: 616, y: ry + 220, flip: -1 }, { x: 518, y: ry + 264, flip: 1 }],
        choiceSpots: isL ? [{ x: 126, y: ry + 114 }, { x: 170, y: ry + 114 }, { x: 214, y: ry + 114 }]
                         : [{ x: 506, y: ry + 114 }, { x: 550, y: ry + 114 }, { x: 594, y: ry + 114 }],
        tableFg: { key: `s4_t${id}`, x: isL ? 150 : 516, y: tabY, z: tabY + 82 },
        tablePos,
        bubblePos: { x: tablePos.x, y: tabY + 6 },
        upBadgePos: { x: tablePos.x + (isL ? -32 : 32), y: tabY + 6 }
      };
    })
  };

  // Stage 1-5: Royal Penthouse 8-Room Mega Club (1F 4 + 2F 4!)
  const s5Base = [
    { name: '101호', side: 'L', row: 0, glow: 0xf43f5e, unlocked: true,  cost: 0,   hall: 'HALL_R01', mult: 1.0,  floor: 1 },
    { name: '102호', side: 'R', row: 0, glow: 0x06b6d4, unlocked: false, cost: 90,  hall: 'HALL_R01', mult: 1.25, floor: 1 },
    { name: '103호', side: 'L', row: 1, glow: 0xa855f7, unlocked: false, cost: 175, hall: 'HALL_R23', mult: 1.55, floor: 1 },
    { name: '104호', side: 'R', row: 1, glow: 0xf97316, unlocked: false, cost: 280, hall: 'HALL_R23', mult: 1.85, floor: 1 },
    { name: '201호', side: 'L', row: 2, glow: 0x22c55e, unlocked: false, cost: 410, hall: 'HALL_R45', mult: 2.25, floor: 2 },
    { name: '202호', side: 'R', row: 2, glow: 0xec4899, unlocked: false, cost: 560, hall: 'HALL_R45', mult: 2.7,  floor: 2 },
    { name: '203호', side: 'L', row: 3, glow: 0x3b82f6, unlocked: false, cost: 740, hall: 'HALL_R67', mult: 3.2,  floor: 2 },
    { name: '204호', side: 'R', row: 3, glow: 0xe879f9, unlocked: false, cost: 960, hall: 'HALL_R67', mult: 3.8,  floor: 2 }
  ];
  const s5RowYs = [504, 816, 1126, 1438];
  const layout4 = {
    bgKey: 'bg_4', worldH: 1840, bgColor: 0x67728c,
    barGlowPos: { x: 525, y: 315 }, doorFlarePos: { x: 206, y: 215 },
    valetPos: { x: 118, y: 260 }, lightRigPos: { x: 360, y: 175 },
    street: null,
    wp: {
      ENTRANCE:   { x: 206, y: 222 },
      LOBBY_BOT:  { x: 252, y: 486 },
      BAR_CORNER: { x: 360, y: 486 },
      BAR:        { x: 466, y: 452 },
      GIRL_HUB:   { x: 530, y: 462 },
      HALL_ARCH:  { x: 360, y: 512 },
      HALL_TOP:   { x: 360, y: 565 },
      HALL_R01:   { x: 360, y: 690 },
      HALL_R23:   { x: 360, y: 1002 },
      HALL_R45:   { x: 360, y: 1312 },
      HALL_R67:   { x: 360, y: 1624 }
    },
    waitSlots: [{ x: 248, y: 458 }, { x: 248, y: 408 }, { x: 248, y: 358 }, { x: 248, y: 308 }],
    girlSlots: [
      { x: 422, y: 454 }, { x: 466, y: 456 }, { x: 510, y: 454 }, { x: 554, y: 456 }, { x: 598, y: 454 },
      { x: 438, y: 482 }, { x: 482, y: 484 }, { x: 526, y: 482 }, { x: 570, y: 484 }, { x: 614, y: 482 },
      { x: 460, y: 468 }, { x: 548, y: 468 }
    ],
    salesSlots: [{ x: 346, y: 276 }, { x: 346, y: 348 }],
    madamSlots: [{ x: 360, y: 650 }, { x: 360, y: 1275 }],
    rooms: s5Base.map((b, id) => {
      const isL = b.side === 'L';
      const ry = s5RowYs[b.row];
      const tvY = ry + 14;
      const tabY = ry + 146;
      const doorY = ry + 186;
      const tablePos = { x: isL ? 184 : 536, y: tabY + 46 };
      return {
        id, name: b.name, floor: b.floor, unlocked: b.unlocked, lockCost: b.cost, glowColor: b.glow, mult: b.mult,
        hallNode: b.hall,
        rect: { x: isL ? 64 : 434, y: ry, w: 222, h: 306 },
        tv: { x: isL ? 120 : 498, y: tvY, w: 102, h: 32 },
        karaokePos: { x: isL ? 248 : 472, y: tvY + 58 },
        speakerPos: { x: isL ? 96 : 624, y: tvY + 58 },
        door: { x: isL ? 284 : 436, y: doorY },
        servePos: { x: isL ? 244 : 476, y: doorY },
        maleSeats: isL ? [{ x: 104, y: ry + 162, flip: 1 }, { x: 140, y: ry + 272, flip: 1 }]
                       : [{ x: 616, y: ry + 162, flip: -1 }, { x: 580, y: ry + 272, flip: -1 }],
        girlSeats: isL ? [{ x: 104, y: ry + 222, flip: 1 }, { x: 208, y: ry + 272, flip: -1 }]
                       : [{ x: 616, y: ry + 222, flip: -1 }, { x: 512, y: ry + 272, flip: 1 }],
        choiceSpots: isL ? [{ x: 128, y: ry + 114 }, { x: 174, y: ry + 114 }, { x: 220, y: ry + 114 }]
                         : [{ x: 500, y: ry + 114 }, { x: 546, y: ry + 114 }, { x: 592, y: ry + 114 }],
        tableFg: { key: `s5_t${id}`, x: isL ? 156 : 508, y: tabY, z: tabY + 90 },
        tablePos,
        bubblePos: { x: tablePos.x, y: tabY + 8 },
        upBadgePos: { x: tablePos.x + (isL ? -34 : 34), y: tabY + 8 }
      };
    })
  };

  return [layout0, layout1, layout2, layout3, layout4];
}

const STAGE_LAYOUTS = buildAllStageLayouts();
let WP = STAGE_LAYOUTS[0].wp;
let WAIT_SLOTS = STAGE_LAYOUTS[0].waitSlots;
let GIRL_LOUNGE_SLOTS = STAGE_LAYOUTS[0].girlSlots;
let SALES_DESK_SLOTS = STAGE_LAYOUTS[0].salesSlots;
let MADAM_PATROL_SLOTS = STAGE_LAYOUTS[0].madamSlots;
let ROOM_CONFIGS = STAGE_LAYOUTS[0].rooms;

const tonedBgCache = {};
function getTonedBgTexture(bgKey) {
  if (tonedBgCache[bgKey]) return tonedBgCache[bgKey];
  const baseTex = textures[bgKey];
  if (!baseTex || !baseTex.baseTexture || !baseTex.baseTexture.resource) return baseTex;
  try {
    const src = baseTex.baseTexture.resource.source;
    const w = src.naturalWidth || src.width || VIEW_W;
    const h = src.naturalHeight || src.height || WORLD_H;
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const g = c.getContext('2d');
    g.filter = 'saturate(0.82) brightness(1.04) contrast(0.94)';
    g.drawImage(src, 0, 0, w, h);
    g.filter = 'none';
    g.fillStyle = 'rgba(248, 244, 236, 0.08)';
    g.fillRect(0, 0, w, h);
    tonedBgCache[bgKey] = PIXI.Texture.from(c);
    return tonedBgCache[bgKey];
  } catch (e) {
    return baseTex;
  }
}

function applyStageLayout(stageIdx) {
  const layout = STAGE_LAYOUTS[Math.max(0, Math.min(STAGE_LAYOUTS.length - 1, stageIdx))];
  WP = layout.wp;
  WAIT_SLOTS = layout.waitSlots;
  GIRL_LOUNGE_SLOTS = layout.girlSlots;
  SALES_DESK_SLOTS = layout.salesSlots;
  MADAM_PATROL_SLOTS = layout.madamSlots;
  ROOM_CONFIGS = layout.rooms;
  WORLD_H = layout.worldH;
  MAX_CAM_Y = Math.max(0, WORLD_H - VIEW_H);
  if (layers && layers.bgSprite && textures[layout.bgKey]) {
    layers.bgSprite.texture = getTonedBgTexture(layout.bgKey);
    layers.bgSprite.width = VIEW_W;
    layers.bgSprite.height = layout.worldH;
  }
  if (app && app.renderer && app.renderer.background) {
    app.renderer.background.color = layout.bgColor;
  }
  if (fitViewportFn) fitViewportFn();
  return layout;
}

const MALE_GUEST_CATALOG = [
  { key: 'guest_biz',    backKey: 'guest_biz_back',   seatKey: 'seat_biz',   pay: 55,  count: 2, isVip: false, trouble: 0.08 },
  { key: 'guest_vip',    backKey: 'guest_vip_back',   seatKey: 'seat_vip',   pay: 115, count: 2, isVip: true,  trouble: 0.08 },
  { key: 'guest_rowdy',  backKey: 'guest_rowdy_back', seatKey: 'seat_rowdy', pay: 75,  count: 2, isVip: false, trouble: 0.42 },
  { key: 'guest_rookie', backKey: 'guest_biz_back',   seatKey: 'seat_biz',   pay: 45,  count: 1, isVip: false, trouble: 0.00 }
];

const GIRL_STYLES = [
  { stand: 'girl_wine',  back: 'girl_wine_back',  seat: 'seat_wine',  accent: 0xf43f5e },
  { stand: 'girl_ivory', back: 'girl_ivory_back', seat: 'seat_ivory', accent: 0xf59e0b },
  { stand: 'girl_blue',  back: 'girl_blue_back',  seat: 'seat_blue',  accent: 0x38bdf8 },
  { stand: 'girl_mint',  back: 'girl_mint_back',  seat: 'seat_mint',  accent: 0x10b981 }
];

function buildPath(fromZone, toZone, roomObj, customEnd) {
  if (fromZone === toZone && !customEnd) return [];
  const pts = [];
  const add = (p) => {
    if (!p) return;
    if (!pts.length || Math.hypot(pts[pts.length - 1].x - p.x, pts[pts.length - 1].y - p.y) > 8) {
      pts.push({ x: p.x, y: p.y });
    }
  };
  const girlHubInHall = WP.GIRL_HUB && WP.BAR_CORNER && WP.GIRL_HUB.y > WP.BAR_CORNER.y + 24;

  if (typeof fromZone === 'number') {
    const r = ROOM_CONFIGS[fromZone];
    if (r) { add(r.door); add(WP[r.hallNode]); }
  } else if (fromZone === 'BAR') {
    add(WP.BAR_CORNER); add(WP.HALL_ARCH);
  } else if (fromZone === 'GIRL_HUB') {
    if (!girlHubInHall) add(WP.BAR_CORNER);
    add(WP.HALL_ARCH);
  } else if (fromZone === 'QUEUE') {
    add(WP.LOBBY_BOT); add(WP.BAR_CORNER); add(WP.HALL_ARCH);
  }

  if (toZone === 'BAR') {
    add(WP.HALL_ARCH); add(WP.BAR_CORNER); add(WP.BAR);
  } else if (toZone === 'GIRL_HUB') {
    add(WP.HALL_ARCH);
    if (!girlHubInHall) add(WP.BAR_CORNER);
    add(customEnd || WP.GIRL_HUB);
  } else if (typeof toZone === 'number') {
    const dest = roomObj || ROOM_CONFIGS[toZone];
    if (dest) {
      add(WP[dest.hallNode]);
      add(dest.door);
      add(customEnd || dest.servePos);
    }
  } else {
    add(customEnd || WP.HALL_TOP);
  }
  return pts;
}

// =========================================================================
// 4. PIXIJS 7 PROCEDURAL TEXTURES, POOLING & ZERO-LEAK CLEANUP
// =========================================================================
let app = null, textures = {}, layers = {}, game = null, nextUid = 1, fitViewportFn = null;

function makeRadialGlow(hex, radius = 140) {
  const c = document.createElement('canvas'); c.width = radius * 2; c.height = radius * 2;
  const g = c.getContext('2d');
  const r = (hex >> 16) & 255, gr = (hex >> 8) & 255, b = hex & 255;
  const grad = g.createRadialGradient(radius, radius, 6, radius, radius, radius);
  grad.addColorStop(0, `rgba(${r},${gr},${b},0.48)`);
  grad.addColorStop(0.5, `rgba(${r},${gr},${b},0.14)`);
  grad.addColorStop(1, `rgba(${r},${gr},${b},0)`);
  g.fillStyle = grad; g.fillRect(0, 0, radius * 2, radius * 2);
  return PIXI.Texture.from(c);
}

function makeSunburstTex(rgba = 'rgba(253, 224, 71, 0.55)') {
  const c = document.createElement('canvas'); c.width = 180; c.height = 180;
  const g = c.getContext('2d'); g.translate(90, 90);
  for (let i = 0; i < 12; i++) {
    g.save(); g.rotate((Math.PI * 2 * i) / 12);
    const grad = g.createLinearGradient(0, 0, 0, -86);
    grad.addColorStop(0, rgba); grad.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grad; g.beginPath(); g.moveTo(0, 0); g.lineTo(-12, -86); g.lineTo(12, -86); g.closePath(); g.fill();
    g.restore();
  }
  return PIXI.Texture.from(c);
}

function makeShadowTex() {
  const c = document.createElement('canvas'); c.width = 96; c.height = 42;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(48, 21, 4, 48, 21, 42);
  grad.addColorStop(0, 'rgba(30,41,59,0.36)'); grad.addColorStop(0.65, 'rgba(30,41,59,0.12)'); grad.addColorStop(1, 'rgba(30,41,59,0)');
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
  grad.addColorStop(0, 'rgba(255,255,255,0.52)'); grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad; g.fillRect(0, 0, 64, 64);
  return PIXI.Texture.from(c);
}

function makeRingTex() {
  const c = document.createElement('canvas'); c.width = 96; c.height = 96;
  const g = c.getContext('2d');
  g.strokeStyle = '#ffffff'; g.lineWidth = 8;
  g.beginPath(); g.arc(48, 48, 40, 0, Math.PI * 2); g.stroke();
  return PIXI.Texture.from(c);
}

function makeSeatRingTex() {
  const c = document.createElement('canvas'); c.width = 64; c.height = 64;
  const g = c.getContext('2d');
  g.fillStyle = 'rgba(236, 72, 153, 0.22)';
  g.strokeStyle = '#ec4899'; g.lineWidth = 4;
  g.beginPath(); g.arc(32, 32, 24, 0, Math.PI * 2); g.fill(); g.stroke();
  return PIXI.Texture.from(c);
}

// Exact Screenshot 4 Red Circle with White Upward Arrow Badge!
function makeUpBadgeTex() {
  const c = document.createElement('canvas'); c.width = 64; c.height = 64;
  const g = c.getContext('2d');
  g.fillStyle = 'rgba(15, 23, 42, 0.28)';
  g.beginPath(); g.arc(32, 36, 25, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#ffffff';
  g.beginPath(); g.arc(32, 31, 25, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#ef4444';
  g.beginPath(); g.arc(32, 31, 21, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#ffffff';
  g.beginPath();
  g.moveTo(32, 17); g.lineTo(44, 30); g.lineTo(37, 30);
  g.lineTo(37, 43); g.lineTo(27, 43); g.lineTo(27, 30); g.lineTo(20, 30);
  g.closePath(); g.fill();
  return PIXI.Texture.from(c);
}

function destroyDisplayTree(obj) {
  if (!obj || obj.destroyed) return;
  if (obj.parent) obj.parent.removeChild(obj);
  if (obj.children && obj.children.length) {
    const kids = obj.children.slice();
    for (let i = 0; i < kids.length; i++) destroyDisplayTree(kids[i]);
  }
  if (obj instanceof PIXI.Text) obj.destroy({ texture: true, baseTexture: true });
  else if (obj instanceof PIXI.Graphics) obj.destroy(true);
  else obj.destroy({ children: false, texture: false, baseTexture: false });
}

function clearLayer(layer) {
  if (!layer || !layer.children || !layer.children.length) return;
  const kids = layer.children.slice();
  for (let i = 0; i < kids.length; i++) {
    if (kids[i]._pooled) releaseSprite(kids[i]);
    else destroyDisplayTree(kids[i]);
  }
}

const spritePool = [];
const emoteTexCache = new Map();
const MAX_VFX = 96;
const MAX_COINS = 24;
const MAX_FLOATS = 22;

function acquireSprite(tex) {
  const sp = spritePool.length > 0 ? spritePool.pop() : new PIXI.Sprite(tex);
  sp.texture = tex; sp.visible = true; sp.alpha = 1; sp.tint = 0xffffff;
  sp.rotation = 0; sp.scale.set(1); sp.anchor.set(0.5);
  sp.blendMode = PIXI.BLEND_MODES.NORMAL; sp._pooled = true;
  return sp;
}

function releaseSprite(sp) {
  if (!sp || sp.destroyed) return;
  if (sp.parent) sp.parent.removeChild(sp);
  sp.visible = false;
  if (spritePool.length < 180) spritePool.push(sp);
  else sp.destroy({ children: false, texture: false, baseTexture: false });
}

function getEmoteTexture(sym, col, size) {
  const key = `${sym}|${col}|${size}`;
  let tex = emoteTexCache.get(key);
  if (tex) return tex;
  const pad = 12;
  const dim = Math.ceil(size * (sym.length > 1 ? 2.1 : 1.5)) + pad * 2;
  const h = Math.ceil(size * 1.5) + pad * 2;
  const c = document.createElement('canvas'); c.width = dim; c.height = h;
  const g = c.getContext('2d');
  g.font = `900 ${size}px sans-serif`;
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  g.lineWidth = 4; g.strokeStyle = '#1e293b';
  g.strokeText(sym, dim / 2, h / 2);
  g.fillStyle = col;
  g.fillText(sym, dim / 2, h / 2);
  tex = PIXI.Texture.from(c);
  emoteTexCache.set(key, tex);
  return tex;
}

// Eatventure-Style Chunky White Low-Poly Cloud Puff Texture (Crate Unboxing & Car Exhaust!)
function makeCloudPuffTex() {
  const c = document.createElement('canvas'); c.width = 84; c.height = 84;
  const g = c.getContext('2d');
  g.fillStyle = 'rgba(203, 213, 225, 0.92)';
  g.beginPath(); g.arc(42, 46, 30, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#ffffff';
  g.beginPath(); g.arc(42, 40, 30, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.arc(26, 44, 18, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.arc(58, 44, 18, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.arc(42, 26, 17, 0, Math.PI * 2); g.fill();
  return PIXI.Texture.from(c);
}

// Crisp Tumbling Paper Confetti Strip for Grand Opening Celebration!
function makeConfettiTex() {
  const c = document.createElement('canvas'); c.width = 20; c.height = 12;
  const g = c.getContext('2d');
  g.fillStyle = '#ffffff';
  g.beginPath(); g.roundRect(1, 1, 18, 10, 3); g.fill();
  return PIXI.Texture.from(c);
}

// Eatventure Investor-Style Vertical Golden Light Pillar (Zero-Text VIP Signal!)
function makeLightPillarTex() {
  const c = document.createElement('canvas'); c.width = 110; c.height = 200;
  const g = c.getContext('2d');
  const vGrad = g.createLinearGradient(0, 190, 0, 8);
  vGrad.addColorStop(0, 'rgba(253, 224, 71, 0.56)');
  vGrad.addColorStop(0.55, 'rgba(250, 204, 21, 0.22)');
  vGrad.addColorStop(1, 'rgba(253, 224, 71, 0)');
  const hGrad = g.createLinearGradient(10, 0, 100, 0);
  hGrad.addColorStop(0, 'rgba(255,255,255,0)');
  hGrad.addColorStop(0.25, 'rgba(255,255,255,1)');
  hGrad.addColorStop(0.75, 'rgba(255,255,255,1)');
  hGrad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = vGrad;
  g.fillRect(14, 6, 82, 184);
  g.globalCompositeOperation = 'destination-in';
  g.fillStyle = hGrad;
  g.fillRect(0, 0, 110, 200);
  g.globalCompositeOperation = 'source-over';
  const baseGrad = g.createRadialGradient(55, 182, 4, 55, 182, 38);
  baseGrad.addColorStop(0, 'rgba(254, 240, 138, 0.85)');
  baseGrad.addColorStop(0.65, 'rgba(250, 204, 21, 0.35)');
  baseGrad.addColorStop(1, 'rgba(250, 204, 21, 0)');
  g.fillStyle = baseGrad;
  g.beginPath(); g.ellipse(55, 182, 38, 15, 0, 0, Math.PI * 2); g.fill();
  return PIXI.Texture.from(c);
}

// Board-Game Pawn Base Role Ring (Instant 0.1s Staff / Hostess / Player Readability!)
function makeRoleRingTex(strokeHex, fillRgba, doubleRing = false) {
  const c = document.createElement('canvas'); c.width = 112; c.height = 56;
  const g = c.getContext('2d');
  g.fillStyle = fillRgba;
  g.beginPath(); g.ellipse(56, 28, 42, 18, 0, 0, Math.PI * 2); g.fill();
  g.strokeStyle = strokeHex;
  g.lineWidth = doubleRing ? 5.5 : 4.5;
  g.beginPath(); g.ellipse(56, 28, 40, 17, 0, 0, Math.PI * 2); g.stroke();
  if (doubleRing) {
    g.strokeStyle = '#ffffff';
    g.lineWidth = 2.2;
    g.beginPath(); g.ellipse(56, 28, 45, 20, 0, 0, Math.PI * 2); g.stroke();
  }
  return PIXI.Texture.from(c);
}

// Eatventure Bold-Outlined Flat Vector Icons for Crisp 28px Speech Bubbles!
function makeFlatBubbleIcon(kind) {
  const c = document.createElement('canvas'); c.width = 96; c.height = 96;
  const g = c.getContext('2d');
  g.lineJoin = 'round'; g.lineCap = 'round';
  const ink = '#1e293b';

  if (kind === 'whiskey') {
    // Bold amber whiskey bottle + rocks glass
    g.fillStyle = '#d97706'; g.strokeStyle = ink; g.lineWidth = 5;
    g.beginPath(); g.roundRect(18, 34, 34, 48, 7); g.fill(); g.stroke();
    g.fillStyle = '#92400e';
    g.beginPath(); g.roundRect(27, 14, 16, 22, 4); g.fill(); g.stroke();
    g.fillStyle = '#fde68a';
    g.fillRect(24, 48, 22, 16);
    g.strokeRect(24, 48, 22, 16);
    // Rocks glass
    g.fillStyle = '#e0f2fe';
    g.beginPath(); g.roundRect(56, 52, 24, 30, 5); g.fill(); g.stroke();
    g.fillStyle = '#f59e0b';
    g.fillRect(59, 63, 18, 16);
  } else if (kind === 'champagne') {
    // Festive emerald/gold champagne bottle with popping golden foam
    g.save(); g.translate(48, 52); g.rotate(-0.32);
    g.fillStyle = '#15803d'; g.strokeStyle = ink; g.lineWidth = 5;
    g.beginPath(); g.roundRect(-16, -12, 32, 48, 9); g.fill(); g.stroke();
    g.fillStyle = '#facc15';
    g.beginPath(); g.roundRect(-7, -36, 14, 26, 4); g.fill(); g.stroke();
    g.fillStyle = '#fef08a';
    g.fillRect(-11, 2, 22, 14);
    g.strokeRect(-11, 2, 22, 14);
    g.restore();
    // Spark bursts
    g.fillStyle = '#facc15'; g.strokeStyle = ink; g.lineWidth = 3.5;
    [[26, 20, 7], [68, 22, 8], [76, 42, 5]].forEach(([sx, sy, sr]) => {
      g.beginPath(); g.arc(sx, sy, sr, 0, Math.PI * 2); g.fill(); g.stroke();
    });
  } else if (kind === 'choice') {
    // Crisp bold-outlined glossy pink heart
    g.fillStyle = '#f43f5e'; g.strokeStyle = ink; g.lineWidth = 5.5;
    g.beginPath();
    g.moveTo(48, 78);
    g.bezierCurveTo(14, 56, 12, 26, 30, 20);
    g.bezierCurveTo(40, 17, 46, 25, 48, 31);
    g.bezierCurveTo(50, 25, 56, 17, 66, 20);
    g.bezierCurveTo(84, 26, 82, 56, 48, 78);
    g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#fda4af';
    g.beginPath(); g.ellipse(32, 33, 7, 4, -0.55, 0, Math.PI * 2); g.fill();
  } else if (kind === 'seal') {
    // Crisp gold bill/check coin stamp
    g.fillStyle = '#22c55e'; g.strokeStyle = ink; g.lineWidth = 5.5;
    g.beginPath(); g.arc(48, 48, 32, 0, Math.PI * 2); g.fill(); g.stroke();
    g.strokeStyle = '#ffffff'; g.lineWidth = 9;
    g.beginPath(); g.moveTo(32, 49); g.lineTo(43, 61); g.lineTo(66, 36); g.stroke();
  } else if (kind === 'trouble') {
    // High-contrast crimson lightning bolt
    g.fillStyle = '#ef4444'; g.strokeStyle = ink; g.lineWidth = 5.5;
    g.beginPath(); g.arc(48, 48, 33, 0, Math.PI * 2); g.fill(); g.stroke();
    g.fillStyle = '#fef08a';
    g.beginPath();
    g.moveTo(52, 22); g.lineTo(31, 52); g.lineTo(46, 52);
    g.lineTo(42, 74); g.lineTo(66, 44); g.lineTo(50, 44);
    g.closePath(); g.fill(); g.stroke();
  } else if (kind === 'crate_arrow') {
    // Eatventure crisp white downward triangle pointer with dark ink border
    g.fillStyle = '#ffffff'; g.strokeStyle = ink; g.lineWidth = 6;
    g.beginPath(); g.moveTo(16, 22); g.lineTo(80, 22); g.lineTo(48, 76); g.closePath();
    g.fill(); g.stroke();
  }
  return PIXI.Texture.from(c);
}

function drawDashedRect(g, x, y, w, h, col = 0xffffff, alpha = 0.85, dash = 12, gap = 8, lineW = 3.5) {
  g.lineStyle(lineW, col, alpha);
  const segs = [
    [x, y, x + w, y],
    [x + w, y, x + w, y + h],
    [x + w, y + h, x, y + h],
    [x, y + h, x, y]
  ];
  segs.forEach(([x1, y1, x2, y2]) => {
    const dist = Math.hypot(x2 - x1, y2 - y1);
    const dx = (x2 - x1) / dist, dy = (y2 - y1) / dist;
    for (let d = 0; d < dist; d += dash + gap) {
      const d2 = Math.min(dist, d + dash);
      g.moveTo(x1 + dx * d, y1 + dy * d);
      g.lineTo(x1 + dx * d2, y1 + dy * d2);
    }
  });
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
    textures.cloudPuff = makeCloudPuffTex();
    textures.confetti = makeConfettiTex();
    textures.lightPillar = makeLightPillarTex();
    textures.ring = makeRingTex();
    textures.seatRing = makeSeatRingTex();
    textures.upBadge = makeUpBadgeTex();
    textures.roleGold = makeRoleRingTex('#f59e0b', 'rgba(254, 240, 138, 0.36)', true);
    textures.roleBlue = makeRoleRingTex('#0284c7', 'rgba(56, 189, 248, 0.28)', false);
    textures.rolePink = makeRoleRingTex('#ec4899', 'rgba(244, 114, 182, 0.26)', false);
    textures.rolePurple = makeRoleRingTex('#9333ea', 'rgba(192, 132, 252, 0.28)', false);
    textures.roleCyan = makeRoleRingTex('#0891b2', 'rgba(34, 211, 238, 0.26)', false);
    textures.flat_whiskey = makeFlatBubbleIcon('whiskey');
    textures.flat_champagne = makeFlatBubbleIcon('champagne');
    textures.flat_choice = makeFlatBubbleIcon('choice');
    textures.flat_seal = makeFlatBubbleIcon('seal');
    textures.flat_trouble = makeFlatBubbleIcon('trouble');
    textures.flat_crate_arrow = makeFlatBubbleIcon('crate_arrow');
    textures.sunburstGold = makeSunburstTex('rgba(250, 204, 21, 0.56)');
    textures.sunburstPink = makeSunburstTex('rgba(244, 114, 182, 0.58)');
    textures.sunburstRed  = makeSunburstTex('rgba(248, 113, 113, 0.58)');
    textures.glowAmber  = makeRadialGlow(0xfbbf24, 140);
    textures.glowRose   = makeRadialGlow(0xf43f5e, 140);
    textures.glowCyan   = makeRadialGlow(0x38bdf8, 140);
    textures.glowViolet = makeRadialGlow(0xc084fc, 140);
    textures.glowGreen  = makeRadialGlow(0x10b981, 140);
  });
}

// =========================================================================
// 5. EATVENTURE-STYLE CIRCULAR PIE LOADER & ZERO-NOISE SPEECH BUBBLES
// =========================================================================
function drawActionPie(gfx, ratio, color = 0x4ade80, radius = 17) {
  if (ratio <= 0.01 || ratio >= 1) {
    if (gfx.visible) { gfx.visible = false; gfx.clear(); gfx._pieKey = ''; }
    return;
  }
  const step = Math.max(1, Math.min(23, Math.round(ratio * 24)));
  const key = `${step}|${color}|${radius}`;
  gfx.visible = true;
  if (gfx._pieKey === key) return;
  gfx._pieKey = key;

  gfx.clear();
  gfx.beginFill(0x334155, 0.94);
  gfx.lineStyle(2.5, 0x1e293b, 0.95);
  gfx.drawCircle(0, 0, radius);
  gfx.endFill();

  const start = -Math.PI / 2;
  const end = start + Math.PI * 2 * (step / 24);
  gfx.lineStyle(0);
  gfx.beginFill(color, 1.0);
  gfx.moveTo(0, 0);
  gfx.arc(0, 0, radius - 2.6, start, end);
  gfx.lineTo(0, 0);
  gfx.endFill();
}

function makeCharNode(texKey, scale = 0.42, opts = {}) {
  const root = new PIXI.Container();
  let halo = null, badge = null, roleRing = null, carrySprite = null;

  const shadow = new PIXI.Sprite(textures.shadow);
  shadow.anchor.set(0.5); shadow.scale.set(0.76, 0.56); shadow.y = 3;
  root.addChild(shadow);

  // Board-Game Pawn Base Role Ring (Instant role contrast against 3D floor!)
  const ringMap = { gold: 'roleGold', blue: 'roleBlue', pink: 'rolePink', purple: 'rolePurple', cyan: 'roleCyan' };
  if (opts.roleRing && textures[ringMap[opts.roleRing]]) {
    roleRing = new PIXI.Sprite(textures[ringMap[opts.roleRing]]);
    roleRing.anchor.set(0.5);
    roleRing.scale.set(opts.roleRing === 'gold' ? 0.68 : 0.60);
    roleRing.y = 2;
    root.addChild(roleRing);
  }

  // VIP Guest: Eatventure Investor-Style Vertical Golden Light Pillar (Zero-text VIP signal!)
  if (opts.isVip) {
    halo = new PIXI.Sprite(textures.lightPillar);
    halo.anchor.set(0.5, 0.92);
    halo.y = 8;
    halo.scale.set(0.86, 0.84);
    halo.blendMode = PIXI.BLEND_MODES.ADD;
    halo.visible = true;
    root.addChild(halo);
  } else if (opts.isGirl || opts.isMadam) {
    halo = new PIXI.Sprite(textures.sunburstPink);
    halo.anchor.set(0.5); halo.y = -44; halo.scale.set(0.46);
    halo.visible = false;
    root.addChild(halo);
  }

  const sprite = new PIXI.Sprite(textures[texKey]);
  sprite.anchor.set(0.5, 0.94); sprite.scale.set(scale);
  root.addChild(sprite);

  // Phase 2 In-Hand Oversized Carry Prop Socket (Whiskey / Champagne held right in front!)
  if (opts.canCarry) {
    carrySprite = new PIXI.Sprite(textures.icon_whiskey);
    carrySprite.anchor.set(0.5, 0.65);
    carrySprite.x = 12;
    carrySprite.y = -34;
    carrySprite.scale.set(0.36);
    carrySprite.visible = false;
    root.addChild(carrySprite);
  }

  const workRing = new PIXI.Graphics();
  workRing.x = 0; workRing.y = -Math.round(212 * scale) - 18;
  workRing.visible = false; workRing._pieKey = '';
  root.addChild(workRing);

  // Only show re-choice heart badge when girl is exiting_free (zero clutter on normal VIP!)
  if (opts.isGirl) {
    badge = new PIXI.Container();
    badge.y = -Math.round(210 * scale) - 14;
    badge.visible = false;
    const ring = new PIXI.Graphics();
    ring.beginFill(0xffffff, 0.98); ring.lineStyle(3, 0x1e293b); ring.drawCircle(0, 0, 18); ring.endFill();
    const ic = new PIXI.Sprite(textures.flat_choice); ic.anchor.set(0.5); ic.scale.set(0.30);
    badge.addChild(ring, ic);
    root.addChild(badge);
  }

  return {
    root, shadow, roleRing, sprite, carrySprite, workRing, baseScale: scale,
    frontTexKey: texKey,
    backTexKey: opts.backKey || null,
    isVipPillar: Boolean(opts.isVip),
    backFacing: false,
    facing: 1, smoothFacing: 1,
    animY: 0, animRot: 0, animSx: 1, animSy: 1,
    wasMoving: false, settleTimer: 0,
    carryPop: 0, spawnPop: opts.spawnPop ? 0.01 : 1,
    vx: 0, vy: 0, moveSpeed: 0, dustCd: 0,
    phaseSeed: Math.random() * 6.28,
    halo, badge
  };
}

// Eatventure Zero-Noise Speech Bubble: Crisp White Circle + Bold Flat Icon + Count Pill!
function makeActionBubble(x, y) {
  const c = new PIXI.Container();
  c.x = x; c.y = y; c.visible = false;

  const sunburst = new PIXI.Sprite(textures.sunburstGold);
  sunburst.anchor.set(0.5); sunburst.scale.set(0.68); sunburst.visible = false;
  c.addChild(sunburst);

  const radar = new PIXI.Sprite(textures.ring);
  radar.anchor.set(0.5); radar.y = -2; radar.visible = false;
  c.addChild(radar);

  const body = new PIXI.Graphics();
  c.addChild(body);

  const arc = new PIXI.Graphics();
  c.addChild(arc);

  const icon = new PIXI.Sprite(textures.flat_choice);
  icon.anchor.set(0.5); icon.scale.set(0.46); icon.y = -2;
  c.addChild(icon);

  const numBadge = new PIXI.Container();
  numBadge.x = 20; numBadge.y = 17; numBadge.visible = false;
  const nbBg = new PIXI.Graphics();
  const nbTxt = new PIXI.Text('1', { fontFamily: 'monospace', fontSize: 12.5, fontWeight: '900', fill: '#ffffff' });
  nbTxt.anchor.set(0.5);
  numBadge.addChild(nbBg, nbTxt);
  c.addChild(numBadge);

  const hand = new PIXI.Sprite(textures.icon_hand);
  hand.anchor.set(0.35, 0.2);
  hand.x = 24; hand.y = 26; hand.scale.set(0.34); hand.rotation = -0.18; hand.visible = false;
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
  glow.scale.set(0.46, 0.30); glow.alpha = 0; glow.visible = false; glow.blendMode = PIXI.BLEND_MODES.ADD;
  c.addChild(glow);
  return { c, screen, glow, tv: room.tv, color: room.glowColor, wasActive: false, lastFrameBucket: -1 };
}

function drawStraightTV(tvObj, active, karaokeLv, fever, animTime, seed) {
  if (!active || karaokeLv <= 0) {
    if (tvObj.wasActive) {
      tvObj.screen.clear();
      tvObj.glow.alpha = 0; tvObj.glow.visible = false;
      tvObj.wasActive = false; tvObj.lastFrameBucket = -1;
    }
    return;
  }
  const bucket = Math.floor(animTime * 12);
  if (tvObj.wasActive && tvObj.lastFrameBucket === bucket) return;
  tvObj.wasActive = true; tvObj.lastFrameBucket = bucket;

  tvObj.screen.clear();
  const { x, y, w, h } = tvObj.tv;
  tvObj.screen.beginFill(fever ? 0x3b0764 : 0x0f172a, 0.95);
  tvObj.screen.drawRoundedRect(x, y, w, h, 4); tvObj.screen.endFill();
  const bars = karaokeLv >= 2 ? 10 : 7, gap = 2.5, bw = (w - gap * (bars + 1)) / bars;
  const pal = (fever || karaokeLv >= 3)
    ? [0xf43f5e, 0xfbbf24, 0x4ade80, 0x38bdf8, 0xc084fc]
    : [tvObj.color, 0xfbbf24, 0x38bdf8, 0x4ade80];
  for (let i = 0; i < bars; i++) {
    const bh = 6 + Math.abs(Math.sin(animTime * (fever ? 12 : 6.8 + karaokeLv) + i * 0.95 + seed * 2)) * (h - 10);
    tvObj.screen.beginFill(pal[i % pal.length], 0.96);
    tvObj.screen.drawRoundedRect(x + gap + i * (bw + gap), y + h - 3 - bh, bw, bh, 2);
    tvObj.screen.endFill();
  }
  tvObj.glow.visible = true;
  tvObj.glow.alpha = (fever ? 0.48 : 0.22 + karaokeLv * 0.06) + Math.sin(animTime * 8 + seed) * 0.06;
}

// Eatventure Dashed Blueprint Slot + Clean Price Pill for Locked Rooms!
function makeLockOverlay(room) {
  const c = new PIXI.Container();
  const { x, y, w, h } = room.rect;
  const dim = new PIXI.Graphics();
  dim.beginFill(0x1e293b, 0.24);
  dim.drawRoundedRect(x + 8, y + 8, w - 16, h - 16, 14);
  dim.endFill();
  drawDashedRect(dim, x + 12, y + 12, w - 24, h - 24, 0xffffff, 0.9, 14, 9, 3.5);
  c.addChild(dim);

  const cx = x + w / 2, cy = y + h / 2;
  const sunburst = new PIXI.Sprite(textures.sunburstGold);
  sunburst.anchor.set(0.5); sunburst.x = cx; sunburst.y = cy - 16;
  sunburst.scale.set(0.85); sunburst.visible = false;
  c.addChild(sunburst);

  const lockWrap = new PIXI.Container();
  lockWrap.x = cx; lockWrap.y = cy - 18;
  const lockIcon = new PIXI.Sprite(textures.icon_lock);
  lockIcon.anchor.set(0.5); lockIcon.scale.set(0.48);
  lockWrap.addChild(lockIcon); c.addChild(lockWrap);

  const pill = new PIXI.Container(); pill.x = cx; pill.y = cy + 40;
  const pBg = new PIXI.Graphics();
  pBg.beginFill(0xffffff, 0.98); pBg.lineStyle(3, 0x1e293b, 1);
  pBg.drawRoundedRect(-54, -19, 108, 38, 19); pBg.endFill();
  const coin = new PIXI.Sprite(textures.icon_coin); coin.anchor.set(0.5); coin.scale.set(0.19); coin.x = -26;
  const priceTxt = new PIXI.Text(formatCompact(room.lockCost), { fontFamily: 'monospace', fontSize: 18, fontWeight: '900', fill: '#dc2626' });
  priceTxt.anchor.set(0.5); priceTxt.x = 12; priceTxt.y = 1;
  pill.addChild(pBg, coin, priceTxt); c.addChild(pill);

  const hand = new PIXI.Sprite(textures.flat_crate_arrow);
  hand.anchor.set(0.5, 1); hand.x = cx; hand.y = cy - 58;
  hand.scale.set(0.46); hand.visible = false;
  c.addChild(hand);

  return { c, sunburst, lockWrap, priceTxt, hand, lastCanBuy: null };
}

// =========================================================================
// 6. STAGE-AWARE EXPONENTIAL ROOM ECONOMY & CLOSED-ZONE MASKING (v7.0)
// =========================================================================
function getStageCostScale(stageId = null) {
  const sid = stageId !== null ? stageId : (game && game.stage ? game.stage.id : metaState.stageIdx);
  return Math.pow(3.2, Math.max(0, sid));
}

function getStageRevScale(stageId = null) {
  const sid = stageId !== null ? stageId : (game && game.stage ? game.stage.id : metaState.stageIdx);
  return Math.pow(2.9, Math.max(0, sid));
}

function getRoomUnlockCost(room, stageId = null) {
  if (!room || room.id === 0) return 0;
  return Math.round(115 * getStageCostScale(stageId) * Math.pow(2.6, room.id - 1));
}

function getRoomNextLvCost(room) {
  if (!room.inStage) return 0;
  if (!room.unlocked) return room.lockCost;
  const maxLv = getRoomMaxLv();
  if (room.lv >= maxLv) return 0;
  return Math.round(12 * getStageCostScale() * Math.pow(2.8, room.id) * Math.pow(1.42, room.lv - 1));
}

function getRoomMilestoneMult(lv) {
  let m = 1;
  if (lv >= 5) m *= 2;
  if (lv >= 10) m *= 2;
  if (lv >= 15) m *= 2;
  if (lv >= 20) m *= 2;
  if (lv >= 25) m *= 2;
  return m;
}

function getNextMilestone(lv) {
  const maxLv = getRoomMaxLv();
  for (let i = 0; i < ROOM_MILESTONES.length; i++) {
    const m = ROOM_MILESTONES[i];
    if (m > maxLv) break;
    if (lv < m) return { prev: i === 0 ? 1 : ROOM_MILESTONES[i - 1], next: m };
  }
  return { prev: maxLv, next: maxLv };
}

function getGlobalRevMult() {
  const f = game.facilities;
  const researchMult = 1 + metaState.research.rev * 0.25;
  const seasonMult = 1 + (metaState.season - 1) * 0.50;
  return (1 + f.karaoke * 0.35) * (1 + (f.sofa - 1) * 0.40) * (1 + f.lighting * 0.25) * researchMult * seasonMult;
}

function getRoomProfitMult(room) {
  const lvGrowth = 1 + Math.max(0, room.lv - 1) * 0.16;
  const mileMult = getRoomMilestoneMult(room.lv);
  const boostMult = (game.roomBoosts[room.id] ? 2 : 1) * (game.roomBoosts[`t2_${room.id}`] ? 3 : 1);
  return Math.pow(2.7, room.id) * lvGrowth * mileMult * boostMult;
}

function getRoomOrderBasePay(room) {
  const liquorMult = 1 + (game.facilities.liquor - 1) * 0.45;
  const raw = 14 * getStageRevScale() * getRoomProfitMult(room) * liquorMult * getGlobalRevMult() * getActiveBoostMult();
  return Math.max(10, Math.round(raw));
}

function getRoomDisplayRevenue(room) {
  return getRoomOrderBasePay(room);
}

function getRoomPlayDuration(room) {
  const baseDur = (game && game.stage) ? game.stage.basePlayDur : 2.1;
  const karaokeSpeed = 1 + game.facilities.karaoke * 0.18;
  const speedLvBonus = 1 + (game ? game.upgrades.speedLv : 0) * 0.14;
  const lvSpeed = 1 + Math.max(0, room.lv - 1) * 0.025;
  return Math.max(0.85, baseDur / (karaokeSpeed * speedLvBonus * lvSpeed));
}

function getStageGoalStats() {
  if (!game || !game.stage) return { sum: 0, total: 25, pct: 0, doneRooms: 0, complete: false };
  const st = game.stage;
  let sum = 0, doneRooms = 0;
  const total = st.maxRooms * st.goalLv;
  for (let i = 0; i < st.maxRooms; i++) {
    const r = game.rooms[i];
    const lv = r.unlocked ? Math.min(st.goalLv, r.lv) : 0;
    sum += lv;
    if (lv >= st.goalLv) doneRooms++;
  }
  return { sum, total, pct: Math.min(1, sum / Math.max(1, total)), doneRooms, complete: sum >= total };
}

function createHostessEntity(idx, spawnPop = false) {
  const style = GIRL_STYLES[idx % GIRL_STYLES.length];
  const slot = GIRL_LOUNGE_SLOTS[idx % GIRL_LOUNGE_SLOTS.length];
  const node = makeCharNode(style.stand, 0.39, {
    isGirl: true, backKey: style.back, roleRing: 'pink', spawnPop
  });
  node.root.x = slot.x; node.root.y = slot.y; node.root.zIndex = Math.round(slot.y);
  layers.entities.addChild(node.root);

  return {
    uid: nextUid++, style, homeSlot: slot, node,
    x: slot.x, y: slot.y, zone: 'GIRL_HUB',
    state: 'idle', roomId: null, seatIdx: -1,
    path: [], walkPhase: Math.random() * 6, freeTimer: 0
  };
}

function createSalesEntity(idx, spawnPop = false) {
  const slot = SALES_DESK_SLOTS[idx % SALES_DESK_SLOTS.length];
  const node = makeCharNode('staff_sales', 0.42, { roleRing: 'cyan', spawnPop });
  node.root.x = slot.x; node.root.y = slot.y; node.root.zIndex = Math.round(slot.y);
  node.facing = 1;
  layers.entities.addChild(node.root);
  return {
    uid: nextUid++, node, x: slot.x, y: slot.y,
    cycleMax: idx === 0 ? 3.2 : 2.6,
    cycleTimer: 1.0 + idx * 0.6
  };
}

function createMadamEntity(idx, spawnPop = false) {
  const slot = MADAM_PATROL_SLOTS[idx % MADAM_PATROL_SLOTS.length];
  const node = makeCharNode('staff_madam', 0.42, {
    isMadam: true, backKey: 'madam_back', roleRing: 'purple', spawnPop
  });
  node.root.x = slot.x; node.root.y = slot.y; node.root.zIndex = Math.round(slot.y);
  layers.entities.addChild(node.root);
  return {
    uid: nextUid++, node, x: slot.x, y: slot.y, homeSlot: slot,
    zone: 'HALL', path: [], walkPhase: 0,
    busyTimer: 0, busyMax: 0.42, task: null
  };
}

function createWorldState(stageIdx = metaState.stageIdx, opts = {}) {
  const safeIdx = Math.max(0, Math.min(STAGES.length - 1, stageIdx));
  const stage = STAGES[safeIdx];
  const layout = applyStageLayout(safeIdx);
  const wrapFirstRoom = Boolean(opts && opts.wrapFirstRoom);

  clearLayer(layers.entities);
  clearLayer(layers.tvs);
  clearLayer(layers.bubbles);
  clearLayer(layers.locks);
  clearLayer(layers.bars);
  clearLayer(layers.vfx);
  clearLayer(layers.lights);
  clearLayer(layers.links);
  if (layers.crates) clearLayer(layers.crates);
  if (layers.street) clearLayer(layers.street);

  const barGlow = new PIXI.Sprite(textures.glowAmber);
  barGlow.anchor.set(0.5); barGlow.x = layout.barGlowPos.x; barGlow.y = layout.barGlowPos.y;
  barGlow.scale.set(1.0, 0.72); barGlow.alpha = 0.22; barGlow.blendMode = PIXI.BLEND_MODES.ADD;
  layers.lights.addChild(barGlow);

  const doorFlare = new PIXI.Sprite(textures.glowAmber);
  doorFlare.anchor.set(0.5); doorFlare.x = layout.doorFlarePos.x; doorFlare.y = layout.doorFlarePos.y;
  doorFlare.scale.set(0.85); doorFlare.alpha = 0; doorFlare.visible = false; doorFlare.blendMode = PIXI.BLEND_MODES.ADD;
  layers.lights.addChild(doorFlare);

  const makeBeam = (x, col) => {
    const g = new PIXI.Graphics();
    g.beginFill(col, 0.12); g.moveTo(0, 0); g.lineTo(-105, 1080); g.lineTo(105, 1080); g.closePath();
    g.endFill(); g.x = x; g.y = -40; g.blendMode = PIXI.BLEND_MODES.ADD; g.visible = false;
    return g;
  };
  const beamL = makeBeam(120, 0xf43f5e);
  const beamR = makeBeam(600, 0xfbbf24);
  layers.lights.addChild(beamL, beamR);

  // Physical Lounge-Wide 3D Toy Facility Props (HIDDEN until installed!)
  const valetProp = new PIXI.Sprite(textures.prop_valet);
  valetProp.anchor.set(0.5, 0.9);
  valetProp.x = layout.valetPos.x; valetProp.y = layout.valetPos.y;
  valetProp.scale.set(0.42); valetProp.zIndex = Math.round(layout.valetPos.y);
  valetProp.visible = false;
  layers.entities.addChild(valetProp);

  const lightRigProp = new PIXI.Sprite(textures.prop_lighting);
  lightRigProp.anchor.set(0.5, 0.5);
  lightRigProp.x = layout.lightRigPos.x; lightRigProp.y = layout.lightRigPos.y;
  lightRigProp.scale.set(0.42); lightRigProp.zIndex = Math.round(layout.lightRigPos.y) + 8;
  lightRigProp.visible = false;
  layers.entities.addChild(lightRigProp);

  // Stage-Specific Rooms (1, 2, 4, 6, or 8 rooms mapped to this stage's unique venue!)
  const rooms = ROOM_CONFIGS.map((rawCfg) => {
    const dynLockCost = getRoomUnlockCost(rawCfg, safeIdx);
    const cfg = { ...rawCfg, lockCost: dynLockCost };
    const inStage = true;
    const isFirstWrapped = wrapFirstRoom && cfg.id === 0;
    const isUnlocked = cfg.id === 0 && !isFirstWrapped;

    const gTex = cfg.id % 4 === 0 ? textures.glowRose : cfg.id % 4 === 1 ? textures.glowCyan : cfg.id % 4 === 2 ? textures.glowAmber : textures.glowViolet;
    const glow = new PIXI.Sprite(gTex);
    glow.anchor.set(0.5); glow.x = cfg.rect.x + cfg.rect.w / 2; glow.y = cfg.rect.y + cfg.rect.h / 2;
    glow.scale.set(0.95, 0.92); glow.alpha = isUnlocked ? 0.12 : 0; glow.visible = isUnlocked; glow.blendMode = PIXI.BLEND_MODES.ADD;
    layers.lights.addChild(glow);

    const tv = makeStraightTV(cfg);
    tv.c.visible = isUnlocked;
    layers.tvs.addChild(tv.c);

    // Subtle Eatventure Dashed Blueprint Slots for uninstalled room facilities
    const blueprintGfx = new PIXI.Graphics();
    layers.bars.addChild(blueprintGfx);

    // Physical Room Toy Props (Karaoke + Gold Speaker)
    const karaokeProp = new PIXI.Sprite(textures.prop_karaoke);
    karaokeProp.anchor.set(0.5, 0.9);
    karaokeProp.x = cfg.karaokePos.x; karaokeProp.y = cfg.karaokePos.y;
    karaokeProp.scale.set(0.32); karaokeProp.zIndex = cfg.karaokePos.y;
    karaokeProp.visible = false;
    layers.entities.addChild(karaokeProp);

    const speakerProp = new PIXI.Sprite(textures.prop_speaker);
    speakerProp.anchor.set(0.5, 0.9);
    speakerProp.x = cfg.speakerPos.x; speakerProp.y = cfg.speakerPos.y;
    speakerProp.scale.set(0.30); speakerProp.zIndex = cfg.speakerPos.y;
    speakerProp.visible = false;
    layers.entities.addChild(speakerProp);

    // Kept off-screen for zero text clutter above rooms (room lv shown cleanly in Popover!)
    const starTxt = new PIXI.Text('', { fontFamily: 'sans-serif', fontSize: 11, fill: '#ffffff' });
    starTxt.visible = false;
    layers.bars.addChild(starTxt);

    // Foreground Coffee Table Depth Cutout
    const tableFg = new PIXI.Sprite(textures[cfg.tableFg.key]);
    tableFg.x = cfg.tableFg.x; tableFg.y = cfg.tableFg.y; tableFg.zIndex = cfg.tableFg.z;
    tableFg.visible = true;
    layers.entities.addChild(tableFg);

    const tableDrink = new PIXI.Sprite(textures.icon_whiskey);
    tableDrink.anchor.set(0.5, 0.85);
    tableDrink.x = cfg.tablePos.x; tableDrink.y = cfg.tablePos.y + 8;
    tableDrink.scale.set(0.30); tableDrink.zIndex = cfg.tableFg.z + 2; tableDrink.visible = false;
    layers.entities.addChild(tableDrink);

    // Bouncing Red Circle Up-Arrow Badge on Room Table
    const upBadge = new PIXI.Sprite(textures.upBadge);
    upBadge.anchor.set(0.5);
    upBadge.x = cfg.upBadgePos.x; upBadge.y = cfg.upBadgePos.y;
    upBadge.scale.set(0.52);
    upBadge.visible = false;
    layers.bubbles.addChild(upBadge);

    const emptySeatRing = new PIXI.Sprite(textures.seatRing);
    emptySeatRing.anchor.set(0.5); emptySeatRing.visible = false;
    layers.bars.addChild(emptySeatRing);

    // Disabled horizontal playBar (unified into single Eatventure Circular Pie!)
    const playBar = new PIXI.Container();
    playBar.visible = false;
    playBar.fill = { width: 1, tint: 0x4ade80 };

    const rolePie = new PIXI.Graphics();
    rolePie.visible = false; rolePie._pieKey = '';
    layers.bars.addChild(rolePie);

    const bubble = makeActionBubble(cfg.bubblePos.x, cfg.bubblePos.y);
    layers.bubbles.addChild(bubble.c);

    const lockOverlay = makeLockOverlay(cfg);
    lockOverlay.c.visible = !isUnlocked && !isFirstWrapped;
    layers.locks.addChild(lockOverlay.c);

    return {
      ...cfg,
      inStage,
      unlocked: isUnlocked,
      unlocking: isFirstWrapped,
      lv: isUnlocked ? 1 : 0,
      state: 'empty',
      guest: null,
      maleNodes: [],
      neededGirls: 0,
      assignedGirls: [],
      choiceGirls: [],
      choiceTimer: 0, choiceMaxTimer: 0.55, autoChoiceDelay: 0,
      timer: 0, maxTimer: 0,
      eventTimer: 0, maxEventTimer: 0,
      ordersLeft: 0,
      champagneTaps: 0, billAmount: 0, drinksServed: 0,
      glow, tv, blueprintGfx, karaokeProp, speakerProp, starTxt,
      tableFg, tableDrink, upBadge, emptySeatRing, playBar, rolePie, bubble, lockOverlay
    };
  });

  const linkGfx = new PIXI.Graphics();
  linkGfx._hadLink = false;
  layers.links.addChild(linkGfx);

  const lucyNode = makeCharNode('lucy_idle', 0.44, {
    backKey: 'lucy_back', roleRing: 'gold', canCarry: true
  });
  lucyNode.root.x = WP.BAR.x + 12; lucyNode.root.y = WP.BAR.y; lucyNode.root.zIndex = Math.round(lucyNode.root.y);
  layers.entities.addChild(lucyNode.root);

  const initWaiters = stage.initWaiters ?? 0;
  const waiters = [];
  for (let wi = 0; wi < initWaiters; wi++) {
    const wx = WP.BAR.x - 24 - wi * 18, wy = WP.BAR.y;
    const wNode = makeCharNode('waiter_idle', 0.42, {
      backKey: 'waiter_back', roleRing: 'blue', canCarry: true
    });
    wNode.root.x = wx; wNode.root.y = wy; wNode.root.zIndex = Math.round(wy);
    layers.entities.addChild(wNode.root);
    waiters.push({
      node: wNode, x: wx, y: wy,
      zone: 'BAR', path: [], walkPhase: 0, carryingDrink: false, carryingItem: null, idleZTimer: 0.6 + wi * 0.3,
      busyTimer: 0, busyMax: stage.baseServeDur, busyKind: 'serve', busyColor: 0x4ade80,
      pendingRoomId: undefined, task: null
    });
  }

  const initGirls = stage.initGirls ?? 0;
  const girls = Array.from({ length: initGirls }, (_, i) => createHostessEntity(i, false));
  const startCash = Math.round(stage.startCash * (1 + metaState.research.startCash * 0.50));

  return {
    mode: 'intro',
    stage,
    layout,
    lastDt: 1 / 60,
    stageElapsed: 0,
    stageCleared: false,
    elapsed: 0, animTime: 0, hudTimer: 0,
    camY: 0, targetCamY: 0,
    cash: startCash, totalEarned: startCash,
    gems: metaState.gems,
    combo: 0, maxCombo: 0, servedTeams: 0, rechoiceCount: 0, sealCount: 0,
    feverGauge: 15, feverTimer: 0,
    eventTimer: 12, eventActive: false, eventLife: 0, eventGems: 10,
    shakeTime: 0, shakePower: 0, doorFlareAlpha: 0,
    spawnTimer: 0.35, autoSeatTimer: 0.15,
    facilities: { karaoke: 0, lighting: 0, speaker: 0, valet: 0, liquor: 1, sofa: 1 },
    roomBoosts: {},
    upgrades: {
      girls: initGirls, waiters: initWaiters, sales: 0, madams: 0,
      openRooms: wrapFirstRoom ? 0 : 1,
      speedLv: 0, inviteLv: 0, instantLv: 0, perfectLv: 0
    },
    skills: { vipActive: 0, vipCd: 0, calmActive: 0, calmCd: 0 },
    streetCars: [], pedestrians: [], streetCarTimer: 0.9, pedTimer: 1.1,
    rooms, linkGfx, barGlow, doorFlare, beamL, beamR, valetProp, lightRigProp,
    waiting: [], walkingGuests: [], girls,
    lucy: {
      node: lucyNode, x: WP.BAR.x + 12, y: WP.BAR.y,
      zone: 'BAR', path: [], walkPhase: 0, carryingDrink: false, carryingItem: null, idleZTimer: 0,
      busyTimer: 0, busyMax: stage.baseServeDur, busyKind: 'serve', busyColor: 0x4ade80,
      pendingRoomId: undefined, task: null, priorityQueue: []
    },
    waiters,
    salesTeam: [],
    madams: [],
    crates: [],
    pendingCrates: {},
    vfxList: [], coins: [], floats: [], stamps: []
  };
}

function syncFacilityVisuals() {
  if (!game) return;
  game.valetProp.visible = game.facilities.valet > 0;
  game.lightRigProp.visible = game.facilities.lighting > 0;
  const st = game.stage;
  const pend = game.pendingCrates || {};
  game.rooms.forEach((r) => {
    r.tableFg.visible = true;
    r.karaokeProp.visible = r.unlocked && game.facilities.karaoke > 0;
    r.speakerProp.visible = r.unlocked && game.facilities.speaker > 0;
    r.starTxt.visible = false;
    if (r.blueprintGfx) {
      r.blueprintGfx.clear();
      if (r.unlocked && st) {
        if (st.allowKaraoke && game.facilities.karaoke === 0 && !pend.fac_karaoke) {
          drawDashedRect(r.blueprintGfx, r.karaokePos.x - 18, r.karaokePos.y - 26, 36, 26, 0xffffff, 0.52, 6, 5, 2.2);
        }
        if (st.allowSpeaker && game.facilities.speaker === 0 && !pend.fac_speaker) {
          drawDashedRect(r.blueprintGfx, r.speakerPos.x - 16, r.speakerPos.y - 24, 32, 24, 0xffffff, 0.52, 6, 5, 2.2);
        }
      }
    }
    refreshTableDrink(r);
  });
}

// =========================================================================
// 7. POOLED, ZERO-LEAK JUICY VISUAL EFFECTS + EATVENTURE CRATE UNBOXING
// =========================================================================
function triggerShake(power = 6, dur = 0.20) {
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
  const n = Math.min(count, roomLeft, 16);
  for (let i = 0; i < n; i++) {
    const sp = acquireSprite(textures.sparkle);
    sp.x = x; sp.y = y; sp.tint = tint; sp.blendMode = PIXI.BLEND_MODES.ADD;
    const sc = 0.28 + Math.random() * 0.44; sp.scale.set(sc);
    const ang = (Math.PI * 2 * i) / n + Math.random() * 0.5;
    const spd = 75 + Math.random() * 145;
    layers.vfx.addChild(sp);
    game.vfxList.push({ sprite: sp, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 55, vr: (Math.random() - 0.5) * 9, life: 0.45 + Math.random() * 0.26, maxLife: 0.72, baseScale: sc });
  }
}

// Eatventure Signature White Low-Poly Puff Cloud Explosion on Crate Unbox!
function spawnSmokePoof(x, y, count = 10) {
  const roomLeft = MAX_VFX - game.vfxList.length;
  if (roomLeft <= 0) return;
  const n = Math.min(count, roomLeft, 12);
  for (let i = 0; i < n; i++) {
    const sp = acquireSprite(textures.cloudPuff);
    const ang = (Math.PI * 2 * i) / n + (Math.random() - 0.5) * 0.35;
    const spd = 52 + Math.random() * 88;
    const sc = 0.52 + Math.random() * 0.42;
    sp.x = x + Math.cos(ang) * 10;
    sp.y = y + Math.sin(ang) * 8;
    sp.scale.set(sc * 0.45);
    sp.alpha = 0.98;
    layers.vfx.addChild(sp);
    game.vfxList.push({
      sprite: sp,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - 26,
      vr: (Math.random() - 0.5) * 3.5,
      life: 0.42 + Math.random() * 0.14,
      maxLife: 0.54,
      baseScale: sc,
      puff: true
    });
  }
}

// Eatventure Coin Fountain Pop on Every Drink Delivery & Bill!
function spawnCoinFountain(x, y, count = 5) {
  const roomLeft = MAX_VFX - game.vfxList.length;
  if (roomLeft <= 0) return;
  const n = Math.min(count, roomLeft, 8);
  for (let i = 0; i < n; i++) {
    const sp = acquireSprite(textures.icon_coin);
    sp.x = x + (Math.random() - 0.5) * 18;
    sp.y = y - 10;
    const sc = 0.20 + Math.random() * 0.05;
    sp.scale.set(sc);
    layers.vfx.addChild(sp);
    game.vfxList.push({
      sprite: sp,
      vx: (Math.random() - 0.5) * 125,
      vy: -135 - Math.random() * 85,
      vr: (Math.random() - 0.5) * 10,
      life: 0.52 + Math.random() * 0.15,
      maxLife: 0.65,
      baseScale: sc,
      coinPop: true
    });
  }
}

// Eatventure 3-Step Cascading "z -> Z -> Z" Idle Sleep Animation!
function spawnSleepZzz(x, y) {
  const tiers = [
    { ch: 'z', sz: 13, ox: 2,  oy: -30, vy: -24, life: 0.72 },
    { ch: 'Z', sz: 16, ox: 11, oy: -44, vy: -27, life: 0.88 },
    { ch: 'Z', sz: 19, ox: 20, oy: -60, vy: -30, life: 1.04 }
  ];
  tiers.forEach((tr) => {
    if (game.floats.length >= MAX_FLOATS) return;
    const sp = acquireSprite(getEmoteTexture(tr.ch, '#ffffff', tr.sz));
    sp.x = x + tr.ox; sp.y = y + tr.oy;
    layers.vfx.addChild(sp);
    game.floats.push({ sprite: sp, vy: tr.vy, life: tr.life, maxLife: tr.life, sway: tr.ox * 0.2, isOwnedText: false });
  });
}

function spawnShockwave(x, y, color = 0x38bdf8, maxScale = 3.6) {
  if (game.vfxList.length >= MAX_VFX) return;
  const sp = acquireSprite(textures.ring);
  sp.x = x; sp.y = y; sp.tint = color; sp.alpha = 0.92;
  sp.scale.set(0.55);
  layers.vfx.addChild(sp);
  game.vfxList.push({ sprite: sp, vx: 0, vy: 0, vr: 0, life: 0.36, maxLife: 0.36, ripple: true, maxScale, baseScale: 0.55 });
}

function spawnIceMist(x, y) {
  if (game.vfxList.length >= MAX_VFX) return;
  const sp = acquireSprite(textures.mist);
  sp.x = x + (Math.random() - 0.5) * 24; sp.y = y - 10;
  sp.scale.set(0.32); sp.alpha = 0.38;
  layers.vfx.addChild(sp);
  game.vfxList.push({ sprite: sp, vx: (Math.random() - 0.5) * 14, vy: -24 - Math.random() * 14, vr: 0.4, life: 0.80, maxLife: 0.80, baseScale: 0.52, mist: true });
}

function spawnEmote(x, y, sym, col, size = 20) {
  if (game.floats.length >= MAX_FLOATS) return;
  const sp = acquireSprite(getEmoteTexture(sym, col, size));
  sp.x = x + (Math.random() - 0.5) * 20; sp.y = y - 48;
  layers.vfx.addChild(sp);
  game.floats.push({ sprite: sp, vy: -38, life: 0.90, maxLife: 0.90, sway: Math.random() * 6, isOwnedText: false });
}

function spawnCoinMagnet(x, y, count = 8, isDiamond = false) {
  const roomLeft = MAX_COINS - game.coins.length;
  if (roomLeft <= 0) return;
  const n = Math.min(count, roomLeft, 10);
  const tex = isDiamond ? textures.icon_diamond : textures.icon_coin;
  const tx = isDiamond ? 230 : 95;
  for (let i = 0; i < n; i++) {
    const sp = acquireSprite(tex);
    sp.x = x + (Math.random() - 0.5) * 40; sp.y = y + (Math.random() - 0.5) * 22;
    sp.scale.set(0.24); layers.vfx.addChild(sp);
    game.coins.push({
      sprite: sp, sx: sp.x, sy: sp.y,
      cx: sp.x + (Math.random() - 0.5) * 160, cy: sp.y - 110 - Math.random() * 80,
      tx, ty: game.camY - 24, t: -i * 0.04, dur: 0.55 + Math.random() * 0.14
    });
  }
}

function spawnNumPop(x, y, text, color = '#fde047', size = 24) {
  if (game.floats.length >= MAX_FLOATS) {
    const oldest = game.floats.shift();
    if (oldest) {
      if (oldest.isOwnedText) destroyDisplayTree(oldest.sprite);
      else releaseSprite(oldest.sprite);
    }
  }
  const t = new PIXI.Text(text, {
    fontFamily: 'monospace', fontSize: size, fontWeight: '900',
    fill: color, stroke: '#1e293b', strokeThickness: 5
  });
  t.anchor.set(0.5); t.x = x; t.y = y; layers.vfx.addChild(t);
  game.floats.push({ sprite: t, vy: -64, life: 0.95, maxLife: 0.95, isOwnedText: true });
}

function spawnSealStamp(x, y) {
  const sp = acquireSprite(textures.icon_seal);
  sp.x = x; sp.y = y - 16; sp.scale.set(1.8); sp.rotation = -0.18;
  layers.vfx.addChild(sp);
  game.stamps.push({ sp, life: 0.90, maxLife: 0.90 });
  spawnShockwave(x, y - 16, 0xfbbf24, 4.2);
}

function spawnStepDust(x, y) {
  if (!game || game.vfxList.length >= MAX_VFX - 6) return;
  const sp = acquireSprite(textures.mist);
  sp.x = x + (Math.random() - 0.5) * 10; sp.y = y - 2;
  sp.scale.set(0.15); sp.alpha = 0.28; sp.tint = 0xfffbf0;
  layers.vfx.addChild(sp);
  game.vfxList.push({
    sprite: sp,
    vx: (Math.random() - 0.5) * 16,
    vy: -6 - Math.random() * 8,
    vr: 0.25, life: 0.26, maxLife: 0.26, baseScale: 0.20, dust: true
  });
}

// Phase 2 Interactive VIP Gift Crate Drop -> Tap -> White Smoke Poof Unboxing!
function spawnCrate(x, y, onUnbox, opts = {}) {
  if (!game || !layers.crates) { if (onUnbox) onUnbox(); return null; }
  const c = new PIXI.Container();
  c.x = x; c.y = y;
  c.zIndex = Math.round(y) + 20;

  const sh = new PIXI.Sprite(textures.shadow);
  sh.anchor.set(0.5); sh.scale.set(0.86, 0.62); sh.y = 4;
  c.addChild(sh);

  const box = new PIXI.Sprite(textures.crate_vip || textures.icon_lock);
  box.anchor.set(0.5, 0.88);
  const bScale = opts.big ? 0.62 : 0.48;
  box.scale.set(bScale);
  box.y = -95;
  c.addChild(box);

  const arrow = new PIXI.Sprite(textures.flat_crate_arrow);
  arrow.anchor.set(0.5, 1);
  arrow.y = opts.big ? -96 : -78;
  arrow.scale.set(0.46);
  c.addChild(arrow);

  layers.crates.addChild(c);
  const crate = {
    uid: nextUid++, c, sh, box, arrow,
    x, y, bScale, dropT: 0, age: 0,
    onUnbox, opened: false
  };
  game.crates.push(crate);
  AudioEngine.play('tap');
  return crate;
}

function openCrate(crate) {
  if (!crate || crate.opened) return false;
  crate.opened = true;
  const idx = game.crates.indexOf(crate);
  if (idx >= 0) game.crates.splice(idx, 1);
  destroyDisplayTree(crate.c);

  spawnSmokePoof(crate.x, crate.y - 16, 11);
  spawnSparkles(crate.x, crate.y - 20, 0xfde047, 10);
  AudioEngine.play('crate');
  triggerShake(4.2, 0.14);
  if (crate.onUnbox) crate.onUnbox();
  return true;
}

function openAllCrates() {
  if (!game || !game.crates.length) return;
  const list = game.crates.slice();
  list.forEach((cr) => openCrate(cr));
}

function updateCrates(dt) {
  if (!game || !game.crates.length) return;
  for (let i = game.crates.length - 1; i >= 0; i--) {
    const cr = game.crates[i];
    cr.age += dt;
    if (cr.dropT < 1) {
      cr.dropT = Math.min(1, cr.dropT + dt * 3.4);
      const t = cr.dropT;
      // Snappy gravity drop with elastic bounce on ground impact
      let offsetY = 0, sx = 1, sy = 1;
      if (t < 0.58) {
        const p = t / 0.58;
        offsetY = -95 * (1 - p * p);
      } else {
        const b = (t - 0.58) / 0.42;
        const bounce = Math.abs(Math.sin(b * Math.PI)) * (1 - b);
        offsetY = -18 * bounce;
        sx = 1 + (1 - b) * 0.16 * Math.cos(b * Math.PI * 2);
        sy = 1 - (1 - b) * 0.14 * Math.cos(b * Math.PI * 2);
      }
      cr.box.y = offsetY;
      cr.box.scale.set(cr.bScale * sx, cr.bScale * sy);
      cr.sh.scale.set(0.86 - Math.min(0.4, Math.abs(offsetY) / 240), 0.62 - Math.min(0.28, Math.abs(offsetY) / 340));
    } else {
      const wig = Math.sin(game.animTime * 6.2 + cr.uid);
      const pulse = Math.abs(Math.sin(game.animTime * 3.8 + cr.uid));
      cr.box.y = -pulse * 3;
      cr.box.rotation = wig * 0.055;
      cr.box.scale.set(cr.bScale * (1 + (1 - pulse) * 0.04), cr.bScale * (1 + pulse * 0.045));
    }
    const bob = Math.abs(Math.sin(game.animTime * 6.5 + cr.uid)) * 10;
    cr.arrow.y = (cr.bScale > 0.55 ? -96 : -78) - bob;
  }
}

// =========================================================================
// 7B. PHASE 3 — GRAND OPENING CONFETTI, GANGNAM STREET TRAFFIC & PEDESTRIANS
// =========================================================================
const CONFETTI_PALETTE = [0xfde047, 0xf43f5e, 0x38bdf8, 0x4ade80, 0xc084fc, 0xfb923c];
const STREET_CAR_POOL = ['car_red', 'car_white', 'car_vip_black'];
const STREET_PED_POOL = ['guest_biz', 'guest_rookie', 'girl_ivory', 'girl_blue', 'girl_mint'];

function spawnConfettiBurst(count = 34) {
  if (!game || !layers.vfx || !textures.confetti) return;
  const roomLeft = MAX_VFX - game.vfxList.length;
  if (roomLeft <= 0) return;
  const n = Math.min(count, roomLeft, 36);
  const topY = game.camY + 12;
  for (let i = 0; i < n; i++) {
    const sp = acquireSprite(textures.confetti);
    const fromLeft = i % 2 === 0;
    sp.x = fromLeft ? (80 + Math.random() * 240) : (400 + Math.random() * 240);
    sp.y = topY + Math.random() * 90;
    sp.tint = CONFETTI_PALETTE[i % CONFETTI_PALETTE.length];
    const sc = 0.65 + Math.random() * 0.55;
    sp.scale.set(sc);
    sp.rotation = Math.random() * Math.PI * 2;
    layers.vfx.addChild(sp);
    game.vfxList.push({
      sprite: sp,
      vx: (fromLeft ? 1 : -1) * (35 + Math.random() * 95) + (Math.random() - 0.5) * 60,
      vy: 75 + Math.random() * 115,
      vr: (Math.random() - 0.5) * 9.5,
      swayPhase: Math.random() * 6.28,
      flipSpeed: 7 + Math.random() * 7,
      life: 1.55 + Math.random() * 0.75,
      maxLife: 2.25,
      baseScale: sc,
      confetti: true
    });
  }
}

function spawnExhaustPuff(x, y, dir = 1) {
  if (!game || !layers.street || !textures.cloudPuff) return;
  if (game.vfxList.length >= MAX_VFX - 10) return;
  const sp = acquireSprite(textures.cloudPuff);
  sp.x = x;
  sp.y = y + (Math.random() - 0.5) * 4;
  const sc = 0.22 + Math.random() * 0.14;
  sp.scale.set(sc * 0.6);
  sp.alpha = 0.90;
  layers.street.addChild(sp);
  game.vfxList.push({
    sprite: sp,
    vx: -dir * (28 + Math.random() * 24),
    vy: -6 - Math.random() * 10,
    vr: (Math.random() - 0.5) * 2.4,
    life: 0.44 + Math.random() * 0.14,
    maxLife: 0.56,
    baseScale: sc,
    puff: true
  });
}

function spawnFirstRoomOpeningCrate() {
  if (!game || !game.rooms || !game.rooms[0]) return;
  const r0 = game.rooms[0];
  if (r0.unlocked) return;
  r0.unlocking = true;
  r0.lockOverlay.c.visible = false;
  const cx = r0.rect.x + r0.rect.w / 2;
  const cy = r0.rect.y + r0.rect.h / 2;
  const crate = spawnCrate(cx, cy + 18, () => {
    r0.unlocked = true;
    r0.unlocking = false;
    r0.lv = 1;
    game.upgrades.openRooms = game.rooms.filter((r) => r.inStage && r.unlocked).length;
    metaState.maxRoomsReached = Math.max(metaState.maxRoomsReached, game.upgrades.openRooms);
    saveMetaState();
    syncFacilityVisuals();
    AudioEngine.play('milestone');
    triggerShake(6.5, 0.22);
    spawnShockwave(cx, cy, 0x22c55e, 4.6);
    spawnConfettiBurst(24);
    spawnNumPop(cx, cy - 26, `${r0.name} GRAND OPEN!`, '#4ade80', 25);
    spawnMaleGuest(true, 1);
    spawnStreetCar(true);
    syncHudDom(true);
  }, { big: true });
  if (crate) crate.roomId = 0;
}

function spawnStreetCar(forceVip = false) {
  if (!game || !layers.street || !game.layout || !game.layout.street) return false;
  const lanes = game.layout.street.carLanes || [];
  if (!lanes.length || game.streetCars.length >= 3) return false;

  const lane = forceVip
    ? (lanes.find((l) => l.allowVip) || lanes[0])
    : lanes[Math.floor(Math.random() * lanes.length)];
  if (!lane) return false;

  // Avoid spawning directly on top of another car in the same lane
  const dir = lane.dir || 1;
  const startX = dir > 0 ? -115 : VIEW_W + 115;
  const tooClose = game.streetCars.some((c) => Math.abs(c.y - lane.y) < 20 && Math.abs(c.x - startX) < 210);
  if (tooClose) return false;

  const isVipCar = forceVip || (lane.allowVip && Math.random() < (game.skills && game.skills.vipActive > 0 ? 0.72 : 0.34));
  const texKey = isVipCar ? 'car_vip_black' : STREET_CAR_POOL[Math.floor(Math.random() * 2)];
  const tex = textures[texKey];
  if (!tex) return false;

  const c = new PIXI.Container();
  c.x = startX; c.y = lane.y; c.zIndex = Math.round(lane.y);

  const sh = new PIXI.Sprite(textures.shadow);
  sh.anchor.set(0.5); sh.scale.set(1.55, 0.74); sh.y = 14; sh.alpha = 0.55;
  c.addChild(sh);

  const sp = new PIXI.Sprite(tex);
  sp.anchor.set(0.5, 0.72);
  const baseScale = isVipCar ? 0.58 : 0.54;
  sp.scale.set(dir * baseScale, baseScale);
  c.addChild(sp);

  layers.street.addChild(c);
  const willDrop = Boolean(lane.allowVip && isVipCar && lane.dropX && !game.streetCars.some((o) => o.willDrop && !o.dropped));
  game.streetCars.push({
    c, sp, dir, baseScale,
    x: startX, y: lane.y,
    speed: isVipCar ? 155 : (165 + Math.random() * 55),
    curSpeed: isVipCar ? 155 : 175,
    exhaustCd: 0.08,
    willDrop, dropX: lane.dropX || 240, pauseTimer: 0, dropped: false,
    phase: Math.random() * 6.28
  });
  return true;
}

function spawnPedestrian() {
  if (!game || !layers.street || !game.layout || !game.layout.street) return false;
  const lanes = game.layout.street.pedLanes || [];
  if (!lanes.length || game.pedestrians.length >= 3) return false;

  const lane = lanes[Math.floor(Math.random() * lanes.length)];
  const dir = Math.random() < 0.5 ? 1 : -1;
  const startX = dir > 0 ? lane.minX : lane.maxX;
  const texKey = STREET_PED_POOL[Math.floor(Math.random() * STREET_PED_POOL.length)];
  const tex = textures[texKey];
  if (!tex) return false;

  const c = new PIXI.Container();
  c.x = startX; c.y = lane.y + (Math.random() - 0.5) * 10; c.zIndex = Math.round(c.y);

  const sh = new PIXI.Sprite(textures.shadow);
  sh.anchor.set(0.5); sh.scale.set(0.62, 0.44); sh.y = 2; sh.alpha = 0.55;
  c.addChild(sh);

  const sp = new PIXI.Sprite(tex);
  sp.anchor.set(0.5, 0.94);
  const baseScale = 0.33;
  sp.scale.set(dir * baseScale, baseScale);
  c.addChild(sp);

  layers.street.addChild(c);
  game.pedestrians.push({
    c, sp, sh, dir, baseScale,
    x: startX, y: c.y,
    minX: lane.minX, maxX: lane.maxX,
    speed: 58 + Math.random() * 28,
    walkPhase: Math.random() * 6.28
  });
  return true;
}

function updateStreetTraffic(dt) {
  if (!game || !game.layout || !game.layout.street) return;

  // 1. Spawn ambient Gangnam street cars
  game.streetCarTimer -= dt;
  if (game.streetCarTimer <= 0) {
    spawnStreetCar(false);
    const vipFast = game.skills && game.skills.vipActive > 0 ? 0.65 : 1.0;
    game.streetCarTimer = (3.4 + Math.random() * 3.2) * vipFast;
  }

  // 2. Update moving street cars + Eatventure tailpipe white puff clouds + VIP valet drop-off
  for (let i = game.streetCars.length - 1; i >= 0; i--) {
    const car = game.streetCars[i];
    if (car.pauseTimer > 0) {
      car.pauseTimer -= dt;
      car.curSpeed *= 0.78;
      car.sp.y = Math.sin(game.animTime * 22 + car.phase) * 0.7;
      if (car.pauseTimer <= 0) {
        // Peel-out exhaust puff burst!
        for (let k = 0; k < 3; k++) {
          spawnExhaustPuff(car.x - car.dir * (48 + k * 8), car.y + 4, car.dir);
        }
      }
    } else {
      let targetSpd = car.speed;
      if (car.willDrop && !car.dropped) {
        const distToDrop = (car.dropX - car.x) * car.dir;
        if (distToDrop <= 12 && distToDrop >= -30) {
          car.dropped = true;
          car.pauseTimer = 0.78;
          spawnSparkles(car.x, car.y + 16, 0xfde047, 8);
          targetSpd = 0;
        } else if (distToDrop > 12 && distToDrop < 110) {
          targetSpd = Math.max(48, car.speed * (distToDrop / 110));
        }
      }
      // Keep safe following gap behind slower/valet-paused cars in the same lane
      for (let j = 0; j < game.streetCars.length; j++) {
        if (j === i) continue;
        const other = game.streetCars[j];
        if (other.dir !== car.dir || Math.abs(other.y - car.y) > 20) continue;
        const gap = (other.x - car.x) * car.dir;
        if (gap > 0 && gap < 165) {
          targetSpd = gap < 122 ? 0 : Math.min(targetSpd, Math.max(24, other.curSpeed * 0.85));
        }
      }
      car.curSpeed += (targetSpd - car.curSpeed) * Math.min(1, dt * 6);
      car.x += car.dir * car.curSpeed * dt;
      car.c.x = car.x;
      car.sp.y = Math.sin(game.animTime * 16 + car.phase) * 1.4;

      // Emit Eatventure signature trailing white low-poly puffs!
      car.exhaustCd -= dt;
      if (car.exhaustCd <= 0 && car.curSpeed > 40) {
        car.exhaustCd = 0.16;
        spawnExhaustPuff(car.x - car.dir * 52, car.y + 5, car.dir);
      }
    }

    if ((car.dir > 0 && car.x > VIEW_W + 145) || (car.dir < 0 && car.x < -145)) {
      destroyDisplayTree(car.c);
      game.streetCars.splice(i, 1);
    }
  }

  // 3. Spawn & waddle ambient exterior sidewalk pedestrians
  game.pedTimer -= dt;
  if (game.pedTimer <= 0) {
    spawnPedestrian();
    game.pedTimer = 3.2 + Math.random() * 3.8;
  }

  for (let i = game.pedestrians.length - 1; i >= 0; i--) {
    const p = game.pedestrians[i];
    const step = p.speed * dt;
    p.x += p.dir * step;
    p.walkPhase += step * 0.13;
    const hop = Math.abs(Math.sin(p.walkPhase));
    const stride = Math.sin(p.walkPhase);
    p.c.x = p.x;
    p.sp.y = -hop * 6.5;
    p.sp.rotation = stride * 0.14;
    p.sp.scale.set(p.dir * p.baseScale * (1 + (1 - hop * 2) * 0.05), p.baseScale * (1 + (hop * 2 - 1) * 0.06));
    p.sh.scale.set(0.62 - hop * 0.12, 0.44 - hop * 0.08);
    if ((p.dir > 0 && p.x > p.maxX + 24) || (p.dir < 0 && p.x < p.minX - 24)) {
      destroyDisplayTree(p.c);
      game.pedestrians.splice(i, 1);
    }
  }
}

// =========================================================================
// 8. EATVENTURE WADDLE ANIMATION, 4-WAY FACING & IN-HAND CARRY PROP ENGINE
// =========================================================================
function animateChar(node, isMoving, walkPhase, animTime, isLucy, carryingItem, isWorking = false) {
  const base = node.baseScale;
  const dt = (game && game.lastDt) ? game.lastDt : (1 / 60);

  // 1. 4-Way Front / Back Texture Switching (Zero-flicker turnaround!)
  const useBack = Boolean(node.backFacing && node.backTexKey && textures[node.backTexKey]);
  const targetKey = useBack ? node.backTexKey : node.frontTexKey;
  if (targetKey && textures[targetKey] && node.sprite.texture !== textures[targetKey]) {
    node.sprite.texture = textures[targetKey];
  }

  // 2. VIP Vertical Golden Light Pillar shimmer OR Hostess Re-choice Halo
  if (node.halo && node.halo.visible) {
    if (node.isVipPillar) {
      node.halo.alpha = 0.72 + Math.sin(animTime * 4.4 + (node.phaseSeed || 0)) * 0.22;
      node.halo.scale.x = 0.84 + Math.sin(animTime * 3.1 + (node.phaseSeed || 0)) * 0.05;
    } else {
      node.halo.rotation += dt * 1.8;
    }
  }
  if (node.badge && node.badge.visible) {
    const beat = 1 + Math.sin(animTime * 8) * 0.08;
    node.badge.scale.set(beat);
  }
  if (node.roleRing) {
    const rPulse = isWorking ? 1 + Math.sin(animTime * 10) * 0.06 : 1;
    const baseRing = node.roleRing.texture === textures.roleGold ? 0.68 : 0.60;
    node.roleRing.scale.set(baseRing * rPulse);
  }

  // 3. Track arrival settle bounce (juicy Eatventure elastic pop-stop!)
  if (node.wasMoving && !isMoving) node.settleTimer = 0.20;
  node.wasMoving = isMoving;
  if (node.settleTimer > 0) node.settleTimer = Math.max(0, node.settleTimer - dt);

  // Crate-unbox elastic spawn pop-in
  let popMul = 1;
  if (node.spawnPop < 1) {
    node.spawnPop = Math.min(1, node.spawnPop + dt * 3.8);
    const p = node.spawnPop;
    popMul = p < 0.7 ? (0.25 + (p / 0.7) * 0.92) : (1.17 - ((p - 0.7) / 0.3) * 0.17);
  }

  // 4. Smooth horizontal pivot
  const faceTarget = node.facing >= 0 ? 1 : -1;
  node.smoothFacing += (faceTarget - node.smoothFacing) * Math.min(1, dt * 15);
  if (Math.abs(node.smoothFacing) < 0.24) node.smoothFacing = faceTarget * 0.24;

  let targetY = 0, targetRot = 0, targetSx = 1, targetSy = 1;
  let targetShX = 0.76, targetShY = 0.56;

  if (isMoving) {
    const hop = Math.abs(Math.sin(walkPhase));
    const stride = Math.sin(walkPhase);
    const spdFactor = Math.min(1.3, Math.max(0.8, (node.moveSpeed || 200) / 220));
    // Exaggerated Eatventure Penguin-Waddle + Crisp Vertical Toy Hop!
    targetY = -hop * (8.6 + spdFactor * 2.2);
    const lean = Math.max(-0.06, Math.min(0.06, (node.vx || 0) / 4600));
    targetRot = stride * 0.165 + lean;
    // Plant = wide squash (1.08 / 0.92), Apex = tall stretch (0.94 / 1.07)
    targetSx = 1 + (1 - hop * 2) * 0.065;
    targetSy = 1 + (hop * 2 - 1) * 0.072;
    targetShX = 0.76 - hop * 0.18;
    targetShY = 0.56 - hop * 0.13;

    if ((node.moveSpeed || 0) > 210) {
      node.dustCd = (node.dustCd || 0) - dt;
      if (node.dustCd <= 0) {
        node.dustCd = 0.20;
        spawnStepDust(node.root.x, node.root.y);
      }
    }
  } else if (isWorking) {
    const wWave = Math.sin(animTime * 13.5 + (node.phaseSeed || 0));
    const wHop = Math.abs(wWave);
    targetY = -wHop * 4.2;
    targetRot = wWave * 0.09;
    targetSx = 1 + wWave * 0.036;
    targetSy = 1 - wWave * 0.036;
    targetShX = 0.76 - wHop * 0.06;
    targetShY = 0.56 - wHop * 0.04;
  } else if (node.settleTimer > 0) {
    const p = node.settleTimer / 0.20;
    const sw = Math.sin((1 - p) * Math.PI * 2.2) * p;
    targetY = 0;
    targetRot = 0;
    targetSx = 1 + sw * 0.11;
    targetSy = 1 - sw * 0.11;
  } else {
    const seed = node.phaseSeed || (node.root.x * 0.05);
    const b = Math.sin(animTime * 3.1 + seed);
    targetY = 0;
    targetRot = Math.sin(animTime * 1.9 + seed) * 0.015;
    targetSx = 1 + b * 0.018;
    targetSy = 1 - b * 0.018;
  }

  const damp = Math.min(1, dt * 18);
  node.animY += (targetY - node.animY) * damp;
  node.animRot += (targetRot - node.animRot) * damp;
  node.animSx += (targetSx - node.animSx) * damp;
  node.animSy += (targetSy - node.animSy) * damp;

  node.sprite.y = node.animY;
  node.sprite.rotation = node.animRot;
  node.sprite.scale.set(node.smoothFacing * base * node.animSx * popMul, base * node.animSy * popMul);
  node.shadow.scale.set(targetShX * popMul, targetShY * popMul);

  // 5. Phase 2 In-Hand Oversized Carry Prop Socket (held right in front of Lucy & Waiters!)
  if (node.carrySprite) {
    const hasItem = Boolean(carryingItem);
    if (hasItem) {
      const propTex = (carryingItem === 'champagne' && textures.prop_champagne) ? textures.prop_champagne : textures.icon_whiskey;
      if (node.carrySprite.texture !== propTex) node.carrySprite.texture = propTex;
      if (!node.carrySprite.visible) { node.carrySprite.visible = true; node.carryPop = 0.01; }
      if (node.carryPop < 1) node.carryPop = Math.min(1, node.carryPop + dt * 5.2);
      const cp = node.carryPop;
      const cPop = cp < 0.65 ? (0.3 + (cp / 0.65) * 0.88) : (1.18 - ((cp - 0.65) / 0.35) * 0.18);
      const cScale = (carryingItem === 'champagne' ? 0.40 : 0.37) * cPop * popMul;
      node.carrySprite.x = (useBack ? 0 : node.smoothFacing * 10);
      node.carrySprite.y = node.animY + (useBack ? -48 : -34);
      node.carrySprite.rotation = node.animRot * 1.15;
      node.carrySprite.scale.set(cScale);
      // Place carry prop behind body when walking north (back-view), in front when walking south/side!
      const spIdx = node.root.getChildIndex(node.sprite);
      const cIdx = node.root.getChildIndex(node.carrySprite);
      if (useBack && cIdx > spIdx) node.root.setChildIndex(node.carrySprite, spIdx);
      else if (!useBack && cIdx < spIdx) node.root.setChildIndex(node.carrySprite, spIdx);
    } else if (node.carrySprite.visible) {
      node.carrySprite.visible = false;
      node.carryPop = 0;
    }
  }
}

function followPath(ent, speed, dt) {
  if (!ent.path || ent.path.length === 0) {
    ent.node.vx = 0; ent.node.vy = 0; ent.node.moveSpeed = 0;
    return true;
  }
  let remaining = speed * dt;
  let totalMoved = 0;
  let lastDx = 0, lastDy = 0;

  while (ent.path.length > 0 && remaining > 0.001) {
    const target = ent.path[0];
    const dx = target.x - ent.x, dy = target.y - ent.y;
    const dist = Math.hypot(dx, dy);
    const isCorner = ent.path.length > 1;

    if (isCorner && dist <= Math.max(20, remaining * 1.15)) {
      ent.path.shift();
      continue;
    }
    if (!isCorner && dist <= remaining + 1.5) {
      totalMoved += dist;
      ent.x = target.x; ent.y = target.y;
      ent.path.shift();
      remaining = 0;
      break;
    }
    const step = Math.min(remaining, dist);
    const invDist = dist > 0.001 ? 1 / dist : 0;
    ent.x += dx * invDist * step;
    ent.y += dy * invDist * step;
    totalMoved += step;
    lastDx = dx; lastDy = dy;
    remaining -= step;
  }

  if (totalMoved > 0.01) {
    ent.walkPhase += totalMoved * 0.115;
    const invDt = dt > 0.001 ? 1 / dt : 60;
    const lMag = Math.hypot(lastDx, lastDy) || 1;
    const curVx = (lastDx / lMag) * speed;
    const curVy = (lastDy / lMag) * speed;
    ent.node.vx = (ent.node.vx || 0) * 0.55 + curVx * 0.45;
    ent.node.vy = (ent.node.vy || 0) * 0.55 + curVy * 0.45;
    ent.node.moveSpeed = totalMoved * invDt;
    if (Math.abs(lastDx) > 8) ent.node.facing = lastDx > 0 ? 1 : -1;
    // 4-Way Front / Back Facing Hysteresis (walking UP -> Back View, walking DOWN -> Front View!)
    if (ent.node.vy < -28) ent.node.backFacing = true;
    else if (ent.node.vy > 22) ent.node.backFacing = false;
  } else {
    ent.node.vx = 0; ent.node.vy = 0; ent.node.moveSpeed = 0;
  }

  ent.node.root.x = ent.x; ent.node.root.y = ent.y;
  const rz = Math.round(ent.y);
  if (ent.node.root.zIndex !== rz) ent.node.root.zIndex = rz;
  const done = ent.path.length === 0;
  if (done) { ent.node.vx = 0; ent.node.vy = 0; ent.node.moveSpeed = 0; }
  return done;
}

// =========================================================================
// 9. CORE DRINKS-FIRST -> CHOICE -> COUPLE SEATING -> RE-CHOICE ENGINE
// =========================================================================
function spawnMaleGuest(forceVip = false, forcedIndex = -1) {
  const maxQueue = Math.min(WAIT_SLOTS.length, 2 + (game.upgrades.inviteLv || 0));
  const freeSlot = WAIT_SLOTS.findIndex((_, idx) => idx < maxQueue && !game.waiting.some((g) => g.slotIdx === idx));
  if (freeSlot === -1) return false;

  const vipSkillOn = Boolean(game.skills && game.skills.vipActive > 0);
  const calmSkillOn = Boolean(game.skills && game.skills.calmActive > 0);
  const vipChance = vipSkillOn
    ? 0.88
    : (0.28 + game.facilities.valet * 0.12 + (game.facilities.sofa - 1) * 0.06);
  const roll = Math.random();
  let type = MALE_GUEST_CATALOG[0];
  if (forcedIndex >= 0 && MALE_GUEST_CATALOG[forcedIndex]) type = MALE_GUEST_CATALOG[forcedIndex];
  else if (forceVip || ((vipSkillOn || game.elapsed > 7) && roll < vipChance)) type = MALE_GUEST_CATALOG[1];
  else if (roll < 0.72) type = MALE_GUEST_CATALOG[0];
  else if (roll < 0.88 && !calmSkillOn) type = MALE_GUEST_CATALOG[2];
  else type = MALE_GUEST_CATALOG[3];

  const node = makeCharNode(type.key, type.isVip ? 0.44 : 0.41, { isVip: type.isVip, backKey: type.backKey });
  node.root.x = WP.ENTRANCE.x; node.root.y = WP.ENTRANCE.y; node.root.zIndex = Math.round(node.root.y);
  layers.entities.addChild(node.root);

  game.doorFlareAlpha = type.isVip ? 0.9 : 0.45;
  game.doorFlare.visible = true;
  if (type.isVip) {
    AudioEngine.play('vip');
    spawnSparkles(WP.ENTRANCE.x, WP.ENTRANCE.y + 10, 0xfbbf24, 12);
    spawnStreetCar(true);
  } else {
    AudioEngine.play('door');
  }

  const slot = WAIT_SLOTS[freeSlot];
  game.waiting.push({
    uid: nextUid++, type, slotIdx: freeSlot, node,
    x: WP.ENTRANCE.x, y: WP.ENTRANCE.y,
    path: [{ x: slot.x, y: slot.y }],
    walkPhase: Math.random() * 6, waitAge: 0
  });
  return true;
}

function seatMaleGuestInRoom(guestUid, roomId, vipEscortBonus = false, bonusAmt = null) {
  const idx = game.waiting.findIndex((g) => g.uid === guestUid);
  const room = game.rooms[roomId];
  if (idx === -1 || !room || !room.unlocked || room.state !== 'empty') return false;

  const g = game.waiting.splice(idx, 1)[0];
  drawActionPie(g.node.workRing, 0);
  room.state = 'drink_first';
  room.guest = g.type;
  room.neededGirls = g.type.count;
  room.assignedGirls = [];
  room.choiceGirls = [];
  room.autoChoiceDelay = 0.35;
  room.ordersLeft = g.type.isVip ? 4 : 3;
  room.billAmount = getRoomOrderBasePay(room);
  room.drinksServed = 0;

  if (vipEscortBonus) {
    const tip = bonusAmt !== null ? bonusAmt : Math.round(getRoomOrderBasePay(room) * 1.45);
    game.cash += tip; game.totalEarned += tip; metaState.careerEarned += tip; addFever(16);
    AudioEngine.play('vip');
    spawnShockwave(g.x, g.y - 30, 0xfbbf24, 3.0);
    spawnCoinFountain(g.x, g.y - 26, 6);
    spawnCoinMagnet(g.x, g.y - 30, 6);
    spawnNumPop(g.x, g.y - 64, `+${formatCompact(tip)}`, '#fde047', 25);
    syncHudDom(false);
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
  room.choiceMaxTimer = 0.55;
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
    spawnShockwave(room.bubblePos.x, room.bubblePos.y, 0xec4899, 2.8);
  }
  return true;
}

function resolveRoomChoice(room) {
  const lineup = room.choiceGirls;
  room.choiceGirls = [];
  if (!room.guest || lineup.length === 0) {
    room.state = 'playing';
    const d = getRoomPlayDuration(room);
    room.timer = d; room.maxTimer = d;
    return;
  }

  let pickCount = 1;
  if (room.neededGirls >= 2) {
    if (game.servedTeams === 0 && lineup.length >= 2) {
      pickCount = 2;
    } else {
      const makePartial = lineup.length === 1 || Math.random() < 0.35;
      pickCount = makePartial ? 1 : 2;
    }
  }

  const chosen = lineup.slice(0, pickCount);
  const rejected = lineup.slice(pickCount);
  chosen.forEach((girl) => seatGirlInRoom(girl, room, false));
  rejected.forEach((girl) => sendGirlHome(girl));

  // Immediate Choice Match Tip straight into wallet!
  const cx = room.tablePos.x, cy = room.tablePos.y - 22;
  const fullMatch = pickCount >= room.neededGirls;
  const choiceTip = Math.round(getRoomOrderBasePay(room) * (fullMatch ? 0.70 : 0.40) * (room.guest.isVip ? 1.5 : 1.0));
  game.cash += choiceTip; game.totalEarned += choiceTip; metaState.careerEarned += choiceTip;
  addFever(fullMatch ? 12 : 6);
  spawnCoinFountain(cx, cy, fullMatch ? 6 : 4);
  spawnCoinMagnet(cx, cy, fullMatch ? 5 : 3);
  spawnNumPop(cx, cy - 34, `+${formatCompact(choiceTip)}`, '#f9a8d4', 22);
  syncHudDom(false);

  room.state = 'playing';
  const dur = getRoomPlayDuration(room) * 0.85;
  room.timer = dur;
  room.maxTimer = dur;

  room.maleNodes.forEach((mn, idx) => {
    if (idx < pickCount) spawnEmote(mn.root.x, mn.root.y, '♥', '#f472b6', 22);
  });
  if (!fullMatch) AudioEngine.play('coin');
  else {
    AudioEngine.play('heart');
    spawnSparkles(room.tablePos.x, room.tablePos.y - 20, 0xf472b6, 12);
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
  girl.node.backFacing = false;
  girl.node.sprite.texture = textures[girl.style.seat];
  girl.node.shadow.visible = false;
  if (girl.node.roleRing) girl.node.roleRing.visible = false;
  girl.node.facing = st.flip;
  girl.node.root.x = st.x;
  girl.node.root.y = st.y;
  girl.node.root.zIndex = Math.round(st.y);

  if (isRechoiceBonus) {
    game.rechoiceCount += 1;
    metaState.careerRechoices += 1;
    const spkMult = 1 + game.facilities.speaker * 0.35;
    const bonus = Math.round(getRoomOrderBasePay(room) * 1.55 * spkMult);
    game.cash += bonus; game.totalEarned += bonus;
    metaState.careerEarned += bonus;
    addFever(22);
    AudioEngine.play('rechoice');
    triggerShake(5, 0.18);
    spawnShockwave(st.x, st.y - 28, 0xec4899, 3.4);
    spawnSparkles(st.x, st.y - 28, 0xfbbf24, 14);
    spawnCoinFountain(st.x, st.y - 24, 7);
    spawnEmote(st.x, st.y - 18, '♥♥', '#f472b6', 24);
    spawnCoinMagnet(st.x, st.y - 28, 7);
    spawnNumPop(room.tablePos.x, room.tablePos.y - 52, `+${formatCompact(bonus)}`, '#f9a8d4', 24);
    syncHudDom(false);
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
  girl.node.backFacing = false;
  girl.node.sprite.texture = textures[girl.style.stand];
  girl.node.shadow.visible = true;
  if (girl.node.roleRing) girl.node.roleRing.visible = true;
  const targetSeat = room.girlSeats[room.assignedGirls.length] || room.servePos;
  girl.path = buildPath(girl.zone, room.id, room, targetSeat);
  room.choiceGirls = [girl];

  AudioEngine.play('heart');
  spawnShockwave(girl.x, girl.y - 28, 0xec4899, 2.4);
  return true;
}

function sendGirlHome(girl) {
  girl.state = 'returning';
  girl.roomId = null; girl.seatIdx = -1; girl.freeTimer = 0;
  girl.node.halo.visible = false; girl.node.badge.visible = false;
  girl.node.backFacing = false;
  girl.node.sprite.texture = textures[girl.style.stand];
  girl.node.shadow.visible = true;
  if (girl.node.roleRing) girl.node.roleRing.visible = true;
  girl.path = buildPath(girl.zone, 'GIRL_HUB', null, girl.homeSlot);
}

function releaseRoomGirls(room) {
  const released = [...room.assignedGirls];
  room.assignedGirls = [];
  const hasPartialRoom = game.rooms.some((r) => r.id !== room.id && r.unlocked && r.guest && r.assignedGirls.length < r.neededGirls && r.choiceGirls.length === 0);

  released.forEach((girl, idx) => {
    girl.roomId = null; girl.seatIdx = -1;
    girl.node.backFacing = false;
    girl.node.sprite.texture = textures[girl.style.stand];
    girl.node.shadow.visible = true;
    if (girl.node.roleRing) girl.node.roleRing.visible = true;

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
  const spd = (295 + (game.facilities.liquor - 1) * 34) * (game.feverTimer > 0 ? 1.55 : 1);
  game.girls.forEach((g) => {
    if (g.state === 'idle') {
      g.node.backFacing = false;
      animateChar(g.node, false, g.walkPhase, game.animTime, false, null);
    } else if (g.state === 'to_choice') {
      const done = followPath(g, spd, dt);
      animateChar(g.node, !done, g.walkPhase, game.animTime, false, null);
      if (done) {
        g.state = 'posing'; g.zone = g.roomId;
        g.node.backFacing = false;
        g.node.facing = (g.roomId % 2 === 0) ? -1 : 1;
        g.node.sprite.texture = textures[g.style.stand];
      }
    } else if (g.state === 'posing') {
      const hop = Math.abs(Math.sin(game.animTime * 6.8 + g.uid));
      g.node.sprite.y = -hop * 5.2;
      g.node.sprite.rotation = Math.sin(game.animTime * 6.8 + g.uid) * 0.085;
      g.node.sprite.scale.set(g.node.facing * g.node.baseScale * (1 + (1 - hop) * 0.03), g.node.baseScale * (1 + hop * 0.04));
    } else if (g.state === 'to_rechoice') {
      const done = followPath(g, spd * 1.32, dt);
      animateChar(g.node, !done, g.walkPhase, game.animTime, false, null);
      if (Math.random() < 0.22) spawnSparkles(g.x, g.y - 10, 0xf472b6, 1);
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
      const groove = Math.sin(game.animTime * (game.feverTimer > 0 ? 6.4 : 3.2) + g.uid);
      g.node.sprite.scale.set(g.node.facing * g.node.baseScale * (1 + groove * 0.016), g.node.baseScale * (1 - groove * 0.016));
      g.node.sprite.rotation = groove * 0.024;
      g.node.sprite.y = -Math.abs(groove) * 1.4;
    } else if (g.state === 'exiting_free') {
      const arrivedHall = followPath(g, spd, dt);
      animateChar(g.node, !arrivedHall, g.walkPhase, game.animTime, false, null);
      if (arrivedHall) {
        g.node.backFacing = false;
        g.freeTimer -= dt;
        if (g.freeTimer <= 0) sendGirlHome(g);
      }
    } else if (g.state === 'returning') {
      const done = followPath(g, spd, dt);
      animateChar(g.node, !done, g.walkPhase, game.animTime, false, null);
      if (done) { g.state = 'idle'; g.zone = 'GIRL_HUB'; g.node.backFacing = false; }
    }
  });
}

// =========================================================================
// 10. STAFF AI (4-WAY FACING, BAR BACK-PREP, CARRY PROPS & 3-TIER zZZ!)
// =========================================================================
function refreshTableDrink(room) {
  if (!room.guest || room.drinksServed <= 0) { room.tableDrink.visible = false; return; }
  room.tableDrink.visible = true;
  if (game.facilities.liquor >= 3) {
    room.tableDrink.texture = textures.prop_champagne; room.tableDrink.scale.set(0.36);
  } else {
    room.tableDrink.texture = textures.icon_whiskey; room.tableDrink.scale.set(game.facilities.liquor === 2 ? 0.34 : 0.30);
  }
}

function payRoomOrderCash(room, mult = 1.0, opts = {}) {
  const cx = room.tablePos.x, cy = room.tablePos.y - 20;
  const vipMult = (room.guest && room.guest.isVip) ? 1.65 : 1.0;
  const baseAmt = Math.max(8, Math.round(getRoomOrderBasePay(room) * mult * vipMult));
  const perfectChance = opts.noPerfect ? 0 : ((game.upgrades.perfectLv || 0) * 0.20 + (game.feverTimer > 0 ? 0.22 : 0));
  const isPerfect = perfectChance > 0 && Math.random() < perfectChance;
  const finalAmt = isPerfect ? baseAmt * 3 : baseAmt;

  game.cash += finalAmt;
  game.totalEarned += finalAmt;
  metaState.careerEarned += finalAmt;
  addFever(isPerfect ? 16 : 8);

  if (isPerfect) {
    AudioEngine.play('perfect');
    triggerShake(4.2, 0.14);
    spawnShockwave(cx, cy, 0xfde047, 3.6);
    spawnSparkles(cx, cy, 0xfde047, 16);
    spawnCoinFountain(cx, cy, 10);
    spawnCoinMagnet(cx, cy, 8);
    spawnNumPop(cx, cy - 38, `★ +${formatCompact(finalAmt)}`, '#fde047', 27);
  } else {
    AudioEngine.play(opts.sfx || 'serve');
    setTimeout(() => { if (game && game.mode === 'playing') AudioEngine.play('coin'); }, 55);
    spawnCoinFountain(cx, cy, 6);
    spawnCoinMagnet(cx, cy, 5);
    spawnSparkles(cx, cy, 0xfbbf24, 9);
    spawnNumPop(cx, cy - 28, `+${formatCompact(finalAmt)}`, '#fde047', 22);
  }
  syncHudDom(false);
  return finalAmt;
}

function completeStaffTask(room) {
  const cx = room.tablePos.x, cy = room.tablePos.y - 20;
  if (room.state === 'drink_first') {
    room.drinksServed = 1;
    room.ordersLeft = Math.max(0, (room.ordersLeft || 3) - 1);
    refreshTableDrink(room);
    payRoomOrderCash(room, 1.0);
    if (game.girls.length > 0) {
      room.state = 'need_choice';
      room.autoChoiceDelay = 0.35;
    } else {
      const dur = getRoomPlayDuration(room);
      room.state = 'playing'; room.timer = dur; room.maxTimer = dur;
    }
  } else if (room.state === 'drink') {
    room.drinksServed += 1;
    room.ordersLeft = Math.max(0, (room.ordersLeft || 1) - 1);
    refreshTableDrink(room);
    const matchBonus = room.assignedGirls.length >= room.neededGirls
      ? 1.45
      : (room.assignedGirls.length > 0 ? 1.20 : 1.0);
    payRoomOrderCash(room, matchBonus);
    const dur = getRoomPlayDuration(room) * 0.85;
    room.state = 'playing'; room.timer = dur; room.maxTimer = dur;
  } else if (room.state === 'trouble') {
    const dur = getRoomPlayDuration(room) * 0.7;
    room.state = 'playing'; room.timer = dur; room.maxTimer = dur;
    payRoomOrderCash(room, 1.35, { noPerfect: true, sfx: 'serve' });
    spawnShockwave(cx, cy, 0xc084fc, 2.8);
  } else if (room.state === 'bill_auto' || room.state === 'bill_seal') {
    finalizeBill(room, false);
  } else if (room.state === 'dirty' || room.state === 'clearing') {
    room.state = 'empty'; room.tableDrink.visible = false;
    spawnSmokePoof(cx, cy, 4);
  }
}

function getStaffServeDuration(isLucy) {
  const base = (game && game.stage) ? game.stage.baseServeDur : 0.65;
  const calmBonus = (game && game.skills && game.skills.calmActive > 0) ? 0.25 : 0;
  const speedBoost = 1 + (game ? game.upgrades.speedLv : 0) * 0.30 + metaState.research.speed * 0.14 + (game && game.feverTimer > 0 ? 0.55 : 0) + calmBonus;
  return Math.max(0.14, (isLucy ? base * 0.84 : base) / speedBoost);
}

function rollInstantServe(staff) {
  const chance = (game && game.upgrades ? (game.upgrades.instantLv || 0) : 0) * 0.25;
  if (chance > 0 && Math.random() < chance) {
    AudioEngine.play('instant');
    spawnSparkles(staff.x, staff.y - 34, 0x38bdf8, 8);
    spawnNumPop(staff.x, staff.y - 52, '⚡ INSTANT!', '#38bdf8', 18);
    return true;
  }
  return false;
}

function finalizeBill(room, playerStamped) {
  if (!room.guest) return;
  const cx = room.tablePos.x, cy = room.tablePos.y - 20;
  const hasGirls = game.girls.length > 0;
  const fullMatchMult = hasGirls
    ? (room.assignedGirls.length >= room.neededGirls ? 1.40 : (room.assignedGirls.length > 0 ? 1.15 : 0.95))
    : 1.05;
  const vipMult = room.guest.isVip ? 1.65 : 1.0;
  const stampMult = playerStamped ? 1.75 : 1.15;
  const comboMult = 1 + Math.min(game.combo * 0.03, 0.30);
  const total = Math.max(12, Math.round(getRoomOrderBasePay(room) * fullMatchMult * vipMult * stampMult * comboMult));

  game.cash += total; game.totalEarned += total;
  metaState.careerEarned += total;
  if ((playerStamped || room.guest.isVip) && metaState.piggyGems < PIGGY_CAP) {
    metaState.piggyGems = Math.min(PIGGY_CAP, metaState.piggyGems + 1);
  }
  game.servedTeams += 1; game.combo += 1;
  if (game.combo > game.maxCombo) game.maxCombo = game.combo;
  addFever(playerStamped ? 24 : 12);

  releaseRoomGirls(room);
  room.maleNodes.forEach((n) => destroyDisplayTree(n.root));
  room.maleNodes = [];
  room.guest = null; room.neededGirls = 0; room.ordersLeft = 0;
  // Instant 0.38s auto-turnover (no slow waiter mopping bottleneck!)
  room.state = 'clearing';
  room.timer = 0.38;
  room.maxTimer = 0.38;

  if (playerStamped) {
    game.sealCount += 1;
    AudioEngine.play('stamp'); triggerShake(6.5, 0.22);
    spawnSealStamp(cx, cy);
    spawnCoinFountain(cx, cy, 10);
    spawnCoinMagnet(cx, cy, 9);
    spawnSparkles(cx, cy, 0xfbbf24, 16);
    spawnNumPop(cx, cy - 60, `+${formatCompact(total)}`, '#4ade80', 28);
  } else {
    AudioEngine.play('cash');
    spawnCoinFountain(cx, cy, 7);
    spawnCoinMagnet(cx, cy, 6);
    spawnNumPop(cx, cy - 26, `+${formatCompact(total)}`, '#fde047', 24);
  }
  syncHudDom(false);
}

function dispatchStaffToRoom(staff, isLucy, r) {
  const isDrinkTask = (r.state === 'drink_first' || r.state === 'drink');
  const wIdx = isLucy ? 0 : Math.max(0, game.waiters.indexOf(staff));
  const barTarget = isLucy
    ? { x: WP.BAR.x + 14, y: WP.BAR.y }
    : { x: WP.BAR.x - 24 - wIdx * 18, y: WP.BAR.y };
  const atBar = Math.hypot(staff.x - barTarget.x, staff.y - barTarget.y) < 38;
  const needBar = isDrinkTask && !staff.carryingItem && !atBar;
  if (isDrinkTask && atBar && !staff.carryingItem) {
    staff.zone = 'BAR';
    staff.task = { roomId: r.id, step: 'bar_prep' };
    staff.path = [];
    staff.node.backFacing = true;
    staff.busyKind = 'bar_prep';
    staff.busyColor = 0x4ade80;
    const isInst = rollInstantServe(staff);
    staff.busyMax = isInst ? 0.05 : Math.max(0.14, getStaffServeDuration(isLucy) * 0.72);
    staff.busyTimer = staff.busyMax;
    return;
  }
  staff.task = { roomId: r.id, step: needBar ? 'to_bar' : 'to_room' };
  staff.path = needBar ? buildPath(staff.zone, 'BAR', null, barTarget) : buildPath(staff.zone, r.id, r);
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
    if (r && r.unlocked && (r.state === 'drink_first' || r.state === 'drink' || r.state === 'trouble' || r.state === 'bill_auto') && (r.state !== 'drink_first' || r.maleNodes.length > 0)) {
      dispatchStaffToRoom(staff, isLucy, r);
      return;
    }
  }
  const order = ['drink_first', 'drink', 'trouble', 'bill_auto'];
  for (const st of order) {
    const cand = game.rooms.find((r) => r.unlocked && r.state === st && !busyIds.has(r.id) && (st !== 'drink_first' || r.maleNodes.length > 0));
    if (cand) { dispatchStaffToRoom(staff, isLucy, cand); return; }
  }
}

function updateStaff(staff, isLucy, dt) {
  const baseSpd = (game && game.stage ? game.stage.baseWalkSpeed : 250) * (isLucy ? 1.18 : 1.0);
  const speedBonus = 1 + game.upgrades.speedLv * 0.30 + (game.facilities.liquor - 1) * 0.16 + metaState.research.speed * 0.14;
  const speed = baseSpd * speedBonus * (game.feverTimer > 0 ? 1.52 : 1);
  if (staff.busyTimer > 0) {
    staff.busyTimer -= dt;
    if (staff.busyKind === 'bar_prep') staff.node.backFacing = true;
    const ratio = 1 - Math.max(0, staff.busyTimer / staff.busyMax);
    drawActionPie(staff.node.workRing, ratio, staff.busyColor || 0x4ade80, 17);
    animateChar(staff.node, false, staff.walkPhase, game.animTime, isLucy, staff.carryingItem, true);
    if (staff.busyTimer <= 0) {
      drawActionPie(staff.node.workRing, 0);
      if (staff.busyKind === 'bar_prep' && staff.task) {
        const rm = game.rooms[staff.task.roomId];
        // Eatventure 180-deg spin around holding oversized Whiskey / Champagne right in front!
        staff.node.backFacing = false;
        staff.carryingDrink = true;
        staff.carryingItem = game.facilities.liquor >= 3 ? 'champagne' : 'whiskey';
        spawnSparkles(staff.x, staff.y - 34, 0xfbbf24, 6);
        if (rm && (rm.state === 'drink_first' || rm.state === 'drink')) {
          staff.task.step = 'to_room';
          staff.path = buildPath('BAR', rm.id, rm);
        } else {
          staff.carryingDrink = false;
          staff.carryingItem = null;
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
      // Solo Lucy stays right at BAR for instant turnaround!
      const home = (isLucy && game.waiters.length > 0) ? 'HALL' : 'BAR';
      if (staff.zone !== home && staff.path.length === 0) {
        const wIdx = isLucy ? 0 : Math.max(0, game.waiters.indexOf(staff));
        const homePt = home === 'BAR'
          ? (isLucy ? { x: WP.BAR.x + 14, y: WP.BAR.y } : { x: WP.BAR.x - 24 - wIdx * 18, y: WP.BAR.y })
          : null;
        staff.path = buildPath(staff.zone, home, null, homePt);
      }
      const done = followPath(staff, speed * 0.92, dt);
      if (done) {
        staff.zone = home;
        staff.node.backFacing = false;
        staff.idleZTimer = (staff.idleZTimer || 0) + dt;
        if (staff.idleZTimer > 3.2) {
          staff.idleZTimer = 0;
          spawnSleepZzz(staff.x, staff.y);
        }
      }
      animateChar(staff.node, !done, staff.walkPhase, game.animTime, isLucy, staff.carryingItem);
      return;
    }
  }

  staff.idleZTimer = 0;
  const room = game.rooms[staff.task.roomId];
  if (!room || !['drink_first', 'drink', 'trouble', 'bill_auto', 'bill_seal'].includes(room.state)) {
    staff.carryingDrink = false;
    staff.carryingItem = null;
    staff.task = null; staff.path = []; return;
  }

  const arrived = followPath(staff, speed, dt);
  animateChar(staff.node, !arrived, staff.walkPhase, game.animTime, isLucy, staff.carryingItem);
  if (arrived) {
    if (staff.task.step === 'to_bar') {
      staff.zone = 'BAR';
      staff.node.backFacing = true;
      staff.task.step = 'bar_prep';
      staff.busyKind = 'bar_prep';
      staff.busyColor = 0x4ade80;
      const isInst = rollInstantServe(staff);
      staff.busyMax = isInst ? 0.05 : Math.max(0.14, getStaffServeDuration(isLucy) * 0.72);
      staff.busyTimer = staff.busyMax;
    } else {
      staff.zone = room.id;
      staff.node.facing = room.tablePos.x >= staff.x ? 1 : -1;
      staff.node.backFacing = room.tablePos.y < staff.y - 16;
      if (room.state === 'drink_first' || room.state === 'drink') {
        staff.carryingDrink = false;
        staff.carryingItem = null;
        // Deliver drink instantly upon reaching table (bar_prep already did the cooking pie — Eatventure feel!)
        staff.task = null;
        completeStaffTask(room);
        return;
      }
      staff.pendingRoomId = room.id;
      staff.busyKind = 'room_work';
      staff.busyColor = room.state === 'trouble' ? 0xc084fc : 0x4ade80;
      staff.busyMax = Math.max(0.14, getStaffServeDuration(isLucy) * 0.75);
      staff.busyTimer = staff.busyMax;
      staff.task = null;
    }
  }
}

function updateSalesTeam(dt) {
  game.salesTeam.forEach((s) => {
    animateChar(s.node, false, 0, game.animTime, false, null);
    const speedMult = game.feverTimer > 0 ? 1.45 : 1;
    s.cycleTimer -= dt * speedMult;
    const ratio = 1 - Math.max(0, s.cycleTimer / s.cycleMax);
    drawActionPie(s.node.workRing, ratio, 0x38bdf8, 16);

    if (s.cycleTimer <= 0) {
      s.cycleTimer = s.cycleMax;
      const emptyRoom = game.rooms.find((r) => r.unlocked && r.state === 'empty');
      if (emptyRoom && game.waiting.length > 0) {
        const vipFirst = game.waiting.find((g) => g.type.isVip) || game.waiting[0];
        const mdTip = Math.round(getRoomOrderBasePay(emptyRoom) * 0.85);
        seatMaleGuestInRoom(vipFirst.uid, emptyRoom.id, true, mdTip);
        spawnSparkles(s.x, s.y - 34, 0x38bdf8, 10);
      } else if (game.waiting.length < WAIT_SLOTS.length) {
        const spawned = spawnMaleGuest(Math.random() < 0.50);
        if (spawned) {
          spawnSparkles(s.x, s.y - 34, 0x38bdf8, 8);
          spawnEmote(s.x, s.y - 42, '★', '#fde047', 20);
        }
      }
    }
  });
}

function updateMadams(dt) {
  const spd = 360 * (game.feverTimer > 0 ? 1.5 : 1);
  game.madams.forEach((m) => {
    if (m.busyTimer > 0) {
      m.busyTimer -= dt;
      const ratio = 1 - Math.max(0, m.busyTimer / m.busyMax);
      drawActionPie(m.node.workRing, ratio, 0xec4899, 17);
      animateChar(m.node, false, m.walkPhase, game.animTime, false, null, true);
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
            const mdmTip = Math.round(getRoomOrderBasePay(rm) * 0.65);
            game.cash += mdmTip; game.totalEarned += mdmTip; metaState.careerEarned += mdmTip;
            AudioEngine.play('coin');
            spawnCoinFountain(rm.tablePos.x, rm.tablePos.y - 20, 5);
            spawnCoinMagnet(rm.tablePos.x, rm.tablePos.y - 20, 4);
            spawnSparkles(rm.tablePos.x, rm.tablePos.y - 20, 0xec4899, 10);
            spawnNumPop(rm.tablePos.x, rm.tablePos.y - 48, `+${formatCompact(mdmTip)}`, '#f9a8d4', 21);
            syncHudDom(false);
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
        if (done) { m.zone = 'HALL'; m.node.backFacing = false; }
        animateChar(m.node, !done, m.walkPhase, game.animTime, false, null);
        return;
      }
    }

    const rm = game.rooms[m.task.roomId];
    const stillValid = rm && rm.guest && (rm.state === 'need_choice' || (rm.assignedGirls.length < rm.neededGirls && rm.choiceGirls.length === 0));
    if (!stillValid) { m.task = null; m.path = []; return; }

    const arrived = followPath(m, spd, dt);
    animateChar(m.node, !arrived, m.walkPhase, game.animTime, false, null);
    if (arrived) {
      m.zone = rm.id; m.node.backFacing = false;
      m.busyMax = 0.58; m.busyTimer = m.busyMax;
    }
  });
}

// =========================================================================
// 11. VISUALS, CULLING, ZERO-NOISE BUBBLES, SINGLE PIE & MAIN TICK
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

  const showBeams = game.feverTimer > 0 || game.facilities.lighting > 0;
  game.beamL.visible = showBeams; game.beamR.visible = showBeams;
  if (showBeams) {
    const beamAlpha = game.feverTimer > 0 ? 0.85 : 0.30 + game.facilities.lighting * 0.14;
    game.beamL.alpha = beamAlpha; game.beamR.alpha = beamAlpha;
    game.beamL.rotation = -0.35 + Math.sin(game.animTime * (game.feverTimer > 0 ? 2.8 : 1.4)) * 0.40;
    game.beamR.rotation = 0.35 - Math.sin(game.animTime * (game.feverTimer > 0 ? 3.1 : 1.6)) * 0.40;
  }

  const visTop = game.camY - 90;
  const visBot = game.camY + VIEW_H + 90;
  const isFever = game.feverTimer > 0;

  const goalLv = getRoomMaxLv();

  game.rooms.forEach((r) => {
    const onScreen = (r.rect.y + r.rect.h >= visTop) && (r.rect.y <= visBot);

    if (!r.unlocked) {
      r.glow.visible = false;
      r.tv.c.visible = false;
      r.rolePie.visible = false;
      r.upBadge.visible = false;
      const lo = r.lockOverlay;
      if (r.unlocking || !onScreen) { lo.c.visible = false; return; }
      const canBuy = game.mode === 'playing' && game.cash >= r.lockCost;
      if (canBuy && r.floor === 2 && r.rect.y > game.camY + VIEW_H - 80) alertF2 = true;
      lo.c.visible = true;
      lo.sunburst.visible = false;
      lo.hand.visible = canBuy;
      if (lo.lastCanBuy !== canBuy) {
        lo.lastCanBuy = canBuy;
        lo.priceTxt.style.fill = canBuy ? '#16a34a' : '#dc2626';
        if (!canBuy) { lo.lockWrap.rotation = 0; lo.lockWrap.scale.set(1); }
      }
      if (canBuy) {
        lo.lockWrap.rotation = Math.sin(game.animTime * 9) * 0.10;
        lo.lockWrap.scale.set(1.03 + Math.sin(game.animTime * 6.5) * 0.04);
        const bob = Math.abs(Math.sin(game.animTime * 6.5)) * 10;
        lo.hand.y = r.rect.y + r.rect.h / 2 - 58 - bob;
      }
      return;
    }

    const occupied = Boolean(r.guest);
    const isPartialNeed = occupied && game.girls.length > 0 && r.state !== 'drink_first' && r.state !== 'drink' && r.state !== 'need_choice' && r.state !== 'choosing' &&
                          r.assignedGirls.length < r.neededGirls && r.choiceGirls.length === 0;

    // Eatventure Zero-Noise Flat-Vector Speech Bubble States
    let bMode = null;
    if (r.state === 'trouble') bMode = { tex: 'flat_trouble', ring: 0xef4444, badge: null, segs: false, urgent: true };
    else if (r.state === 'champagne_rush') bMode = { tex: 'flat_champagne', ring: 0xf59e0b, badge: String(Math.max(1, 3 - r.champagneTaps)), segs: true, urgent: true };
    else if (r.state === 'bill_seal') bMode = { tex: 'flat_seal', ring: 0x16a34a, badge: null, segs: false, firstNudge: game.servedTeams === 0 };
    else if ((r.state === 'drink_first' || r.state === 'drink') && r.maleNodes.length > 0) bMode = { tex: (game.facilities.liquor >= 3 || r.drinksServed >= 2) ? 'flat_champagne' : 'flat_whiskey', ring: 0x1e293b, badge: String(Math.max(1, r.ordersLeft || 1)), segs: false, passive: true };
    else if (r.state === 'need_choice' && r.maleNodes.length > 0 && hasFreeGirl) bMode = { tex: 'flat_choice', ring: 0x1e293b, badge: String(r.neededGirls), segs: false, firstNudge: game.servedTeams === 0 };
    else if (isPartialNeed && hasFreeGirl) bMode = { tex: 'flat_choice', ring: 0xec4899, badge: `${r.assignedGirls.length}/${r.neededGirls}`, segs: false, isRechoice: true };

    if (bMode && !bMode.passive) {
      if (r.floor === 1 && r.rect.y + r.rect.h < game.camY + 80) alertF1 = true;
      if (r.floor === 2 && r.rect.y > game.camY + VIEW_H - 80) alertF2 = true;
    }

    r.glow.visible = onScreen;
    r.tv.c.visible = onScreen;
    if (!onScreen) {
      r.emptySeatRing.visible = false;
      r.rolePie.visible = false;
      r.bubble.c.visible = false;
      r.upBadge.visible = false;
      return;
    }

    // Bouncing Red Circle Up-Arrow Badge on Room Table when affordable and below stage goalLv!
    const canLvUp = game.mode === 'playing' && r.lv < goalLv && game.cash >= getRoomNextLvCost(r);
    r.upBadge.visible = canLvUp;
    if (canLvUp) {
      const bobUp = Math.abs(Math.sin(game.animTime * 5.2 + r.id)) * 5;
      r.upBadge.x = r.upBadgePos.x;
      r.upBadge.y = r.upBadgePos.y - bobUp;
    }

    drawStraightTV(r.tv, occupied && r.assignedGirls.length > 0, game.facilities.karaoke, isFever, game.animTime, r.id);

    if (r.speakerProp.visible) {
      const thump = (occupied && r.assignedGirls.length > 0) ? 1 + Math.abs(Math.sin(game.animTime * 11 + r.id)) * 0.07 : 1;
      r.speakerProp.scale.set(0.30 * thump);
    }

    const sofaBoost = (game.facilities.sofa - 1) * 0.04;
    if (r.state === 'trouble') { r.glow.tint = 0xff2244; r.glow.alpha = 0.28 + Math.sin(game.animTime * 16) * 0.14; }
    else if (occupied) { r.glow.tint = 0xffffff; r.glow.alpha = Math.min(0.28, (isFever ? 0.24 : 0.11 + sofaBoost) + Math.sin(game.animTime * 5 + r.id) * 0.04); }
    else { r.glow.tint = 0xffffff; r.glow.alpha = 0.04; }

    r.maleNodes.forEach((n, idx) => {
      const gr = Math.sin(game.animTime * (isFever ? 6.4 : 3.2) + r.id * 2 + idx);
      n.sprite.scale.set(n.facing * n.baseScale * (1 + gr * 0.016), n.baseScale * (1 - gr * 0.016));
      n.sprite.rotation = r.state === 'trouble' ? Math.sin(game.animTime * 18) * 0.09 : gr * 0.024;
      n.sprite.y = -Math.abs(gr) * 1.4;
    });

    const noteProb = (isFever ? 0.022 : 0.009) + game.facilities.speaker * 0.004;
    if (occupied && r.assignedGirls.length > 0 && Math.random() < noteProb) {
      const syms = r.state === 'trouble' ? ['!', '⚡'] : (game.facilities.karaoke > 0 ? ['♪', '♫', '♥'] : ['♥']);
      const cols = r.state === 'trouble' ? ['#ef4444', '#f59e0b'] : ['#f59e0b', '#ec4899', '#0284c7'];
      const k = Math.floor(Math.random() * syms.length);
      spawnEmote(r.tablePos.x, r.tablePos.y - 24, syms[k], cols[k % cols.length], 17);
    }
    if (r.tableDrink.visible && Math.random() < 0.024) spawnIceMist(r.tablePos.x, r.tablePos.y - 8);

    if (isPartialNeed) {
      const es = r.girlSeats[r.assignedGirls.length];
      r.emptySeatRing.visible = true;
      r.emptySeatRing.x = es.x; r.emptySeatRing.y = es.y - 32;
      r.emptySeatRing.alpha = 0.55 + Math.sin(game.animTime * 8) * 0.35;
      if (firstExitingGirl) {
        drawDashedLine(game.linkGfx, firstExitingGirl.x, firstExitingGirl.y - 28, r.bubblePos.x, r.bubblePos.y, 0xec4899, game.animTime * 48);
        game.linkGfx._hadLink = true;
      }
    } else {
      r.emptySeatRing.visible = false;
    }

    // Single Unified Eatventure Circular Pie per Room (Zero Duplicate Bars!)
    if (r.state === 'choosing' && r.choiceMaxTimer > 0) {
      const ratio = 1 - Math.max(0, r.choiceTimer / r.choiceMaxTimer);
      r.rolePie.x = r.tablePos.x; r.rolePie.y = r.tv.y + 46;
      drawActionPie(r.rolePie, Math.max(0.08, ratio), 0xec4899, 17);
    } else if (r.state === 'playing' && r.maxTimer > 0 && !bMode) {
      const ratio = 1 - Math.max(0, r.timer / r.maxTimer);
      r.rolePie.x = r.tablePos.x;
      r.rolePie.y = r.tablePos.y - 44;
      drawActionPie(r.rolePie, ratio, isFever ? 0xfacc15 : 0x4ade80, 17);
    } else if (r.rolePie.visible) {
      drawActionPie(r.rolePie, 0);
    }

    const b = r.bubble;
    if (!bMode) {
      b.c.visible = false; b.pop = 0; b.punch = 0;
    } else {
      b.c.visible = true;
      b.pop = Math.min(1, b.pop + dt * 8);
      b.punch = Math.max(0, b.punch - dt * 5);
      const hb = bMode.urgent ? (1 + Math.sin(game.animTime * 8.5 + r.id) * 0.06) : 1;
      const bob = Math.sin(game.animTime * 4.4 + r.id) * 3.0;
      const sx = r.state === 'trouble' ? Math.sin(game.animTime * 28) * 4.0 : 0;

      b.c.x = r.bubblePos.x + sx; b.c.y = r.bubblePos.y + bob;
      b.c.scale.set(b.pop * hb * (1 + b.punch * 0.28));

      // Suppress noisy sunburst & radar on routine states (Eatventure calm readability!)
      b.sunburst.visible = false;
      if (bMode.urgent) {
        const rt = (game.animTime * 1.4 + r.id * 0.3) % 1;
        b.radar.visible = true;
        b.radar.tint = bMode.ring;
        b.radar.alpha = (1 - rt) * 0.65;
        b.radar.scale.set((28 + rt * 24) / 40);
      } else {
        b.radar.visible = false;
      }

      // Crisp Eatventure white speech bubble (compact 29px radius + bold slate border!)
      if (b.lastRing !== bMode.ring) {
        b.lastRing = bMode.ring;
        b.body.clear();
        b.body.beginFill(0x0f172a, 0.18); b.body.drawCircle(0, 4, 30); b.body.endFill();
        b.body.beginFill(0xffffff, 1); b.body.lineStyle(3.2, bMode.ring, 1);
        b.body.drawCircle(0, -2, 29);
        b.body.moveTo(-8, 25); b.body.lineTo(0, 36); b.body.lineTo(8, 25);
        b.body.endFill();
      }

      if (b.icon.texture !== textures[bMode.tex]) b.icon.texture = textures[bMode.tex];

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
          for (let s = 0; s < 3; s++) {
            const a0 = -Math.PI / 2 + (s * Math.PI * 2) / 3 + 0.12;
            const a1 = -Math.PI / 2 + ((s + 1) * Math.PI * 2) / 3 - 0.12;
            const filled = s < r.champagneTaps;
            b.arc.lineStyle(5.5, filled ? 0xf59e0b : 0x334155, filled ? 1 : 0.45);
            b.arc.arc(0, -2, 34, a0, a1);
          }
        } else if (arcKey) {
          const ratio = Math.max(0, Math.min(1, r.eventTimer / r.maxEventTimer));
          b.arc.lineStyle(4.5, ratio < 0.3 ? 0xef4444 : bMode.ring, 1);
          b.arc.arc(0, -2, 34, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ratio);
        }
      }

      // Eatventure compact gray/pink count badge at bottom-right of speech bubble!
      if (bMode.badge) {
        b.numBadge.visible = true;
        const badgeKey = `${bMode.badge}|${bMode.isRechoice ? 1 : 0}`;
        if (b.lastBadgeKey !== badgeKey) {
          b.lastBadgeKey = badgeKey;
          b.nbTxt.text = bMode.badge;
          const bw = bMode.badge.length > 1 ? 32 : 22;
          b.nbBg.clear();
          b.nbBg.beginFill(bMode.isRechoice ? 0xec4899 : 0x475569);
          b.nbBg.lineStyle(2, 0xffffff);
          b.nbBg.drawRoundedRect(-bw / 2, -11, bw, 22, 11);
          b.nbBg.endFill();
        }
      } else {
        b.numBadge.visible = false;
      }

      // Show pointing hand ONLY on first-ever team onboarding nudge or champagne rush!
      b.hand.visible = Boolean(bMode.firstNudge || r.state === 'champagne_rush');
      if (b.hand.visible) {
        const tapAnim = Math.abs(Math.sin(game.animTime * 7.2));
        b.hand.y = 28 - tapAnim * 10; b.hand.scale.set(0.34 - tapAnim * 0.03);
      }
    }
  });

  syncFloorAlerts(alertF1, alertF2);
}

function updateTick(deltaFrames) {
  const dt = Math.min(0.1, deltaFrames / 60);
  game.lastDt = dt;
  game.animTime += dt;

  const prevCamY = game.camY;
  game.camY += (game.targetCamY - game.camY) * Math.min(1, dt * 11);
  layers.world.y = -game.camY;
  if (popoverState.open && Math.abs(game.camY - prevCamY) > 0.2) positionRoomPopover();

  const barVis = game.camY < (game.barGlow.y + 240);
  game.barGlow.visible = barVis;
  if (barVis) game.barGlow.alpha = 0.20 + Math.sin(game.animTime * 3.2) * 0.06;
  if (game.doorFlareAlpha > 0) {
    game.doorFlareAlpha = Math.max(0, game.doorFlareAlpha - dt * 1.4);
    game.doorFlare.alpha = game.doorFlareAlpha * 0.7;
    if (game.doorFlareAlpha <= 0) game.doorFlare.visible = false;
  }

  if (game.mode !== 'playing') {
    animateChar(game.lucy.node, false, 0, game.animTime, true, null);
    game.waiters.forEach((w) => animateChar(w.node, false, 0, game.animTime, false, null));
    game.girls.forEach((g) => animateChar(g.node, false, 0, game.animTime, false, null));
    game.salesTeam.forEach((s) => animateChar(s.node, false, 0, game.animTime, false, null));
    game.madams.forEach((m) => animateChar(m.node, false, 0, game.animTime, false, null));
    return;
  }

  game.elapsed += dt;
  game.stageElapsed += dt;

  if (metaState.boost2xTimer > 0) metaState.boost2xTimer = Math.max(0, metaState.boost2xTimer - dt);
  if (metaState.boost5xTimer > 0) metaState.boost5xTimer = Math.max(0, metaState.boost5xTimer - dt);
  if (metaState.freeBoostCd > 0) metaState.freeBoostCd = Math.max(0, metaState.freeBoostCd - dt);

  // Phase 3 Active Skills Timers (VIP Call + Anti-Rowdy Shield)
  if (game.skills) {
    if (game.skills.vipActive > 0) {
      game.skills.vipActive = Math.max(0, game.skills.vipActive - dt);
      if (game.skills.vipActive === 0) game.skills.vipCd = SKILL_DEFS.vip.cd;
    } else if (game.skills.vipCd > 0) {
      game.skills.vipCd = Math.max(0, game.skills.vipCd - dt);
    }
    if (game.skills.calmActive > 0) {
      game.skills.calmActive = Math.max(0, game.skills.calmActive - dt);
      if (game.skills.calmActive === 0) game.skills.calmCd = SKILL_DEFS.calm.cd;
    } else if (game.skills.calmCd > 0) {
      game.skills.calmCd = Math.max(0, game.skills.calmCd - dt);
    }
  }

  // Free In-Game Diamond Bonus Event (Zero Ads, Zero Cash Paywall!)
  if (game.eventActive) {
    game.eventLife -= dt;
    if (game.eventLife <= 0) {
      game.eventActive = false;
      game.eventTimer = 34 + Math.random() * 14;
    }
  } else {
    game.eventTimer -= dt;
    if (game.eventTimer <= 0) {
      game.eventActive = true;
      game.eventLife = 24;
      game.eventGems = 8 + Math.min(8, game.stage.id * 2) + Math.floor(Math.random() * 4);
      AudioEngine.play('vip');
    }
  }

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

  // Only spawn waiting guests once at least 1 room is open (waits cleanly for grand-opening Room 101 crate!)
  if (game.upgrades.openRooms > 0) {
    game.spawnTimer -= dt;
    if (game.spawnTimer <= 0) {
      spawnMaleGuest(false);
      const openCnt = Math.max(1, game.upgrades.openRooms);
      const inviteSpeed = Math.max(0.28, 1 - game.upgrades.inviteLv * 0.16 - game.facilities.valet * 0.14);
      const vipSurgeMult = (game.skills && game.skills.vipActive > 0) ? 0.55 : 1.0;
      const baseSpawn = Math.max(0.95, game.stage.baseSpawnSec - (openCnt - 1) * 0.18);
      game.spawnTimer = Math.max(0.45, baseSpawn * inviteSpeed * vipSurgeMult) + Math.random() * 0.3;
    }
  }

  game.autoSeatTimer -= dt;
  const openEmptyRoom = game.rooms.find((r) => r.unlocked && r.state === 'empty');
  for (let i = game.waiting.length - 1; i >= 0; i--) {
    const g = game.waiting[i];
    const arrived = followPath(g, 325, dt);
    if (arrived) g.node.backFacing = false;
    animateChar(g.node, !arrived, g.walkPhase, game.animTime, false, null);
    g.waitAge += dt;
    if (openEmptyRoom && i === 0 && arrived) {
      const waitLim = g.type.isVip ? 0.60 : 0.24;
      drawActionPie(g.node.workRing, Math.min(0.95, g.waitAge / waitLim), g.type.isVip ? 0xfbbf24 : 0x4ade80, 15);
    } else if (g.node.workRing.visible) {
      drawActionPie(g.node.workRing, 0);
    }
  }
  if (game.autoSeatTimer <= 0 && game.waiting.length > 0 && openEmptyRoom) {
    const cand = game.waiting.find((g) => (!g.type.isVip && g.waitAge > 0.22) || (g.type.isVip && g.waitAge > 0.60));
    if (cand) { seatMaleGuestInRoom(cand.uid, openEmptyRoom.id, false); game.autoSeatTimer = 0.25; }
  }

  for (let i = game.walkingGuests.length - 1; i >= 0; i--) {
    const wg = game.walkingGuests[i];
    const done = followPath(wg, 440, dt);
    animateChar(wg.node, !done, wg.walkPhase, game.animTime, false, null);
    if (done) {
      destroyDisplayTree(wg.node.root);
      game.walkingGuests.splice(i, 1);
      const rm = game.rooms[wg.roomId];
      if (rm && rm.guest) mountMaleSeatedPoses(rm);
    }
  }

  game.rooms.forEach((r) => {
    if (!r.unlocked) return;
    if (r.state === 'clearing') {
      r.timer -= dt;
      if (r.timer <= 0) {
        r.state = 'empty';
        r.tableDrink.visible = false;
        spawnSmokePoof(r.tablePos.x, r.tablePos.y - 12, 4);
      }
    } else if (r.state === 'need_choice') {
      if (game.girls.length === 0) {
        const dur = getRoomPlayDuration(r);
        r.state = 'playing'; r.timer = dur; r.maxTimer = dur;
      } else if (r.maleNodes.length > 0) {
        r.autoChoiceDelay -= dt;
        if (r.autoChoiceDelay <= 0) {
          if (!startRoomChoice(r, false)) {
            // If all hostesses are busy, don't freeze the room — jump straight into order loop!
            const dur = getRoomPlayDuration(r) * 0.85;
            r.state = 'playing'; r.timer = dur; r.maxTimer = dur;
          }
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
        const calmOn = Boolean(game.skills && game.skills.calmActive > 0);
        if (r.ordersLeft > 0) {
          const isFull = r.assignedGirls.length >= r.neededGirls;
          const roll = Math.random();
          if (game.servedTeams >= 1 && isFull && r.drinksServed === 2 && roll < 0.22) {
            r.state = 'champagne_rush'; r.champagneTaps = 0; r.eventTimer = 3.5; r.maxEventTimer = 3.5;
            AudioEngine.play('vip');
          } else if (!calmOn && game.servedTeams >= 2 && r.guest && r.guest.trouble > 0.2 && roll < 0.16) {
            r.state = 'trouble'; r.eventTimer = 2.8; r.maxEventTimer = 2.8;
            AudioEngine.play('alert'); triggerShake(3.2, 0.12);
          } else {
            // Rapid continuous follow-up order inside the room every 2-3s!
            r.state = 'drink';
          }
        } else {
          r.state = 'bill_seal'; r.eventTimer = 2.0; r.maxEventTimer = 2.0;
          AudioEngine.play('door');
        }
      }
    } else if (r.state === 'bill_seal') {
      r.eventTimer -= dt;
      if (r.eventTimer <= 0) finalizeBill(r, false);
    } else if (r.state === 'champagne_rush' || r.state === 'trouble') {
      r.eventTimer -= dt;
      if (r.eventTimer <= 0) {
        if (r.ordersLeft > 0) {
          r.state = 'drink';
        } else {
          finalizeBill(r, false);
        }
      }
    }
  });

  updateGirls(dt);
  updateStaff(game.lucy, true, dt);
  game.waiters.forEach((w) => updateStaff(w, false, dt));
  updateSalesTeam(dt);
  updateMadams(dt);
  updateCrates(dt);
  updateStreetTraffic(dt);
  updateRoomsVisuals(dt);

  for (let i = game.vfxList.length - 1; i >= 0; i--) {
    const v = game.vfxList[i]; v.life -= dt;
    const t = Math.max(0, v.life / v.maxLife);
    if (v.ripple) { v.sprite.scale.set(v.baseScale * (1 + (1 - t) * (v.maxScale || 2.5))); v.sprite.alpha = t * 0.9; }
    else if (v.puff) {
      // Eatventure chunky white cloud burst: fast expand -> linger -> soft shrink
      v.sprite.x += v.vx * dt; v.sprite.y += v.vy * dt;
      v.vx *= 0.90; v.vy *= 0.90;
      v.sprite.rotation += v.vr * dt;
      const p = 1 - t;
      const sc = p < 0.25 ? (0.45 + (p / 0.25) * 0.72) : (1.17 * Math.pow(t / 0.75, 0.7));
      v.sprite.scale.set(v.baseScale * Math.max(0.05, sc));
      v.sprite.alpha = Math.min(1, t * 2.1);
    }
    else if (v.confetti) {
      // Tumbling festive paper confetti rain on stage opening!
      v.swayPhase += dt * 4.8;
      v.sprite.x += (v.vx + Math.sin(v.swayPhase) * 42) * dt;
      v.sprite.y += v.vy * dt;
      v.vx *= 0.97;
      v.vy = Math.min(260, v.vy + 145 * dt);
      v.sprite.rotation += v.vr * dt;
      const flip = Math.cos(game.animTime * v.flipSpeed + v.swayPhase);
      v.sprite.scale.set(v.baseScale, v.baseScale * (0.25 + Math.abs(flip) * 0.85));
      v.sprite.alpha = Math.min(1, t * 2.4);
    }
    else if (v.coinPop) {
      v.sprite.x += v.vx * dt; v.sprite.y += v.vy * dt; v.vy += 420 * dt;
      v.sprite.rotation += v.vr * dt;
      v.sprite.alpha = Math.min(1, t * 2.2);
      v.sprite.scale.set(v.baseScale * (0.65 + t * 0.4));
    }
    else if (v.dust) { v.sprite.x += v.vx * dt; v.sprite.y += v.vy * dt; v.sprite.scale.set(v.baseScale * (1.25 - t * 0.45)); v.sprite.alpha = t * 0.28; }
    else if (v.mist) { v.sprite.x += v.vx * dt; v.sprite.y += v.vy * dt; v.sprite.scale.set(v.baseScale * (1.3 - t * 0.5)); v.sprite.alpha = t * 0.36; }
    else { v.sprite.x += v.vx * dt; v.sprite.y += v.vy * dt; v.vy += 200 * dt; v.sprite.rotation += v.vr * dt; v.sprite.alpha = t; v.sprite.scale.set(v.baseScale * (0.45 + t * 0.55)); }
    if (v.life <= 0) { releaseSprite(v.sprite); game.vfxList.splice(i, 1); }
  }
  for (let i = game.coins.length - 1; i >= 0; i--) {
    const cn = game.coins[i]; cn.t += dt / cn.dur; if (cn.t < 0) continue;
    const p = Math.min(1, cn.t), inv = 1 - p;
    cn.sprite.x = inv * inv * cn.sx + 2 * inv * p * cn.cx + p * p * cn.tx;
    cn.sprite.y = inv * inv * cn.sy + 2 * inv * p * cn.cy + p * p * cn.ty;
    cn.sprite.scale.set(0.24 * (1 - p * 0.25)); cn.sprite.rotation += dt * 9;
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
    st.sp.scale.set(el < 0.13 ? 1.8 - (el / 0.13) * 1.0 : 0.8);
    st.sp.alpha = Math.min(1, st.life * 2.5);
    if (st.life <= 0) { releaseSprite(st.sp); game.stamps.splice(i, 1); }
  }

  game.hudTimer += dt;
  if (game.hudTimer >= 0.12) {
    game.hudTimer = 0;
    syncHudDom(false);
  }
}

// =========================================================================
// 12. STAGE TAP ACTIONS + EATVENTURE 4-STAR ROOM LEVEL-UP POPOVER
// =========================================================================
const popoverState = { open: false, roomId: -1, holdTimer: null, holdInterval: null, holdStreak: 0, bonusTimer: null };

function getRoomStarThresholds(maxLv) {
  if (maxLv <= 10) return [3, 5, 8, 10];
  if (maxLv <= 15) return [4, 8, 12, 15];
  if (maxLv <= 20) return [5, 10, 15, 20];
  return [5, 10, 15, 25];
}

function triggerPopoverBonusToast(valText = '수익 2배') {
  const toast = document.getElementById('rp-bonus-toast');
  const valEl = document.getElementById('rp-bonus-val');
  if (!toast || !valEl) return;
  if (popoverState.bonusTimer) { clearTimeout(popoverState.bonusTimer); popoverState.bonusTimer = null; }
  valEl.textContent = valText;
  toast.classList.add('hidden');
  void toast.offsetWidth;
  toast.classList.remove('hidden');
  popoverState.bonusTimer = setTimeout(() => {
    toast.classList.add('hidden');
    popoverState.bonusTimer = null;
  }, 2400);
}

function openRoomPopover(roomId) {
  if (!game || game.mode !== 'playing') return;
  const r = game.rooms[roomId];
  if (!r || r.unlocking) return;
  closeUpgradeModal();
  popoverState.open = true;
  popoverState.roomId = roomId;
  const toast = document.getElementById('rp-bonus-toast');
  if (toast) toast.classList.add('hidden');
  AudioEngine.play('tap');
  document.getElementById('room-popover-backdrop').classList.remove('hidden');
  document.getElementById('room-popover').classList.remove('hidden');
  renderRoomPopover();
  positionRoomPopover();
}

function closeRoomPopover() {
  stopPopoverHold();
  if (popoverState.bonusTimer) { clearTimeout(popoverState.bonusTimer); popoverState.bonusTimer = null; }
  const toast = document.getElementById('rp-bonus-toast');
  if (toast) toast.classList.add('hidden');
  if (!popoverState.open) return;
  popoverState.open = false;
  popoverState.roomId = -1;
  document.getElementById('room-popover-backdrop').classList.add('hidden');
  document.getElementById('room-popover').classList.add('hidden');
}

function positionRoomPopover() {
  if (!popoverState.open || !game) return;
  const r = game.rooms[popoverState.roomId];
  if (!r) return;
  const vp = document.getElementById('stage-viewport');
  const pop = document.getElementById('room-popover');
  const arrow = document.getElementById('rp-arrow');
  const vpW = vp.clientWidth || 390;
  const vpH = vp.clientHeight || 660;
  const popW = 214;
  const popH = pop.offsetHeight || 176;

  const targetX = (r.tablePos.x / VIEW_W) * vpW;
  const targetY = ((r.tablePos.y - game.camY) / VIEW_H) * vpH;

  const left = Math.max(10, Math.min(vpW - popW - 10, targetX - popW / 2));
  let top = targetY - popH - 26;
  let below = false;
  if (top < 54) {
    top = Math.min(vpH - popH - 44, targetY + 26);
    below = true;
  }
  pop.style.left = `${Math.round(left)}px`;
  pop.style.top = `${Math.round(top)}px`;
  pop.classList.toggle('rp-below', below);
  const arrowLeft = Math.max(24, Math.min(popW - 24, targetX - left));
  arrow.style.left = `${Math.round(arrowLeft)}px`;
}

function renderRoomPopover() {
  if (!popoverState.open || !game) return;
  const r = game.rooms[popoverState.roomId];
  if (!r || !r.inStage || r.unlocking) { closeRoomPopover(); return; }
  const cost = getRoomNextLvCost(r);
  const maxLv = getRoomMaxLv();
  const isLocked = !r.unlocked;
  const isMax = r.lv >= maxLv;
  const canBuy = !isMax && game.cash >= cost && game.mode === 'playing';

  document.getElementById('rp-title').textContent = isLocked ? `${r.name} 오픈` : r.name;
  document.getElementById('rp-lv-tag').textContent = isLocked ? `${r.floor}F VIP` : (isMax ? `MAX (${maxLv})` : `레벨 ${r.lv}`);

  // 4-Star Eatventure Milestone Progress
  const starsWrap = document.getElementById('rp-stars');
  if (starsWrap) {
    const thresholds = getRoomStarThresholds(maxLv);
    const starEls = starsWrap.children;
    for (let i = 0; i < starEls.length; i++) {
      const lit = !isLocked && r.lv >= (thresholds[i] || maxLv);
      starEls[i].classList.toggle('is-lit', lit && !isMax);
      starEls[i].classList.toggle('is-gold', isMax);
    }
  }

  const { prev, next } = getNextMilestone(Math.max(1, r.lv));
  const prog = isLocked ? 0 : (isMax ? 1 : Math.max(0.06, (r.lv - prev) / Math.max(1, next - prev)));
  document.getElementById('rp-prog-fill').style.transform = `scaleX(${prog.toFixed(3)})`;
  const mileGem = document.getElementById('rp-mile-gem');
  if (mileGem) mileGem.classList.toggle('is-max', isMax || isLocked);

  const displayRev = isLocked ? getRoomOrderBasePay({ ...r, lv: 1 }) : getRoomDisplayRevenue(r);
  const displayDur = getRoomPlayDuration(r);
  document.getElementById('rp-rev').textContent = formatCompact(displayRev);
  document.getElementById('rp-time').textContent = `${displayDur.toFixed(1)}초`;

  const btn = document.getElementById('btn-rp-upgrade');
  btn.disabled = !canBuy;
  btn.classList.toggle('is-unlock', isLocked);
  btn.classList.toggle('is-max', isMax);
  document.getElementById('rp-cost').textContent = isMax ? 'MAX' : (isLocked ? `오픈 ${formatCompact(cost)}` : formatCompact(cost));

  const hint = document.getElementById('rp-hold-hint');
  if (hint) {
    const hideHint = !isLocked && !isMax && popoverState.holdStreak >= 2;
    hint.classList.toggle('hidden', hideHint);
    if (!hideHint) {
      hint.textContent = isLocked ? '터치해서 새 VIP 룸 오픈' : (isMax ? '목표 레벨 달성 완료!' : '꾹 눌러 연속 레벨업');
    }
  }
}

function performPopoverUpgrade() {
  if (!popoverState.open || !game || game.mode !== 'playing') { stopPopoverHold(); return false; }
  const r = game.rooms[popoverState.roomId];
  if (!r || !r.inStage) { stopPopoverHold(); return false; }
  const ok = tryUpgradeRoom(r, popoverState.holdStreak);
  if (!ok) {
    stopPopoverHold();
    return false;
  }
  popoverState.holdStreak += 1;
  if (popoverState.open) renderRoomPopover();
  return true;
}

function startPopoverHold() {
  stopPopoverHold();
  popoverState.holdStreak = 0;
  if (!performPopoverUpgrade()) return;
  popoverState.holdTimer = setTimeout(() => {
    popoverState.holdInterval = setInterval(() => {
      if (!performPopoverUpgrade()) stopPopoverHold();
    }, 95);
  }, 260);
}

function stopPopoverHold() {
  if (popoverState.holdTimer) { clearTimeout(popoverState.holdTimer); popoverState.holdTimer = null; }
  if (popoverState.holdInterval) { clearInterval(popoverState.holdInterval); popoverState.holdInterval = null; }
  popoverState.holdStreak = 0;
}

function handleWorldTap(wx, wy) {
  if (game.mode !== 'playing') return;
  AudioEngine.init();
  AudioEngine.startBgm();
  spawnShockwave(wx, wy, 0x38bdf8, 1.5);

  // 0. HIGHEST PRIORITY: Interactive VIP Gift Crate Unboxing Tap!
  if (game.crates && game.crates.length > 0) {
    for (let i = game.crates.length - 1; i >= 0; i--) {
      const cr = game.crates[i];
      if (!cr.opened && Math.hypot(wx - cr.x, wy - (cr.y - 26)) <= 68) {
        openCrate(cr);
        return;
      }
    }
  }

  // 1. Direct tap on Room's bouncing Red ↑ Level-Up Badge -> ALWAYS opens floating Level-Up Popover!
  for (const r of game.rooms) {
    if (r.inStage && r.unlocked && r.upBadge.visible && Math.hypot(wx - r.upBadge.x, wy - r.upBadge.y) <= 42) {
      openRoomPopover(r.id);
      return;
    }
  }

  // 2. Exiting free girl tap -> Re-choice bonus!
  for (const g of game.girls) {
    if (g.state === 'exiting_free' && Math.hypot(wx - g.x, wy - (g.y - 44)) <= 56) {
      const partialRoom = game.rooms.find((r) => r.unlocked && r.guest && r.assignedGirls.length < r.neededGirls && r.choiceGirls.length === 0);
      if (partialRoom) { triggerRechoiceForRoom(partialRoom, g); return; }
    }
  }

  // 3. Urgent Room Action Bubble tap!
  for (const r of game.rooms) {
    if (r.inStage && r.unlocked && r.bubble.c.visible && Math.hypot(wx - r.bubble.c.x, wy - r.bubble.c.y) <= 52) {
      handleRoomTapAction(r);
      return;
    }
  }

  // 4. Waiting guest tap -> seat in empty room
  for (const g of game.waiting) {
    if (Math.hypot(wx - g.x, wy - (g.y - 44)) <= 54) {
      const empty = game.rooms.find((r) => r.unlocked && r.state === 'empty');
      if (empty) seatMaleGuestInRoom(g.uid, empty.id, g.type.isVip);
      return;
    }
  }

  // 5. Room Body tap -> open Room Level-Up / Unlock Floating Popover (or unbox pending room crate!)
  for (const r of game.rooms) {
    const b = r.rect;
    if (wx >= b.x && wx <= b.x + b.w && wy >= b.y && wy <= b.y + b.h) {
      if (!r.inStage) {
        openMapModal();
        return;
      }
      if (!r.unlocked) {
        if (r.unlocking) {
          const rCrate = game.crates.find((cr) => !cr.opened && cr.roomId === r.id);
          if (rCrate) openCrate(rCrate);
          return;
        }
        openRoomPopover(r.id);
        return;
      }
      if (r.state === 'playing') {
        r.timer = Math.max(0.15, r.timer - 0.75);
        spawnEmote(r.tablePos.x, r.tablePos.y - 24, '♥', '#f472b6');
      }
      openRoomPopover(r.id);
      return;
    }
  }
}

function handleRoomTapAction(r) {
  const cx = r.tablePos.x, cy = r.tablePos.y - 22;
  if (r.state === 'trouble') {
    // 1-tap instant pacification + bonus payout (zero waiting!)
    r.bubble.punch = 1.0;
    const dur = getRoomPlayDuration(r) * 0.7;
    r.state = 'playing'; r.timer = dur; r.maxTimer = dur;
    payRoomOrderCash(r, 1.45, { noPerfect: true, sfx: 'instant' });
    spawnShockwave(cx, cy - 10, 0xc084fc, 3.2);
    return;
  }
  if (r.state === 'champagne_rush') {
    r.champagneTaps += 1; r.bubble.punch = 1.0;
    const popCash = Math.max(10, Math.round(getRoomOrderBasePay(r) * 0.55));
    game.cash += popCash; game.totalEarned += popCash; metaState.careerEarned += popCash; addFever(8);
    AudioEngine.play('pop'); triggerShake(3.8, 0.09);
    spawnSparkles(cx, cy - 28, 0xfde047, 10); spawnCoinFountain(cx, cy - 14, 5); spawnCoinMagnet(cx, cy - 18, 4);
    spawnNumPop(cx + (Math.random() - 0.5) * 40, cy - 42, `+${formatCompact(popCash)}`, '#fde047', 23);
    if (r.champagneTaps >= 3) {
      const finale = Math.max(25, Math.round(getRoomOrderBasePay(r) * 2.2));
      game.cash += finale; game.totalEarned += finale; metaState.careerEarned += finale;
      r.drinksServed += 1;
      r.ordersLeft = Math.max(0, (r.ordersLeft || 1) - 1);
      refreshTableDrink(r);
      const dur = getRoomPlayDuration(r) * 0.8;
      r.state = 'playing'; r.timer = dur; r.maxTimer = dur;
      AudioEngine.play('perfect'); triggerShake(6.5, 0.20);
      spawnShockwave(cx, cy - 18, 0xfbbf24, 4.2); spawnSparkles(cx, cy - 18, 0xfbbf24, 18);
      spawnCoinFountain(cx, cy - 16, 10); spawnCoinMagnet(cx, cy - 18, 10);
      spawnNumPop(cx, cy - 58, `★ +${formatCompact(finale)}`, '#4ade80', 29);
    }
    syncHudDom(false);
    return;
  }
  if (r.state === 'bill_seal') { finalizeBill(r, true); return; }
  if (r.state === 'drink_first' || r.state === 'drink') {
    r.bubble.punch = 1.0;
    // Bonus tap accelerator: if any staff is prepping this room at bar, finish instantly + mini tip!
    const allStaff = [game.lucy, ...game.waiters];
    const prepping = allStaff.find((s) => s.task && s.task.roomId === r.id && s.busyTimer > 0.05);
    if (prepping) {
      prepping.busyTimer = 0.02;
      const tip = Math.max(5, Math.round(getRoomOrderBasePay(r) * 0.25));
      game.cash += tip; game.totalEarned += tip; metaState.careerEarned += tip;
      AudioEngine.play('instant');
      spawnSparkles(prepping.x, prepping.y - 28, 0x38bdf8, 8);
      spawnCoinMagnet(cx, cy - 12, 3);
      spawnNumPop(cx, cy - 32, `⚡ +${formatCompact(tip)}`, '#38bdf8', 20);
      syncHudDom(false);
      return;
    }
    AudioEngine.play('tap');
    spawnSparkles(cx, cy - 10, 0xfbbf24, 6);
    const alreadyHandled = allStaff.some((s) => s.task && s.task.roomId === r.id);
    if (!alreadyHandled && !game.lucy.priorityQueue.includes(r.id)) game.lucy.priorityQueue.unshift(r.id);
    return;
  }
  if (r.state === 'need_choice') { r.bubble.punch = 1.0; startRoomChoice(r, true); return; }
  if (r.guest && r.assignedGirls.length < r.neededGirls && r.choiceGirls.length === 0) {
    r.bubble.punch = 1.0; triggerRechoiceForRoom(r, null);
  }
}

function tryUnlockRoom(room) {
  if (!room.inStage || room.unlocked || room.unlocking) return false;
  if (game.cash < room.lockCost) { AudioEngine.play('alert'); triggerShake(4, 0.14); return false; }
  game.cash -= room.lockCost;
  room.unlocking = true;
  room.lockOverlay.c.visible = false;
  closeRoomPopover();
  closeUpgradeModal();
  if (MAX_CAM_Y > 0) setFloor(room.floor === 2 ? 2 : 1);

  const cx = room.rect.x + room.rect.w / 2, cy = room.rect.y + room.rect.h / 2;
  const crate = spawnCrate(cx, cy + 18, () => {
    room.unlocked = true;
    room.unlocking = false;
    room.lv = 1;
    game.upgrades.openRooms = game.rooms.filter((r) => r.inStage && r.unlocked).length;
    metaState.maxRoomsReached = Math.max(metaState.maxRoomsReached, game.upgrades.openRooms);
    saveMetaState();
    syncFacilityVisuals();
    addFever(20);
    AudioEngine.play('upgrade'); triggerShake(7.5, 0.24);
    spawnShockwave(cx, cy, 0x22c55e, 4.6);
    spawnSparkles(cx, cy, 0xfbbf24, 18);
    spawnNumPop(cx, cy - 22, `${room.name} OPEN!`, '#4ade80', 26);
    syncHudDom(true);
  }, { big: true });
  if (crate) crate.roomId = room.id;
  syncHudDom(true);
  return true;
}

function tryUpgradeRoom(room, holdStreak = 0) {
  if (!room.inStage || room.unlocking) return false;
  if (!room.unlocked) return tryUnlockRoom(room);
  const maxLv = getRoomMaxLv();
  if (room.lv >= maxLv) return false;
  const cost = getRoomNextLvCost(room);
  if (game.cash < cost) { AudioEngine.play('alert'); return false; }
  game.cash -= cost;
  room.lv += 1;
  if (metaState.piggyGems < PIGGY_CAP) metaState.piggyGems = Math.min(PIGGY_CAP, metaState.piggyGems + 1);
  syncFacilityVisuals();

  const cx = room.tablePos.x, cy = room.tablePos.y - 24;
  const isMilestone = ROOM_MILESTONES.includes(room.lv);
  if (isMilestone) {
    metaState.gems += 4;
    game.gems = metaState.gems;
    saveMetaState();
    addFever(14);
    AudioEngine.play('milestone');
    triggerShake(6.5, 0.22);
    spawnShockwave(cx, cy, 0x38bdf8, 4.4);
    spawnSparkles(cx, cy, 0x38bdf8, 18);
    spawnCoinMagnet(cx, cy, 4, true);
    spawnNumPop(cx, cy - 36, `Lv.${room.lv} x2! +4◆`, '#38bdf8', 25);
    if (popoverState.open && popoverState.roomId === room.id) {
      triggerPopoverBonusToast('수익 2배');
    }
  } else {
    const pitch = Math.min(1.5, 1 + holdStreak * 0.046);
    AudioEngine.play('levelup', pitch);
    spawnShockwave(cx, cy, 0x2563eb, 2.2);
    spawnSparkles(cx, cy, 0x4ade80, 7);
    spawnNumPop(cx, cy - 26, `Lv.${room.lv}`, '#4ade80', 22);
  }
  syncHudDom(false);
  checkStageClear();
  return true;
}

function setFloor(floorNum) {
  game.targetCamY = (floorNum === 2 && MAX_CAM_Y > 0) ? MAX_CAM_Y : 0;
  const h = getHudRefs();
  const isF2 = floorNum === 2 && MAX_CAM_Y > 0;
  hudCache.isF2 = isF2;
  h.floor1.classList.toggle('floor-active', !isF2);
  h.floor2.classList.toggle('floor-active', isF2);
}

// =========================================================================
// 13. SKY-BLUE UPGRADE MODAL + 2-LAYER COMPOSITE SVG ICONS + CRATE DROPS
// =========================================================================
const upgradeModalState = { open: false, tab: 'upgrades', lastSig: '' };

const SPEED_COSTS   = [45, 220, 1100, 4800, 20000];
const INVITE_COSTS  = [75, 340, 1500, 6200, 24000, 90000];
const INSTANT_COSTS = [120, 880, 5400];
const PERFECT_COSTS = [480, 3200, 22000];
const WAITER_COSTS  = [35, 320, 1400, 5200, 18000, 62000];
const GIRL_COSTS    = [55, 190, 720, 2400, 7800, 24000, 72000, 200000, 540000, 1400000, 3600000, 9000000];
const FAC_COSTS = {
  karaoke:  [140, 780, 3800],
  lighting: [220, 1100, 5200],
  speaker:  [260, 1300, 6200],
  valet:    [280, 1450, 6800],
  liquor:   [0, 260, 1400, 6800],
  sofa:     [0, 620, 3600]
};
const STAFF_COSTS = { sales: [95, 520], madams: [240, 1250] };

function scaledShopCost(base) {
  return Math.max(10, Math.round(base * getStageCostScale()));
}
function getWaiterHireCost(curCount) {
  const base = WAITER_COSTS[Math.min(curCount, WAITER_COSTS.length - 1)];
  return scaledShopCost(base);
}
function getGirlHireCost(curCount) {
  const base = GIRL_COSTS[Math.min(curCount, GIRL_COSTS.length - 1)];
  return scaledShopCost(base);
}
function getRoomBoost1Cost(roomId) {
  return Math.round(180 * getStageCostScale() * Math.pow(2.8, roomId));
}
function getRoomBoost2Cost(roomId) {
  return Math.round(2200 * getStageCostScale() * Math.pow(2.8, roomId));
}

// Eatventure 2-Layer Semantic SVG Icons (Target Icon + Instant Modifier Badge!)
function getUpgradeSvgIcon(kind) {
  const S = 'stroke="#1e293b" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const plusBadge = `<circle cx="37" cy="37" r="9.5" fill="#22c55e" ${S}/><path d="M37 33v8M33 37h8" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round"/>`;
  const priceBadge = `<circle cx="37" cy="37" r="9.5" fill="#1e293b" stroke="#ffffff" stroke-width="1.8"/><text x="37" y="41" text-anchor="middle" fill="#fde047" font-size="12" font-weight="900" font-family="sans-serif">$</text>`;
  const clockBadge = `<circle cx="37" cy="37" r="9.5" fill="#fde047" ${S}/><path d="M37 32.5v4.8l3.2 2" fill="none" stroke="#1e293b" stroke-width="2.4" stroke-linecap="round"/>`;
  const boltBadge = `<circle cx="37" cy="37" r="9.5" fill="#38bdf8" ${S}/><path d="M38.5 31L33 37.5h4l-1.5 5.5 5.5-6.5h-4z" fill="#fef08a" stroke="#1e293b" stroke-width="1.3" stroke-linejoin="round"/>`;
  const x2Badge = `<rect x="25" y="29" width="21" height="16" rx="6" fill="#0f172a" stroke="#fde047" stroke-width="1.8"/><text x="35.5" y="40.5" text-anchor="middle" fill="#fde047" font-size="10.5" font-weight="900" font-family="monospace">x2</text>`;
  const x3Badge = `<rect x="25" y="29" width="21" height="16" rx="6" fill="#e11d48" stroke="#fef08a" stroke-width="1.8"/><text x="35.5" y="40.5" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="900" font-family="monospace">x3</text>`;

  switch (kind) {
    case 'speed':
      return `<svg class="up-svg-ico" viewBox="0 0 48 48">
        <path d="M5 17h9M3 24h7M6 31h8" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
        <path d="M16 14l6 8c2.5 2 6 3 11 3.5 4.2.5 7 2.8 7 6.5v3H14v-15c0-3 1-5 2-6z" fill="#38bdf8" ${S}/>
        <rect x="13" y="34" width="28" height="5" rx="2.5" fill="#ffffff" ${S}/>
        <path d="M22 22l4 2M25 26l4 1.5" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`;
    case 'instant':
      return `<svg class="up-svg-ico" viewBox="0 0 48 48">
        <path d="M10 11h22l-9 13v12h6v4H13v-4h6V24z" fill="#38bdf8" ${S}/>
        <path d="M14 14h14l-5 7h-4z" fill="#fef08a"/>
        ${boltBadge}
      </svg>`;
    case 'perfect':
      return `<svg class="up-svg-ico" viewBox="0 0 48 48">
        <path d="M21 6l3.2 8.2L33 17l-8.8 2.8L21 28l-3.2-8.2L9 17l8.8-2.8z" fill="#facc15" ${S}/>
        <circle cx="11" cy="30" r="3" fill="#fde047" stroke="#1e293b" stroke-width="1.6"/>
        ${x3Badge}
      </svg>`;
    case 'guest_plus':
      return `<svg class="up-svg-ico" viewBox="0 0 48 48">
        <circle cx="21" cy="15" r="8.5" fill="#fde68a" ${S}/>
        <rect x="14.5" y="12.5" width="5.5" height="4" rx="1.5" fill="#0f172a"/>
        <rect x="22" y="12.5" width="5.5" height="4" rx="1.5" fill="#0f172a"/>
        <path d="M20 14.5h2" stroke="#0f172a" stroke-width="2"/>
        <path d="M8 39c0-7.5 5.8-12 13-12s13 4.5 13 12z" fill="#334155" ${S}/>
        <path d="M18 27l3 7 3-7" fill="#facc15" stroke="#1e293b" stroke-width="1.6"/>
        ${plusBadge}
      </svg>`;
    case 'girl_plus':
      return `<svg class="up-svg-ico" viewBox="0 0 48 48">
        <path d="M12 18c0-6.5 4-11 9-11s9 4.5 9 11v6H12z" fill="#ec4899" ${S}/>
        <circle cx="21" cy="16" r="6.8" fill="#fed7aa" ${S}/>
        <path d="M10 39c1-7 5-11 11-11s10 4 11 11z" fill="#f43f5e" ${S}/>
        ${plusBadge}
      </svg>`;
    case 'waiter_plus':
      return `<svg class="up-svg-ico" viewBox="0 0 48 48">
        <circle cx="21" cy="15" r="8" fill="#fed7aa" ${S}/>
        <path d="M14 12c2-4 12-4 14 0" fill="#1e293b"/>
        <path d="M8 39c0-7.5 5.8-12 13-12s13 4.5 13 12z" fill="#0284c7" ${S}/>
        <path d="M17 27l4 6 4-6" fill="#ffffff"/>
        <path d="M17.5 29.5l3.5 2 3.5-2v4l-3.5-2-3.5 2z" fill="#ef4444" stroke="#1e293b" stroke-width="1.3"/>
        ${plusBadge}
      </svg>`;
    case 'sales_plus':
      return `<svg class="up-svg-ico" viewBox="0 0 48 48">
        <circle cx="21" cy="15" r="8" fill="#fed7aa" ${S}/>
        <path d="M8 39c0-7.5 5.8-12 13-12s13 4.5 13 12z" fill="#06b6d4" ${S}/>
        <rect x="25" y="19" width="7" height="11" rx="2" fill="#e0f2fe" ${S}/>
        ${plusBadge}
      </svg>`;
    case 'madam_plus':
      return `<svg class="up-svg-ico" viewBox="0 0 48 48">
        <circle cx="21" cy="8" r="4.5" fill="#581c87" ${S}/>
        <circle cx="21" cy="16" r="7.5" fill="#fed7aa" ${S}/>
        <path d="M9 39c1-7.5 5.5-11.5 12-11.5s11 4 12 11.5z" fill="#9333ea" ${S}/>
        <circle cx="21" cy="29" r="2.6" fill="#fde047"/>
        ${plusBadge}
      </svg>`;
    case 'speed_karaoke':
      return `<svg class="up-svg-ico" viewBox="0 0 48 48">
        <rect x="7" y="9" width="28" height="20" rx="4.5" fill="#0ea5e9" ${S}/>
        <rect x="11" y="13" width="20" height="12" rx="2" fill="#bae6fd"/>
        <path d="M16 33h10M21 29v4" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
        <path d="M15 21l3-4 3 3 4-5" fill="none" stroke="#f43f5e" stroke-width="2.4" stroke-linecap="round"/>
        ${clockBadge}
      </svg>`;
    case 'profit_liquor':
      return `<svg class="up-svg-ico" viewBox="0 0 48 48">
        <rect x="15" y="7" width="8" height="10" rx="2" fill="#92400e" ${S}/>
        <rect x="10" y="17" width="18" height="23" rx="5" fill="#d97706" ${S}/>
        <rect x="13" y="23" width="12" height="9" rx="1.5" fill="#fef3c7" stroke="#1e293b" stroke-width="1.8"/>
        ${priceBadge}
      </svg>`;
    case 'profit_sofa':
      return `<svg class="up-svg-ico" viewBox="0 0 48 48">
        <rect x="9" y="14" width="26" height="14" rx="5" fill="#e11d48" ${S}/>
        <rect x="6" y="22" width="32" height="13" rx="4" fill="#f43f5e" ${S}/>
        <path d="M11 35v4M33 35v4" stroke="#78350f" stroke-width="3.2" stroke-linecap="round"/>
        ${priceBadge}
      </svg>`;
    case 'speed_light':
      return `<svg class="up-svg-ico" viewBox="0 0 48 48">
        <path d="M21 15L9 36h24z" fill="#fde047" opacity="0.65"/>
        <rect x="13" y="8" width="16" height="10" rx="3.5" fill="#ec4899" ${S}/>
        <circle cx="21" cy="18" r="4" fill="#fef08a" ${S}/>
        ${clockBadge}
      </svg>`;
    case 'profit_speaker':
      return `<svg class="up-svg-ico" viewBox="0 0 48 48">
        <rect x="11" y="7" width="20" height="33" rx="4.5" fill="#334155" ${S}/>
        <circle cx="21" cy="16" r="4" fill="#facc15" ${S}/>
        <circle cx="21" cy="29" r="6.2" fill="#f59e0b" ${S}/>
        <circle cx="21" cy="29" r="2.2" fill="#1e293b"/>
        ${priceBadge}
      </svg>`;
    case 'vip_valet':
      return `<svg class="up-svg-ico" viewBox="0 0 48 48">
        <path d="M8 29l3-9c1-2.5 3-4 6-4h10c3 0 5 1.5 6 4l3 9v7H8z" fill="#f59e0b" ${S}/>
        <rect x="13" y="19" width="18" height="6" rx="2" fill="#e0f2fe" stroke="#1e293b" stroke-width="1.8"/>
        <circle cx="14" cy="36" r="3.5" fill="#1e293b"/>
        <circle cx="30" cy="36" r="3.5" fill="#1e293b"/>
        ${plusBadge}
      </svg>`;
    case 'profit_room2':
      return `<svg class="up-svg-ico" viewBox="0 0 48 48">
        <rect x="16" y="7" width="7" height="11" rx="2" fill="#facc15" ${S}/>
        <rect x="11" y="17" width="17" height="22" rx="6" fill="#16a34a" ${S}/>
        <rect x="14" y="23" width="11" height="8" rx="1.5" fill="#fef08a" stroke="#1e293b" stroke-width="1.6"/>
        ${x3Badge}
      </svg>`;
    case 'profit_room':
    default:
      return `<svg class="up-svg-ico" viewBox="0 0 48 48">
        <rect x="11" y="15" width="20" height="23" rx="4.5" fill="#e0f2fe" ${S}/>
        <rect x="13.5" y="24" width="15" height="11.5" rx="2" fill="#f59e0b"/>
        <rect x="16" y="20" width="5" height="5" rx="1" fill="#ffffff" opacity="0.9"/>
        ${x2Badge}
      </svg>`;
  }
}

// Zero-allocation counter for bottom-right yellow ⬆ red badge!
function countAffordableUpgrades() {
  if (!game || game.mode !== 'playing') return 0;
  const st = game.stage, cash = game.cash;
  const f = game.facilities, u = game.upgrades, pend = game.pendingCrates || {};
  let cnt = 0;
  if (u.speedLv < st.maxSpeedLv && cash >= scaledShopCost(SPEED_COSTS[u.speedLv])) cnt++;
  if (u.inviteLv < st.maxInviteLv && cash >= scaledShopCost(INVITE_COSTS[u.inviteLv])) cnt++;
  if ((u.instantLv || 0) < (st.maxInstantLv || 2) && cash >= scaledShopCost(INSTANT_COSTS[u.instantLv || 0])) cnt++;
  if ((u.perfectLv || 0) < (st.maxPerfectLv || 2) && cash >= scaledShopCost(PERFECT_COSTS[u.perfectLv || 0])) cnt++;
  if (u.girls < st.maxGirls && cash >= getGirlHireCost(u.girls)) cnt++;
  if (u.waiters < st.maxWaiters && cash >= getWaiterHireCost(u.waiters)) cnt++;
  if (st.allowSales && u.sales < 2 && cash >= scaledShopCost(STAFF_COSTS.sales[u.sales])) cnt++;
  if (st.allowMadam && u.madams < 2 && cash >= scaledShopCost(STAFF_COSTS.madams[u.madams])) cnt++;
  if (st.allowKaraoke && f.karaoke < 3 && !pend.fac_karaoke && cash >= scaledShopCost(FAC_COSTS.karaoke[f.karaoke])) cnt++;
  if (f.liquor < 4 && cash >= scaledShopCost(FAC_COSTS.liquor[f.liquor])) cnt++;
  if (f.sofa < 3 && cash >= scaledShopCost(FAC_COSTS.sofa[f.sofa])) cnt++;
  if (st.allowLighting && f.lighting < 3 && !pend.fac_lighting && cash >= scaledShopCost(FAC_COSTS.lighting[f.lighting])) cnt++;
  if (st.allowSpeaker && f.speaker < 3 && !pend.fac_speaker && cash >= scaledShopCost(FAC_COSTS.speaker[f.speaker])) cnt++;
  if (st.allowValet && f.valet < 3 && !pend.fac_valet && cash >= scaledShopCost(FAC_COSTS.valet[f.valet])) cnt++;
  for (let i = 0; i < st.maxRooms; i++) {
    const r = game.rooms[i];
    if (r.unlocked && !game.roomBoosts[i] && cash >= getRoomBoost1Cost(i)) cnt++;
    if (r.unlocked && game.roomBoosts[i] && r.lv >= 10 && !game.roomBoosts[`t2_${i}`] && cash >= getRoomBoost2Cost(i)) cnt++;
  }
  if (metaState.piggyGems >= PIGGY_MIN_OPEN) cnt++;
  return cnt;
}

function buildUpgradeCards() {
  const st = game.stage, f = game.facilities, u = game.upgrades, pend = game.pendingCrates || {};
  const cards = [];

  // 0. Eatventure Core Accelerators ("신속!", "친구 초대!", "즉석 서빙!", "완벽한 세팅 x3!")
  if (u.speedLv < st.maxSpeedLv) {
    cards.push({
      id: 'up_speed', title: u.speedLv === 0 ? '신속!' : `신속! Lv.${u.speedLv + 1}`,
      sub: '직원 이동·서빙 속도 +30% 증가',
      svgKind: 'speed',
      cost: scaledShopCost(SPEED_COSTS[u.speedLv]),
      buy: () => {
        u.speedLv += 1;
        spawnShockwave(game.lucy.x, game.lucy.y - 20, 0x38bdf8, 3.2);
        spawnNumPop(game.lucy.x, game.lucy.y - 52, 'SPEED UP!', '#38bdf8', 24);
      }
    });
  }
  if (u.inviteLv < st.maxInviteLv) {
    cards.push({
      id: 'up_invite', title: u.inviteLv === 0 ? '친구 초대!' : `VIP 입소문 Lv.${u.inviteLv + 1}`,
      sub: '손님 +1 · 입장 속도 대폭 증가',
      svgKind: 'guest_plus',
      cost: scaledShopCost(INVITE_COSTS[u.inviteLv]),
      buy: () => {
        u.inviteLv += 1;
        spawnMaleGuest(u.inviteLv >= 2);
        spawnShockwave(WP.ENTRANCE.x, WP.ENTRANCE.y + 30, 0xfbbf24, 3.2);
      }
    });
  }
  if ((u.instantLv || 0) < (st.maxInstantLv || 2)) {
    const nxtPct = ((u.instantLv || 0) + 1) * 25;
    cards.push({
      id: 'up_instant', title: (u.instantLv || 0) === 0 ? '즉석 서빙!' : `즉석 서빙 Lv.${(u.instantLv || 0) + 1}`,
      sub: `${nxtPct}% 확률로 대기 0초 즉시 제조`,
      svgKind: 'instant',
      cost: scaledShopCost(INSTANT_COSTS[u.instantLv || 0]),
      buy: () => {
        u.instantLv = (u.instantLv || 0) + 1;
        spawnShockwave(WP.BAR.x, WP.BAR.y - 20, 0x38bdf8, 3.6);
        spawnNumPop(WP.BAR.x, WP.BAR.y - 52, `⚡ INSTANT ${nxtPct}%!`, '#38bdf8', 24);
      }
    });
  }
  if ((u.perfectLv || 0) < (st.maxPerfectLv || 2)) {
    const nxtPct = ((u.perfectLv || 0) + 1) * 20;
    cards.push({
      id: 'up_perfect', title: (u.perfectLv || 0) === 0 ? '완벽한 세팅!' : `완벽한 세팅 Lv.${(u.perfectLv || 0) + 1}`,
      sub: `${nxtPct}% 확률로 황금 퍼펙트 수익 x3배`,
      svgKind: 'perfect',
      cost: scaledShopCost(PERFECT_COSTS[u.perfectLv || 0]),
      buy: () => {
        u.perfectLv = (u.perfectLv || 0) + 1;
        spawnShockwave(game.lucy.x, game.lucy.y - 20, 0xfde047, 4.0);
        spawnNumPop(game.lucy.x, game.lucy.y - 52, `★ PERFECT x3 (${nxtPct}%)!`, '#fde047', 24);
      }
    });
  }

  // 1. Staff Hiring Cards -> Drop Interactive VIP Gift Crate!
  if (u.waiters < st.maxWaiters) {
    cards.push({
      id: 'st_waiter',
      title: u.waiters === 0 ? '첫 웨이터 채용!' : '추가 일손 · 웨이터',
      sub: u.waiters === 0 ? '서빙 일손 2배! 상자 개봉으로 합류' : `양주 서빙 직원 +1 (현재 ${u.waiters}/${st.maxWaiters}명)`,
      svgKind: 'waiter_plus', isCrate: true,
      cost: getWaiterHireCost(u.waiters),
      buy: () => {
        const wIdx = u.waiters;
        u.waiters += 1;
        const wx = WP.BAR.x - 24 - wIdx * 18, wy = WP.BAR.y;
        if (MAX_CAM_Y > 0) setFloor(1);
        spawnCrate(wx, wy, () => {
          const wNode = makeCharNode('waiter_idle', 0.42, {
            backKey: 'waiter_back', roleRing: 'blue', canCarry: true, spawnPop: true
          });
          wNode.root.x = wx; wNode.root.y = wy; wNode.root.zIndex = Math.round(wy);
          layers.entities.addChild(wNode.root);
          game.waiters.push({
            node: wNode, x: wx, y: wy, zone: 'BAR',
            path: [], walkPhase: 0, carryingDrink: false, carryingItem: null, idleZTimer: 0.4,
            busyTimer: 0, busyMax: st.baseServeDur,
            busyKind: 'serve', busyColor: 0x4ade80, pendingRoomId: undefined, task: null
          });
          spawnShockwave(wx, wy - 20, 0x38bdf8, 3.0);
          syncHudDom(true);
        });
      }
    });
  }
  if (u.girls < st.maxGirls) {
    cards.push({
      id: 'st_girls',
      title: u.girls === 0 ? '첫 아가씨 영입!' : '아가씨 영입!',
      sub: u.girls === 0 ? '초이스 팁 + 룸 주문 수익 1.45배 해금!' : `초이스 아가씨 +1 (현재 ${u.girls}/${st.maxGirls}명)`,
      svgKind: 'girl_plus', isCrate: true,
      cost: getGirlHireCost(u.girls),
      buy: () => {
        const slotIdx = u.girls;
        u.girls += 1;
        const slot = GIRL_LOUNGE_SLOTS[slotIdx % GIRL_LOUNGE_SLOTS.length];
        if (MAX_CAM_Y > 0) setFloor(1);
        spawnCrate(slot.x, slot.y, () => {
          const g = createHostessEntity(slotIdx, true);
          game.girls.push(g);
          spawnShockwave(g.x, g.y - 24, 0xec4899, 3.0);
          spawnSparkles(g.x, g.y - 24, 0xf472b6, 14);
          syncHudDom(true);
        });
      }
    });
  }
  if (st.allowSales && u.sales < 2) {
    cards.push({
      id: 'st_sales', title: '영업진(MD) 배치!', sub: `VIP 손님 자동 호출·에스코트 팁 (${u.sales}/2명)`,
      svgKind: 'sales_plus', isCrate: true,
      cost: scaledShopCost(STAFF_COSTS.sales[u.sales]),
      buy: () => {
        const sIdx = u.sales;
        u.sales += 1;
        const slot = SALES_DESK_SLOTS[sIdx % SALES_DESK_SLOTS.length];
        if (MAX_CAM_Y > 0) setFloor(1);
        spawnCrate(slot.x, slot.y, () => {
          const md = createSalesEntity(sIdx, true);
          game.salesTeam.push(md);
          spawnShockwave(md.x, md.y - 24, 0x38bdf8, 3.2);
          spawnSparkles(md.x, md.y - 24, 0x38bdf8, 14);
          syncHudDom(true);
        });
      }
    });
  }
  if (st.allowMadam && u.madams < 2) {
    cards.push({
      id: 'st_madam', title: '마담(총괄) 채용!', sub: `자동 초이스·재초이스 보너스 (${u.madams}/2명)`,
      svgKind: 'madam_plus', isCrate: true,
      cost: scaledShopCost(STAFF_COSTS.madams[u.madams]),
      buy: () => {
        const mIdx = u.madams;
        u.madams += 1;
        const slot = MADAM_PATROL_SLOTS[mIdx % MADAM_PATROL_SLOTS.length];
        if (MAX_CAM_Y > 0) setFloor(1);
        spawnCrate(slot.x, slot.y, () => {
          const mdm = createMadamEntity(mIdx, true);
          game.madams.push(mdm);
          spawnShockwave(mdm.x, mdm.y - 24, 0xec4899, 3.4);
          spawnSparkles(mdm.x, mdm.y - 24, 0xec4899, 16);
          syncHudDom(true);
        });
      }
    });
  }

  // 2. Stage-Unlocked Facilities (First Install = Interactive Crate Unboxing!)
  if (st.allowKaraoke && f.karaoke < 3 && !pend.fac_karaoke) {
    const firstInstall = f.karaoke === 0;
    cards.push({
      id: 'fac_karaoke', title: firstInstall ? '노래방 기기 설치!' : `노래방 업그레이드 Lv.${f.karaoke + 1}`,
      sub: '전 룸 TV 점등 · 수익 +35% · 회전 UP',
      svgKind: 'speed_karaoke', isCrate: firstInstall,
      cost: scaledShopCost(FAC_COSTS.karaoke[f.karaoke]),
      buy: () => {
        if (firstInstall) {
          game.pendingCrates.fac_karaoke = true;
          syncFacilityVisuals();
          const r0 = game.rooms[0];
          if (MAX_CAM_Y > 0) setFloor(1);
          spawnCrate(r0.karaokePos.x, r0.karaokePos.y, () => {
            delete game.pendingCrates.fac_karaoke;
            f.karaoke += 1; syncFacilityVisuals();
            game.rooms.filter((r) => r.unlocked).forEach((r) => spawnSparkles(r.karaokePos.x, r.karaokePos.y - 16, 0x38bdf8, 12));
            syncHudDom(true);
          });
        } else {
          f.karaoke += 1; syncFacilityVisuals();
          game.rooms.filter((r) => r.unlocked).forEach((r) => spawnSparkles(r.karaokePos.x, r.karaokePos.y - 16, 0x38bdf8, 12));
        }
      }
    });
  }
  if (f.liquor < 4) {
    cards.push({
      id: 'fac_liquor', title: f.liquor === 1 ? '수익성 양주바!' : `프리미엄 양주바 Lv.${f.liquor + 1}`,
      sub: '주대 수익 +45% · 이동속도 UP',
      svgKind: 'profit_liquor',
      cost: scaledShopCost(FAC_COSTS.liquor[f.liquor]),
      buy: () => {
        f.liquor += 1; syncFacilityVisuals();
        spawnShockwave(WP.BAR.x, WP.BAR.y - 18, 0xfbbf24, 3.4);
      }
    });
  }
  if (f.sofa < 3) {
    cards.push({
      id: 'fac_sofa', title: `VIP 소파 강화 Lv.${f.sofa + 1}`,
      sub: '전 룸 주문 단가 +40%',
      svgKind: 'profit_sofa',
      cost: scaledShopCost(FAC_COSTS.sofa[f.sofa]),
      buy: () => {
        f.sofa += 1; syncFacilityVisuals();
        game.rooms.filter((r) => r.unlocked).forEach((r) => spawnSparkles(r.tablePos.x, r.tablePos.y - 16, 0xfbbf24, 10));
      }
    });
  }
  if (st.allowLighting && f.lighting < 3 && !pend.fac_lighting) {
    const firstInstall = f.lighting === 0;
    cards.push({
      id: 'fac_lighting', title: firstInstall ? '클럽 스포트라이트!' : `클럽 조명 Lv.${f.lighting + 1}`,
      sub: '피버 충전 +35% · 전 룸 팁 +25%',
      svgKind: 'speed_light', isCrate: firstInstall,
      cost: scaledShopCost(FAC_COSTS.lighting[f.lighting]),
      buy: () => {
        if (firstInstall) {
          game.pendingCrates.fac_lighting = true;
          if (MAX_CAM_Y > 0) setFloor(1);
          spawnCrate(game.lightRigProp.x, game.lightRigProp.y + 42, () => {
            delete game.pendingCrates.fac_lighting;
            f.lighting += 1; syncFacilityVisuals();
            spawnShockwave(game.lightRigProp.x, game.lightRigProp.y, 0xf472b6, 3.8);
            syncHudDom(true);
          });
        } else {
          f.lighting += 1; syncFacilityVisuals();
          spawnShockwave(game.lightRigProp.x, game.lightRigProp.y, 0xf472b6, 3.8);
        }
      }
    });
  }
  if (st.allowSpeaker && f.speaker < 3 && !pend.fac_speaker) {
    const firstInstall = f.speaker === 0;
    cards.push({
      id: 'fac_speaker', title: firstInstall ? '골드 하이엔드 음향!' : `하이엔드 음향 Lv.${f.speaker + 1}`,
      sub: '전 룸 스피커 · 재초이스 보너스 +35%',
      svgKind: 'profit_speaker', isCrate: firstInstall,
      cost: scaledShopCost(FAC_COSTS.speaker[f.speaker]),
      buy: () => {
        if (firstInstall) {
          game.pendingCrates.fac_speaker = true;
          syncFacilityVisuals();
          const r0 = game.rooms[0];
          if (MAX_CAM_Y > 0) setFloor(1);
          spawnCrate(r0.speakerPos.x, r0.speakerPos.y, () => {
            delete game.pendingCrates.fac_speaker;
            f.speaker += 1; syncFacilityVisuals();
            game.rooms.filter((r) => r.unlocked).forEach((r) => spawnSparkles(r.speakerPos.x, r.speakerPos.y - 14, 0xfbbf24, 10));
            syncHudDom(true);
          });
        } else {
          f.speaker += 1; syncFacilityVisuals();
          game.rooms.filter((r) => r.unlocked).forEach((r) => spawnSparkles(r.speakerPos.x, r.speakerPos.y - 14, 0xfbbf24, 10));
        }
      }
    });
  }
  if (st.allowValet && f.valet < 3 && !pend.fac_valet) {
    const firstInstall = f.valet === 0;
    cards.push({
      id: 'fac_valet', title: firstInstall ? 'VIP 발렛존 오픈!' : `VIP 발렛존 Lv.${f.valet + 1}`,
      sub: '손님 입장 속도 UP · VIP 확률 UP',
      svgKind: 'vip_valet', isCrate: firstInstall,
      cost: scaledShopCost(FAC_COSTS.valet[f.valet]),
      buy: () => {
        if (firstInstall) {
          game.pendingCrates.fac_valet = true;
          if (MAX_CAM_Y > 0) setFloor(1);
          spawnCrate(game.valetProp.x, game.valetProp.y, () => {
            delete game.pendingCrates.fac_valet;
            f.valet += 1; syncFacilityVisuals();
            spawnShockwave(game.valetProp.x, game.valetProp.y, 0xfbbf24, 3.4);
            syncHudDom(true);
          });
        } else {
          f.valet += 1; syncFacilityVisuals();
          spawnShockwave(game.valetProp.x, game.valetProp.y, 0xfbbf24, 3.4);
        }
      }
    });
  }

  // 3. Per-Room x2 & x3 Profit Multipliers (Eatventure Inflation Rockets!)
  for (let i = 0; i < st.maxRooms; i++) {
    const r = game.rooms[i];
    if (r.unlocked && !game.roomBoosts[i]) {
      cards.push({
        id: `rb_${i}`, title: `${r.name} 인기 폭발!`, sub: `${r.name} 모든 수익 x2`,
        svgKind: 'profit_room',
        cost: getRoomBoost1Cost(i),
        buy: () => {
          game.roomBoosts[i] = true;
          spawnShockwave(r.tablePos.x, r.tablePos.y - 16, 0xfbbf24, 3.8);
          spawnNumPop(r.tablePos.x, r.tablePos.y - 40, `${r.name} x2!`, '#fde047', 26);
        }
      });
    } else if (r.unlocked && game.roomBoosts[i] && r.lv >= 10 && !game.roomBoosts[`t2_${i}`]) {
      cards.push({
        id: `rb2_${i}`, title: `${r.name} VIP 전성기!`, sub: `${r.name} 수익 추가 x3`,
        svgKind: 'profit_room2',
        cost: getRoomBoost2Cost(i),
        buy: () => {
          game.roomBoosts[`t2_${i}`] = true;
          spawnShockwave(r.tablePos.x, r.tablePos.y - 16, 0xf43f5e, 4.2);
          spawnNumPop(r.tablePos.x, r.tablePos.y - 40, `${r.name} x3!`, '#fde047', 28);
        }
      });
    }
  }

  cards.sort((a, b) => a.cost - b.cost);
  return cards;
}

function renderPiggyBar() {
  const saved = metaState.piggyGems;
  const fill = document.getElementById('piggy-fill');
  const cnt = document.getElementById('piggy-count-txt');
  const btn = document.getElementById('btn-piggy-open');
  const sub = document.getElementById('piggy-sub-txt');
  if (!fill || !cnt || !btn) return;
  cnt.textContent = `${saved} / ${PIGGY_CAP}`;
  fill.style.transform = `scaleX(${Math.min(1, saved / PIGGY_CAP).toFixed(3)})`;
  const ready = saved >= PIGGY_MIN_OPEN;
  btn.disabled = !ready;
  btn.textContent = ready ? `+${saved} 열기` : '열기';
  if (sub) sub.textContent = ready ? '지금 무료로 보석을 모두 꺼내세요!' : `${PIGGY_MIN_OPEN}개 이상 모이면 무료로 열 수 있어요!`;
}

function claimPiggyBank() {
  if (metaState.piggyGems < PIGGY_MIN_OPEN) return;
  const amt = metaState.piggyGems;
  metaState.piggyGems = 0;
  metaState.gems += amt;
  if (game) game.gems = metaState.gems;
  saveMetaState();
  AudioEngine.play('milestone');
  triggerShake(6, 0.20);
  spawnCoinMagnet(360, game ? game.camY + VIEW_H * 0.3 : 300, Math.min(10, amt), true);
  spawnNumPop(360, game ? game.camY + VIEW_H * 0.28 : 280, `+${amt} 보석!`, '#38bdf8', 30);
  renderPiggyBar();
  syncHudDom(true);
}

function openUpgradeModal(tab = 'upgrades') {
  if (!game || (game.mode !== 'playing' && game.mode !== 'tutorial')) return;
  closeRoomPopover();
  closeBoostModal();
  AudioEngine.play('tap');
  upgradeModalState.open = true;
  upgradeModalState.tab = tab;
  document.getElementById('upgrade-modal').classList.remove('hidden');
  renderUpgradeModal(true);
}

function closeUpgradeModal() {
  if (!upgradeModalState.open) return;
  upgradeModalState.open = false;
  document.getElementById('upgrade-modal').classList.add('hidden');
}

function renderUpgradeModal(force = false) {
  if (!upgradeModalState.open || !game) return;
  const st = game.stage;
  const maxLv = getRoomMaxLv();
  const pendKeys = Object.keys(game.pendingCrates || {}).join(',');
  const unlockingCnt = game.rooms.filter((r) => r.unlocking).length;
  const sig = `${st.id}|${upgradeModalState.tab}|${game.cash}|${metaState.piggyGems}|${game.upgrades.speedLv}|${game.upgrades.inviteLv}|${game.upgrades.instantLv || 0}|${game.upgrades.perfectLv || 0}|${game.upgrades.girls}|${game.upgrades.waiters}|${game.upgrades.sales}|${game.upgrades.madams}|${game.upgrades.openRooms}|${pendKeys}|${unlockingCnt}|${Object.values(game.facilities).join(',')}|${Object.keys(game.roomBoosts).length}|${game.rooms.slice(0, st.maxRooms).map((r) => r.lv).join(',')}`;
  if (!force && sig === upgradeModalState.lastSig) return;
  upgradeModalState.lastSig = sig;

  renderPiggyBar();

  document.querySelectorAll('.up-tab-pill').forEach((b) => {
    b.classList.toggle('active', b.dataset.utab === upgradeModalState.tab);
  });
  document.getElementById('upgrade-modal-title').textContent = upgradeModalState.tab === 'rooms' ? `${st.name} 룸 관리` : '업그레이드';

  const listEl = document.getElementById('upgrade-card-list');
  listEl.innerHTML = '';

  if (upgradeModalState.tab === 'upgrades') {
    const cards = buildUpgradeCards();
    if (!cards.length) {
      listEl.innerHTML = '<div class="up-empty-note">현재 스테이지 업그레이드 완료! 모든 룸을 목표 레벨까지 올리세요.</div>';
      return;
    }
    cards.forEach((c) => {
      const canBuy = game.mode === 'playing' && game.cash >= c.cost;
      const row = document.createElement('div');
      row.className = 'up-card';
      row.innerHTML = `
        <div class="up-card-icon-wrap is-svg">
          ${getUpgradeSvgIcon(c.svgKind)}
        </div>
        <div class="up-card-copy">
          <div class="up-card-title">${c.title}</div>
          <div class="up-card-sub">${c.sub}</div>
        </div>
        <button type="button" class="up-card-buy" ${canBuy ? '' : 'disabled'}>
          <img src="./assets/icon_coin.webp" alt="" />
          <span>${formatCompact(c.cost)}</span>
        </button>
      `;
      row.querySelector('.up-card-buy').addEventListener('click', () => {
        if (game.mode !== 'playing' || game.cash < c.cost) return;
        game.cash -= c.cost;
        c.buy();
        AudioEngine.play('upgrade');
        triggerShake(5, 0.18);
        if (c.isCrate) closeUpgradeModal();
        syncHudDom(true);
      });
      listEl.appendChild(row);
    });
  } else {
    for (let i = 0; i < st.maxRooms; i++) {
      const r = game.rooms[i];
      const isLocked = !r.unlocked;
      const isUnlocking = Boolean(r.unlocking);
      const isMax = r.lv >= maxLv;
      const cost = getRoomNextLvCost(r);
      const canBuy = !isMax && !isUnlocking && game.mode === 'playing' && game.cash >= cost;
      const rev = isLocked ? Math.round(52 * r.mult * getGlobalRevMult() * getActiveBoostMult()) : getRoomDisplayRevenue(r);
      const row = document.createElement('div');
      row.className = 'up-card';
      row.innerHTML = `
        <div class="up-card-icon-wrap">
          <img src="${isUnlocking ? './assets/crate_vip.webp' : (isLocked ? './assets/icon_lock.webp' : './assets/prop_vipdoor.webp')}" alt="" class="up-card-icon" />
          <span class="up-mini-badge room">${r.floor}F</span>
        </div>
        <div class="up-card-copy">
          <div class="up-card-title">${r.name} ${isUnlocking ? '(상자 오픈 대기)' : (isLocked ? '(잠김)' : `· Lv.${r.lv}/${maxLv}`)}</div>
          <div class="up-card-sub">${isUnlocking ? '매장의 VIP 상자를 터치해 열어주세요!' : (isLocked ? `새 VIP 룸 오픈 · 기본 수익 ${formatCompact(rev)}` : `현재 수익 ${formatCompact(rev)} · 목표 Lv.${maxLv}`)}</div>
        </div>
        <button type="button" class="up-card-buy${isMax ? ' is-done' : ''}" ${canBuy ? '' : 'disabled'}>
          ${isMax ? '<span>MAX</span>' : (isUnlocking ? '<span>터치!</span>' : `<img src="./assets/icon_coin.webp" alt="" /><span>${formatCompact(cost)}</span>`)}
        </button>
      `;
      row.querySelector('.up-card-buy').addEventListener('click', () => {
        if (!canBuy) return;
        const ok = tryUpgradeRoom(r, 0);
        if (ok) {
          if (r.floor === 2 && MAX_CAM_Y > 0) setFloor(2);
          if (upgradeModalState.open) renderUpgradeModal(true);
        }
      });
      listEl.appendChild(row);
    }
    if (st.maxRooms < 8) {
      const nextSt = STAGES[Math.min(STAGES.length - 1, st.id + 1)];
      const note = document.createElement('div');
      note.className = 'up-empty-note';
      note.textContent = `다음 스테이지 [${nextSt.name}]에서 최대 ${nextSt.maxRooms}개 룸으로 확장됩니다!`;
      listEl.appendChild(note);
    }
  }
}

// =========================================================================
// 14. CACHED & DIRTY-CHECKED HUD SYNC (Zero 60fps DOM Thrashing!)
// =========================================================================
let HUD = null;
const hudCache = {};

function formatMinSec(sec) {
  const s = Math.max(0, Math.ceil(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return m > 0 ? `${m}분 ${String(r).padStart(2, '0')}초` : `${r}초`;
}

function getHudRefs() {
  if (HUD) return HUD;
  HUD = {
    cash: document.getElementById('hud-cash'),
    multBadge: document.getElementById('hud-mult-badge'),
    gems: document.getElementById('hud-gems'),
    girlsFree: document.getElementById('hud-girls-free'),
    mapBtn: document.getElementById('btn-stage-map'),
    goalFill: document.getElementById('goal-fill'),
    stageCode: document.getElementById('hud-stage-code'),
    badgeMapClear: document.getElementById('badge-map-clear'),
    skillVipBtn: document.getElementById('btn-skill-vip'),
    skillVipRing: document.getElementById('skill-vip-ring'),
    skillVipTime: document.getElementById('skill-vip-time'),
    skillCalmBtn: document.getElementById('btn-skill-calm'),
    skillCalmRing: document.getElementById('skill-calm-ring'),
    skillCalmTime: document.getElementById('skill-calm-time'),
    freeEventBtn: document.getElementById('btn-free-event'),
    freeEventLbl: document.getElementById('free-event-lbl'),
    floor1: document.getElementById('btn-floor-1'),
    floor2: document.getElementById('btn-floor-2'),
    alertF1: document.getElementById('alert-f1'),
    alertF2: document.getElementById('alert-f2'),
    feverFill: document.getElementById('fever-fill'),
    feverBtn: document.getElementById('btn-fever'),
    feverLbl: document.getElementById('fever-btn-label'),
    feverSub: document.getElementById('fever-sub-label'),
    dotBoost: document.getElementById('dot-boost'),
    upBtn: document.getElementById('dock-btn-upgrade'),
    upBadge: document.getElementById('badge-upgrade-cnt')
  };
  return HUD;
}

function syncFloorAlerts(alertF1, alertF2) {
  const h = getHudRefs();
  if (hudCache.alertF1 !== alertF1) { hudCache.alertF1 = alertF1; h.alertF1.classList.toggle('hidden', !alertF1); }
  if (hudCache.alertF2 !== alertF2) { hudCache.alertF2 = alertF2; h.alertF2.classList.toggle('hidden', !alertF2); }
}

function syncSkillDial(btn, ring, timeEl, activeSec, cdSec, def, cacheKey) {
  if (!btn || !ring || !timeEl) return;
  let state = 'ready', deg = 360, lbl = '';
  if (activeSec > 0) {
    state = 'active';
    deg = Math.round((activeSec / def.dur) * 360);
    lbl = `${Math.ceil(activeSec)}s`;
  } else if (cdSec > 0) {
    state = 'cool';
    deg = Math.round(((def.cd - cdSec) / def.cd) * 360);
    lbl = `${Math.ceil(cdSec)}s`;
  }
  const sig = `${state}|${Math.round(deg / 6)}|${lbl}`;
  if (hudCache[cacheKey] === sig) return;
  hudCache[cacheKey] = sig;
  btn.classList.toggle('is-ready', state === 'ready');
  btn.classList.toggle('is-active', state === 'active');
  btn.classList.toggle('is-cool', state === 'cool');
  ring.style.setProperty('--deg', `${deg}deg`);
  timeEl.classList.toggle('hidden', state === 'ready');
  if (lbl) timeEl.textContent = lbl;
}

function syncHudDom(forceModal = false) {
  const h = getHudRefs();
  game.gems = metaState.gems;

  const cashTxt = formatCompact(game.cash);
  if (hudCache.cashTxt !== cashTxt) { hudCache.cashTxt = cashTxt; h.cash.textContent = cashTxt; }
  const gemsTxt = formatCompact(metaState.gems);
  if (hudCache.gemsTxt !== gemsTxt) { hudCache.gemsTxt = gemsTxt; h.gems.textContent = gemsTxt; }

  const activeMult = getActiveBoostMult();
  if (hudCache.activeMult !== activeMult) {
    hudCache.activeMult = activeMult;
    h.multBadge.classList.toggle('hidden', activeMult <= 1);
    if (activeMult > 1) h.multBadge.textContent = `x${activeMult}`;
  }

  let freeGirls = 0;
  for (let i = 0; i < game.girls.length; i++) {
    const st = game.girls[i].state;
    if (st === 'idle' || st === 'exiting_free') freeGirls++;
  }
  const girlsStr = `${freeGirls}/${game.girls.length}`;
  if (hudCache.girlsStr !== girlsStr) { hudCache.girlsStr = girlsStr; h.girlsFree.textContent = girlsStr; }

  // Eatventure Bottom-Left Remodel Progress Strip
  const gs = getStageGoalStats();
  const goalScale = Math.max(0.06, gs.pct).toFixed(3);
  if (hudCache.goalScale !== goalScale) {
    hudCache.goalScale = goalScale;
    if (h.goalFill) {
      h.goalFill.style.transform = `scaleX(${goalScale})`;
      h.goalFill.classList.toggle('is-done', gs.complete);
    }
  }

  const sCode = getStageDisplayCode(game.stage.id);
  if (hudCache.sCode !== sCode) { hudCache.sCode = sCode; if (h.stageCode) h.stageCode.textContent = sCode; }
  if (hudCache.goalDone !== gs.complete) {
    hudCache.goalDone = gs.complete;
    if (h.badgeMapClear) h.badgeMapClear.classList.toggle('hidden', !gs.complete);
    if (h.mapBtn) h.mapBtn.classList.toggle('is-clear-ready', gs.complete);
  }

  // Top-Center Twin Circular Active Skills Dials
  if (game.skills) {
    syncSkillDial(h.skillVipBtn, h.skillVipRing, h.skillVipTime, game.skills.vipActive, game.skills.vipCd, SKILL_DEFS.vip, 'skVip');
    syncSkillDial(h.skillCalmBtn, h.skillCalmRing, h.skillCalmTime, game.skills.calmActive, game.skills.calmCd, SKILL_DEFS.calm, 'skCalm');
  }

  // Minimal Corner Free Diamond Event Button
  const evVis = game.mode === 'playing' && game.eventActive;
  const evKey = evVis ? `${game.eventGems}` : 'off';
  if (hudCache.evKey !== evKey) {
    hudCache.evKey = evKey;
    h.freeEventBtn.classList.toggle('hidden', !evVis);
    if (evVis) h.freeEventLbl.textContent = `+${game.eventGems}`;
  }

  const isF2 = MAX_CAM_Y > 0 && game.camY >= MAX_CAM_Y * 0.5;
  if (hudCache.isF2 !== isF2) {
    hudCache.isF2 = isF2;
    h.floor1.classList.toggle('floor-active', !isF2);
    h.floor2.classList.toggle('floor-active', isF2);
  }

  // Center Wide Booster / Fever Slot
  const has5x = metaState.boost5xTimer > 0;
  const has2x = metaState.boost2xTimer > 0;
  let fState, fDisabled, fText, fSub, fHot, fScale;
  if (game.feverTimer > 0) {
    fText = `피버 x${activeMult} (${Math.ceil(game.feverTimer)}초)`;
    fSub = '폭발 매출 진행 중!'; fDisabled = false; fHot = true;
    fScale = (game.feverTimer / 15).toFixed(2);
    fState = `fev|${fText}`;
  } else if (has5x || has2x) {
    const rem = has5x ? metaState.boost5xTimer : metaState.boost2xTimer;
    fText = `보너스 x${activeMult}`;
    fSub = formatMinSec(rem); fDisabled = false; fHot = true;
    fScale = Math.min(1, rem / (has5x ? 60 : 180)).toFixed(2);
    fState = `bst|${fText}|${fSub}`;
  } else if (game.feverGauge >= 100 && game.mode === 'playing') {
    fText = '피버 x2 발동!'; fSub = '터치해서 매출 2배!'; fDisabled = false; fHot = true;
    fScale = '1.00'; fState = 'ready_fev';
  } else if (metaState.freeBoostCd <= 0 && game.mode === 'playing') {
    fText = '보너스 x2'; fSub = '무료 2분 받기!'; fDisabled = false; fHot = true;
    fScale = '1.00'; fState = 'ready_free';
  } else {
    fText = '보너스 · 피버'; fSub = `피버 ${Math.round(game.feverGauge)}% · 부스터`;
    fDisabled = false; fHot = false;
    fScale = Math.max(0.08, Math.min(1, game.feverGauge / 100)).toFixed(2);
    fState = `idle|${Math.round(game.feverGauge)}`;
  }

  if (hudCache.feverScale !== fScale) { hudCache.feverScale = fScale; h.feverFill.style.transform = `scaleX(${fScale})`; }
  if (hudCache.fState !== fState) {
    hudCache.fState = fState;
    h.feverBtn.disabled = fDisabled;
    h.feverLbl.textContent = fText;
    h.feverSub.textContent = fSub;
    h.feverBtn.classList.toggle('fever-hot', fHot);
  }

  const boostDot = metaState.freeBoostCd <= 0 || metaState.gems >= 12;
  if (hudCache.boostDot !== boostDot) {
    hudCache.boostDot = boostDot;
    if (h.dotBoost) h.dotBoost.classList.toggle('hidden', !boostDot);
  }

  const upCnt = countAffordableUpgrades();
  if (hudCache.upCnt !== upCnt) {
    hudCache.upCnt = upCnt;
    h.upBtn.classList.toggle('has-buyable', upCnt > 0);
    h.upBadge.classList.toggle('hidden', upCnt <= 0);
    if (upCnt > 0) h.upBadge.textContent = String(upCnt);
  }

  if (popoverState.open) renderRoomPopover();
  if (upgradeModalState.open) renderUpgradeModal(forceModal);
  if (boostModalState.open) renderBoostModal(forceModal);
  if (skillsModalState.open) renderSkillsModal(forceModal);
  if (remodelModalState.open) renderRemodelModal();
}

// =========================================================================
// 14B. PHASE 3 ACTIVE SKILLS, REMODEL [BEFORE ▸ AFTER], CURTAIN & MAP
// =========================================================================
const SKILL_DEFS = {
  vip: {
    key: 'vip',
    title: 'VIP 집중 콜',
    dur: 60,
    cd: 90,
    desc: 'VIP 손님 입장 확률이 88%로 급상승하고 입장 속도가 대폭 빨라집니다',
    svg: `<svg viewBox="0 0 40 40">
      <rect x="15" y="6" width="5" height="8" rx="1.5" fill="#facc15" stroke="#1e293b" stroke-width="2"/>
      <rect x="11" y="14" width="13" height="18" rx="4.5" fill="#16a34a" stroke="#1e293b" stroke-width="2"/>
      <rect x="13.5" y="19" width="8" height="6" rx="1" fill="#fef08a"/>
      <path d="M29 33c-5.5-3.6-6.2-8.2-3.2-10 1.6-.9 2.7.2 3.2 1.2.5-1 1.6-2.1 3.2-1.2 3 1.8 2.3 6.4-3.2 10z" fill="#f43f5e" stroke="#1e293b" stroke-width="1.9" stroke-linejoin="round"/>
    </svg>`
  },
  calm: {
    key: 'calm',
    title: '진상 출입 제한',
    dur: 60,
    cd: 90,
    desc: '진상 손님과 룸 트러블을 100% 차단하고 서빙 속도가 22% 빨라집니다',
    svg: `<svg viewBox="0 0 40 40">
      <circle cx="17" cy="14" r="6" fill="#fed7aa" stroke="#1e293b" stroke-width="2"/>
      <path d="M13.5 12l2.5 1.5M20.5 12l-2.5 1.5" stroke="#1e293b" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M8 31c.5-5.5 4-8.5 9-8.5s8.5 3 9 8.5z" fill="#6366f1" stroke="#1e293b" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="29" cy="27" r="7.5" fill="#ef4444" stroke="#ffffff" stroke-width="1.8"/>
      <path d="M26 27v-3.2M28 26.8v-4M30 26.8v-3.6M32 27.5v-2.4M26 27c0 2.6 1.4 3.8 3.1 3.8 1.8 0 2.9-1.2 2.9-3.3" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`
  }
};

const skillsModalState = { open: false, lastSig: '', toastTimer: null };
const remodelModalState = { open: false };
const mapModalState = { open: false, selectedIdx: 0, prevMode: null };
const boostModalState = { open: false, tab: 'boosts', lastSig: '' };
let remodelBusy = false;

function showSkillToast(msg) {
  const el = document.getElementById('skill-toast');
  if (!el) return;
  if (skillsModalState.toastTimer) { clearTimeout(skillsModalState.toastTimer); skillsModalState.toastTimer = null; }
  el.textContent = msg;
  el.classList.add('hidden');
  void el.offsetWidth;
  el.classList.remove('hidden');
  skillsModalState.toastTimer = setTimeout(() => {
    el.classList.add('hidden');
    skillsModalState.toastTimer = null;
  }, 2200);
}

function openSkillsModal() {
  if (!game || (game.mode !== 'playing' && game.mode !== 'tutorial')) return;
  closeRoomPopover();
  closeUpgradeModal();
  closeBoostModal();
  closeRemodelModal();
  AudioEngine.play('tap');
  skillsModalState.open = true;
  document.getElementById('skills-modal').classList.remove('hidden');
  renderSkillsModal(true);
}

function closeSkillsModal() {
  if (!skillsModalState.open) return;
  skillsModalState.open = false;
  document.getElementById('skills-modal').classList.add('hidden');
}

function activateSkill(key) {
  if (!game || game.mode !== 'playing' || !game.skills) return false;
  const def = SKILL_DEFS[key];
  if (!def) return false;
  const activeKey = `${key}Active`, cdKey = `${key}Cd`;
  if (game.skills[activeKey] > 0 || game.skills[cdKey] > 0) return false;

  game.skills[activeKey] = def.dur;
  closeSkillsModal();

  if (key === 'vip') {
    AudioEngine.play('vip');
    triggerShake(5.5, 0.18);
    spawnShockwave(WP.ENTRANCE.x, WP.ENTRANCE.y + 24, 0xfbbf24, 4.2);
    spawnSparkles(WP.ENTRANCE.x, WP.ENTRANCE.y + 24, 0xfde047, 16);
    spawnNumPop(WP.ENTRANCE.x, WP.ENTRANCE.y + 6, 'VIP 집중 콜!', '#fde047', 26);
    spawnMaleGuest(true, 1);
    spawnStreetCar(true);
    showSkillToast('VIP 집중 콜 ON! (60초)');
  } else if (key === 'calm') {
    AudioEngine.play('milestone');
    triggerShake(4.8, 0.16);
    // Instantly pacify any active room trouble!
    game.rooms.forEach((r) => {
      if (r.unlocked && r.state === 'trouble') {
        r.state = 'bill_seal';
        r.eventTimer = 5.5; r.maxEventTimer = 5.5;
        spawnShockwave(r.tablePos.x, r.tablePos.y - 16, 0x38bdf8, 3.6);
        spawnNumPop(r.tablePos.x, r.tablePos.y - 42, '진상 차단!', '#38bdf8', 24);
      }
    });
    spawnShockwave(game.lucy.x, game.lucy.y - 20, 0x38bdf8, 3.6);
    showSkillToast('진상 출입 제한 ON! (60초)');
  }
  syncHudDom(true);
  return true;
}

function renderSkillsModal(force = false) {
  if (!skillsModalState.open || !game || !game.skills) return;
  const sk = game.skills;
  const sig = `${Math.ceil(sk.vipActive)}|${Math.ceil(sk.vipCd)}|${Math.ceil(sk.calmActive)}|${Math.ceil(sk.calmCd)}|${game.mode}`;
  if (!force && sig === skillsModalState.lastSig) return;
  skillsModalState.lastSig = sig;

  const listEl = document.getElementById('skills-card-list');
  if (!listEl) return;
  listEl.innerHTML = '';

  [SKILL_DEFS.vip, SKILL_DEFS.calm].forEach((def) => {
    const act = sk[`${def.key}Active`] || 0;
    const cd = sk[`${def.key}Cd`] || 0;
    const isAct = act > 0;
    const isCool = !isAct && cd > 0;
    const canUse = !isAct && !isCool && game.mode === 'playing';

    const card = document.createElement('div');
    card.className = `skill-modal-card${isAct ? ' is-active' : (isCool ? ' is-cool' : '')}`;
    const btnLbl = isAct ? `활성 ${Math.ceil(act)}초` : (isCool ? `대기 ${Math.ceil(cd)}초` : '선택하기');
    card.innerHTML = `
      <div class="skill-card-dial">${def.svg}</div>
      <div class="skill-card-body">
        <div class="skill-card-top">
          <span class="skill-card-title">${def.title}</span>
          <span class="skill-card-dur">${def.dur}초</span>
        </div>
        <div class="skill-card-desc">${def.desc}</div>
        <div class="skill-card-foot">
          <button type="button" class="skill-act-btn${isAct ? ' is-active-btn' : ''}" ${canUse ? '' : 'disabled'}>${btnLbl}</button>
        </div>
      </div>
    `;
    card.querySelector('.skill-act-btn').addEventListener('click', () => {
      if (canUse) activateSkill(def.key);
    });
    listEl.appendChild(card);
  });
}

function getNextStagePreview() {
  const curIdx = game ? game.stage.id : metaState.stageIdx;
  const isFinal = curIdx >= STAGES.length - 1;
  const nextIdx = isFinal ? 0 : curIdx + 1;
  const nextSeason = isFinal ? metaState.season + 1 : metaState.season;
  const curSt = STAGES[curIdx];
  const nextSt = STAGES[nextIdx];
  return {
    curIdx, nextIdx, nextSeason, isFinal, curSt, nextSt,
    curCode: getStageDisplayCode(curIdx),
    nextCode: `${nextSeason}-${nextIdx + 1}`
  };
}

function openRemodelModal() {
  if (!game || game.mode === 'intro') return;
  closeRoomPopover();
  closeUpgradeModal();
  closeBoostModal();
  closeSkillsModal();
  AudioEngine.play('tap');
  remodelModalState.open = true;
  document.getElementById('remodel-modal').classList.remove('hidden');
  renderRemodelModal();
}

function closeRemodelModal() {
  if (!remodelModalState.open) return;
  remodelModalState.open = false;
  document.getElementById('remodel-modal').classList.add('hidden');
}

function renderRemodelModal() {
  if (!remodelModalState.open || !game) return;
  const info = getNextStagePreview();
  const gs = getStageGoalStats();

  document.getElementById('rm-before-img').src = info.curSt.icon;
  document.getElementById('rm-before-name').textContent = `${info.curCode} ${info.curSt.name}`;
  document.getElementById('rm-after-img').src = info.nextSt.icon;
  document.getElementById('rm-after-name').textContent = info.isFinal
    ? `시즌 ${info.nextSeason} (수입 +50%)`
    : `${info.nextCode} ${info.nextSt.name}`;

  const perksEl = document.getElementById('rm-perks-row');
  if (perksEl) {
    const chips = [];
    chips.push(`<span class="remodel-perk-chip is-gem">+${info.curSt.rewardGems}◆ 보상</span>`);
    if (info.isFinal) {
      chips.push('<span class="remodel-perk-chip">전 스테이지 수입 +50%</span>');
    } else {
      chips.push(`<span class="remodel-perk-chip">${info.nextSt.maxRooms}룸 확장</span>`);
      if (info.nextSt.allowSales && !info.curSt.allowSales) chips.push('<span class="remodel-perk-chip">영업진 MD</span>');
      if (info.nextSt.allowKaraoke && !info.curSt.allowKaraoke) chips.push('<span class="remodel-perk-chip">노래방 기기</span>');
      if (info.nextSt.allowMadam && !info.curSt.allowMadam) chips.push('<span class="remodel-perk-chip">마담 총괄</span>');
      if (info.nextSt.allowValet && !info.curSt.allowValet) chips.push('<span class="remodel-perk-chip">VIP 발렛존</span>');
      if (info.nextSt.maxRooms >= 6 && info.curSt.maxRooms < 6) chips.push('<span class="remodel-perk-chip">2F 엘리베이터</span>');
    }
    perksEl.innerHTML = chips.join('');
  }

  const goBtn = document.getElementById('btn-remodel-go');
  const noteEl = document.getElementById('rm-prog-note');
  goBtn.disabled = !gs.complete;
  goBtn.textContent = gs.complete
    ? (info.isFinal ? `시즌 ${info.nextSeason} 리모델링!` : '리모델링하기!')
    : '리모델링하기';
  noteEl.classList.toggle('is-ready', gs.complete);
  noteEl.textContent = gs.complete
    ? `준비 완료! 지금 바로 ${info.nextSt.name}(으)로 리모델링하세요!`
    : `먼저 모든 룸을 레벨 ${info.curSt.goalLv}(으)로 업그레이드하세요! (${gs.sum}/${gs.total})`;
}

function runRemodelTransition(nextStageIdx, nextSeason) {
  if (remodelBusy) return;
  remodelBusy = true;

  closeRemodelModal();
  closeMapModal();
  closeRoomPopover();
  closeUpgradeModal();
  closeBoostModal();
  closeSkillsModal();
  document.getElementById('stage-clear-modal').classList.add('hidden');

  // Ensure clear reward gems are granted once if launched directly from Remodel modal!
  if (game && !game._stageRewardGiven && getStageGoalStats().complete) {
    game._stageRewardGiven = true;
    metaState.gems += game.stage.rewardGems;
    game.gems = metaState.gems;
  }

  const nextSt = STAGES[Math.max(0, Math.min(STAGES.length - 1, nextStageIdx))];
  const nextCode = `${nextSeason}-${nextStageIdx + 1}`;
  const curtain = document.getElementById('remodel-curtain');
  const rcTitle = document.getElementById('rc-title');
  const rcSub = document.getElementById('rc-sub');
  if (rcTitle) rcTitle.textContent = '리모델링 중...';
  if (rcSub) rcSub.textContent = `${nextCode} ${nextSt.name} 오픈 준비!`;

  AudioEngine.play('upgrade');
  if (curtain) {
    curtain.classList.remove('hidden');
    requestAnimationFrame(() => curtain.classList.add('is-visible'));
  }

  setTimeout(() => {
    metaState.stageIdx = nextStageIdx;
    metaState.season = nextSeason;
    saveMetaState();
    startStageRun(nextStageIdx, false, { wrapFirstRoom: true, fromRemodel: true });
  }, 300);

  setTimeout(() => {
    if (curtain) curtain.classList.remove('is-visible');
    if (game && game.mode === 'playing') {
      AudioEngine.play('milestone');
      spawnConfettiBurst(36);
      spawnStreetCar(true);
    }
    setTimeout(() => {
      if (curtain) curtain.classList.add('hidden');
      remodelBusy = false;
    }, 240);
  }, 660);
}

function claimFreeEvent() {
  if (!game || !game.eventActive) return;
  const gems = game.eventGems || 10;
  game.eventActive = false;
  game.eventTimer = 38 + Math.random() * 14;
  metaState.gems += gems;
  game.gems = metaState.gems;
  saveMetaState();
  AudioEngine.play('milestone');
  triggerShake(5.5, 0.18);
  spawnCoinMagnet(140, game.camY + 180, Math.min(10, gems), true);
  spawnNumPop(220, game.camY + 210, `이벤트 +${gems}◆`, '#38bdf8', 28);
  syncHudDom(true);
}

function checkStageClear() {
  if (!game || game.stageCleared || game.mode !== 'playing') return;
  const gs = getStageGoalStats();
  if (gs.complete) {
    game.stageCleared = true;
    openAllCrates();
    closeRoomPopover();
    closeUpgradeModal();
    closeBoostModal();
    closeSkillsModal();
    closeRemodelModal();
    setTimeout(() => {
      if (game && game.stageCleared) triggerStageClear();
    }, 320);
  }
}

function triggerStageClear() {
  if (!game) return;
  const st = game.stage;
  game.mode = 'cleared';

  // Award stage completion diamonds once!
  if (!game._stageRewardGiven) {
    game._stageRewardGiven = true;
    metaState.gems += st.rewardGems;
    game.gems = metaState.gems;
    saveMetaState();
  }

  const ratio = game.stageElapsed / Math.max(20, st.parSec);
  const fasterPct = Math.max(16, Math.min(97, Math.round(92 - Math.max(0, ratio - 0.55) * 48)));
  const info = getNextStagePreview();

  document.getElementById('sc-venue-img').src = st.icon;
  document.getElementById('sc-stage-badge').textContent = `${info.curCode} ${st.name}`;
  const nextImg = document.getElementById('sc-next-venue-img');
  const nextBadge = document.getElementById('sc-next-stage-badge');
  if (nextImg) nextImg.src = info.nextSt.icon;
  if (nextBadge) nextBadge.textContent = info.isFinal ? `시즌 ${info.nextSeason} (+50%)` : `${info.nextCode} ${info.nextSt.name}`;

  document.getElementById('sc-gem-reward').textContent = `+${st.rewardGems} 보석 획득!`;
  document.getElementById('sc-faster-pct').textContent = `${fasterPct}%`;
  const careerRev = getCareerRevenue();
  document.getElementById('sc-sub-stats').textContent = `클리어 시간 ${formatMinSec(game.stageElapsed)} · 누적 매출 ${careerRev >= 100000 ? formatCompact(careerRev) : careerRev.toLocaleString()}만`;

  const nextBtn = document.getElementById('btn-next-stage');
  nextBtn.textContent = info.isFinal ? `시즌 ${info.nextSeason} (수입 +50%) 리모델링!` : '다음 장소로 리모델링!';

  AudioEngine.play('milestone');
  closeMapModal();
  closeRemodelModal();
  document.getElementById('stage-clear-modal').classList.remove('hidden');
  syncHudDom(true);
}

function advanceToNextStage() {
  const info = getNextStagePreview();
  runRemodelTransition(info.nextIdx, info.nextSeason);
}

function openMapModal() {
  if (!game || game.mode === 'intro') return;
  closeRoomPopover();
  closeUpgradeModal();
  closeBoostModal();
  closeSkillsModal();
  closeRemodelModal();
  AudioEngine.play('tap');
  mapModalState.open = true;
  mapModalState.selectedIdx = game.stage.id;
  if (game.mode === 'playing') {
    mapModalState.prevMode = 'playing';
    game.mode = 'paused';
  } else {
    mapModalState.prevMode = null;
  }
  document.getElementById('overlay-pause').classList.add('hidden');
  document.getElementById('map-modal').classList.remove('hidden');
  renderMapModal();
}

function closeMapModal() {
  if (!mapModalState.open) return;
  mapModalState.open = false;
  document.getElementById('map-modal').classList.add('hidden');
  if (mapModalState.prevMode === 'playing' && game && game.mode === 'paused') {
    game.mode = 'playing';
    if (AudioEngine.isEnabled()) AudioEngine.startBgm();
  }
  mapModalState.prevMode = null;
}

function renderMapModal() {
  if (!mapModalState.open || !game) return;
  const curIdx = game.stage.id;
  const selIdx = mapModalState.selectedIdx;
  const selSt = STAGES[selIdx];

  document.getElementById('map-district-name').textContent = selSt.district;
  const sPill = document.getElementById('map-season-pill');
  sPill.classList.toggle('hidden', metaState.season <= 1);
  if (metaState.season > 1) sPill.textContent = `시즌 ${metaState.season}`;

  const layer = document.getElementById('map-lots-layer');
  layer.innerHTML = '';
  STAGES.forEach((st, idx) => {
    const isDone = idx < curIdx;
    const isCur = idx === curIdx;
    const isLocked = idx > curIdx;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `map-lot-node${isDone ? ' is-done' : ''}${isCur ? ' is-current' : ''}${isLocked ? ' is-locked' : ''}`;
    btn.style.left = `${st.lotX}%`;
    btn.style.top = `${st.lotY}%`;
    btn.innerHTML = `
      <img src="${st.icon}" alt="${st.name}" class="map-lot-venue" />
      <span class="map-lot-tag">${isDone ? '완료 ' : ''}${getStageDisplayCode(idx)} ${st.name}</span>
    `;
    btn.addEventListener('click', () => {
      AudioEngine.play('tap');
      mapModalState.selectedIdx = idx;
      renderMapModal();
    });
    layer.appendChild(btn);
  });

  // Position Floating White Mission Card cleanly above (or below for top lot 1-5) selected lot!
  const card = document.getElementById('map-mission-card');
  const placeBelow = selSt.lotY < 32;
  card.classList.toggle('is-below', placeBelow);
  card.style.left = `${Math.max(30, Math.min(70, selSt.lotX))}%`;
  card.style.top = placeBelow ? `${selSt.lotY + 8}%` : `${selSt.lotY - 8}%`;

  document.getElementById('mmc-head').textContent = `${selSt.name} (${getStageDisplayCode(selIdx)})`;
  document.getElementById('mmc-task').innerHTML = `모든 룸(${selSt.maxRooms}개) <span>${selSt.goalLv}레벨</span> 달성`;
  document.getElementById('mmc-reward-val').textContent = `x${selSt.rewardGems}`;

  const progEl = document.getElementById('mmc-prog-txt');
  const claimBtn = document.getElementById('btn-mmc-claim');
  if (selIdx < curIdx) {
    progEl.textContent = '이미 클리어 완료한 매장입니다!';
    claimBtn.disabled = true;
    claimBtn.textContent = '완료됨';
  } else if (selIdx > curIdx) {
    progEl.textContent = `${selSt.subtitle}`;
    claimBtn.disabled = true;
    claimBtn.textContent = '이전 스테이지 완료 필요';
  } else {
    const gs = getStageGoalStats();
    progEl.textContent = `진행도 ${gs.sum} / ${gs.total} (${Math.round(gs.pct * 100)}%)`;
    claimBtn.disabled = !gs.complete;
    claimBtn.textContent = gs.complete ? '보상 받기 · 다음 이동!' : `진행 중 (${Math.round(gs.pct * 100)}%)`;
  }
}

function openBoostModal(tab = 'boosts') {
  if (!game || (game.mode !== 'playing' && game.mode !== 'tutorial')) return;
  closeRoomPopover();
  closeUpgradeModal();
  AudioEngine.play('tap');
  boostModalState.open = true;
  boostModalState.tab = tab;
  document.getElementById('boost-modal').classList.remove('hidden');
  renderBoostModal(true);
}

function closeBoostModal() {
  if (!boostModalState.open) return;
  boostModalState.open = false;
  document.getElementById('boost-modal').classList.add('hidden');
}

function getTimeSkipCashAmount() {
  if (!game) return 150;
  let perRoom = 0;
  for (let i = 0; i < game.stage.maxRooms; i++) {
    const r = game.rooms[i];
    if (r.unlocked) perRoom += getRoomDisplayRevenue(r);
  }
  return Math.max(120, Math.round(perRoom * 3.8));
}

function renderBoostModal(force = false) {
  if (!boostModalState.open || !game) return;
  const sig = `${boostModalState.tab}|${metaState.gems}|${Math.ceil(metaState.boost2xTimer)}|${Math.ceil(metaState.boost5xTimer)}|${Math.ceil(metaState.freeBoostCd)}|${Object.values(metaState.research).join(',')}`;
  if (!force && sig === boostModalState.lastSig) return;
  boostModalState.lastSig = sig;

  document.querySelectorAll('.bs-tab-pill').forEach((b) => {
    b.classList.toggle('active', b.dataset.btab === boostModalState.tab);
  });
  document.getElementById('boost-modal-title').textContent = boostModalState.tab === 'boosts' ? '총 수익' : '영구 업그레이드';

  const listEl = document.getElementById('boost-card-list');
  listEl.innerHTML = '';

  if (boostModalState.tab === 'boosts') {
    const skipAmt = getTimeSkipCashAmount();
    const freeReady = metaState.freeBoostCd <= 0;
    const items = [
      {
        title: '3분 수입 증가', sub: '모든 수입 x2 (중첩 가능)',
        icon: './assets/icon_coin.webp', badge: 'x2', badgeCls: 'spd',
        timer: metaState.boost2xTimer, cost: 12, isFree: false,
        buy: () => {
          metaState.gems -= 12;
          metaState.boost2xTimer += 180;
          saveMetaState();
          spawnNumPop(360, game.camY + VIEW_H * 0.35, '수입 x2 (+3분)!', '#fde047', 28);
        }
      },
      {
        title: '1분 슈퍼 수입 증가', sub: '모든 수입 x5 폭발 부스트',
        icon: './assets/icon_fever.webp', badge: 'x5', badgeCls: 'pct',
        timer: metaState.boost5xTimer, cost: 25, isFree: false,
        buy: () => {
          metaState.gems -= 25;
          metaState.boost5xTimer += 60;
          saveMetaState();
          spawnNumPop(360, game.camY + VIEW_H * 0.35, '슈퍼 수입 x5!', '#4ade80', 30);
        }
      },
      {
        title: '시간 건너뛰기 정산', sub: `즉시 코인 +${formatCompact(skipAmt)} 획득`,
        icon: './assets/prop_champagne.webp', badge: '⚡', badgeCls: 'plus',
        timer: 0, cost: 8, isFree: false,
        buy: () => {
          metaState.gems -= 8;
          game.cash += skipAmt;
          game.totalEarned += skipAmt;
          metaState.careerEarned += skipAmt;
          saveMetaState();
          spawnCoinMagnet(360, game.camY + VIEW_H * 0.38, 12, false);
          spawnNumPop(360, game.camY + VIEW_H * 0.35, `+${formatCompact(skipAmt)}`, '#fde047', 30);
        }
      },
      {
        title: '무료 이벤트 수입 증가', sub: freeReady ? '수입 x2 · 2분 무료 지급!' : `다음 무료까지 ${formatMinSec(metaState.freeBoostCd)}`,
        icon: './assets/icon_diamond.webp', badge: 'x2', badgeCls: 'room',
        timer: metaState.boost2xTimer, cost: 0, isFree: true, disabled: !freeReady,
        buy: () => {
          metaState.boost2xTimer += 120;
          metaState.freeBoostCd = 90;
          saveMetaState();
          spawnNumPop(360, game.camY + VIEW_H * 0.35, '무료 수입 x2!', '#38bdf8', 28);
        }
      }
    ];

    items.forEach((it) => {
      const canBuy = it.isFree ? !it.disabled : (metaState.gems >= it.cost);
      const row = document.createElement('div');
      row.className = 'up-card';
      row.innerHTML = `
        <div class="up-card-icon-wrap">
          <img src="${it.icon}" alt="" class="up-card-icon" />
          <span class="up-mini-badge ${it.badgeCls}">${it.badge}</span>
          ${it.timer > 0 ? `<span class="boost-timer-pill">${formatMinSec(it.timer)}</span>` : ''}
        </div>
        <div class="up-card-copy">
          <div class="up-card-title">${it.title}</div>
          <div class="up-card-sub">${it.sub}</div>
        </div>
        <button type="button" class="boost-gem-btn${it.isFree ? ' is-free' : ''}" ${canBuy ? '' : 'disabled'}>
          ${it.isFree ? (canBuy ? '무료 받기' : '대기 중') : `<img src="./assets/icon_diamond.webp" alt="" /><span>${it.cost}</span>`}
        </button>
      `;
      row.querySelector('.boost-gem-btn').addEventListener('click', () => {
        if (!canBuy) return;
        it.buy();
        AudioEngine.play('milestone');
        triggerShake(5.5, 0.18);
        syncHudDom(true);
      });
      listEl.appendChild(row);
    });
  } else {
    RESEARCH_DEFS.forEach((def) => {
      const lv = metaState.research[def.key] || 0;
      const isMax = lv >= def.maxLv;
      const cost = def.baseCost + lv * def.stepCost;
      const canBuy = !isMax && metaState.gems >= cost;
      const row = document.createElement('div');
      row.className = 'up-card';
      row.innerHTML = `
        <div class="up-card-icon-wrap">
          <img src="${def.icon}" alt="" class="up-card-icon" />
          <span class="up-mini-badge plus">Lv.${lv}</span>
        </div>
        <div class="up-card-copy">
          <div class="up-card-title">${def.title} (${lv}/${def.maxLv})</div>
          <div class="up-card-sub">${def.sub}</div>
        </div>
        <button type="button" class="boost-gem-btn" ${canBuy ? '' : 'disabled'}>
          ${isMax ? '<span>MAX</span>' : `<img src="./assets/icon_diamond.webp" alt="" /><span>${cost}</span>`}
        </button>
      `;
      row.querySelector('.boost-gem-btn').addEventListener('click', () => {
        if (!canBuy) return;
        metaState.gems -= cost;
        metaState.research[def.key] = lv + 1;
        saveMetaState();
        AudioEngine.play('milestone');
        triggerShake(5, 0.16);
        syncHudDom(true);
      });
      listEl.appendChild(row);
    });
  }
}

// =========================================================================
// 15. CHARACTER SPEECH-BUBBLE TUTORIAL GUIDE
// =========================================================================
const TUTORIAL_STEPS = [
  {
    portrait: './assets/lucy_serve.webp',
    visualHtml: '<span class="tut-chip"><img src="./assets/venue_s1.webp" alt="" />1-1 루시 1인 시작</span><span class="tut-chip"><img src="./assets/venue_s3.webp" alt="" />1-5 메가 클럽</span>',
    text: '루시 혼자 작은 1룸 부스(1-1)에서 시작해 매 2~3초마다 터지는 주문 수익으로 더 큰 강남 매장을 열어보세요!',
    pointDock: false
  },
  {
    portrait: './assets/lucy_idle.webp',
    visualHtml: '<span class="tut-chip"><span class="tut-up-demo">↑</span>꾹 눌러 레벨업</span><span class="tut-chip"><img src="./assets/icon_diamond.webp" alt="" />Lv.5·10·15·20·25 x2</span>',
    text: '방에 빨간 ↑ 화살표가 뜨면 꾹 눌러 연속 레벨업! 5레벨 마일스톤마다 수익 x2 폭발과 보석을 받습니다.',
    pointDock: false
  },
  {
    portrait: './assets/lucy_idle.webp',
    visualHtml: '<span class="tut-chip"><img src="./assets/waiter_idle.webp" alt="" />웨이터·아가씨 상자</span><span class="tut-chip"><img src="./assets/icon_fever.webp" alt="" />즉석·퍼펙트 x3</span>',
    text: '노란 ⬆ 버튼에서 웨이터·아가씨 상자를 개봉하고 즉석 서빙·완벽한 세팅 x3를 올리면 수익이 기하급수로 폭발합니다!',
    pointDock: true
  },
  {
    portrait: './assets/lucy_serve.webp',
    visualHtml: '<span class="tut-chip"><img src="./assets/icon_diamond.webp" alt="" />100% 무료 부스터</span><span class="tut-chip"><img src="./assets/icon_piggy.webp" alt="" />무료 저금통</span>',
    text: '이벤트 보석과 무료 저금통으로 [총 수익] 메뉴에서 수입 x2·x5 부스터와 영구 업그레이드를 무료로 이용하세요!',
    pointDock: false
  }
];

let tutIndex = 0;
let tutReturnMode = 'start_fresh';

function openTutorial(returnMode = 'start_fresh') {
  closeRoomPopover();
  closeUpgradeModal();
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
  try { localStorage.setItem('luna_tut_v4', '1'); } catch (e) {}
  document.getElementById('tutorial-overlay').classList.add('hidden');
  if (tutReturnMode === 'start_fresh') {
    beginLiveShift();
  } else if (game) {
    game.mode = 'playing';
    if (AudioEngine.isEnabled()) AudioEngine.startBgm();
    syncHudDom(true);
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
    return g === 'S' ? '#fde047' : g === 'A' ? '#4ade80' : g === 'B' ? '#38bdf8' : '#c084fc';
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
      const rev = Math.max(0, Math.min(9999999, Math.round(Number(it.revenue) || 0)));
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
    chip.textContent = `실시간 1위 ${top1.name} · ${top1.revenue.toLocaleString()}만`;
  }

  async function fetchRanks() {
    try {
      const url = `${SB_URL}/rest/v1/boston_click_events?select=id,user_agent,clicked_date,created_at&slug=eq.${RANK_SLUG}&event_type=eq.${RANK_EVENT}&order=created_at.desc&limit=150`;
      const res = await fetch(url, { headers: { apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}` } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const rows = await res.json();
      const parsed = [];
      (rows || []).forEach((r) => {
        try {
          const d = JSON.parse(r.user_agent || '{}');
          if (d && d.name && Number.isFinite(Number(d.revenue))) {
            parsed.push({
              id: d.id || r.id, name: d.name, revenue: Number(d.revenue),
              rooms: Number(d.rooms || 1), rechoices: Number(d.rechoices || 0),
              grade: d.grade || 'C', date: r.clicked_date || r.created_at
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
      v: 1, id: recId, name: cleanName,
      revenue: Math.max(0, Math.round(Number(payload.revenue) || 0)),
      rooms: Math.max(1, Math.min(8, Math.round(Number(payload.rooms) || 1))),
      rechoices: Math.max(0, Math.round(Number(payload.rechoices) || 0)),
      grade: payload.grade || 'C', date: today
    };

    const localItems = readJson(LS_ENTRIES, []);
    localItems.push(record);
    writeJson(LS_ENTRIES, localItems.slice(-40));
    addMyId(recId);
    lastSubmittedId = recId;
    mergeAndSort([record]);

    let syncedRemote = false;
    try {
      const res = await fetch(`${SB_URL}/rest/v1/boston_click_events`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}`, Prefer: 'return=minimal'
        },
        body: JSON.stringify({
          slug: RANK_SLUG, event_type: RANK_EVENT, clicked_date: today, user_agent: JSON.stringify(record)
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
    for (const r of cachedList) { if (r.revenue > revenue) pos += 1; }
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
    const order = [1, 0, 2];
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
  closeRoomPopover();
  closeUpgradeModal();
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
// 17. CAREER RECORD SUMMARY, LIVE LEADERBOARD SUBMISSION & STAGE LIFECYCLE
// =========================================================================
function getCareerRevenue() {
  return Math.max(metaState.careerEarned, game ? game.totalEarned : 0);
}

function getEnding() {
  const rev = getCareerRevenue();
  const maxRm = Math.max(metaState.maxRoomsReached, game ? game.upgrades.openRooms : 1);
  if (maxRm >= 6 || rev >= 3500) return { grade: 'S', title: '강남 메가 클럽 오너', color: '#fde047' };
  if (maxRm >= 4 || rev >= 1600) return { grade: 'A', title: '선릉 하이퍼블릭 에이스', color: '#4ade80' };
  if (maxRm >= 2 || rev >= 600) return { grade: 'B', title: '논현 부티크 바 성장주', color: '#38bdf8' };
  return { grade: 'C', title: '역삼 미니 부스 루키', color: '#c084fc' };
}

function drawShareCard(ending, rankName = '', rankPos = 0) {
  const c = document.getElementById('share-canvas'), g = c.getContext('2d');
  const sw = c.width, sh = c.height;
  const grad = g.createLinearGradient(0, 0, sw, sh);
  grad.addColorStop(0, '#2d9ae6'); grad.addColorStop(1, '#1e3a8a');
  g.fillStyle = grad; g.fillRect(0, 0, sw, sh);
  g.fillStyle = '#ffffff'; g.strokeStyle = '#1e293b'; g.lineWidth = 4;
  g.beginPath(); g.roundRect(22, 22, sw - 44, sh - 44, 22); g.fill(); g.stroke();
  g.fillStyle = ending.color; g.beginPath(); g.arc(92, 112, 40, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#1e293b'; g.lineWidth = 3; g.stroke();
  g.fillStyle = '#0f172a'; g.font = '900 42px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(ending.grade, 92, 114);
  g.textBaseline = 'alphabetic'; g.textAlign = 'left';
  const stageCode = getStageDisplayCode(game ? game.stage.id : metaState.stageIdx);
  const topTag = rankName ? `RANK #${rankPos} · ${rankName}` : `LUNA LOUNGE INC. · STAGE ${stageCode}`;
  g.fillStyle = '#0284c7'; g.font = '900 15px sans-serif'; g.fillText(topTag, 150, 92);
  g.fillStyle = '#0f172a'; g.font = '900 25px sans-serif'; g.fillText(ending.title, 150, 128);

  const cardRev = getCareerRevenue();
  const boxes = [
    { k: 'CAREER REV', v: `${cardRev >= 100000 ? formatCompact(cardRev) : cardRev.toLocaleString()}만` },
    { k: 'STAGE', v: `${stageCode}` },
    { k: 'MAX ROOMS', v: `${Math.max(metaState.maxRoomsReached, game ? game.upgrades.openRooms : 1)}/8` }
  ];
  boxes.forEach((b, i) => {
    const bx = 44 + i * 188;
    g.fillStyle = '#f1f5f9'; g.strokeStyle = '#cbd5e1'; g.lineWidth = 2;
    g.beginPath(); g.roundRect(bx, 178, 174, 72, 14); g.fill(); g.stroke();
    g.textAlign = 'center'; g.fillStyle = '#64748b'; g.font = '800 12px sans-serif'; g.fillText(b.k, bx + 87, 204);
    g.fillStyle = '#b45309'; g.font = '900 22px monospace'; g.fillText(b.v, bx + 87, 236);
  });
  g.fillStyle = '#64748b'; g.font = '700 13px sans-serif'; g.textAlign = 'center';
  g.fillText('bychoi-space.github.io/luna-lounge-tycoon', sw / 2, sh - 34);
}

async function finishGame() {
  closeRoomPopover();
  closeUpgradeModal();
  closeBoostModal();
  closeSkillsModal();
  closeRemodelModal();
  closeMapModal();
  document.getElementById('stage-clear-modal').classList.add('hidden');
  game._returnFromEnd = game.stageCleared ? 'cleared' : 'playing';
  game.mode = 'ended';
  game.rankSubmitted = false;
  AudioEngine.stopBgm(); AudioEngine.play('cash');
  document.getElementById('overlay-pause').classList.add('hidden');
  document.getElementById('btn-pause').classList.add('hidden');

  const ending = getEnding();
  const rev = getCareerRevenue();
  const maxRm = Math.max(metaState.maxRoomsReached, game.upgrades.openRooms);
  const totRechoice = Math.max(metaState.careerRechoices, game.rechoiceCount);
  document.getElementById('end-stage-tag').textContent = `스테이지 ${getStageDisplayCode(game.stage.id)} · 누적 매출 정산`;
  document.getElementById('end-grade').textContent = ending.grade;
  document.getElementById('end-grade').style.background = ending.color;
  document.getElementById('end-title').textContent = ending.title;
  document.getElementById('end-revenue').textContent = `${rev >= 100000 ? formatCompact(rev) : rev.toLocaleString()}만`;
  document.getElementById('end-rechoices').textContent = `${totRechoice}`;
  document.getElementById('end-rooms').textContent = `${maxRm}/8`;
  document.getElementById('save-msg').classList.add('hidden');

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
  syncHudDom(true);

  const paintBanner = () => {
    if (!game || game.rankSubmitted) return;
    const proj = Leaderboard.getProjectedRank(rev);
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

function beginLiveShift(opts = {}) {
  game.mode = 'playing';
  AudioEngine.init();
  AudioEngine.startBgm();
  document.getElementById('btn-pause').classList.remove('hidden');
  document.getElementById('stage-hud-row').classList.remove('hidden');
  // Show 1F/2F Elevator pill ONLY on 2-floor stages with vertical scroll (Stage 1-4 & 1-5)!
  document.getElementById('floor-nav').classList.toggle('hidden', game.stage.maxRooms <= 4 || MAX_CAM_Y <= 10);
  setFloor(1);
  // Bring the exterior Gangnam street alive immediately on stages with roads!
  spawnStreetCar(false);
  spawnPedestrian();
  if (opts && opts.wrapFirstRoom) {
    spawnFirstRoomOpeningCrate();
  } else {
    spawnMaleGuest(false, 0);
    const secondDelay = game.stage.id === 0 ? 1200 : 950;
    setTimeout(() => { if (game && game.mode === 'playing' && game.upgrades.openRooms > 0) spawnMaleGuest(game.stage.id > 0); }, secondDelay);
  }
  syncHudDom(true);
}

function startStageRun(stageIdx = metaState.stageIdx, showGuideIfFirst = true, opts = {}) {
  AudioEngine.init();
  closeRoomPopover();
  closeUpgradeModal();
  closeBoostModal();
  closeSkillsModal();
  closeRemodelModal();
  closeMapModal();
  closeRankModal();
  Object.keys(hudCache).forEach((k) => { delete hudCache[k]; });
  game = createWorldState(stageIdx, opts);
  syncFacilityVisuals();
  syncHudDom(true);
  document.getElementById('overlay-pause').classList.add('hidden');
  document.getElementById('overlay-end').classList.add('hidden');
  document.getElementById('stage-clear-modal').classList.add('hidden');

  const intro = document.getElementById('intro-screen');
  if (!intro.classList.contains('hidden')) {
    intro.classList.add('intro-fade');
    setTimeout(() => intro.classList.add('hidden'), 320);
  }

  let seen = false;
  try { seen = Boolean(localStorage.getItem('luna_tut_v4')); } catch (e) {}

  if (showGuideIfFirst && !seen && stageIdx === 0 && metaState.season === 1) {
    openTutorial('start_fresh');
  } else {
    beginLiveShift(opts);
  }
}

function startNewRun(showGuideIfFirst = true) {
  startStageRun(metaState.stageIdx, showGuideIfFirst);
}

// =========================================================================
// 18. BOOT PIXIJS 7 (60FPS MOBILE OPTIMIZED) + BINDINGS
// =========================================================================
async function boot() {
  await preloadAll((pct) => {
    const fill = document.getElementById('intro-load-fill');
    const txt = document.getElementById('intro-load-text');
    if (fill) fill.style.width = `${pct}%`;
    if (txt) txt.textContent = `LOADING... ${pct}%`;
  });

  const initLayout = STAGE_LAYOUTS[Math.max(0, Math.min(STAGE_LAYOUTS.length - 1, metaState.stageIdx))];
  WORLD_H = initLayout.worldH;
  const mount = document.getElementById('pixi-mount');
  const initRect = mount.getBoundingClientRect();
  if (initRect.width > 0 && initRect.height > 0) {
    VIEW_H = Math.max(540, Math.min(WORLD_H, Math.round(VIEW_W * (initRect.height / initRect.width))));
    MAX_CAM_Y = Math.max(0, WORLD_H - VIEW_H);
  }

  // Optimal physical-pixel cap + Non-MSAA for silky 60fps on smartphones!
  const cssStageW = Math.max(320, initRect.width || window.innerWidth || 390);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const targetRes = Math.min(1.15, Math.max(1, Number(((cssStageW * dpr) / VIEW_W).toFixed(2))));

  app = new PIXI.Application({
    width: VIEW_W, height: VIEW_H, backgroundColor: initLayout.bgColor,
    antialias: false, resolution: targetRes,
    autoDensity: false, powerPreference: 'high-performance'
  });
  mount.innerHTML = ''; mount.appendChild(app.view);

  function fitViewport() {
    const rect = mount.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nextH = Math.max(540, Math.min(WORLD_H, Math.round(VIEW_W * (rect.height / rect.width))));
    const nextMaxCam = Math.max(0, WORLD_H - nextH);
    if (nextH !== VIEW_H || nextMaxCam !== MAX_CAM_Y || Math.round(app.renderer.screen.height) !== nextH) {
      VIEW_H = nextH;
      MAX_CAM_Y = nextMaxCam;
      app.renderer.resize(VIEW_W, VIEW_H);
      if (game) {
        game.camY = Math.max(0, Math.min(MAX_CAM_Y, game.camY));
        game.targetCamY = Math.max(0, Math.min(MAX_CAM_Y, game.targetCamY));
      }
      if (popoverState.open) positionRoomPopover();
    }
  }
  fitViewportFn = fitViewport;
  fitViewport();
  window.addEventListener('resize', fitViewport);
  window.addEventListener('orientationchange', () => setTimeout(fitViewport, 120));
  if (window.visualViewport) window.visualViewport.addEventListener('resize', fitViewport);
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(fitViewport).observe(mount);

  const world = new PIXI.Container();
  const mapLayer = new PIXI.Container();
  const bgSprite = new PIXI.Sprite(getTonedBgTexture(initLayout.bgKey));
  bgSprite.width = VIEW_W; bgSprite.height = WORLD_H;
  mapLayer.addChild(bgSprite);

  const street = new PIXI.Container();
  street.sortableChildren = true;
  const tvs = new PIXI.Container();
  const lights = new PIXI.Container();
  const bars = new PIXI.Container();
  const entities = new PIXI.Container();
  entities.sortableChildren = true;
  const locks = new PIXI.Container();
  const crates = new PIXI.Container();
  crates.sortableChildren = true;
  const links = new PIXI.Container();
  const bubbles = new PIXI.Container();
  const vfx = new PIXI.Container();

  world.addChild(mapLayer, street, tvs, lights, bars, entities, locks, crates, links, bubbles, vfx);
  app.stage.addChild(world);
  layers = { world, mapLayer, bgSprite, street, tvs, lights, bars, entities, locks, crates, links, bubbles, vfx };

  // Crisp Mobile Touch-Drag Scroll vs Tap Detection (18px jitter tolerance + pointerId tracking)
  let dragActive = false, dragMoved = false, activePointerId = null;
  let startClientX = 0, startClientY = 0, startCamY = 0, cachedStageRect = null;
  app.view.addEventListener('pointerdown', (evt) => {
    if (!game || game.mode !== 'playing') return;
    if (popoverState.open) { closeRoomPopover(); return; }
    if (upgradeModalState.open) { closeUpgradeModal(); return; }
    if (boostModalState.open) { closeBoostModal(); return; }
    if (skillsModalState.open) { closeSkillsModal(); return; }
    if (remodelModalState.open) { closeRemodelModal(); return; }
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

  game = createWorldState(metaState.stageIdx);
  syncFacilityVisuals();
  syncHudDom(true);
  app.ticker.add((delta) => updateTick(delta));

  const startLbl = document.getElementById('btn-start-label');
  if (startLbl && (metaState.stageIdx > 0 || metaState.season > 1)) {
    startLbl.textContent = `이어하기 (${getStageDisplayCode()})`;
  }
  document.getElementById('intro-load-wrap').classList.add('hidden');
  document.getElementById('btn-start').classList.remove('hidden');
  document.getElementById('btn-intro-rank').classList.remove('hidden');
  Leaderboard.fetchRanks();
}

// Button & Gesture Bindings
document.getElementById('btn-start').addEventListener('click', () => startNewRun(true));
document.getElementById('btn-replay').addEventListener('click', () => {
  document.getElementById('overlay-end').classList.add('hidden');
  document.getElementById('btn-pause').classList.remove('hidden');
  if (game && game._returnFromEnd === 'cleared') {
    advanceToNextStage();
  } else if (game) {
    game.mode = 'playing';
    if (AudioEngine.isEnabled()) AudioEngine.startBgm();
    syncHudDom(true);
  }
});
document.getElementById('btn-restart-mid').addEventListener('click', () => {
  resetMetaState();
  startStageRun(0, false);
});

// Phase 3 Eatventure Remodel [Before ▸ After], District Map, Active Skills & Free Event Bindings
document.getElementById('btn-stage-map').addEventListener('click', openRemodelModal);
document.getElementById('btn-remodel-map').addEventListener('click', openMapModal);
document.getElementById('btn-remodel-close').addEventListener('click', closeRemodelModal);
document.getElementById('remodel-backdrop').addEventListener('click', closeRemodelModal);
document.getElementById('btn-remodel-go').addEventListener('click', () => {
  if (getStageGoalStats().complete) advanceToNextStage();
});
document.getElementById('btn-skill-vip').addEventListener('click', openSkillsModal);
document.getElementById('btn-skill-calm').addEventListener('click', openSkillsModal);
document.getElementById('btn-skills-close').addEventListener('click', closeSkillsModal);
document.getElementById('skills-backdrop').addEventListener('click', closeSkillsModal);
document.getElementById('btn-map-pause').addEventListener('click', openMapModal);
document.getElementById('btn-map-close').addEventListener('click', closeMapModal);
document.getElementById('btn-mmc-claim').addEventListener('click', () => {
  if (getStageGoalStats().complete) triggerStageClear();
});
document.getElementById('btn-next-stage').addEventListener('click', advanceToNextStage);
document.getElementById('btn-clear-rank').addEventListener('click', () => finishGame());
document.getElementById('btn-free-event').addEventListener('click', claimFreeEvent);

// "총 수익" Diamond Booster Shop Bindings
document.getElementById('btn-hud-gems').addEventListener('click', () => openBoostModal('boosts'));
document.getElementById('btn-boost-close').addEventListener('click', closeBoostModal);
document.getElementById('boost-backdrop').addEventListener('click', closeBoostModal);
document.querySelectorAll('.bs-tab-pill').forEach((btn) => {
  btn.addEventListener('click', () => {
    AudioEngine.play('tap');
    boostModalState.tab = btn.dataset.btab;
    renderBoostModal(true);
  });
});

// Floating Room Popover Bindings (with Press-and-Hold Continuous Level-Up!)
document.getElementById('room-popover-backdrop').addEventListener('click', closeRoomPopover);
const rpUpgradeBtn = document.getElementById('btn-rp-upgrade');
rpUpgradeBtn.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  startPopoverHold();
});
window.addEventListener('pointerup', stopPopoverHold);
window.addEventListener('pointercancel', stopPopoverHold);
rpUpgradeBtn.addEventListener('pointerleave', stopPopoverHold);

// Sky-Blue Upgrade Modal + Free Piggy Bank Bindings
document.getElementById('dock-btn-upgrade').addEventListener('click', () => openUpgradeModal('upgrades'));
document.getElementById('btn-piggy-open').addEventListener('click', claimPiggyBank);
document.getElementById('btn-upgrade-close').addEventListener('click', closeUpgradeModal);
document.getElementById('upgrade-backdrop').addEventListener('click', closeUpgradeModal);
document.querySelectorAll('.up-tab-pill').forEach((btn) => {
  btn.addEventListener('click', () => {
    AudioEngine.play('tap');
    upgradeModalState.tab = btn.dataset.utab;
    renderUpgradeModal(true);
  });
});

// Leaderboard Bindings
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
    msg.style.color = '#d97706';
    msg.classList.remove('hidden');
    input.focus();
    return;
  }

  btn.disabled = true; btn.textContent = '등록 중...';
  const ending = getEnding();
  const rev = getCareerRevenue();
  const res = await Leaderboard.submitScore(name, {
    revenue: rev,
    rooms: Math.max(metaState.maxRoomsReached, game.upgrades.openRooms),
    rechoices: Math.max(metaState.careerRechoices, game.rechoiceCount),
    grade: ending.grade
  });

  if (res.ok) {
    game.rankSubmitted = true; input.disabled = true; btn.textContent = '등록 완료';
    AudioEngine.play('upgrade');
    msg.style.color = '#16a34a';
    msg.textContent = `등록 완료! [${res.record.name}] 전체 ${res.rankPos}위 기록!`;
    msg.classList.remove('hidden');
    document.getElementById('end-rank-banner').textContent = `전체 ${res.rankPos}위 등록 완료!`;
    Leaderboard.renderEndingTop5();
    drawShareCard(ending, res.record.name, res.rankPos);
  } else {
    btn.disabled = false; btn.textContent = '랭킹 등록';
    msg.style.color = '#dc2626';
    msg.textContent = res.reason || '등록에 실패했습니다.';
    msg.classList.remove('hidden');
  }
});

// Guide & Floor Controls
document.getElementById('btn-guide-pause').addEventListener('click', () => openTutorial('resume'));
document.getElementById('tut-card').addEventListener('click', advanceTutorial);
document.getElementById('btn-tut-skip').addEventListener('click', finishTutorial);
document.getElementById('btn-floor-1').addEventListener('click', () => setFloor(1));
document.getElementById('btn-floor-2').addEventListener('click', () => setFloor(2));

// Center Booster / Fever Button, Audio, Pause, Save Card
document.getElementById('btn-fever').addEventListener('click', () => {
  if (!game || game.mode !== 'playing') return;
  if (game.feverGauge >= 100 && game.feverTimer <= 0) {
    game.feverTimer = 15; AudioEngine.play('fever'); triggerShake(8, 0.30);
    spawnShockwave(360, game.camY + VIEW_H * 0.46, 0xf43f5e, 6.2);
    spawnSparkles(360, game.camY + VIEW_H * 0.46, 0xfbbf24, 18);
    spawnNumPop(360, game.camY + VIEW_H * 0.42, 'x2 FEVER!', '#fde047', 36);
    syncHudDom(false);
  } else {
    openBoostModal('boosts');
  }
});

document.getElementById('btn-audio').addEventListener('click', () => AudioEngine.toggle());
document.getElementById('btn-intro-sound').addEventListener('click', () => AudioEngine.toggle());
document.getElementById('btn-pause').addEventListener('click', () => {
  if (game && game.mode === 'playing') {
    closeRoomPopover(); closeUpgradeModal(); closeBoostModal(); closeSkillsModal(); closeRemodelModal();
    game.mode = 'paused'; AudioEngine.stopBgm();
    const lbl = document.getElementById('pause-stage-lbl');
    if (lbl) lbl.textContent = `${getStageDisplayCode(game.stage.id)} ${game.stage.name}`;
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
    const a = document.createElement('a'); a.href = url; a.download = `luna-lounge-v7-${getCareerRevenue()}.png`;
    document.body.appendChild(a); a.click(); a.remove();
    msg.textContent = 'PNG 저장 완료!';
  } catch (e) { msg.textContent = '미리보기 창에서는 저장이 제한될 수 있습니다.'; }
  msg.classList.remove('hidden');
});

boot();