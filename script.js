'use strict';

(() => {
  // ===================== CONSTANTS =====================
  // Zodiac order: Rat, Ox, Tiger, Rabbit, Dragon, Snake, Horse, Sheep, Monkey, Rooster, Dog, Pig
  const COLORS = [
    '#D3CCEB', // Rat - Lavender Gray
    '#FBF4E6', // Ox - Milky White
    '#FFC27A', // Tiger - Apricot Orange
    '#FFF1F5', // Rabbit - Cherry Blossom White
    '#9EE6BE', // Dragon - Mint
    '#C3E88C', // Snake - Lime
    '#DDA877', // Horse - Caramel
    '#FFFDF4', // Sheep - Cloud Fleece
    '#C99168', // Monkey - Cocoa
    '#FFF6DE', // Rooster - Vanilla
    '#F2CF9E', // Dog - Biscuit
    '#FFC8D5', // Pig - Strawberry Milk
  ];
  const EMOJI_FONT = '"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji","Segoe UI Symbol",sans-serif';
  const UI_FONT = '-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",sans-serif';

  // Browser default: Korean if any preferred language starts with "ko", otherwise English.
  // Manual override is stored in localStorage (LANG_KEY) and can be toggled in-game.
  const LANG_KEY = 'zodiacTower.lang';
  const browserLang = () => {
    const list = (typeof navigator !== 'undefined' && (navigator.languages || [navigator.language || 'en'])) || ['en'];
    return list.some((l) => String(l || '').toLowerCase().startsWith('ko')) ? 'ko' : 'en';
  };
  let LANG = (() => {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === 'ko' || saved === 'en') return saved;
    } catch (e) { /* ignore */ }
    return browserLang();
  })();

  const I18N = {
    en: {
      subtitle: 'Cosmic Zodiac Tower',
      prologue: "What's out there in the stars?",
      tapStart: '👆 Tap the screen to start',
      selectDifficulty: 'Select Difficulty!',
      globalRanking: '🏆 Global Ranking',
      floor: 'Floor {n}',
      best: 'Best: {n}',
      hudBest: '{icon} {tier} · Best: {n}',
      balance: 'Balance',
      tapDrop: 'Tap the screen to drop!',
      crashed: 'Crashed~! 💥',
      perfect: 'Perfect!',
      perfectCombo: 'Perfect! x{n}',
      perfectNice: 'Nice! x{n}',
      perfectMega: 'Amazing! x{n}',
      perfectUltra: 'LEGENDARY! x{n}',
      good: 'Good!',
      anon: 'Anon',
      you: 'You',
      newDeviceBest: '🎉 New device best!',
      deviceBestFloor: 'Device best: Floor {n}',
      submitScore: 'Submit score',
      saved: 'Saved',
      saving: 'Saving…',
      retry: 'Retry',
      enterNameHint: 'Enter a name to join the global ranking.',
      firebaseHint: 'Set the Firebase URL to enable global ranking.',
      floor0Hint: 'Floor 0 is not submitted.',
      deviceSavedNoUrl: 'Device best saved. (Global ranking URL not set)',
      submitting: 'Submitting to the global ranking…',
      submitFail: 'Could not submit. Check your network and try again.',
      submittedTop: 'Submitted! Roughly top {n}.',
      submittedRank: 'Submitted! Global rank #{n}.',
      submittedCheck: 'Submitted! Check the ranking board for your place.',
      recentCapped: 'Your recent run: {name} · Floor {score} · about top {rank}',
      recentRank: 'Your recent run: {name} · Floor {score} · Global #{rank}',
      thisRunCapped: 'This run: {name} · Floor {score} · about top {rank}',
      thisRunRank: 'This run: {name} · Floor {score} · Global #{rank}',
      rankUrlHint: 'Set the Firebase URL to enable global ranking. See README → Global ranking.',
      loading: 'Loading…',
      loadFail: 'Could not load the global ranking.',
      noScores: 'No scores yet. Be the first!',
      topList: '{icon} {name} · Top {n}',
      mode_easy_tier: 'Novice',
      mode_easy_name: 'Leisure Stroll',
      mode_easy_desc: 'Nice and slow. Perfect for beginners!',
      mode_expert_tier: 'Expert',
      mode_expert_name: 'Speed Dash',
      mode_expert_desc: 'Much faster! Show off your skills.',
      mode_hell_tier: 'Hell',
      mode_hell_name: 'Inferno',
      mode_hell_desc: 'Blink and you miss it! For pros only.',
      html_rankOpen: 'Open ranking',
      html_name: 'Name',
      html_namePh: 'Enter a name',
      html_submit: 'Submit score',
      html_rank: '🏆 Global ranking',
      html_retry: 'Play again',
      html_changeMode: 'Change difficulty',
      html_rankTitle: 'Global ranking',
      html_close: 'Close',
      html_canvas: 'Zodiac Tower game',
      html_noscript: 'JavaScript is required to play this game.',
      html_desc: 'A one-button casual game where you stack the 12 Zodiac animals all the way to space',
      views: '👁 {n} visits',
      dailyBest: 'Today best: Floor {n}',
      weeklyBest: 'This week: Floor {n}',
      newBadge: 'New stamp!',
      ms_10: '🌱 Floor 10!',
      ms_25: '🌤️ Morning meadow cleared!',
      ms_50: '🌿 Meadow conquered!',
      ms_51: '🌅 Entered the sunset!',
      ms_75: '🌇 Sunset mid-climb!',
      ms_100: '💯 Floor 100!',
      ms_120: '🌆 Edge of dusk!',
      ms_121: '🚀 Entered space!',
      ms_150: '🛰 Near-orbit climb!',
      ms_175: '✨ Star highway!',
      ms_200: '🌌 Deep space ahead!',
      ms_250: '🪐 Outer lane!',
      ms_300: '☄ Floor 300!',
      ms_350: '🌈 Aurora zone!',
      ms_400: '💫 Floor 400!',
      ms_500: '🌠 Halfway to legend!',
      ms_750: '🌑 Abyss approach!',
      ms_1000: '👑 Floor 1000 — Legendary!',
      html_share: '📤 Share',
      shareLine: 'Stacked the zodiac all the way up!',
      shareLineZero: 'The tower fell before it even began…',
      shareText: 'I reached Floor {n} on Zodiac Tower ({icon} {mode})! Can you beat me?',
      shareTextZero: 'I just crashed on Zodiac Tower ({icon} {mode}). Your turn!',
      shareDone: 'Shared!',
      shareCopied: 'Copied to clipboard. Paste it anywhere!',
      shareFail: 'Could not share. Copy the link from the address bar.',
      scoreRejected: 'That score looks invalid for this mode, so it was not submitted.',
    },
    ko: {
      subtitle: '십이지 타워',
      prologue: '저 별에는 무엇이 있을까?',
      tapStart: '👆 화면을 톡! 눌러서 시작',
      selectDifficulty: '난이도를 골라 주세요!',
      globalRanking: '🏆 전체 랭킹',
      floor: '{n}층',
      best: '최고 {n}층',
      hudBest: '{icon} {tier} · 최고 {n}층',
      balance: '균형',
      tapDrop: '화면을 톡! 눌러서 떨어뜨려요',
      crashed: '와르르~! 💥',
      perfect: 'Perfect!',
      perfectCombo: 'Perfect! x{n}',
      perfectNice: 'Nice! x{n}',
      perfectMega: 'Amazing! x{n}',
      perfectUltra: 'LEGENDARY! x{n}',
      good: 'Good!',
      anon: '무명',
      you: '나',
      newDeviceBest: '🎉 이 기기 최고 기록!',
      deviceBestFloor: '이 기기 최고 {n}층',
      submitScore: '기록 남기기',
      saved: '기록 완료',
      saving: '기록 중…',
      retry: '다시 시도',
      enterNameHint: '이름을 남기면 전체 랭킹에 올라가요.',
      firebaseHint: 'Firebase 주소를 넣으면 전체 랭킹이 켜져요.',
      floor0Hint: '0층은 랭킹에 올리지 않아요.',
      deviceSavedNoUrl: '이 기기 최고 기록은 저장됐어요. (전체 랭킹 URL 미설정)',
      submitting: '전체 랭킹에 올리는 중…',
      submitFail: '전체 랭킹 전송에 실패했어요. 네트워크를 확인해 주세요.',
      submittedTop: '올렸어요! 대략 {n}위 안에 있어요.',
      submittedRank: '올렸어요! 전체 {n}위예요.',
      submittedCheck: '올렸어요! (내 순위는 잠시 후 랭킹에서 확인해 주세요)',
      recentCapped: '내 최근 기록: {name} · {score}층 · 약 {rank}위 안',
      recentRank: '내 최근 기록: {name} · {score}층 · 전체 {rank}위',
      thisRunCapped: '방금 기록: {name} · {score}층 · 약 {rank}위 안',
      thisRunRank: '방금 기록: {name} · {score}층 · 전체 {rank}위',
      rankUrlHint: '전체 랭킹은 Firebase URL을 넣으면 켜져요. README의 Global ranking을 보세요.',
      loading: '불러오는 중…',
      loadFail: '전체 랭킹을 불러오지 못했어요.',
      noScores: '아직 기록이 없어요. 첫 기록을 남겨 보세요!',
      topList: '{icon} {name} · 상위 {n}명',
      mode_easy_tier: '초보자',
      mode_easy_name: '아장아장 산책',
      mode_easy_desc: '천천히 콩콩, 처음이라면 여기!',
      mode_expert_tier: '전문가',
      mode_expert_name: '씽씽 질주',
      mode_expert_desc: '더 빠르게! 실력을 보여줘',
      mode_hell_tier: '지옥',
      mode_hell_name: '불꽃 지옥',
      mode_hell_desc: '눈 깜짝할 새! 진짜 고수만',
      html_rankOpen: '랭킹 보기',
      html_name: '이름',
      html_namePh: '이름을 남겨 주세요',
      html_submit: '기록 남기기',
      html_rank: '🏆 전체 랭킹',
      html_retry: '다시 하기',
      html_changeMode: '난이도 바꾸기',
      html_rankTitle: '전체 랭킹',
      html_close: '닫기',
      html_canvas: 'Zodiac Tower 게임 화면',
      html_noscript: '이 게임을 하려면 JavaScript를 켜 주세요.',
      html_desc: '십이지 동물을 차곡차곡 쌓아 우주까지 올라가는 원버튼 캐주얼 게임',
      views: '👁 조회 {n}',
      dailyBest: '오늘 최고 {n}층',
      weeklyBest: '이번 주 최고 {n}층',
      newBadge: '새 도장!',
      ms_10: '🌱 10층!',
      ms_25: '🌤️ 아침 초원 돌파!',
      ms_50: '🌿 초원 정복!',
      ms_51: '🌅 노을 세계에 진입!',
      ms_75: '🌇 노을 중반!',
      ms_100: '💯 100층!',
      ms_120: '🌆 황혼의 끝!',
      ms_121: '🚀 우주에 진입!',
      ms_150: '🛰 근지구 궤도!',
      ms_175: '✨ 별의 고속도로!',
      ms_200: '🌌 심우주로!',
      ms_250: '🪐 외곽 항로!',
      ms_300: '☄ 300층!',
      ms_350: '🌈 오로라 구간!',
      ms_400: '💫 400층!',
      ms_500: '🌠 전설까지 절반!',
      ms_750: '🌑 심연 접근!',
      ms_1000: '👑 1000층 — 전설!',
      html_share: '📤 공유하기',
      shareLine: '십이지를 우주까지 쌓아올렸어요!',
      shareLineZero: '시작하자마자 와르르…',
      shareText: '십이지 타워에서 {n}층까지 올라갔어요 ({icon} {mode})! 넘어볼래요?',
      shareTextZero: '십이지 타워에서 바로 무너졌어요 ({icon} {mode}). 한번 도전해 봐요!',
      shareDone: '공유했어요!',
      shareCopied: '문구를 복사했어요. 원하는 곳에 붙여넣기 하세요!',
      shareFail: '공유에 실패했어요. 주소창 링크를 복사해 주세요.',
      scoreRejected: '이 난이도에 맞지 않는 점수로 보여서 제출하지 않았어요.',
    },
  };

  const t = (key, vars) => {
    const table = I18N[LANG] || I18N.en;
    let s = table[key] ?? I18N.en[key] ?? key;
    if (vars) {
      Object.keys(vars).forEach((k) => {
        s = s.split(`{${k}}`).join(String(vars[k]));
      });
    }
    return s;
  };

  const TAU = Math.PI * 2;
  const BLOCK_RATIO = 1.75;       // Block width/height ratio
  const HOVER_GAP = 2.8;          // Distance between moving block and tower top (in block heights)
  const PERFECT_TOL = 0.06;       // Tolerance for perfect drop (relative to block width)
  const GOOD_TOL = 0.14;
  const SUPPORT_HALF = 0.52;      // Drops if center falls outside this range (relative to block width)
  const PEDESTAL_HALF = 0.62;     // Half width of the pedestal (relative to block width)
  const CAM_ANCHOR = 0.62;        // Camera anchor: tower top will be at this height ratio
  const MAX_SWING_RANGE = 2.4;    // Max horizontal swing range of moving block (in block heights)
  const MUTE_KEY = 'zodiacTower.muted';
  const MODE_KEY = 'zodiacTower.mode';

  // Difficulty: speed=move speed mult, ramp=accel per floor mult, cap=max speed (block height/sec),
  // sens=wobble sensitivity mult, perfect=perfect tolerance mult, tempo=BGM tempo mult
  const MODES = [
    {
      id: 'easy', icon: '🐣',
      color: '#5DBB63', speed: 1, ramp: 1, cap: 9, sens: 1, perfect: 1, tempo: 1, bestKey: 'zodiacTower.best',
    },
    {
      id: 'expert', icon: '🐯',
      color: '#FF9233', speed: 2, ramp: 1.3, cap: 15, sens: 1.3, perfect: 0.85, tempo: 1.12, bestKey: 'zodiacTower.best.expert',
    },
    {
      id: 'hell', icon: '🔥',
      color: '#E23E57', speed: 3, ramp: 1.6, cap: 22, sens: 1.7, perfect: 0.7, tempo: 1.25, bestKey: 'zodiacTower.best.hell',
    },
  ];

  const modeText = (m) => ({
    tier: t(`mode_${m.id}_tier`),
    name: t(`mode_${m.id}_name`),
    desc: t(`mode_${m.id}_desc`),
  });

  // Firebase Realtime Database URL (README의 "전체 랭킹 설정" 참고). 비어 있으면 전체 랭킹은 비활성.
  const RANK_DB_URL = 'https://zodiac-tower-default-rtdb.europe-west1.firebasedatabase.app';
  const RANK_SIZE = 20;
  const SHARE_URL = 'https://meetrick.github.io/zodiac-tower/';
  const ZODIAC_EMOJI = ['🐭', '🐮', '🐯', '🐰', '🐲', '🐍', '🐴', '🐑', '🐵', '🐔', '🐶', '🐷'];
  // Soft caps for ranking submissions (also mirrored in database.rules.json).
  const SCORE_CAPS = { easy: 2500, expert: 1500, hell: 1000 };
  const MIN_MS_PER_FLOOR = 180; // Reject impossibly fast climbs client-side.
  const NAME_KEY = 'zodiacTower.name';
  const LAST_RANK_KEY = 'zodiacTower.lastRank';
  const VIEW_SESSION_KEY = 'zodiacTower.viewed';
  const BADGE_KEY = 'zodiacTower.badges';
  const DAILY_KEY = 'zodiacTower.daily';
  const WEEKLY_KEY = 'zodiacTower.weekly';

  const STATE = { PROLOGUE: 'PROLOGUE', SELECT: 'SELECT', PLAYING: 'PLAYING', GAMEOVER: 'GAMEOVER' };

  // ===================== UTILS =====================
  const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
  const rand = (a, b) => a + Math.random() * (b - a);
  const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const damp = (rate, dt) => 1 - Math.exp(-rate * dt);
  const $ = (id) => document.getElementById(id);
  const escHtml = (s) => String(s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const cleanName = (s) => (String(s || '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 10) || t('anon'));
  const validRec = (r) => r && typeof r.name === 'string' && Number.isFinite(r.score) && Number.isFinite(r.ts);
  const modeById = (id) => MODES.find((m) => m.id === id) || MODES[0];

  function toggleLang() {
    LANG = LANG === 'ko' ? 'en' : 'ko';
    storage.set(LANG_KEY, LANG);
    applyHtmlI18n();
    if (typeof resultShown !== 'undefined' && resultShown && els.result && !els.result.classList.contains('hidden')) {
      showResultOverlay();
    }
    if (els.rank && !els.rank.classList.contains('hidden')) buildRankOverlay();
  }

  function applyHtmlI18n() {
    document.documentElement.lang = LANG;
    const descText = t('html_desc');
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', descText);
    document.querySelectorAll('meta[property="og:description"], meta[name="twitter:description"]').forEach((el) => {
      el.setAttribute('content', descText);
    });
    const canvas = $('game');
    if (canvas) canvas.setAttribute('aria-label', t('html_canvas'));
    const fab = $('rankOpenBtn');
    if (fab) fab.setAttribute('aria-label', t('html_rankOpen'));
    const nameLabel = document.querySelector('#resultOverlay .field span');
    if (nameLabel) nameLabel.textContent = t('html_name');
    const nameInput = $('resultName');
    if (nameInput) nameInput.placeholder = t('html_namePh');
    const share = $('resultShare');
    if (share) share.textContent = t('html_share');
    const save = $('resultSave');
    if (save) save.textContent = (typeof resultSaved !== 'undefined' && resultSaved) ? t('saved') : t('html_submit');
    const rank = $('resultRank');
    if (rank) rank.textContent = t('html_rank');
    const retry = $('resultRetry');
    if (retry) retry.textContent = t('html_retry');
    const change = $('resultModeBtn');
    if (change) change.textContent = t('html_changeMode');
    const rankTitle = document.querySelector('#rankOverlay h2');
    if (rankTitle) rankTitle.textContent = t('html_rankTitle');
    const close = $('rankClose');
    if (close) close.setAttribute('aria-label', t('html_close'));
    const noscript = document.querySelector('noscript');
    if (noscript) noscript.textContent = t('html_noscript');
  }

  const storage = {
    get(key) {
      try { return localStorage.getItem(key); } catch (e) { return null; }
    },
    set(key, value) {
      try { localStorage.setItem(key, value); } catch (e) { /* private mode */ }
    },
  };

  // ===================== 전체 랭킹 (Firebase Realtime Database REST) =====================
  const scoreCap = (modeId) => SCORE_CAPS[modeId] || SCORE_CAPS.easy;

  const Rank = {
    enabled() { return !!RANK_DB_URL; },
    path(modeId) { return `${RANK_DB_URL}/tower/${modeId}.json`; },
    plausible(modeId, score, startedAt) {
      const raw = Number(score);
      const n = Math.floor(raw);
      if (!Number.isFinite(raw) || !Number.isFinite(n) || n <= 0 || raw !== n) return false;
      if (n > scoreCap(modeId)) return false;
      if (startedAt > 0) {
        const elapsed = Date.now() - startedAt;
        if (elapsed < n * MIN_MS_PER_FLOOR) return false;
      }
      return true;
    },
    async push(modeId, rec) {
      if (!this.enabled()) return false;
      const score = Math.floor(Number(rec.score));
      if (!this.plausible(modeId, score, rec.startedAt || 0)) return false;
      const payload = {
        name: cleanName(rec.name),
        score,
        mode: modeId,
        ts: Number.isFinite(rec.ts) ? rec.ts : Date.now(),
      };
      try {
        const res = await fetch(this.path(modeId), { method: 'POST', body: JSON.stringify(payload) });
        return res.ok;
      } catch (e) { return false; }
    },
    async top(modeId) {
      if (!this.enabled()) return null;
      try {
        const res = await fetch(`${this.path(modeId)}?orderBy=%22score%22&limitToLast=${RANK_SIZE}`);
        if (!res.ok) return null;
        const data = await res.json();
        return Object.values(data || {}).filter(validRec).sort((a, b) => b.score - a.score || a.ts - b.ts).slice(0, RANK_SIZE);
      } catch (e) { return null; }
    },
    // 내 점수 이상인 기록만 읽어 순위를 계산. 기록이 매우 많으면 상한으로 표시.
    async rankOf(modeId, score, ts) {
      if (!this.enabled()) return null;
      try {
        const res = await fetch(`${this.path(modeId)}?orderBy=%22score%22&startAt=${encodeURIComponent(score)}`);
        if (!res.ok) return null;
        const data = await res.json() || {};
        const keys = Object.keys(data);
        if (keys.length > 1000) return { rank: 1000, capped: true };
        let better = 0;
        for (const k of keys) {
          const r = data[k];
          if (!validRec(r)) continue;
          if (r.score > score || (r.score === score && r.ts < ts)) better++;
        }
        return { rank: better + 1, capped: false };
      } catch (e) { return null; }
    },
    saveLast(info) {
      storage.set(LAST_RANK_KEY, JSON.stringify(info));
    },
    last() {
      try { return JSON.parse(storage.get(LAST_RANK_KEY) || 'null'); } catch (e) { return null; }
    },
  };

  const dayKey = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };
  const weekKey = () => {
    const d = new Date();
    const utc = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    const dayNum = utc.getUTCDay() || 7;
    utc.setUTCDate(utc.getUTCDate() + 4 - dayNum);
    const yearStart = new Date(Date.UTC(utc.getUTCFullYear(), 0, 1));
    const week = Math.ceil((((utc - yearStart) / 86400000) + 1) / 7);
    return `${utc.getUTCFullYear()}-W${String(week).padStart(2, '0')}`;
  };

  const Progress = {
    loadPeriod(key, currentId) {
      try {
        const raw = JSON.parse(storage.get(key) || 'null');
        if (!raw || raw.id !== currentId || !Array.isArray(raw.bests)) {
          return { id: currentId, bests: MODES.map(() => 0) };
        }
        return {
          id: currentId,
          bests: MODES.map((_, i) => parseInt(raw.bests[i], 10) || 0),
        };
      } catch (e) {
        return { id: currentId, bests: MODES.map(() => 0) };
      }
    },
    savePeriod(key, data) {
      storage.set(key, JSON.stringify(data));
    },
    loadBadges() {
      try {
        const arr = JSON.parse(storage.get(BADGE_KEY) || '[]');
        return new Set((Array.isArray(arr) ? arr : []).map((n) => parseInt(n, 10)).filter((n) => Number.isFinite(n)));
      } catch (e) {
        return new Set();
      }
    },
    saveBadges(set) {
      storage.set(BADGE_KEY, JSON.stringify([...set].sort((a, b) => a - b)));
    },
    recordRun(modeIndex, score) {
      const daily = this.loadPeriod(DAILY_KEY, dayKey());
      const weekly = this.loadPeriod(WEEKLY_KEY, weekKey());
      let dailyBest = false;
      let weeklyBest = false;
      if (score > (daily.bests[modeIndex] || 0)) {
        daily.bests[modeIndex] = score;
        dailyBest = true;
        this.savePeriod(DAILY_KEY, daily);
      }
      if (score > (weekly.bests[modeIndex] || 0)) {
        weekly.bests[modeIndex] = score;
        weeklyBest = true;
        this.savePeriod(WEEKLY_KEY, weekly);
      }
      const badges = this.loadBadges();
      const unlocked = [];
      MILESTONES.forEach((m) => {
        if (score >= m.floor && !badges.has(m.floor)) {
          badges.add(m.floor);
          unlocked.push(m);
        }
      });
      if (unlocked.length) this.saveBadges(badges);
      return {
        daily: daily.bests[modeIndex] || 0,
        weekly: weekly.bests[modeIndex] || 0,
        dailyBest,
        weeklyBest,
        unlocked,
        badges,
      };
    },
  };

  // Page views counter (Firebase /stats/views). Counts once per browser tab session.
  let viewCount = null;
  const Views = {
    path() { return `${RANK_DB_URL}/stats/views.json`; },
    format(n) {
      try {
        return Number(n).toLocaleString(LANG === 'ko' ? 'ko-KR' : 'en-US');
      } catch (e) {
        return String(n);
      }
    },
    async read() {
      if (!RANK_DB_URL) return null;
      try {
        const res = await fetch(this.path());
        if (!res.ok) return null;
        const data = await res.json();
        return Number.isFinite(data) ? data : 0;
      } catch (e) { return null; }
    },
    async bump() {
      if (!RANK_DB_URL) return null;
      try {
        const res = await fetch(this.path(), {
          method: 'PUT',
          body: JSON.stringify({ '.sv': { increment: 1 } }),
        });
        if (!res.ok) return null;
        const data = await res.json();
        return Number.isFinite(data) ? data : null;
      } catch (e) { return null; }
    },
    async track() {
      if (!RANK_DB_URL) return;
      let counted = false;
      try { counted = sessionStorage.getItem(VIEW_SESSION_KEY) === '1'; } catch (e) { /* ignore */ }
      if (!counted) {
        const n = await this.bump();
        if (n != null) {
          viewCount = n;
          try { sessionStorage.setItem(VIEW_SESSION_KEY, '1'); } catch (e) { /* ignore */ }
          return;
        }
      }
      const n = await this.read();
      if (n != null) viewCount = n;
    },
  };

  function shade(hex, amount) {
    const n = parseInt(hex.slice(1), 16);
    let r = (n >> 16) & 255;
    let g = (n >> 8) & 255;
    let b = n & 255;
    const target = amount < 0 ? 0 : 255;
    const t = Math.abs(amount);
    r = Math.round(r + (target - r) * t);
    g = Math.round(g + (target - g) * t);
    b = Math.round(b + (target - b) * t);
    return `rgb(${r},${g},${b})`;
  }

  // Squircle path
  function squirclePath(c, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + r, y);
    c.lineTo(x + w - r, y);
    c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + h - r);
    c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    c.lineTo(x + r, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - r);
    c.lineTo(x, y + r);
    c.quadraticCurveTo(x, y, x + r, y);
    c.closePath();
  }

  function starPath(c, cx, cy, outer, inner, rot) {
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const rad = i % 2 ? inner : outer;
      const a = rot + (i * Math.PI) / 5 - Math.PI / 2;
      const x = cx + Math.cos(a) * rad;
      const y = cy + Math.sin(a) * rad;
      if (i === 0) c.moveTo(x, y);
      else c.lineTo(x, y);
    }
    c.closePath();
  }

  // ===================== AUDIO (Web Audio API) =====================
  const Sound = (() => {
    let ac = null;
    let master = null;
    let sfxBus = null;
    let musicBus = null;
    let noiseBuffer = null;
    let muted = storage.get(MUTE_KEY) === '1';

    let bgmOn = false;
    let stage = 0;
    let tempo = 1;
    let step = 0;
    let nextTime = 0;
    let timer = null;

    // 32-step (8th note) pattern, 0 is rest, numbers are MIDI notes
    const STAGES = [
      { // Field: Slow, peaceful Sine
        bpm: 84, leadWave: 'sine', bassWave: 'sine',
        leadGain: 0.13, bassGain: 0.12, leadLen: 1.8, filter: 0, drums: 0,
        lead: [72, 0, 76, 0, 79, 0, 76, 0, 81, 0, 79, 0, 76, 0, 74, 0, 72, 0, 74, 0, 76, 0, 79, 0, 76, 0, 74, 0, 72, 0, 0, 0],
        bass: [48, 0, 0, 0, 55, 0, 0, 0, 53, 0, 0, 0, 55, 0, 0, 0, 48, 0, 0, 0, 55, 0, 0, 0, 53, 0, 0, 0, 48, 0, 0, 0],
      },
      { // Sunset: Tempo up
        bpm: 120, leadWave: 'sine', bassWave: 'triangle',
        leadGain: 0.11, bassGain: 0.11, leadLen: 0.95, filter: 0, drums: 1,
        lead: [72, 76, 79, 76, 81, 79, 76, 74, 72, 74, 76, 79, 81, 84, 81, 79, 77, 81, 84, 81, 79, 76, 74, 76, 72, 74, 76, 79, 76, 74, 72, 0],
        bass: [48, 0, 48, 0, 55, 0, 55, 0, 53, 0, 53, 0, 55, 0, 55, 0, 53, 0, 53, 0, 55, 0, 55, 0, 48, 0, 48, 0, 55, 0, 48, 0],
      },
      { // Space: Fast, intense Sawtooth
        bpm: 156, leadWave: 'sawtooth', bassWave: 'sawtooth',
        leadGain: 0.055, bassGain: 0.07, leadLen: 0.75, filter: 1800, drums: 2,
        lead: [69, 72, 76, 72, 69, 72, 76, 79, 67, 71, 74, 71, 67, 71, 74, 77, 65, 69, 72, 69, 65, 69, 72, 76, 64, 68, 71, 68, 71, 74, 76, 80],
        bass: [45, 45, 45, 45, 45, 45, 45, 45, 43, 43, 43, 43, 43, 43, 43, 43, 41, 41, 41, 41, 41, 41, 41, 41, 40, 40, 40, 40, 40, 40, 40, 40],
      },
    ];

    function makeNoise() {
      const len = ac.sampleRate * 1.5;
      const buf = ac.createBuffer(1, len, ac.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      return buf;
    }

    function unlock() {
      try {
        if (!ac) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return;
          ac = new AC();
          const comp = ac.createDynamicsCompressor();
          comp.connect(ac.destination);
          master = ac.createGain();
          master.gain.value = muted ? 0 : 0.9;
          master.connect(comp);
          sfxBus = ac.createGain();
          sfxBus.gain.value = 0.9;
          sfxBus.connect(master);
          musicBus = ac.createGain();
          musicBus.gain.value = 0;
          musicBus.connect(master);
          noiseBuffer = makeNoise();
          // Silent playback to unlock audio on old iOS versions
          const silent = ac.createBufferSource();
          silent.buffer = ac.createBuffer(1, 1, 22050);
          silent.connect(ac.destination);
          silent.start(0);
        }
        if (ac.state !== 'running') ac.resume();
      } catch (e) { /* Audio not supported */ }
    }

    const ready = () => ac && ac.state === 'running' && !muted;
    const midiToFreq = (m) => 440 * Math.pow(2, (m - 69) / 12);

    function tone({ type = 'sine', f, f2, t, dur, gain, attack = 0.005, dest, filter }) {
      t = t === undefined ? ac.currentTime : t;
      const o = ac.createOscillator();
      o.type = type;
      o.frequency.setValueAtTime(f, t);
      if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
      const g = ac.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(gain, t + attack);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      let node = o;
      if (filter) {
        const lp = ac.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = filter;
        o.connect(lp);
        node = lp;
      }
      node.connect(g);
      g.connect(dest || sfxBus);
      o.start(t);
      o.stop(t + dur + 0.05);
    }

    function noise({ t, dur, gain, type = 'bandpass', f, f2, q = 1, dest }) {
      t = t === undefined ? ac.currentTime : t;
      const src = ac.createBufferSource();
      src.buffer = noiseBuffer;
      const filt = ac.createBiquadFilter();
      filt.type = type;
      filt.Q.value = q;
      filt.frequency.setValueAtTime(f, t);
      if (f2) filt.frequency.exponentialRampToValueAtTime(f2, t + dur);
      const g = ac.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(gain, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      src.connect(filt);
      filt.connect(g);
      g.connect(dest || sfxBus);
      src.start(t, Math.random() * 0.5);
      src.stop(t + dur + 0.05);
    }

    // Drop sound: Short 'swoosh'
    function drop() {
      if (!ready()) return;
      noise({ dur: 0.2, gain: 0.35, f: 3200, f2: 500, q: 1.4 });
      tone({ f: 900, f2: 320, dur: 0.14, gain: 0.04 });
    }

    // Land sound: Soft 'thump'
    function land() {
      if (!ready()) return;
      tone({ f: 280, f2: 110, dur: 0.13, gain: 0.38 });
      tone({ type: 'triangle', f: 560, f2: 280, dur: 0.07, gain: 0.07 });
    }

    // Animal voice synthesis: pts=[[time, freq]...], vib=vibrato width(Hz), am=amplitude modulation(0~1)
    function voice({
      type = 'sawtooth', t, pts, dur, gain, attack = 0.02,
      filter, filterType = 'lowpass', q = 1, vib = 0, vibRate = 6, am = 0, amRate = 20, dest,
    }) {
      t = t === undefined ? ac.currentTime : t;
      const o = ac.createOscillator();
      o.type = type;
      o.frequency.setValueAtTime(pts[0][1], t);
      for (let i = 1; i < pts.length; i++) o.frequency.exponentialRampToValueAtTime(pts[i][1], t + pts[i][0]);
      const nodes = [o];
      if (vib) {
        const lfo = ac.createOscillator();
        const depth = ac.createGain();
        lfo.frequency.value = vibRate;
        depth.gain.value = vib;
        lfo.connect(depth);
        depth.connect(o.frequency);
        nodes.push(lfo);
      }
      let node = o;
      if (filter) {
        const fl = ac.createBiquadFilter();
        fl.type = filterType;
        fl.frequency.value = filter;
        fl.Q.value = q;
        node.connect(fl);
        node = fl;
      }
      const g = ac.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(gain, t + attack);
      g.gain.setValueAtTime(gain, t + Math.max(attack, dur * 0.6));
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      node.connect(g);
      let out = g;
      if (am) {
        const amp = ac.createGain();
        amp.gain.value = 1 - am / 2;
        const lfo = ac.createOscillator();
        const depth = ac.createGain();
        lfo.frequency.value = amRate;
        depth.gain.value = am / 2;
        lfo.connect(depth);
        depth.connect(amp.gain);
        g.connect(amp);
        out = amp;
        nodes.push(lfo);
      }
      out.connect(dest || sfxBus);
      nodes.forEach((n) => {
        n.start(t);
        n.stop(t + dur + 0.05);
      });
    }

    // Different cry for each animal upon landing
    function animal(idx) {
      if (!ready()) return;
      const t = ac.currentTime + 0.02;
      switch (idx) {
        case 0: // Rat: Squeak
          for (const d of [0, 0.13]) voice({ type: 'sine', t: t + d, pts: [[0, 2300], [0.05, 3300], [0.1, 2600]], dur: 0.1, gain: 0.12, attack: 0.01 });
          break;
        case 1: // Ox: Moo
          voice({ t, pts: [[0, 150], [0.2, 135], [0.55, 105]], dur: 0.6, gain: 0.3, attack: 0.06, filter: 650, q: 3, vib: 3, vibRate: 5 });
          break;
        case 2: // Tiger: Roar
          voice({ t, pts: [[0, 140], [0.15, 120], [0.45, 80]], dur: 0.5, gain: 0.32, attack: 0.04, filter: 900, q: 2, am: 0.8, amRate: 32 });
          noise({ t, dur: 0.45, gain: 0.12, type: 'lowpass', f: 700, f2: 250, q: 1 });
          break;
        case 3: // Rabbit: Boing
          voice({ type: 'sine', t, pts: [[0, 320], [0.08, 980], [0.22, 700]], dur: 0.24, gain: 0.2, attack: 0.01, vib: 25, vibRate: 14 });
          break;
        case 4: // Dragon: Roar (Rawr)
          voice({ t, pts: [[0, 260], [0.12, 300], [0.5, 110]], dur: 0.55, gain: 0.22, attack: 0.03, filter: 1400, q: 2, vib: 18, vibRate: 9, am: 0.5, amRate: 24 });
          noise({ t, dur: 0.5, gain: 0.14, f: 1600, f2: 300, q: 1.5 });
          break;
        case 5: // Snake: Hiss
          noise({ t, dur: 0.45, gain: 0.22, type: 'highpass', f: 3500, f2: 6500, q: 0.8 });
          break;
        case 6: // Horse: Neigh
          voice({ t, pts: [[0, 700], [0.12, 1050], [0.5, 480]], dur: 0.55, gain: 0.16, attack: 0.02, filter: 1300, filterType: 'bandpass', q: 1.5, vib: 60, vibRate: 18 });
          break;
        case 7: // Sheep: Baa
          voice({ t, pts: [[0, 430], [0.45, 380]], dur: 0.5, gain: 0.22, attack: 0.03, filter: 950, filterType: 'bandpass', q: 2, am: 0.7, amRate: 9 });
          break;
        case 8: // Monkey: Ooh ooh aah aah
          [0, 0.09, 0.18].forEach((d, i) => voice({ type: 'triangle', t: t + d, pts: [[0, 650 + i * 80], [0.07, 1250 + i * 120]], dur: 0.08, gain: 0.16, attack: 0.01 }));
          break;
        case 9: // Rooster: Cock-a-doodle-doo
          voice({ t, pts: [[0, 600], [0.07, 620]], dur: 0.08, gain: 0.14, attack: 0.01, filter: 1500, filterType: 'bandpass', q: 1.5 });
          voice({ t: t + 0.1, pts: [[0, 900], [0.07, 950]], dur: 0.08, gain: 0.14, attack: 0.01, filter: 1500, filterType: 'bandpass', q: 1.5 });
          voice({ t: t + 0.2, pts: [[0, 1150], [0.12, 1250], [0.4, 800]], dur: 0.42, gain: 0.15, attack: 0.02, filter: 1600, filterType: 'bandpass', q: 1.5, vib: 30, vibRate: 11 });
          break;
        case 10: // Dog: Woof woof
          for (const d of [0, 0.17]) {
            voice({ type: 'square', t: t + d, pts: [[0, 480], [0.11, 260]], dur: 0.12, gain: 0.14, attack: 0.008, filter: 1600, q: 1 });
            noise({ t: t + d, dur: 0.06, gain: 0.08, f: 1200, q: 1 });
          }
          break;
        case 11: // Pig: Oink
          for (const d of [0, 0.19]) voice({ t: t + d, pts: [[0, 125], [0.13, 100]], dur: 0.14, gain: 0.3, attack: 0.01, filter: 600, q: 4, am: 0.9, amRate: 28 });
          break;
        default:
      }
    }

    // Cartoonish 'Aaaah!' scream on collapse (Two animal chorus)
    function scream() {
      if (!ready()) return;
      const t0 = ac.currentTime + 0.05;
      const screamVoice = (t, mul, gain) => {
        const dur = 1.6;
        const out = ac.createGain();
        out.gain.setValueAtTime(0.0001, t);
        out.gain.exponentialRampToValueAtTime(gain, t + 0.06);
        out.gain.setValueAtTime(gain, t + 1.0);
        out.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        out.connect(sfxBus);
        // 'Ah' vowel formants
        const formants = [[850, 4, 1], [1250, 5, 0.7], [2600, 6, 0.3]].map(([freq, q, level]) => {
          const f = ac.createBiquadFilter();
          f.type = 'bandpass';
          f.frequency.value = freq;
          f.Q.value = q;
          const lv = ac.createGain();
          lv.gain.value = level;
          f.connect(lv);
          lv.connect(out);
          return f;
        });
        const lfo = ac.createOscillator();
        const depth = ac.createGain();
        lfo.frequency.setValueAtTime(6, t);
        lfo.frequency.linearRampToValueAtTime(9, t + dur);
        depth.gain.setValueAtTime(12 * mul, t);
        depth.gain.linearRampToValueAtTime(45 * mul, t + dur);
        lfo.connect(depth);
        const oscs = [-8, 8].map((cents) => {
          const o = ac.createOscillator();
          o.type = 'sawtooth';
          o.detune.value = cents;
          o.frequency.setValueAtTime(520 * mul, t);
          o.frequency.exponentialRampToValueAtTime(720 * mul, t + 0.14);
          o.frequency.exponentialRampToValueAtTime(650 * mul, t + 0.55);
          o.frequency.exponentialRampToValueAtTime(190 * mul, t + dur);
          depth.connect(o.frequency);
          formants.forEach((f) => o.connect(f));
          return o;
        });
        [lfo, ...oscs].forEach((n) => {
          n.start(t);
          n.stop(t + dur + 0.05);
        });
      };
      screamVoice(t0, 1, 0.34);
      screamVoice(t0 + 0.12, 1.45, 0.18);
    }

    // Perfect sound: Clear, high 'ping' (pitch/layers rise with combo)
    function perfect(combo) {
      if (!ready()) return;
      const steps = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21];
      const tier = Math.min(combo - 1, steps.length - 1);
      const base = 1046.5 * Math.pow(2, steps[tier] / 12);
      const t = ac.currentTime;
      const gainBoost = combo >= 10 ? 1.25 : combo >= 5 ? 1.12 : combo >= 3 ? 1.05 : 1;
      tone({ f: base, t, dur: 0.55, gain: 0.24 * gainBoost });
      tone({ f: base * 2, t, dur: 0.3, gain: 0.06 * gainBoost });
      tone({ f: base * 1.5, t: t + 0.08, dur: 0.5, gain: 0.14 * gainBoost });
      tone({ f: 280, f2: 110, t, dur: 0.12, gain: 0.25 });
      if (combo >= 3) tone({ type: 'triangle', f: base * 3, t: t + 0.04, dur: 0.22, gain: 0.05 * gainBoost });
      if (combo >= 5) {
        tone({ f: base * 1.25, t: t + 0.14, dur: 0.35, gain: 0.1 });
        noise({ t: t + 0.02, dur: 0.12, gain: 0.08, type: 'highpass', f: 4000, f2: 7000, q: 0.8 });
      }
      if (combo >= 10) {
        tone({ f: base * 2.5, t: t + 0.18, dur: 0.4, gain: 0.08 });
        tone({ f: base / 2, t: t + 0.1, dur: 0.45, gain: 0.1 });
      }
    }

    // Crash sound: Low, muffled noise
    function crash() {
      if (!ready()) return;
      const t = ac.currentTime;
      noise({ t, dur: 1.4, gain: 0.5, type: 'lowpass', f: 900, f2: 120, q: 0.7 });
      tone({ type: 'sawtooth', f: 120, f2: 32, t, dur: 1.2, gain: 0.24, filter: 420 });
      for (let i = 0; i < 6; i++) {
        tone({ f: rand(120, 170), f2: 45, t: t + 0.1 + i * rand(0.12, 0.22), dur: 0.2, gain: 0.25 });
      }
    }

    // Menu select sound: Short 'pip'
    function click() {
      if (!ready()) return;
      tone({ type: 'triangle', f: 660, f2: 1320, dur: 0.12, gain: 0.18 });
    }

    // Stage entrance fanfare
    function fanfare() {
      if (!ready()) return;
      const t = ac.currentTime;
      [72, 76, 79, 84].forEach((m, i) => {
        tone({ type: 'triangle', f: midiToFreq(m), t: t + i * 0.09, dur: 0.35, gain: 0.14 });
      });
    }

    function scheduleNote(midi, t, dur, wave, gain, filter) {
      tone({ type: wave, f: midiToFreq(midi), t, dur, gain, attack: 0.012, dest: musicBus, filter: wave === 'sine' ? 0 : filter || 2400 });
    }

    function scheduler() {
      if (!ac || !bgmOn) return;
      if (nextTime < ac.currentTime - 0.2) nextTime = ac.currentTime + 0.05;
      while (nextTime < ac.currentTime + 0.12) {
        const st = STAGES[stage];
        const stepDur = 60 / (st.bpm * tempo) / 2;
        const i = step % 32;
        const lead = st.lead[i];
        const bass = st.bass[i];
        if (lead) scheduleNote(lead, nextTime, stepDur * st.leadLen, st.leadWave, st.leadGain, st.filter);
        if (bass) scheduleNote(bass, nextTime, stepDur * 1.7, st.bassWave, st.bassGain, 600);
        if (st.drums >= 1 && i % 2 === 1) {
          noise({ t: nextTime, dur: 0.04, gain: st.drums === 2 ? 0.07 : 0.04, type: 'highpass', f: 7000, dest: musicBus });
        }
        if (st.drums === 2 && i % 4 === 0) {
          tone({ f: 150, f2: 45, t: nextTime, dur: 0.16, gain: 0.3, dest: musicBus });
        }
        nextTime += stepDur;
        step++;
      }
    }

    function startBgm(s, tempoMul) {
      if (!ac) return;
      stage = s || 0;
      tempo = tempoMul || 1;
      step = 0;
      bgmOn = true;
      nextTime = ac.currentTime + 0.08;
      const g = musicBus.gain;
      g.cancelScheduledValues(ac.currentTime);
      g.setValueAtTime(g.value, ac.currentTime);
      g.linearRampToValueAtTime(1, ac.currentTime + 1);
      if (!timer) timer = setInterval(scheduler, 25);
    }

    function stopBgm() {
      if (!ac) return;
      bgmOn = false;
      const g = musicBus.gain;
      g.cancelScheduledValues(ac.currentTime);
      g.setValueAtTime(g.value, ac.currentTime);
      g.linearRampToValueAtTime(0, ac.currentTime + 0.5);
    }

    function setStage(s) {
      if (s !== stage) {
        stage = s;
        step = 0;
      }
    }

    function toggleMute() {
      muted = !muted;
      storage.set(MUTE_KEY, muted ? '1' : '0');
      if (ac) {
        master.gain.cancelScheduledValues(ac.currentTime);
        master.gain.setValueAtTime(muted ? 0 : 0.9, ac.currentTime);
      }
      return muted;
    }

    function suspend() {
      if (ac && ac.state === 'running') ac.suspend();
    }

    function resume() {
      if (ac && ac.state === 'suspended') ac.resume();
    }

    return {
      unlock, drop, land, perfect, crash, fanfare, click, animal, scream,
      startBgm, stopBgm, setStage, toggleMute, suspend, resume,
      get muted() { return muted; },
    };
  })();

  // ===================== CANVAS & LAYOUT =====================
  const canvas = document.getElementById('game');
  const ctx = canvas.getContext('2d');
  const safeProbe = document.getElementById('safe-probe');

  let W = 0;
  let H = 0;
  let DPR = 1;
  let S = 80;          // Block height(px), basic unit of length for the whole game
  let BW = 140;        // Block width(px)
  let groundY = 0;     // Ground surface (world y)
  let baseTopY = 0;    // Pedestal top (world y)
  let safeTop = 0;
  let safeBottom = 0;

  let sprites = [];
  let scaredSprites = [];
  let gradField;
  let gradDay;
  let gradSunset;
  let gradSpace;
  let gradDeep;
  let gradAurora;
  let gradNebula;
  let gradAbyss;
  let gradGround;

  let clouds = [];
  let stars = [];
  let hills = [];
  let tufts = [];
  let flowers = [];
  let crowd = [];

  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);
    canvas.style.width = `${W}px`;
    canvas.style.height = `${H}px`;

    S = Math.round(Math.min(W * 0.19, H * 0.095, 96));
    BW = Math.round(S * BLOCK_RATIO);
    groundY = H * 0.82;
    baseTopY = groundY - S * 0.35;
    const probeStyle = getComputedStyle(safeProbe);
    safeTop = parseFloat(probeStyle.paddingTop) || 0;
    safeBottom = parseFloat(probeStyle.paddingBottom) || 0;

    buildSprites();
    buildGradients();
    buildScenery();
  }

  // Block sprite: horizontally long rounded rectangle body + ears, horns, tail slightly protruding
  function buildSprites() {
    const padTop = Math.ceil(S * 0.66);
    const padSide = Math.ceil(S * 0.4);
    const padBottom = Math.ceil(S * 0.08);
    const w = BW + padSide * 2;
    const h = S + padTop + padBottom;
    const make = (i, scared) => {
      const c = document.createElement('canvas');
      c.width = Math.ceil(w * DPR);
      c.height = Math.ceil(h * DPR);
      const g = c.getContext('2d');
      g.scale(DPR, DPR);
      g.lineJoin = 'round';
      g.lineCap = 'round';
      drawCharacter(g, i, padSide, padTop, BW, S, scared);
      return { c, w, h, ox: padSide + BW / 2, oy: padTop + S };
    };
    sprites = COLORS.map((_, i) => make(i, false));
    scaredSprites = COLORS.map((_, i) => make(i, true));
  }

  // if scared=true: '><' eyes, open mouth, cold sweat face used when collapsing
  function drawCharacter(g, idx, x, y, w, h, scared) {
    const cx = x + w / 2;
    const col = COLORS[idx];
    const line = shade(col, -0.45);
    const lw = Math.max(1, h * 0.035);
    const INK = '#2E2228';

    const paint = (fill, stroke) => {
      g.fillStyle = fill;
      g.fill();
      if (stroke !== false) {
        g.lineWidth = lw;
        g.strokeStyle = stroke || line;
        g.stroke();
      }
    };
    const oval = (ex, ey, rx, ry, fill, rot = 0, stroke) => {
      g.beginPath();
      g.ellipse(ex, ey, rx, ry, rot, 0, TAU);
      paint(fill, stroke);
    };
    const poly = (pts, fill, stroke) => {
      g.beginPath();
      pts.forEach(([px, py], k) => (k ? g.lineTo(px, py) : g.moveTo(px, py)));
      g.closePath();
      paint(fill, stroke);
    };
    const strokePath = (build, color, width) => {
      g.beginPath();
      build();
      g.strokeStyle = color;
      g.lineWidth = width;
      g.stroke();
    };
    const bodyPath = () => squirclePath(g, x, y, w, h * 0.92, h * 0.36);
    const clipBody = (fn) => {
      g.save();
      bodyPath();
      g.clip();
      fn();
      g.restore();
    };
    const body = () => {
      squirclePath(g, x, y + h * 0.06, w, h * 0.94, h * 0.36);
      paint(shade(col, -0.2));
      bodyPath();
      paint(col);
      g.globalAlpha = 0.45;
      squirclePath(g, x + h * 0.32, y + h * 0.07, w * 0.28, h * 0.08, h * 0.04);
      paint('#FFFFFF', false);
      g.globalAlpha = 1;
    };
    const eyes = (ey, dx, r = h * 0.085) => {
      for (const s of [-1, 1]) {
        if (scared) {
          const ex = cx + s * dx;
          strokePath(() => {
            g.moveTo(ex + s * r * 0.8, ey - r * 0.9);
            g.lineTo(ex - s * r * 0.7, ey);
            g.lineTo(ex + s * r * 0.8, ey + r * 0.9);
          }, INK, lw * 1.5);
        } else {
          oval(cx + s * dx, ey, r * 0.82, r, INK, 0, false);
          oval(cx + s * dx - r * 0.25, ey - r * 0.38, r * 0.32, r * 0.32, '#FFFFFF', 0, false);
        }
      }
    };
    const blush = (by, dx, color = 'rgba(255,110,140,0.4)') => {
      for (const s of [-1, 1]) oval(cx + s * dx, by, h * 0.1, h * 0.055, color, 0, false);
    };
    // 'ω' shaped mouth
    const mouth = (my, size = h * 0.065) => {
      if (scared) {
        oval(cx, my + size * 0.5, size * 0.75, size * 0.9, '#5A2A35', 0, false);
        oval(cx, my + size * 1.0, size * 0.45, size * 0.3, '#FF8FA3', 0, false);
        return;
      }
      const r = size / 2;
      const a0 = 0.1 * Math.PI;
      const a1 = 0.9 * Math.PI;
      strokePath(() => {
        g.arc(cx - r, my, r, a0, a1);
        g.moveTo(cx + r + r * Math.cos(a0), my + r * Math.sin(a0));
        g.arc(cx + r, my, r, a0, a1);
      }, '#4A3530', lw);
    };

    switch (idx) {
      case 0: { // Rat: Large round ears, front teeth, whiskers, pink tail
        for (const s of [-1, 1]) {
          oval(cx + s * h * 0.52, y + h * 0.04, h * 0.27, h * 0.26, col);
          oval(cx + s * h * 0.52, y + h * 0.06, h * 0.16, h * 0.15, '#F7B6C8', 0, false);
        }
        strokePath(() => {
          g.moveTo(x + w - h * 0.08, y + h * 0.66);
          g.quadraticCurveTo(x + w + h * 0.32, y + h * 0.72, x + w + h * 0.24, y + h * 0.34);
        }, '#E79AB0', h * 0.055);
        body();
        eyes(y + h * 0.4, h * 0.28);
        blush(y + h * 0.56, h * 0.52);
        g.beginPath();
        g.rect(cx - h * 0.06, y + h * 0.6, h * 0.12, h * 0.1);
        paint('#FFFFFF', '#9C8F9F');
        strokePath(() => {
          g.moveTo(cx, y + h * 0.6);
          g.lineTo(cx, y + h * 0.7);
        }, '#9C8F9F', lw * 0.8);
        oval(cx, y + h * 0.54, h * 0.075, h * 0.055, '#F48FB1', 0, false);
        strokePath(() => {
          for (const s of [-1, 1]) {
            g.moveTo(cx + s * h * 0.17, y + h * 0.53);
            g.lineTo(cx + s * h * 0.52, y + h * 0.46);
            g.moveTo(cx + s * h * 0.17, y + h * 0.59);
            g.lineTo(cx + s * h * 0.52, y + h * 0.64);
          }
        }, '#7D7393', lw * 0.8);
        break;
      }
      case 1: { // Ox: Horns, spots, pink nose, nose ring
        for (const s of [-1, 1]) {
          g.beginPath();
          g.moveTo(cx + s * h * 0.36, y + h * 0.12);
          g.quadraticCurveTo(cx + s * h * 0.8, y + h * 0.08, cx + s * h * 0.76, y - h * 0.32);
          g.quadraticCurveTo(cx + s * h * 0.62, y - h * 0.02, cx + s * h * 0.2, y + h * 0.04);
          g.closePath();
          paint('#F5DFA8');
          oval(cx + s * (w / 2 + h * 0.02), y + h * 0.3, h * 0.18, h * 0.09, '#E9D6C3', s * 0.3);
        }
        body();
        clipBody(() => {
          oval(x + h * 0.12, y + h * 0.12, h * 0.34, h * 0.26, '#7A5238', 0.3, false);
          oval(x + w - h * 0.12, y + h * 0.8, h * 0.32, h * 0.22, '#7A5238', 0, false);
          oval(cx + h * 0.45, y + h * 0.02, h * 0.15, h * 0.1, '#7A5238', 0, false);
        });
        eyes(y + h * 0.36, h * 0.3);
        blush(y + h * 0.5, h * 0.56);
        oval(cx, y + h * 0.66, h * 0.38, h * 0.19, '#F8BBB0');
        for (const s of [-1, 1]) oval(cx + s * h * 0.13, y + h * 0.66, h * 0.045, h * 0.06, '#9C4F4A', 0, false);
        strokePath(() => g.arc(cx, y + h * 0.79, h * 0.08, 0.15 * Math.PI, 0.85 * Math.PI), '#F2B83A', lw * 1.6);
        break;
      }
      case 2: { // Tiger: Stripes, 王 on forehead, white snout
        for (const s of [-1, 1]) {
          oval(cx + s * h * 0.5, y + h * 0.05, h * 0.21, h * 0.2, col);
          oval(cx + s * h * 0.5, y + h * 0.07, h * 0.11, h * 0.1, '#FFF1DC', 0, false);
        }
        body();
        clipBody(() => {
          g.fillStyle = '#5C3A1E';
          for (const s of [-1, 1]) {
            const ex = s < 0 ? x : x + w;
            for (const yy of [0.3, 0.56]) {
              g.beginPath();
              g.moveTo(ex, y + h * (yy - 0.08));
              g.lineTo(ex - s * h * 0.36, y + h * yy);
              g.lineTo(ex, y + h * (yy + 0.08));
              g.fill();
            }
            const tx = cx + s * h * 0.62;
            g.beginPath();
            g.moveTo(tx - h * 0.07, y);
            g.lineTo(tx, y + h * 0.22);
            g.lineTo(tx + h * 0.07, y);
            g.fill();
          }
        });
        strokePath(() => {
          for (const yy of [0.1, 0.17, 0.24]) {
            g.moveTo(cx - h * 0.1, y + h * yy);
            g.lineTo(cx + h * 0.1, y + h * yy);
          }
          g.moveTo(cx, y + h * 0.1);
          g.lineTo(cx, y + h * 0.24);
        }, '#5C3A1E', lw * 1.3);
        eyes(y + h * 0.42, h * 0.3);
        blush(y + h * 0.6, h * 0.56);
        for (const s of [-1, 1]) oval(cx + s * h * 0.11, y + h * 0.67, h * 0.15, h * 0.11, '#FFF7EC', 0, false);
        poly([[cx - h * 0.07, y + h * 0.55], [cx + h * 0.07, y + h * 0.55], [cx, y + h * 0.63]], '#E8606E', false);
        for (const s of [-1, 1]) {
          for (const [dx, dy] of [[0.1, 0.66], [0.16, 0.7], [0.1, 0.73]]) oval(cx + s * h * dx, y + h * dy, h * 0.012, h * 0.012, '#8A6A50', 0, false);
        }
        break;
      }
      case 3: { // Rabbit: Long ears (one folded), front teeth
        oval(cx - h * 0.26, y - h * 0.2, h * 0.13, h * 0.38, col, -0.15);
        oval(cx - h * 0.26, y - h * 0.18, h * 0.065, h * 0.28, '#FFB3C7', -0.15, false);
        oval(cx + h * 0.32, y - h * 0.12, h * 0.13, h * 0.34, col, 0.45);
        oval(cx + h * 0.32, y - h * 0.1, h * 0.065, h * 0.25, '#FFB3C7', 0.45, false);
        body();
        eyes(y + h * 0.4, h * 0.28);
        blush(y + h * 0.56, h * 0.5, 'rgba(255,110,150,0.55)');
        strokePath(() => {
          g.moveTo(cx, y + h * 0.56);
          g.lineTo(cx, y + h * 0.62);
        }, '#4A3530', lw);
        mouth(y + h * 0.62);
        g.beginPath();
        g.rect(cx - h * 0.045, y + h * 0.65, h * 0.09, h * 0.075);
        paint('#FFFFFF', '#B9A4AC');
        oval(cx, y + h * 0.54, h * 0.065, h * 0.045, '#FF8FB0', 0, false);
        break;
      }
      case 4: { // Dragon: Deer horns, head fins, long whiskers
        strokePath(() => {
          for (const s of [-1, 1]) {
            g.moveTo(cx + s * h * 0.3, y + h * 0.08);
            g.lineTo(cx + s * h * 0.44, y - h * 0.34);
            g.moveTo(cx + s * h * 0.38, y - h * 0.16);
            g.lineTo(cx + s * h * 0.6, y - h * 0.26);
          }
        }, '#C98A2B', h * 0.12);
        strokePath(() => {
          for (const s of [-1, 1]) {
            g.moveTo(cx + s * h * 0.3, y + h * 0.08);
            g.lineTo(cx + s * h * 0.44, y - h * 0.34);
            g.moveTo(cx + s * h * 0.38, y - h * 0.16);
            g.lineTo(cx + s * h * 0.6, y - h * 0.26);
          }
        }, '#FFD66B', h * 0.07);
        poly([[cx - h * 0.13, y + h * 0.05], [cx - h * 0.065, y - h * 0.15], [cx, y + h * 0.05]], '#FF9F6B');
        poly([[cx, y + h * 0.05], [cx + h * 0.065, y - h * 0.15], [cx + h * 0.13, y + h * 0.05]], '#FF9F6B');
        body();
        clipBody(() => {
          oval(cx, y + h * 0.74, h * 0.44, h * 0.24, '#DDF8C6', 0, false);
          for (const s of [-1, 1]) {
            for (const [dx, dy] of [[0.68, 0.3], [0.78, 0.5], [0.66, 0.6]]) {
              strokePath(() => g.arc(cx + s * h * dx, y + h * dy, h * 0.06, 0.1 * Math.PI, 0.9 * Math.PI), shade(col, -0.25), lw);
            }
          }
        });
        eyes(y + h * 0.38, h * 0.3, h * 0.095);
        blush(y + h * 0.55, h * 0.55);
        for (const s of [-1, 1]) oval(cx + s * h * 0.09, y + h * 0.64, h * 0.035, h * 0.025, '#3D6B4F', 0, false);
        mouth(y + h * 0.72);
        strokePath(() => {
          for (const s of [-1, 1]) {
            g.moveTo(cx + s * h * 0.24, y + h * 0.64);
            g.quadraticCurveTo(cx + s * h * 0.75, y + h * 0.88, cx + s * (w / 2 + h * 0.24), y + h * 0.48);
          }
        }, '#F2B83A', h * 0.04);
        break;
      }
      case 5: { // Snake: Curled tail, diamond patterns, forked tongue
        const tail = () => {
          g.moveTo(x + w - h * 0.5, y + h * 0.1);
          g.quadraticCurveTo(x + w - h * 0.02, y - h * 0.06, x + w - h * 0.14, y - h * 0.34);
          g.quadraticCurveTo(x + w - h * 0.2, y - h * 0.44, x + w - h * 0.3, y - h * 0.36);
        };
        strokePath(tail, line, h * 0.17);
        strokePath(tail, col, h * 0.11);
        body();
        clipBody(() => {
          for (let k = -2; k <= 2; k++) {
            const dx = cx + k * h * 0.4;
            const dy = y + h * 0.06;
            poly([[dx, dy - h * 0.1], [dx + h * 0.1, dy], [dx, dy + h * 0.1], [dx - h * 0.1, dy]], '#8CC455', false);
          }
          oval(cx, y + h * 0.98, w * 0.5, h * 0.22, '#EAF8C4', 0, false);
        });
        eyes(y + h * 0.4, h * 0.3, h * 0.1);
        blush(y + h * 0.58, h * 0.56);
        mouth(y + h * 0.58);
        strokePath(() => {
          g.moveTo(cx, y + h * 0.63);
          g.lineTo(cx, y + h * 0.76);
          g.lineTo(cx - h * 0.05, y + h * 0.84);
          g.moveTo(cx, y + h * 0.76);
          g.lineTo(cx + h * 0.05, y + h * 0.84);
        }, '#E8445A', lw * 1.4);
        break;
      }
      case 6: { // Horse: Mane, pointy ears, long snout
        for (const s of [-1, 1]) {
          poly([[cx + s * h * 0.64, y + h * 0.12], [cx + s * h * 0.58, y - h * 0.27], [cx + s * h * 0.38, y + h * 0.06]], col);
          poly([[cx + s * h * 0.58, y + h * 0.08], [cx + s * h * 0.56, y - h * 0.15], [cx + s * h * 0.45, y + h * 0.05]], shade(col, -0.25), false);
        }
        for (let k = 0; k < 6; k++) oval(cx - h * 0.5 + k * h * 0.2, y + h * 0.01, h * 0.13, h * 0.12, '#5E3B24', 0, false);
        body();
        oval(cx - h * 0.1, y + h * 0.06, h * 0.13, h * 0.11, '#5E3B24', 0, false);
        oval(cx + h * 0.08, y + h * 0.09, h * 0.14, h * 0.12, '#5E3B24', 0, false);
        eyes(y + h * 0.36, h * 0.32);
        oval(cx, y + h * 0.67, h * 0.42, h * 0.21, '#F3D3AE');
        for (const s of [-1, 1]) oval(cx + s * h * 0.15, y + h * 0.63, h * 0.04, h * 0.055, '#6B4430', 0, false);
        mouth(y + h * 0.74);
        blush(y + h * 0.5, h * 0.58);
        break;
      }
      case 7: { // Sheep: Fluffy wool, curled horns
        body();
        for (let k = 0; k <= 6; k++) {
          oval(x + h * 0.2 + (k * (w - h * 0.4)) / 6, y + h * 0.06, h * 0.13, h * 0.12, col, 0, '#E2DCCB');
        }
        for (const s of [-1, 1]) {
          const hx = s < 0 ? x + h * 0.06 : x + w - h * 0.06;
          oval(hx, y + h * 0.46, h * 0.19, h * 0.19, '#C99A6B');
          strokePath(() => g.arc(hx, y + h * 0.46, h * 0.09, 0, 1.5 * Math.PI), shade('#C99A6B', -0.4), lw);
          oval(cx + s * h * 0.46, y + h * 0.5, h * 0.12, h * 0.06, '#F2D2B6', s * 0.4);
        }
        oval(cx, y + h * 0.57, h * 0.4, h * 0.3, '#F2D2B6');
        for (const dx of [-0.13, 0, 0.13]) oval(cx + h * dx, y + h * 0.3, h * 0.1, h * 0.09, col, 0, '#E2DCCB');
        eyes(y + h * 0.54, h * 0.17, h * 0.07);
        blush(y + h * 0.66, h * 0.27);
        oval(cx, y + h * 0.66, h * 0.05, h * 0.03, '#8A5A4A', 0, false);
        mouth(y + h * 0.7, h * 0.05);
        break;
      }
      case 8: { // Monkey: Large side ears, heart-shaped face
        for (const s of [-1, 1]) {
          const ex = s < 0 ? x : x + w;
          oval(ex, y + h * 0.45, h * 0.21, h * 0.21, col);
          oval(ex, y + h * 0.45, h * 0.12, h * 0.12, '#F6CBA2', 0, false);
        }
        body();
        poly([[cx - h * 0.12, y + h * 0.04], [cx - h * 0.05, y - h * 0.12], [cx, y + h * 0.04]], shade(col, -0.2), false);
        poly([[cx, y + h * 0.04], [cx + h * 0.07, y - h * 0.14], [cx + h * 0.12, y + h * 0.04]], shade(col, -0.2), false);
        oval(cx - h * 0.17, y + h * 0.42, h * 0.2, h * 0.2, '#F6CBA2', 0, false);
        oval(cx + h * 0.17, y + h * 0.42, h * 0.2, h * 0.2, '#F6CBA2', 0, false);
        oval(cx, y + h * 0.64, h * 0.36, h * 0.22, '#F6CBA2', 0, false);
        eyes(y + h * 0.42, h * 0.17, h * 0.075);
        for (const s of [-1, 1]) oval(cx + s * h * 0.04, y + h * 0.58, h * 0.018, h * 0.018, '#6B4430', 0, false);
        if (scared) mouth(y + h * 0.64, h * 0.09);
        else strokePath(() => g.arc(cx, y + h * 0.63, h * 0.12, 0.15 * Math.PI, 0.85 * Math.PI), '#6B4430', lw);
        blush(y + h * 0.6, h * 0.3);
        break;
      }
      case 9: { // Rooster: Red comb, yellow beak, wattle, wings
        oval(cx - h * 0.16, y - h * 0.03, h * 0.11, h * 0.11, '#FF5A5A');
        oval(cx + h * 0.16, y - h * 0.03, h * 0.11, h * 0.11, '#FF5A5A');
        oval(cx, y - h * 0.08, h * 0.14, h * 0.14, '#FF5A5A');
        body();
        for (const s of [-1, 1]) {
          oval(s < 0 ? x + h * 0.2 : x + w - h * 0.2, y + h * 0.58, h * 0.2, h * 0.27, '#F3E1BC', s * 0.35, shade('#F3E1BC', -0.3));
        }
        eyes(y + h * 0.36, h * 0.27);
        blush(y + h * 0.52, h * 0.5);
        oval(cx, y + h * 0.75, h * 0.06, h * 0.1, '#FF5A5A', 0, false);
        poly([[cx, y + h * 0.42], [cx + h * 0.12, y + h * 0.53], [cx, y + h * 0.65], [cx - h * 0.12, y + h * 0.53]], '#FFB52E', '#C77A12');
        strokePath(() => {
          g.moveTo(cx - h * 0.12, y + h * 0.53);
          g.lineTo(cx + h * 0.12, y + h * 0.53);
        }, '#C77A12', lw * 0.8);
        break;
      }
      case 10: { // Dog: Droopy ears, one eye patch, tongue out
        body();
        clipBody(() => oval(cx + h * 0.3, y + h * 0.38, h * 0.18, h * 0.16, '#B87A4B', 0, false));
        for (const s of [-1, 1]) {
          oval(s < 0 ? x + h * 0.08 : x + w - h * 0.08, y + h * 0.4, h * 0.16, h * 0.32, '#8B5A3C', -s * 0.3, shade('#8B5A3C', -0.3));
        }
        eyes(y + h * 0.38, h * 0.3);
        blush(y + h * 0.55, h * 0.52);
        oval(cx, y + h * 0.66, h * 0.33, h * 0.19, '#FFF6EA', 0, false);
        g.beginPath();
        g.ellipse(cx, y + h * 0.7, h * 0.065, h * 0.11, 0, 0, Math.PI);
        paint('#FF7C93', '#D9506C');
        oval(cx, y + h * 0.57, h * 0.1, h * 0.065, INK, 0, false);
        oval(cx - h * 0.03, y + h * 0.55, h * 0.025, h * 0.018, '#FFFFFF', 0, false);
        mouth(y + h * 0.66, h * 0.08);
        break;
      }
      case 11: { // Pig: Folded triangle ears, large nose
        for (const s of [-1, 1]) {
          poly([[cx + s * h * 0.64, y + h * 0.12], [cx + s * h * 0.62, y - h * 0.22], [cx + s * h * 0.32, y + h * 0.04]], col);
          poly([[cx + s * h * 0.58, y + h * 0.07], [cx + s * h * 0.58, y - h * 0.1], [cx + s * h * 0.42, y + h * 0.04]], '#FF97B0', false);
        }
        body();
        eyes(y + h * 0.36, h * 0.33);
        blush(y + h * 0.58, h * 0.6);
        oval(cx, y + h * 0.6, h * 0.25, h * 0.17, '#FF9EB5', 0, shade('#FF9EB5', -0.3));
        for (const s of [-1, 1]) oval(cx + s * h * 0.08, y + h * 0.6, h * 0.04, h * 0.07, '#C24D6C', 0, false);
        break;
      }
      default:
        body();
    }

    if (scared) {
      // Cold sweat drop
      const sx = x + w - h * 0.42;
      const sy = y + h * 0.1;
      g.beginPath();
      g.moveTo(sx, sy - h * 0.13);
      g.quadraticCurveTo(sx + h * 0.09, sy + h * 0.02, sx, sy + h * 0.06);
      g.quadraticCurveTo(sx - h * 0.09, sy + h * 0.02, sx, sy - h * 0.13);
      paint('#8FD3FF', '#3E8FD1');
    }
  }

  function buildGradients() {
    gradField = ctx.createLinearGradient(0, 0, 0, H);
    gradField.addColorStop(0, '#4FB6FF');
    gradField.addColorStop(0.65, '#9EDBFF');
    gradField.addColorStop(1, '#D8F3FF');

    gradDay = ctx.createLinearGradient(0, 0, 0, H);
    gradDay.addColorStop(0, '#2F9FFF');
    gradDay.addColorStop(0.55, '#7EC8FF');
    gradDay.addColorStop(1, '#C8EBFF');

    gradSunset = ctx.createLinearGradient(0, 0, 0, H);
    gradSunset.addColorStop(0, '#3A1D6E');
    gradSunset.addColorStop(0.45, '#C24A7A');
    gradSunset.addColorStop(0.75, '#FF8457');
    gradSunset.addColorStop(1, '#FFC27A');

    gradSpace = ctx.createLinearGradient(0, 0, 0, H);
    gradSpace.addColorStop(0, '#02021A');
    gradSpace.addColorStop(0.6, '#0A1040');
    gradSpace.addColorStop(1, '#141A5C');

    gradDeep = ctx.createLinearGradient(0, 0, 0, H);
    gradDeep.addColorStop(0, '#050018');
    gradDeep.addColorStop(0.55, '#1A0B3F');
    gradDeep.addColorStop(1, '#2A1460');

    gradAurora = ctx.createLinearGradient(0, 0, 0, H);
    gradAurora.addColorStop(0, '#041428');
    gradAurora.addColorStop(0.4, '#0B3B4A');
    gradAurora.addColorStop(0.7, '#1F5B3A');
    gradAurora.addColorStop(1, '#3A1F6B');

    gradNebula = ctx.createLinearGradient(0, 0, 0, H);
    gradNebula.addColorStop(0, '#120018');
    gradNebula.addColorStop(0.45, '#4A1060');
    gradNebula.addColorStop(0.75, '#8A2058');
    gradNebula.addColorStop(1, '#2A1048');

    gradAbyss = ctx.createLinearGradient(0, 0, 0, H);
    gradAbyss.addColorStop(0, '#000008');
    gradAbyss.addColorStop(0.65, '#070714');
    gradAbyss.addColorStop(1, '#101028');

    gradGround = ctx.createLinearGradient(0, groundY, 0, groundY + H * 0.5);
    gradGround.addColorStop(0, '#86DB62');
    gradGround.addColorStop(1, '#3F9631');
  }

  function buildScenery() {
    clouds = [];
    for (let i = 0; i < 9; i++) {
      clouds.push({ x: Math.random(), y: Math.random(), s: rand(0.6, 1.4), v: rand(0.05, 0.18) });
    }
    stars = [];
    for (let i = 0; i < 150; i++) {
      stars.push({ x: Math.random(), y: Math.random(), r: rand(0.4, 1.8), tw: rand(1, 4), ph: rand(0, TAU) });
    }
    hills = [];
    for (let i = -6; i <= 6; i++) {
      hills.push({ dx: i * S * 1.6 + rand(-S * 0.4, S * 0.4), rx: rand(S * 1.2, S * 2.2), ry: rand(S * 0.5, S * 1.0) });
    }
    tufts = [];
    flowers = [];
    const spanX = W * 1.5;
    for (let i = 0; i < 70; i++) {
      tufts.push({ x: W / 2 + rand(-spanX, spanX), y: groundY + rand(S * 0.1, H * 0.17), s: rand(0.7, 1.3) });
    }
    const flowerColors = ['#FF7BAC', '#FFE066', '#FFFFFF', '#B28DFF', '#FF9F68'];
    for (let i = 0; i < 40; i++) {
      flowers.push({ x: W / 2 + rand(-spanX, spanX), y: groundY + rand(S * 0.2, H * 0.17), c: flowerColors[i % flowerColors.length], s: rand(0.7, 1.2) });
    }

    // 12 Zodiac animals gathered in the field (4 back row, 4 middle, 4 front)
    const prevHop = crowd.map((c) => ({ h: c.h, vh: c.vh }));
    crowd = [];
    const sideRoom = W / 2 - BW * PEDESTAL_HALF - S * 0.1;
    const backScale = clamp(sideRoom / (BW * 2.2), 0.3, 0.42);
    const start = BW * PEDESTAL_HALF + BW * backScale * 0.58;
    const step = BW * backScale * 1.08;
    for (let k = 0; k < 2; k++) {
      crowd.push({ dx: -(start + k * step), dy: S * 0.1, scale: backScale, a: k * 2 });
      crowd.push({ dx: start + k * step, dy: S * 0.1, scale: backScale, a: k * 2 + 1 });
    }
    const span = Math.min(W, BW * 5);
    for (let k = 0; k < 4; k++) {
      crowd.push({ dx: (span * (k + 0.5)) / 4 - span / 2, dy: S * 0.78, scale: 0.46, a: 4 + k, front: true });
    }
    for (let k = 0; k < 4; k++) {
      crowd.push({ dx: (span * (k + 1)) / 5 - span / 2, dy: S * 1.5, scale: 0.5, a: 8 + k, front: true });
    }
    crowd.forEach((c, i) => {
      c.h = prevHop[i] ? prevHop[i].h : 0;
      c.vh = prevHop[i] ? prevHop[i].vh : 0;
    });
  }

  // ===================== GAME STATE =====================
  let state = STATE.PROLOGUE;
  let time = 0;
  let typeT = 0;

  let blocks = [];       // { u: center x offset (block unit), a: animal index, squash }
  let mover = { u: 0, dir: 1, active: false, appear: 0 };
  let faller = null;     // { x, y, vy }
  let spawnTimer = 0;

  let lean = 0;          // Accumulated lean (signed)
  let wobble = 0;        // Wobble amplitude
  let sway = 0;          // Wobble value at the top of the tower for current frame
  let dangerShown = 0;
  let combo = 0;

  let camX = 0;
  let camY = 0;
  let shake = 0;
  let perfectFlash = 0;

  let altSunset = 0;     // Sunset/Space ratio based on altitude (for sun/planet display)
  let altSpace = 0;
  let altDay = 0;
  let altDusk = 0;
  let altDeep = 0;
  let altAurora = 0;
  let altNebula = 0;
  let altAbyss = 0;
  let twilight = 1;      // Evening sky ratio in menu screen
  let mixSunset = 0.65;  // Actual sky color mix
  let mixSpace = 0.4;

  let particles = [];
  let floaters = [];
  let hudFloaters = [];
  let shootingStars = [];
  let flyers = [];       // Birds, planes, skydivers, balloons, satellites, UFOs passing in the background
  let flyerTimer = 1;
  let reachedMilestones = new Set();
  let lastMilestone = null;
  let runProgress = null;
  let runStartedAt = 0;

  let bodies = [];       // Physical bodies upon collapse
  let goT = 0;
  let goCamStart = 0;
  let goCamXStart = 0;
  let goCamDur = 1;
  let panelT = 1.5;
  let finalScore = 0;
  let newBest = false;
  let resultShown = false;
  let resultSaved = false;
  let resultRecord = null;
  let resultMyRank = null;
  let uiBusy = false; // HTML 오버레이가 입력을 받을 때 캔버스 제스처 무시
  let rankModeId = 'easy';
  const bests = MODES.map((m) => parseInt(storage.get(m.bestKey), 10) || 0);
  let modeIdx = clamp(parseInt(storage.get(MODE_KEY), 10) || 0, 0, MODES.length - 1);
  let selectT = 0;
  const mode = () => MODES[modeIdx];
  const isMenu = () => state === STATE.PROLOGUE || state === STATE.SELECT;

  const els = {
    fab: $('rankOpenBtn'),
    result: $('resultOverlay'),
    resultTitle: $('resultTitle'),
    resultMode: $('resultMode'),
    resultScore: $('resultScore'),
    resultBest: $('resultBest'),
    resultDaily: $('resultDaily'),
    resultBadges: $('resultBadges'),
    shareCard: $('shareCard'),
    shareEmoji: $('shareEmoji'),
    shareFloor: $('shareFloor'),
    shareMode: $('shareMode'),
    shareLine: $('shareLine'),
    resultName: $('resultName'),
    resultMsg: $('resultMsg'),
    resultShare: $('resultShare'),
    resultSave: $('resultSave'),
    resultRank: $('resultRank'),
    resultRetry: $('resultRetry'),
    resultModeBtn: $('resultModeBtn'),
    rank: $('rankOverlay'),
    rankClose: $('rankClose'),
    rankModes: $('rankModes'),
    rankMine: $('rankMine'),
    rankBody: $('rankBody'),
    rankNote: $('rankNote'),
  };

  // ===================== DIFFICULTY =====================
  function moverSpeed(f) { // Block height/sec
    let growth;
    if (f <= 50) growth = f * 0.025;
    else if (f <= 120) growth = 1.25 + (f - 50) * 0.035;
    else growth = 3.7 + (f - 120) * 0.03;
    const m = mode();
    return Math.min(m.cap, m.speed * (2 + growth * m.ramp));
  }

  function sensitivity(f) {
    let v;
    if (f <= 50) v = 1 + f * 0.004;
    else if (f <= 120) v = 1.2 + ((f - 50) / 70) * 0.6;
    else v = Math.min(2.3, 1.9 + (f - 120) * 0.005);
    return v * mode().sens;
  }

  function stageOf(f) {
    return f <= 50 ? 0 : f <= 120 ? 1 : 2;
  }

  // Visual altitude bands (background flavor). BGM still uses stageOf().
  const MILESTONES = [
    { floor: 10, key: 'ms_10' },
    { floor: 25, key: 'ms_25' },
    { floor: 50, key: 'ms_50', big: true },
    { floor: 51, key: 'ms_51', big: true, zone: true },
    { floor: 75, key: 'ms_75' },
    { floor: 100, key: 'ms_100', big: true },
    { floor: 120, key: 'ms_120' },
    { floor: 121, key: 'ms_121', big: true, zone: true },
    { floor: 150, key: 'ms_150' },
    { floor: 175, key: 'ms_175' },
    { floor: 200, key: 'ms_200', big: true },
    { floor: 250, key: 'ms_250' },
    { floor: 300, key: 'ms_300', big: true },
    { floor: 350, key: 'ms_350', big: true, zone: true },
    { floor: 400, key: 'ms_400' },
    { floor: 500, key: 'ms_500', big: true },
    { floor: 750, key: 'ms_750', big: true, zone: true },
    { floor: 1000, key: 'ms_1000', big: true, zone: true },
  ];

  const danger = () => Math.abs(lean) + wobble * 0.5;

  // ===================== TOWER COORDINATES =====================
  function computeSway() {
    const n = blocks.length;
    if (n < 2) return 0;
    const grow = Math.min(1, (n - 1) / 6);
    return (lean * 0.55 + wobble * 0.5 * Math.sin(time * 2.4)) * grow;
  }

  // Blocks closer to the top bend and wobble more
  function blockVisual(i) {
    const n = blocks.length;
    const b = blocks[i];
    let off = 0;
    let rot = 0;
    if (n >= 2) {
      const L = Math.min(14, n - 1);
      const k = n - 1 - i;
      const r = Math.max(0, 1 - k / L);
      off = sway * S * r * r;
      rot = clamp(Math.atan((sway * 2 * r) / L), -0.35, 0.35);
    }
    return { x: W / 2 + b.u * S + off, y: baseTopY - S * (i + 0.5), rot };
  }

  const moverY = () => baseTopY - S * (blocks.length + 0.5) - S * HOVER_GAP;

  function moverBounds() {
    const half = Math.max(0.5, Math.min((W / 2 - BW * 0.55) / S, MAX_SWING_RANGE));
    const c = camX / S;
    return [c - half, c + half];
  }

  // ===================== GAME FLOW =====================
  function resetRun() {
    blocks = [];
    faller = null;
    bodies = [];
    lean = 0;
    wobble = 0;
    sway = 0;
    combo = 0;
    particles = [];
    floaters = [];
    hudFloaters = [];
    reachedMilestones = new Set();
    lastMilestone = null;
    perfectFlash = 0;
    altDay = altDusk = altDeep = altAurora = altNebula = altAbyss = 0;
    spawnTimer = 0;
    spawnMover();
  }

  function startGame(idx) {
    if (idx !== undefined) {
      modeIdx = idx;
      storage.set(MODE_KEY, String(idx));
    }
    hideOverlays();
    resetRun();
    runStartedAt = Date.now();
    state = STATE.PLAYING;
    Sound.startBgm(0, mode().tempo);
    updateFab();
  }

  function openSelect() {
    hideOverlays();
    state = STATE.SELECT;
    selectT = 0;
    blocks = [];
    bodies = [];
    faller = null;
    mover.active = false;
    Sound.stopBgm();
    updateFab();
  }

  function hideOverlays() {
    els.result.classList.add('hidden');
    els.result.setAttribute('aria-hidden', 'true');
    els.rank.classList.add('hidden');
    els.rank.setAttribute('aria-hidden', 'true');
    uiBusy = false;
    resultShown = false;
  }

  function updateFab() {
    // Ranking is opened from the difficulty select screen, so hide the corner FAB.
    els.fab.classList.add('hidden');
  }

  function spawnMover() {
    const [lo, hi] = moverBounds();
    mover.dir = Math.random() < 0.5 ? 1 : -1;
    mover.u = mover.dir > 0 ? lo : hi;
    mover.active = true;
    mover.appear = 0;
  }

  function stepMover(dt) {
    const [lo, hi] = moverBounds();
    mover.u += mover.dir * moverSpeed(blocks.length + 1) * dt;
    if (mover.u > hi) {
      mover.u = hi;
      mover.dir = -1;
    } else if (mover.u < lo) {
      mover.u = lo;
      mover.dir = 1;
    }
  }

  function drop() {
    if (!mover.active || faller) return;
    // Determine exact position at the moment of press even at high speeds between frames
    stepMover(clamp((performance.now() - last) / 1000, 0, 0.1));
    faller = { x: W / 2 + mover.u * S, y: moverY(), vy: S * 8 };
    mover.active = false;
    Sound.drop();
  }

  function land() {
    const n = blocks.length;
    const fx = faller.x;
    let dx;
    let half;
    if (n === 0) {
      dx = fx - W / 2;
      half = PEDESTAL_HALF * BW;
    } else {
      dx = fx - blockVisual(n - 1).x;
      half = SUPPORT_HALF * BW;
    }

    if (Math.abs(dx) > half) {
      startCollapse(Math.sign(dx) || 1, true);
      return;
    }

    // Calculate current moving speed in pixels per second
    const currentSpeedPx = moverSpeed(n + 1) * S;
    // Guarantee at least a ~33ms perfect window (approx. 2 frames at 60Hz)
    const minPerfectWindowPx = currentSpeedPx * 0.0165;
    const baseTolerance = PERFECT_TOL * BW * mode().perfect;
    const dynamicPerfectTol = Math.max(baseTolerance, minPerfectWindowPx);

    const perfect = Math.abs(dx) < dynamicPerfectTol;
    let u;
    if (n === 0) u = perfect ? 0 : dx / S;
    else u = perfect ? blocks[n - 1].u : blocks[n - 1].u + dx / S;

    const floor = n + 1;
    blocks.push({ u, a: n % 12, squash: 1 });
    const landX = W / 2 + u * S;
    const landY = faller.y;
    faller = null;
    Sound.animal(n % 12);

    const animalIdx = n % 12;
    if (perfect) {
      combo++;
      lean *= 0.45;
      wobble *= 0.35;
      Sound.perfect(combo);
      const fx = perfectFx(combo);
      const ap = animalPalette(animalIdx);
      fx.palette = (fx.palette || [COLORS[animalIdx], '#FFE45C', '#FFFFFF']).concat(ap).slice(0, 6);
      burst(landX, landY + S * 0.4, COLORS[animalIdx], fx);
      animalLandFx(animalIdx, landX, landY + S * 0.35, 1.15);
      floaters.push({
        text: fx.text,
        x: landX, y: landY - S * 0.9, vy: -S * fx.rise, life: fx.life, max: fx.life,
        size: Math.round(S * fx.size), color: fx.color, stroke: fx.stroke,
      });
      if (combo >= 3) {
        floaters.push({
          text: `x${combo}`,
          x: landX + S * 0.55, y: landY - S * 0.35, vy: -S * 0.45, life: 0.7, max: 0.7,
          size: Math.round(S * 0.28), color: '#FFFFFF', stroke: fx.stroke,
        });
      }
      perfectFlash = Math.max(perfectFlash, fx.flash);
      if (fx.shake) shake = Math.max(shake, S * fx.shake);
      cheer(fx.cheer);
    } else {
      combo = 0;
      if (n > 0) {
        const e = clamp(dx / half, -1, 1);
        const s = sensitivity(floor);
        lean = (lean + e * 0.24 * s) * 0.9;
        wobble = (wobble + Math.abs(e) * 0.22 * s) * 0.9;
      }
      Sound.land();
      animalLandFx(animalIdx, landX, landY + S * 0.35, 0.95);
      if (Math.abs(dx) < GOOD_TOL * BW * mode().perfect) {
        floaters.push({
          text: t('good'), x: landX, y: landY - S * 0.9, vy: -S * 0.6, life: 0.8, max: 0.8,
          size: Math.round(S * 0.32), color: '#FFFFFF', stroke: 'rgba(0,0,0,0.35)',
        });
      }
    }

    Sound.setStage(stageOf(floor));
    triggerMilestones(floor);

    if (danger() >= 1) {
      startCollapse(Math.sign(lean) || Math.sign(dx) || 1, false);
      return;
    }
    spawnTimer = 0.18;
  }

  function startCollapse(dir, missed) {
    state = STATE.GAMEOVER;
    goT = 0;
    finalScore = blocks.length;
    newBest = finalScore > bests[modeIdx];
    if (newBest) {
      bests[modeIdx] = finalScore;
      storage.set(mode().bestKey, String(finalScore));
    }

    const n = blocks.length;
    const spread = Math.min(0.9, n * 0.03);
    bodies = [];
    for (let i = 0; i < n; i++) {
      const v = blockVisual(i);
      const h = n > 1 ? i / (n - 1) : 0;
      const side = Math.random() < 0.8 ? dir : -dir;
      bodies.push({
        x: v.x, y: v.y, rot: v.rot, a: blocks[i].a,
        vx: side * S * (1.8 + h * 2.6 + Math.random() * 1.4),
        vy: -S * rand(1.5, 4.5),
        vr: side * rand(1.5, 4.5),
        delay: n > 1 ? (1 - h) * spread : 0,
        rest: false,
      });
    }
    if (missed && faller) {
      bodies.push({
        x: faller.x, y: faller.y, rot: 0, a: n % 12,
        vx: dir * S * 1.5, vy: faller.vy * 0.3, vr: dir * 5, delay: 0, rest: false,
      });
    }
    faller = null;
    mover.active = false;
    spawnTimer = 0;

    goCamStart = camY;
    goCamXStart = camX;
    goCamDur = clamp(Math.sqrt((2 * Math.max(0, -camY)) / (S * 30)) + 0.4, 0.9, 3.5);
    panelT = Math.min(goCamDur + 0.2, 2.2);
    shake = S * 0.25;

    Sound.stopBgm();
    Sound.crash();
    Sound.scream();
    cheer(1);
    resultShown = false;
    resultSaved = false;
    resultMyRank = null;
    resultRecord = {
      name: '',
      score: finalScore,
      mode: mode().id,
      ts: Date.now(),
      startedAt: runStartedAt,
    };
    runProgress = Progress.recordRun(modeIdx, finalScore);
    if (runProgress.unlocked.length) {
      const newest = runProgress.unlocked[runProgress.unlocked.length - 1];
      pushHudFloater({
        text: `${t('newBadge')} ${t(newest.key)}`,
        life: 2.0,
        size: Math.round(clamp(W * 0.045, 14, 20)),
        color: '#FFE08A',
        stroke: '#8A4A00',
        y: safeTop + H * 0.22,
      });
    }
    updateFab();
  }

  // ===================== EFFECTS =====================
  function perfectFx(combo) {
    if (combo >= 10) {
      return {
        text: t('perfectUltra', { n: combo }),
        color: '#FF9BFF', stroke: '#7A1FA2', size: 0.58, rise: 1.15, life: 1.45,
        count: 56, rings: 3, flash: 0.55, shake: 0.08, cheer: 1,
        palette: ['#FF9BFF', '#FFE45C', '#FFFFFF', '#8FE3FF', '#FF6BD6'],
      };
    }
    if (combo >= 5) {
      return {
        text: t('perfectMega', { n: combo }),
        color: '#FFCF5A', stroke: '#C0560A', size: 0.5, rise: 1.0, life: 1.3,
        count: 42, rings: 2, flash: 0.38, shake: 0.05, cheer: 0.85,
        palette: ['#FFCF5A', '#FFFFFF', '#FF9EC7', '#8FE3FF', '#FFE45C'],
      };
    }
    if (combo >= 3) {
      return {
        text: t('perfectNice', { n: combo }),
        color: '#FFE45C', stroke: '#C0560A', size: 0.46, rise: 0.9, life: 1.2,
        count: 34, rings: 2, flash: 0.22, shake: 0.03, cheer: 0.75,
        palette: null,
      };
    }
    return {
      text: combo > 1 ? t('perfectCombo', { n: combo }) : t('perfect'),
      color: '#FFE45C', stroke: '#C0560A', size: 0.42, rise: 0.8, life: 1.1,
      count: 28, rings: 1, flash: 0.12, shake: 0, cheer: 0.6,
      palette: null,
    };
  }

  function burst(x, y, color, opts = {}) {
    const count = opts.count || 28;
    const rings = opts.rings || 1;
    const palette = opts.palette || [color, '#FFE45C', '#FFFFFF', '#FF9EC7', '#8FE3FF'];
    const shape = opts.shape || null;
    const lift = opts.lift != null ? opts.lift : 2;
    const spread = opts.spread || 1;
    for (let i = 0; i < count; i++) {
      const a = rand(0, TAU);
      const sp = rand(S * 1.5, S * (4.2 + Math.min(3, count / 18))) * spread;
      particles.push({
        x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - S * lift,
        life: rand(0.55, 1.15), max: 1.15,
        color: palette[i % palette.length],
        size: rand(S * 0.05, S * (0.1 + Math.min(0.06, count * 0.001))),
        star: shape ? shape === 'star' : i % 2 === 0,
        shape: shape && shape !== 'star' ? shape : null,
        rot: rand(0, TAU), vr: rand(-6, 6),
        grav: opts.grav != null ? opts.grav : 8,
      });
    }
    for (let r = 0; r < rings; r++) {
      particles.push({
        ring: true, x, y,
        r: S * (0.28 + r * 0.18),
        life: 0.45 + r * 0.12,
        max: 0.45 + r * 0.12,
        color: palette[r % palette.length],
      });
    }
  }

  function animalPalette(idx) {
    const c = COLORS[idx % 12];
    const extras = [
      ['#FFFFFF', '#B7A8E8'], // rat
      ['#EFE6D4', '#C2B59A'], // ox
      ['#FF7A3A', '#FFE08A'], // tiger
      ['#FFB7C8', '#FFFFFF'], // rabbit
      ['#6FE3FF', '#B8FFD6'], // dragon
      ['#9BE36A', '#E7FF9A'], // snake
      ['#FFCF8A', '#A56B3C'], // horse
      ['#FFFFFF', '#FFE9F2'], // sheep
      ['#E2B089', '#8B5A3C'], // monkey
      ['#FFE29A', '#FF8F5A'], // rooster
      ['#FFD7A0', '#8FD3FF'], // dog
      ['#FF9EBA', '#FFE0EA'], // pig
    ][idx % 12];
    return [c, ...extras];
  }

  // Cartoon land accents per zodiac animal (visual only; SFX stay synthesized).
  function animalLandFx(idx, x, y, amplify = 1) {
    const palette = animalPalette(idx);
    const a = Math.max(0.6, amplify);
    const push = (opts) => {
      burst(x, y, palette[0], {
        count: Math.round((opts.count || 16) * a),
        rings: opts.rings || 1,
        palette,
        shape: opts.shape,
        lift: opts.lift,
        spread: opts.spread,
        grav: opts.grav,
      });
    };
    switch (idx % 12) {
      case 0: // Rat — quick violet sparks
        push({ count: 14, shape: 'star', lift: 2.4, spread: 1.15, rings: 1 });
        break;
      case 1: // Ox — heavy dust puff
        push({ count: 20, shape: 'dot', lift: 1.1, spread: 0.85, grav: 12, rings: 1 });
        break;
      case 2: // Tiger — slash streaks
        push({ count: 18, shape: 'slash', lift: 2.0, spread: 1.25, rings: 1 });
        break;
      case 3: // Rabbit — petals
        push({ count: 16, shape: 'petal', lift: 2.2, spread: 1.05, rings: 1 });
        break;
      case 4: // Dragon — rising mint stream
        push({ count: 22, shape: 'star', lift: 2.8, spread: 0.9, rings: 2 });
        for (let i = 0; i < Math.round(6 * a); i++) {
          particles.push({
            x: x + rand(-S * 0.15, S * 0.15), y,
            vx: rand(-S * 0.4, S * 0.4), vy: -rand(S * 2.5, S * 4.5),
            life: rand(0.5, 0.9), max: 0.9, color: palette[i % palette.length],
            size: rand(S * 0.04, S * 0.09), shape: 'dot', rot: 0, vr: 0, grav: 3,
          });
        }
        break;
      case 5: // Snake — sideways hiss dots
        push({ count: 12, shape: 'dot', lift: 1.3, spread: 1.4, grav: 5, rings: 1 });
        for (const dir of [-1, 1]) {
          for (let i = 0; i < Math.round(4 * a); i++) {
            particles.push({
              x, y,
              vx: dir * rand(S * 2, S * 4.5), vy: rand(-S * 0.8, S * 0.4),
              life: rand(0.35, 0.7), max: 0.7, color: palette[i % palette.length],
              size: rand(S * 0.03, S * 0.07), shape: 'dot', rot: 0, vr: 0, grav: 4,
            });
          }
        }
        break;
      case 6: // Horse — forward dust kick
        push({ count: 18, shape: 'slash', lift: 1.6, spread: 1.2, rings: 1 });
        break;
      case 7: // Sheep — soft fluff
        push({ count: 16, shape: 'fluff', lift: 1.5, spread: 0.95, grav: 6, rings: 1 });
        break;
      case 8: // Monkey — cocoa confetti
        push({ count: 20, shape: 'petal', lift: 2.1, spread: 1.2, rings: 1 });
        break;
      case 9: // Rooster — upward feathers
        push({ count: 14, shape: 'petal', lift: 2.6, spread: 0.8, rings: 1 });
        for (let i = 0; i < Math.round(5 * a); i++) {
          particles.push({
            x: x + rand(-S * 0.2, S * 0.2), y,
            vx: rand(-S * 0.5, S * 0.5), vy: -rand(S * 3, S * 5),
            life: rand(0.45, 0.85), max: 0.85, color: palette[i % palette.length],
            size: rand(S * 0.05, S * 0.1), shape: 'petal', rot: rand(0, TAU), vr: rand(-8, 8), grav: 5,
          });
        }
        break;
      case 10: // Dog — biscuit bounce dots
        push({ count: 16, shape: 'dot', lift: 2.0, spread: 1.1, rings: 1 });
        break;
      case 11: // Pig — strawberry puff hearts-ish
        push({ count: 18, shape: 'fluff', lift: 1.8, spread: 1.0, rings: 2 });
        break;
      default:
        push({ count: 14, rings: 1 });
    }
  }

  function cheer(strength) {
    crowd.forEach((c) => {
      if (c.h <= 0 && Math.random() < strength + 0.2) c.vh = S * rand(2.5, 4.5) * strength;
    });
  }

  function pushHudFloater({ text, life = 1.5, size = 22, color = '#FFE873', stroke = 'rgba(30,10,60,0.55)', y }) {
    hudFloaters.push({
      text,
      x: W / 2,
      y: y != null ? y : safeTop + H * 0.17,
      vy: -S * 0.12,
      life,
      max: life,
      size,
      color,
      stroke,
    });
  }

  function triggerMilestones(floor) {
    const hits = MILESTONES.filter((m) => m.floor === floor && !reachedMilestones.has(m.floor));
    if (!hits.length) {
      if (floor % 50 === 0 && floor > 0 && !reachedMilestones.has(floor)) {
        Sound.fanfare();
        reachedMilestones.add(floor);
      }
      return;
    }
    hits.forEach((m) => {
      reachedMilestones.add(m.floor);
      lastMilestone = m;
      const big = !!m.big;
      pushHudFloater({
        text: t(m.key),
        life: big ? 2.3 : 1.5,
        size: Math.round(clamp(W * (big ? 0.055 : 0.045), big ? 18 : 15, big ? 28 : 22)),
        color: m.zone ? '#FFD36A' : '#FFFFFF',
        stroke: m.zone ? '#8A3A00' : 'rgba(20,10,50,0.55)',
      });
      if (big || m.zone) {
        Sound.fanfare();
        perfectFlash = Math.max(perfectFlash, m.zone ? 0.55 : 0.35);
        // Particles live in world space (drawn under camera), so offset by cam.
        burst(W / 2 + camX, safeTop + H * 0.28 + camY, m.zone ? '#FFB347' : '#8FE3FF', {
          count: m.zone ? 40 : 28,
          rings: m.zone ? 3 : 2,
          palette: m.zone ? ['#FFB347', '#FFE45C', '#FFFFFF', '#FF9EC7'] : null,
        });
        cheer(m.zone ? 1 : 0.7);
      } else if (floor % 50 === 0) {
        Sound.fanfare();
      }
    });
  }

  // ===================== UPDATE =====================
  function update(dt) {
    time += dt;

    // Background mix: transitions smoothly based on camera altitude (floors), menu screen shows evening starry sky
    const camFloor = isMenu() ? 0 : (baseTopY - H * CAM_ANCHOR - camY) / S;
    altDay += (clamp((camFloor - 25) / 8, 0, 1) * (1 - clamp((camFloor - 50) / 6, 0, 1)) - altDay) * damp(1.6, dt);
    altSunset += (clamp((camFloor - 50) / 6, 0, 1) - altSunset) * damp(1.6, dt);
    altDusk += (clamp((camFloor - 80) / 10, 0, 1) * (1 - clamp((camFloor - 120) / 6, 0, 1)) - altDusk) * damp(1.6, dt);
    altSpace += (clamp((camFloor - 120) / 6, 0, 1) - altSpace) * damp(1.6, dt);
    altDeep += (clamp((camFloor - 200) / 40, 0, 1) - altDeep) * damp(1.4, dt);
    altAurora += (clamp((camFloor - 350) / 40, 0, 1) - altAurora) * damp(1.3, dt);
    altNebula += (clamp((camFloor - 500) / 50, 0, 1) - altNebula) * damp(1.2, dt);
    altAbyss += (clamp((camFloor - 750) / 60, 0, 1) - altAbyss) * damp(1.1, dt);
    twilight += ((isMenu() ? 1 : 0) - twilight) * damp(1.6, dt);
    mixSunset = Math.max(altSunset, twilight * 0.65);
    mixSpace = Math.max(altSpace, twilight * 0.4);

    // Animal friends hopping
    const hopRate = isMenu() ? 0.7 : 0.08;
    for (const c of crowd) {
      if (c.h <= 0 && c.vh <= 0 && Math.random() < hopRate * dt) c.vh = S * rand(1.8, 3.2);
      if (c.vh !== 0 || c.h > 0) {
        c.vh -= S * 22 * dt;
        c.h += c.vh * dt;
        if (c.h <= 0) {
          c.h = 0;
          c.vh = 0;
        }
      }
    }

    if (state === STATE.PROLOGUE) {
      typeT += dt;
    } else if (state === STATE.SELECT) {
      selectT += dt;
      camX += (0 - camX) * damp(4, dt);
      camY += (0 - camY) * damp(4, dt);
    } else if (state === STATE.PLAYING) updatePlaying(dt);
    else updateGameOver(dt);

    sway = state === STATE.PLAYING ? computeSway() : sway;
    dangerShown += (danger() - dangerShown) * damp(6, dt);
    shake *= Math.exp(-6 * dt);
    perfectFlash *= Math.exp(-7 * dt);
    if (perfectFlash < 0.01) perfectFlash = 0;

    for (let i = blocks.length - 1; i >= Math.max(0, blocks.length - 3); i--) {
      blocks[i].squash = Math.max(0, blocks[i].squash - dt * 4);
    }

    for (const p of particles) {
      p.life -= dt;
      if (p.ring) {
        p.r += S * 6 * dt;
      } else {
        p.vy += S * (p.grav != null ? p.grav : 8) * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += (p.vr || 0) * dt;
      }
    }
    particles = particles.filter((p) => p.life > 0);

    for (const f of floaters) {
      f.life -= dt;
      f.y += f.vy * dt;
    }
    floaters = floaters.filter((f) => f.life > 0);

    const starRate = 0.3 + altDeep * 0.25 + altNebula * 0.35 + altAbyss * 0.2;
    if (altSpace > 0.5 && Math.random() < dt * starRate) {
      shootingStars.push({ x: rand(0, W), y: rand(0, H * 0.5), vx: -rand(300, 600), vy: rand(120, 260), life: 0.9, max: 0.9 });
    }
    for (const s of shootingStars) {
      s.life -= dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
    }
    shootingStars = shootingStars.filter((s) => s.life > 0);

    for (const f of hudFloaters) {
      f.life -= dt;
      f.y += f.vy * dt;
    }
    hudFloaters = hudFloaters.filter((f) => f.life > 0);

    flyerTimer -= dt;
    if (flyerTimer <= 0) {
      flyerTimer = rand(2.5, 5.5);
      if (flyers.length < 5) spawnFlyers();
    }
    for (const f of flyers) {
      f.t += dt;
      f.x += f.vx * dt;
      f.y += f.vy * dt;
    }
    flyers = flyers.filter((f) => {
      const y = flyerY(f);
      return f.x > -S * 4 && f.x < W + S * 4 && y < H + S * 4 && y > -S * 8;
    });
  }

  function updatePlaying(dt) {
    const n = blocks.length;

    // Camera: Smooth panning following the top of the tower
    const targetCamY = Math.min(0, baseTopY - S * n - H * CAM_ANCHOR);
    camY += (targetCamY - camY) * damp(4, dt);
    const targetCamX = n ? blocks[n - 1].u * S : 0;
    camX += (targetCamX - camX) * damp(2.5, dt);

    if (spawnTimer > 0) {
      spawnTimer -= dt;
      if (spawnTimer <= 0) spawnMover();
    }

    if (mover.active) {
      stepMover(dt);
      mover.appear = Math.min(1, mover.appear + dt * 6);
    }

    if (faller) {
      faller.vy = Math.min(faller.vy + S * 60 * dt, S * 24);
      faller.y += faller.vy * dt;
      const landY = baseTopY - S * (n + 0.5);
      if (faller.y >= landY) {
        faller.y = landY;
        land();
      }
    }
  }

  function updateGameOver(dt) {
    goT += dt;
    const e = easeInOutCubic(clamp(goT / goCamDur, 0, 1));
    camY = goCamStart * (1 - e);
    camX = goCamXStart * (1 - e);

    const g = S * 30;
    for (const b of bodies) {
      if (b.delay > 0) {
        b.delay -= dt;
        continue;
      }
      if (b.rest) {
        b.vx *= Math.exp(-3 * dt);
        b.x += b.vx * dt;
        const target = Math.round(b.rot / Math.PI) * Math.PI;
        b.rot += (target - b.rot) * damp(10, dt);
        if (Math.abs(b.vx) > 1 && surfaceUnder(b).y > b.y + S * 0.5 + 1) b.rest = false;
        continue;
      }
      b.vy += g * dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.rot += b.vr * dt;
      const { y: floor, on } = surfaceUnder(b);
      if (b.y + S * 0.5 >= floor) {
        b.y = floor - S * 0.5;
        if (on && Math.abs(b.x - on.x) > BW * 0.2) {
          // If caught on another block's edge, slide off sideways
          const s = Math.sign(b.x - on.x);
          b.vx = s * Math.max(Math.abs(b.vx), S * 2.5);
          b.vy = 0;
          b.vr = s * 3;
        } else if (b.vy > S * 4) {
          b.vy = -b.vy * 0.3;
          b.vx *= 0.7;
          b.vr = b.vr * 0.5 + rand(-1, 1);
        } else {
          b.vy = 0;
          b.vr = 0;
          b.rest = true;
        }
      }
    }
  }

  // Floor where collapsed blocks fall (pedestal, ground, previously stacked block pile)
  function surfaceUnder(b) {
    let y = Math.abs(b.x - W / 2) < BW * PEDESTAL_HALF ? baseTopY : groundY + S * 0.2;
    let on = null;
    for (const o of bodies) {
      if (o === b || !o.rest) continue;
      if (Math.abs(o.x - b.x) < BW * 0.9 && o.y > b.y - S * 0.2 && o.y - S * 0.5 < y) {
        y = o.y - S * 0.5;
        on = o;
      }
    }
    return { y, on };
  }

  // ===================== RENDERING =====================
  function drawText(str, x, y, size, color, opts = {}) {
    ctx.font = `${opts.weight || 800} ${size}px ${UI_FONT}`;
    ctx.textAlign = opts.align || 'center';
    ctx.textBaseline = 'middle';
    const args = opts.maxWidth > 0 ? [str, x, y, opts.maxWidth] : [str, x, y];
    if (opts.stroke) {
      ctx.lineJoin = 'round';
      ctx.lineWidth = opts.strokeWidth || size * 0.2;
      ctx.strokeStyle = opts.stroke;
      ctx.strokeText(...args);
    }
    ctx.fillStyle = color;
    ctx.fillText(...args);
  }

  // (x,y) is block center; scale and squash are relative to the bottom center of the block
  function drawBlock(a, x, y, rot, squash, scale, scared) {
    const sp = (scared ? scaredSprites : sprites)[a];
    ctx.save();
    ctx.translate(x, y);
    if (rot) ctx.rotate(rot);
    ctx.translate(0, S / 2);
    if (scale && scale !== 1) ctx.scale(scale, scale);
    if (squash) ctx.scale(1 + 0.1 * squash, 1 - 0.14 * squash);
    ctx.drawImage(sp.c, -sp.ox, -sp.oy, sp.w, sp.h);
    ctx.restore();
  }

  function circle(x, y, r) {
    ctx.moveTo(x + r, y);
    ctx.arc(x, y, r, 0, TAU);
  }

  function drawSky() {
    ctx.globalAlpha = 1;
    ctx.fillStyle = gradField;
    ctx.fillRect(0, 0, W, H);
    if (altDay > 0.003) {
      ctx.globalAlpha = altDay * 0.85;
      ctx.fillStyle = gradDay;
      ctx.fillRect(0, 0, W, H);
    }
    if (mixSunset > 0.003) {
      ctx.globalAlpha = mixSunset;
      ctx.fillStyle = gradSunset;
      ctx.fillRect(0, 0, W, H);
    }
    if (mixSpace > 0.003) {
      ctx.globalAlpha = mixSpace;
      ctx.fillStyle = gradSpace;
      ctx.fillRect(0, 0, W, H);
    }
    if (altDeep > 0.003) {
      ctx.globalAlpha = altDeep * mixSpace;
      ctx.fillStyle = gradDeep;
      ctx.fillRect(0, 0, W, H);
    }
    if (altAurora > 0.003) {
      ctx.globalAlpha = altAurora * 0.75;
      ctx.fillStyle = gradAurora;
      ctx.fillRect(0, 0, W, H);
      // Soft aurora bands
      ctx.globalAlpha = altAurora * 0.22;
      for (let i = 0; i < 3; i++) {
        const y = H * (0.18 + i * 0.16) + Math.sin(time * 0.7 + i) * S * 0.2;
        const g = ctx.createLinearGradient(0, y, W, y + S);
        g.addColorStop(0, 'rgba(80,255,180,0)');
        g.addColorStop(0.5, i % 2 ? 'rgba(120,255,200,0.85)' : 'rgba(160,120,255,0.8)');
        g.addColorStop(1, 'rgba(80,255,180,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, y, W, S * 0.9);
      }
    }
    if (altNebula > 0.003) {
      ctx.globalAlpha = altNebula * 0.8;
      ctx.fillStyle = gradNebula;
      ctx.fillRect(0, 0, W, H);
    }
    if (altAbyss > 0.003) {
      ctx.globalAlpha = altAbyss * 0.9;
      ctx.fillStyle = gradAbyss;
      ctx.fillRect(0, 0, W, H);
    }
    ctx.globalAlpha = 1;
  }

  function drawBackdrop() {
    // Stars
    const starAlpha = Math.max(mixSpace, mixSunset * 0.25, altDusk * 0.45) * (1 + altDeep * 0.25 + altAbyss * 0.15);
    if (starAlpha > 0.01) {
      ctx.fillStyle = '#FFFFFF';
      for (const s of stars) {
        const y = (((s.y * H - camY * 0.04) % H) + H) % H;
        const tw = starAlpha * (0.45 + 0.55 * Math.sin(time * s.tw + s.ph) ** 2);
        ctx.globalAlpha = Math.min(1, tw * (altAbyss > 0.4 ? 0.7 + s.r * 0.15 : 1));
        const rr = s.r * (1 + altNebula * 0.35);
        ctx.fillRect(s.x * W - rr / 2, y - rr / 2, rr, rr);
      }
      ctx.globalAlpha = 1;
    }

    // Shooting stars
    for (const s of shootingStars) {
      ctx.globalAlpha = (s.life / s.max) * altSpace;
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(s.x - s.vx * 0.12, s.y - s.vy * 0.12);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // Sunset sun
    const sunAlpha = altSunset * (1 - altSpace);
    if (!isMenu() && sunAlpha > 0.01) {
      const sx = W * 0.74;
      const sy = H * 0.6;
      const r = S * 1.1;
      ctx.globalAlpha = sunAlpha;
      const glow = ctx.createRadialGradient(sx, sy, r * 0.3, sx, sy, r * 2.6);
      glow.addColorStop(0, 'rgba(255,220,140,0.9)');
      glow.addColorStop(1, 'rgba(255,140,90,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(sx - r * 2.6, sy - r * 2.6, r * 5.2, r * 5.2);
      ctx.fillStyle = '#FFD27A';
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, TAU);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    // Space planets
    if (!isMenu() && altSpace > 0.01) {
      ctx.globalAlpha = altSpace;
      const px = W * 0.2;
      const py = H * 0.32 + Math.sin(time * 0.4) * S * 0.08;
      const pr = S * 0.65;
      const pg = ctx.createLinearGradient(px - pr, py - pr, px + pr, py + pr);
      pg.addColorStop(0, '#C9A2FF');
      pg.addColorStop(1, '#6D4BD1');
      ctx.strokeStyle = 'rgba(255,220,170,0.85)';
      ctx.lineWidth = S * 0.08;
      ctx.beginPath();
      ctx.ellipse(px, py, pr * 1.7, pr * 0.45, -0.3, Math.PI, TAU);
      ctx.stroke();
      ctx.fillStyle = pg;
      ctx.beginPath();
      ctx.arc(px, py, pr, 0, TAU);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(px, py, pr * 1.7, pr * 0.45, -0.3, 0, Math.PI);
      ctx.stroke();

      const mx = W * 0.82;
      const my = H * 0.16 + safeTop;
      ctx.fillStyle = '#FFF6D5';
      ctx.beginPath();
      ctx.arc(mx, my, S * 0.35, 0, TAU);
      ctx.fill();
      ctx.fillStyle = 'rgba(200,190,160,0.6)';
      ctx.beginPath();
      circle(mx - S * 0.1, my - S * 0.06, S * 0.07);
      circle(mx + S * 0.12, my + S * 0.1, S * 0.05);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    // Clouds
    const cloudAlpha = (1 - mixSpace) * (1 - mixSunset * 0.45) * 0.9;
    if (cloudAlpha > 0.01) {
      ctx.globalAlpha = cloudAlpha;
      ctx.fillStyle = '#FFFFFF';
      const spanY = H * 1.6;
      const spanX = W * 1.4;
      for (const c of clouds) {
        const y = (((c.y * spanY - camY * 0.35) % spanY) + spanY) % spanY - H * 0.3;
        const x = (((c.x * spanX + time * c.v * S - camX * 0.3) % spanX) + spanX) % spanX - W * 0.2;
        const r = S * 0.42 * c.s;
        ctx.beginPath();
        circle(x, y, r);
        circle(x + r * 0.95, y + r * 0.18, r * 0.78);
        circle(x - r * 0.95, y + r * 0.22, r * 0.68);
        circle(x + r * 0.25, y - r * 0.45, r * 0.72);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
  }

  // ===================== BACKGROUND FLYERS =====================
  // Moves slower than the tower when camera moves to give parallax effect
  const flyerY = (f) => f.y + (f.cam0 - camY) * f.par;

  function spawnFlyers() {
    const zone = altAbyss > 0.45 || altNebula > 0.45 || altAurora > 0.45 || altDeep > 0.45 || altSpace > 0.5
      ? 'space'
      : altSunset > 0.5
        ? 'sunset'
        : 'sky';
    const table = {
      sky: [['bird', 4], ['plane', 2], ['skydiver', altDay > 0.3 ? 3 : 2], ['balloon', 1]],
      sunset: [['bird', 3], ['plane', 2], ['balloon', 3], ['skydiver', 1]],
      space: altNebula > 0.4 || altAbyss > 0.4
        ? [['ufo', 4], ['satellite', 2]]
        : [['satellite', 3], ['ufo', 3]],
    }[zone];
    let r = Math.random() * table.reduce((sum, [, w]) => sum + w, 0);
    const type = table.find(([, w]) => (r -= w) < 0)[0];
    const dir = Math.random() < 0.5 ? 1 : -1;
    const base = {
      type, dir, t: rand(0, 10), cam0: camY, par: rand(0.25, 0.45), vy: 0,
      x: dir > 0 ? -S * 2 : W + S * 2, y: rand(safeTop + H * 0.12, H * 0.55),
    };
    switch (type) {
      case 'bird': {
        const count = 1 + Math.floor(Math.random() * 4);
        const vx = dir * S * rand(1.3, 2);
        const s = S * rand(0.2, 0.28);
        const color = ['#FFFFFF', '#FFE27A', '#FFB8CC', '#B8F0C8'][Math.floor(Math.random() * 4)];
        for (let k = 0; k < count; k++) {
          const row = Math.ceil(k / 2) * (k % 2 ? 1 : -1);
          flyers.push({ ...base, x: base.x - dir * k * S * 0.55, y: base.y + row * S * 0.28, vx, s, color, t: base.t + k * 0.7 });
        }
        break;
      }
      case 'plane':
        flyers.push({ ...base, y: rand(safeTop + H * 0.1, H * 0.35), vx: dir * S * rand(1.6, 2.4), s: S * 0.5 });
        break;
      case 'skydiver':
        flyers.push({ ...base, x: rand(W * 0.12, W * 0.88), y: -S * 2, vx: dir * S * 0.25, vy: S * rand(0.5, 0.8), s: S * 0.42 });
        break;
      case 'balloon': {
        const palettes = [['#FF6B6B', '#FFD93D'], ['#4DABF7', '#FFFFFF'], ['#B197FC', '#FFC9DE'], ['#51CF66', '#FFE066']];
        flyers.push({ ...base, vx: dir * S * rand(0.35, 0.6), s: S * 0.5, colors: palettes[Math.floor(Math.random() * palettes.length)] });
        break;
      }
      case 'satellite':
        flyers.push({ ...base, vx: dir * S * rand(0.4, 0.7), s: S * 0.35 });
        break;
      case 'ufo':
        flyers.push({ ...base, vx: dir * S * rand(1.1, 1.7), s: S * 0.45 });
        break;
      default:
    }
  }

  function fpoly(pts, fill, stroke, lw = 0.04) {
    ctx.beginPath();
    pts.forEach(([px, py], k) => (k ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) {
      ctx.lineWidth = lw;
      ctx.strokeStyle = stroke;
      ctx.stroke();
    }
  }

  function fcircle(px, py, r, fill) {
    ctx.beginPath();
    ctx.arc(px, py, r, 0, TAU);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function fline(pts, color, lw) {
    ctx.beginPath();
    pts.forEach(([px, py], k) => (k ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
    ctx.strokeStyle = color;
    ctx.lineWidth = lw;
    ctx.stroke();
  }

  // The drawing functions below use a coordinate system where flyer size (f.s) is 1
  function drawBird(f, dusk) {
    ctx.scale(f.dir, 1);
    const flap = Math.sin(f.t * 11);
    const body = dusk ? '#3B2747' : f.color;
    fpoly([[-0.45, 0], [-0.8, -0.18], [-0.75, 0.12]], body);
    ctx.beginPath();
    ctx.ellipse(0, 0, 0.52, 0.3, 0, 0, TAU);
    ctx.moveTo(0.66, -0.14);
    ctx.arc(0.42, -0.14, 0.24, 0, TAU);
    ctx.fillStyle = body;
    ctx.fill();
    if (!dusk) {
      ctx.lineWidth = 0.05;
      ctx.strokeStyle = 'rgba(0,0,0,0.15)';
      ctx.stroke();
    }
    fpoly([[0.62, -0.2], [0.9, -0.11], [0.62, -0.03]], dusk ? body : '#FFB52E');
    if (!dusk) fcircle(0.5, -0.19, 0.05, '#2E2228');
    ctx.beginPath();
    ctx.moveTo(-0.22, -0.05);
    ctx.quadraticCurveTo(-0.15, -0.05 - 0.75 * flap, 0.26, -0.05);
    ctx.closePath();
    ctx.fillStyle = dusk ? '#2A1A33' : shade(f.color, -0.12);
    ctx.fill();
  }

  function drawPlane(f, dusk) {
    ctx.scale(f.dir, 1);
    const trail = ctx.createLinearGradient(-6, 0, -1, 0);
    trail.addColorStop(0, 'rgba(255,255,255,0)');
    trail.addColorStop(1, dusk ? 'rgba(255,200,220,0.6)' : 'rgba(255,255,255,0.8)');
    fline([[-6, -0.02], [-1.05, -0.02]], trail, 0.14);
    fpoly([[-0.1, -0.1], [0.2, -0.1], [-0.2, -0.45], [-0.38, -0.45]], '#C9D6E6');
    fpoly([[-0.95, -0.12], [-1.08, -0.62], [-0.82, -0.62], [-0.55, -0.12]], '#FF6B6B');
    squirclePath(ctx, -1.05, -0.2, 2.1, 0.4, 0.2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.lineWidth = 0.04;
    ctx.strokeStyle = '#AFC0D4';
    ctx.stroke();
    ctx.fillStyle = '#FF6B6B';
    ctx.fillRect(-0.95, 0.04, 1.7, 0.06);
    for (let k = 0; k < 6; k++) fcircle(-0.6 + k * 0.2, -0.05, 0.05, '#7FC8FF');
    ctx.beginPath();
    ctx.ellipse(0.82, -0.06, 0.12, 0.07, 0, 0, TAU);
    ctx.fillStyle = '#3A6EA5';
    ctx.fill();
    fpoly([[-0.15, 0.05], [0.25, 0.05], [-0.1, 0.55], [-0.35, 0.55]], '#E6EEF7', '#AFC0D4');
    if (Math.sin(f.t * 6) > 0.3) {
      fcircle(-0.95, -0.62, 0.06, '#FF4D4D');
      fcircle(-0.32, 0.55, 0.06, '#5CFF7A');
    }
  }

  function drawSkydiver(f) {
    ctx.rotate(Math.sin(f.t * 1.6) * 0.15);
    const canopy = () => {
      ctx.beginPath();
      ctx.moveTo(-1, 0);
      ctx.arc(0, 0, 1, Math.PI, TAU);
      for (let k = 0; k < 4; k++) ctx.quadraticCurveTo(0.75 - k * 0.5, -0.2, 0.5 - k * 0.5, 0);
      ctx.closePath();
    };
    canopy();
    ctx.save();
    ctx.clip();
    ['#FF6B6B', '#FFFFFF', '#FFD93D', '#FFFFFF', '#4DABF7'].forEach((c, k) => {
      ctx.fillStyle = c;
      ctx.fillRect(-1 + k * 0.4, -1.1, 0.41, 1.2);
    });
    ctx.restore();
    canopy();
    ctx.lineWidth = 0.04;
    ctx.strokeStyle = 'rgba(80,40,60,0.5)';
    ctx.stroke();
    for (const px of [-1, -0.5, 0.5, 1]) fline([[px, 0], [px * 0.12, 1.3]], 'rgba(60,60,60,0.6)', 0.025);
    fline([[-0.14, 1.38], [-0.36, 1.12]], '#4DABF7', 0.09);
    fline([[0.14, 1.38], [0.36, 1.12]], '#4DABF7', 0.09);
    fline([[-0.07, 1.7], [-0.16, 1.98]], '#4DABF7', 0.1);
    fline([[0.07, 1.7], [0.16, 1.98]], '#4DABF7', 0.1);
    squirclePath(ctx, -0.15, 1.3, 0.3, 0.44, 0.1);
    ctx.fillStyle = '#4DABF7';
    ctx.fill();
    fcircle(0, 1.16, 0.17, '#FFD9B3');
    ctx.beginPath();
    ctx.arc(0, 1.14, 0.18, Math.PI, TAU);
    ctx.fillStyle = '#FF6B6B';
    ctx.fill();
    fcircle(-0.06, 1.19, 0.025, '#2E2228');
    fcircle(0.06, 1.19, 0.025, '#2E2228');
  }

  function drawBalloon(f) {
    ctx.translate(0, Math.sin(f.t * 1.2) * 0.1);
    const envelope = () => {
      ctx.beginPath();
      ctx.moveTo(-0.3, 1.0);
      ctx.bezierCurveTo(-1.1, 0.4, -1.0, -0.9, 0, -0.9);
      ctx.bezierCurveTo(1.0, -0.9, 1.1, 0.4, 0.3, 1.0);
      ctx.closePath();
    };
    envelope();
    ctx.save();
    ctx.clip();
    for (let k = 0; k < 5; k++) {
      ctx.fillStyle = f.colors[k % 2];
      ctx.fillRect(-1.1 + k * 0.44, -1, 0.45, 2.1);
    }
    ctx.restore();
    envelope();
    ctx.lineWidth = 0.04;
    ctx.strokeStyle = 'rgba(0,0,0,0.2)';
    ctx.stroke();
    fline([[-0.3, 1.0], [-0.2, 1.35]], '#7A5238', 0.03);
    fline([[0.3, 1.0], [0.2, 1.35]], '#7A5238', 0.03);
    squirclePath(ctx, -0.22, 1.33, 0.44, 0.3, 0.06);
    ctx.fillStyle = '#B07A45';
    ctx.fill();
    ctx.strokeStyle = '#7A5238';
    ctx.stroke();
  }

  function drawSatellite(f) {
    ctx.rotate(f.t * 0.25 * f.dir);
    for (const s of [-1, 1]) {
      fline([[s * 0.3, 0], [s * 0.45, 0]], '#C8C8C8', 0.07);
      const px = s > 0 ? 0.45 : -1.45;
      ctx.fillStyle = '#2F6BD8';
      ctx.fillRect(px, -0.25, 1.0, 0.5);
      ctx.lineWidth = 0.04;
      ctx.strokeStyle = '#9CC3FF';
      ctx.strokeRect(px, -0.25, 1.0, 0.5);
      fline([[px + 0.33, -0.25], [px + 0.33, 0.25]], '#6FA0F0', 0.025);
      fline([[px + 0.66, -0.25], [px + 0.66, 0.25]], '#6FA0F0', 0.025);
      fline([[px, 0], [px + 1.0, 0]], '#6FA0F0', 0.025);
    }
    squirclePath(ctx, -0.3, -0.32, 0.6, 0.64, 0.08);
    ctx.fillStyle = '#F4C542';
    ctx.fill();
    ctx.strokeStyle = '#B8902A';
    ctx.stroke();
    fline([[0, -0.32], [0, -0.52]], '#DDDDDD', 0.04);
    ctx.beginPath();
    ctx.ellipse(0, -0.55, 0.26, 0.1, 0, Math.PI, TAU);
    ctx.closePath();
    ctx.fillStyle = '#EEEEEE';
    ctx.fill();
    if (Math.sin(f.t * 5) > 0) fcircle(0.2, 0.2, 0.06, '#FF4D4D');
  }

  function drawUFO(f) {
    ctx.translate(0, Math.sin(f.t * 2.5) * 0.12);
    ctx.rotate(Math.sin(f.t * 1.7) * 0.08);
    if (Math.sin(f.t * 0.9) > 0.55) {
      const beam = ctx.createLinearGradient(0, 0.1, 0, 2.2);
      beam.addColorStop(0, 'rgba(255,250,170,0.55)');
      beam.addColorStop(1, 'rgba(255,250,170,0)');
      fpoly([[-0.35, 0.15], [0.35, 0.15], [0.9, 2.2], [-0.9, 2.2]], beam);
    }
    // Alien inside the dome
    fline([[-0.1, -0.45], [-0.2, -0.66]], '#5FC45F', 0.04);
    fline([[0.1, -0.45], [0.2, -0.66]], '#5FC45F', 0.04);
    fcircle(-0.2, -0.68, 0.05, '#FFE45C');
    fcircle(0.2, -0.68, 0.05, '#FFE45C');
    ctx.beginPath();
    ctx.ellipse(0, -0.3, 0.22, 0.2, 0, 0, TAU);
    ctx.fillStyle = '#7CE07C';
    ctx.fill();
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.ellipse(s * 0.08, -0.32, 0.06, 0.085, s * 0.3, 0, TAU);
      ctx.fillStyle = '#1E1E2E';
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(0, -0.12, 0.48, Math.PI, TAU);
    ctx.closePath();
    ctx.fillStyle = 'rgba(170,230,255,0.4)';
    ctx.fill();
    ctx.lineWidth = 0.04;
    ctx.strokeStyle = 'rgba(255,255,255,0.7)';
    ctx.stroke();
    const hull = ctx.createLinearGradient(0, -0.35, 0, 0.25);
    hull.addColorStop(0, '#DDE3EE');
    hull.addColorStop(1, '#8D98B0');
    ctx.beginPath();
    ctx.ellipse(0, -0.05, 1.15, 0.3, 0, 0, TAU);
    ctx.fillStyle = hull;
    ctx.fill();
    ctx.strokeStyle = '#6E7891';
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(0, 0.14, 0.6, 0.13, 0, 0, TAU);
    ctx.fillStyle = '#6E7891';
    ctx.fill();
    for (let k = 0; k < 6; k++) {
      fcircle(-0.85 + k * 0.34, 0, 0.07, `hsl(${(f.t * 200 + k * 60) % 360},90%,65%)`);
    }
  }

  function drawFlyers() {
    const dusk = mixSunset > 0.5 && altSpace < 0.5;
    for (const f of flyers) {
      const y = flyerY(f);
      ctx.save();
      ctx.translate(f.x, y);
      ctx.scale(f.s, f.s);
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      if (f.type === 'bird') drawBird(f, dusk);
      else if (f.type === 'plane') drawPlane(f, dusk);
      else if (f.type === 'skydiver') drawSkydiver(f);
      else if (f.type === 'balloon') drawBalloon(f);
      else if (f.type === 'satellite') drawSatellite(f);
      else if (f.type === 'ufo') drawUFO(f);
      ctx.restore();
    }
  }

  function drawGround() {
    if (groundY - S * 1.5 - camY > H) return;
    const left = camX - 20;
    const right = camX + W + 20;

    // Adjust field tone based on sky color
    const tint = mixSunset * 0.35 + mixSpace * 0.3;
    const tintColor = `rgba(40,20,90,${tint})`;

    // Background hills
    ctx.beginPath();
    for (const h of hills) {
      const x = W / 2 + h.dx;
      ctx.moveTo(x - h.rx, groundY + 2);
      ctx.ellipse(x, groundY + 2, h.rx, h.ry, 0, Math.PI, TAU);
    }
    ctx.fillStyle = '#6FCB55';
    ctx.fill();
    if (tint > 0.01) {
      ctx.fillStyle = tintColor;
      ctx.fill();
    }

    // Field
    ctx.fillStyle = gradGround;
    ctx.fillRect(left, groundY, right - left, H * 2);

    // Grass and flowers
    ctx.strokeStyle = '#3E9A2E';
    ctx.lineWidth = Math.max(1.5, S * 0.03);
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (const t of tufts) {
      const h = S * 0.14 * t.s;
      ctx.moveTo(t.x - h * 0.5, t.y - h);
      ctx.lineTo(t.x, t.y);
      ctx.lineTo(t.x + h * 0.5, t.y - h);
      ctx.moveTo(t.x, t.y);
      ctx.lineTo(t.x, t.y - h * 1.2);
    }
    ctx.stroke();
    for (const f of flowers) {
      const r = S * 0.05 * f.s;
      ctx.fillStyle = f.c;
      ctx.beginPath();
      for (let k = 0; k < 5; k++) {
        const a = (k / 5) * TAU;
        circle(f.x + Math.cos(a) * r, f.y + Math.sin(a) * r, r * 0.8);
      }
      ctx.fill();
      ctx.fillStyle = '#FFB830';
      ctx.beginPath();
      circle(f.x, f.y, r * 0.6);
      ctx.fill();
    }

    if (tint > 0.01) {
      ctx.fillStyle = tintColor;
      ctx.fillRect(left, groundY, right - left, H * 2);
    }
  }

  function drawPedestal() {
    const pw = BW * PEDESTAL_HALF * 2;
    const px = W / 2 - pw / 2;
    const ph = groundY + S * 0.25 - baseTopY;
    squirclePath(ctx, px, baseTopY, pw, ph, S * 0.18);
    ctx.fillStyle = '#B9814F';
    ctx.fill();
    ctx.fillStyle = 'rgba(120,70,30,0.35)';
    ctx.beginPath();
    circle(px + pw * 0.25, baseTopY + ph * 0.6, S * 0.06);
    circle(px + pw * 0.7, baseTopY + ph * 0.45, S * 0.05);
    ctx.fill();
    squirclePath(ctx, px - S * 0.06, baseTopY - S * 0.05, pw + S * 0.12, S * 0.18, S * 0.09);
    ctx.fillStyle = '#68C94A';
    ctx.fill();
  }

  function drawCrowd(front) {
    for (const c of crowd) {
      if (!!c.front !== front) continue;
      const x = W / 2 + c.dx;
      const y = groundY + c.dy;
      ctx.fillStyle = `rgba(0,0,0,${0.18 - Math.min(0.12, (c.h / S) * 0.1)})`;
      ctx.beginPath();
      ctx.ellipse(x, y, BW * c.scale * 0.45, S * c.scale * 0.14, 0, 0, TAU);
      ctx.fill();
      const breathe = c.h > 0 ? 0 : 0.5 + 0.5 * Math.sin(time * 5 + c.dx);
      const scared = state === STATE.GAMEOVER && goT < 2.5;
      drawBlock(c.a, x, y - c.h - S / 2, 0, breathe * 0.4, c.scale, scared);
    }
  }

  function visibleRange() {
    const lo = Math.max(0, Math.floor((baseTopY - camY - H - S) / S - 0.5));
    const hi = Math.min(blocks.length - 1, Math.ceil((baseTopY - camY + S) / S));
    return [lo, hi];
  }

  function drawTower() {
    const [lo, hi] = visibleRange();
    for (let i = lo; i <= hi; i++) {
      const v = blockVisual(i);
      drawBlock(blocks[i].a, v.x, v.y, v.rot, blocks[i].squash);
    }
  }

  function drawBodies() {
    for (const b of bodies) {
      const sy = b.y - camY;
      if (sy < -S * 2 || sy > H + S * 2) continue;
      drawBlock(b.a, b.x, b.y, b.rot, 0, 1, true);
    }
  }

  function drawMoverAndFaller() {
    const n = blocks.length;
    if (mover.active) {
      const x = W / 2 + mover.u * S;
      const y = moverY();
      const surfaceY = baseTopY - S * n;
      // Drop position guide
      ctx.save();
      ctx.globalAlpha = 0.35;
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = Math.max(2, S * 0.03);
      ctx.setLineDash([S * 0.08, S * 0.1]);
      ctx.beginPath();
      ctx.moveTo(x, y + S * 0.55);
      ctx.lineTo(x, surfaceY);
      ctx.stroke();
      ctx.restore();

      drawBlock(n % 12, x, y + Math.sin(time * 5) * S * 0.03, 0, 0, 0.6 + 0.4 * mover.appear);
    }
    if (faller) drawBlock(n % 12, faller.x, faller.y, 0, 0);
  }

  function drawParticles() {
    for (const p of particles) {
      const a = clamp(p.life / p.max, 0, 1);
      ctx.globalAlpha = a;
      if (p.ring) {
        ctx.strokeStyle = p.color || '#FFF3A0';
        ctx.lineWidth = S * 0.08 * a;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, TAU);
        ctx.stroke();
      } else if (p.shape === 'slash') {
        ctx.strokeStyle = p.color;
        ctx.lineWidth = Math.max(1.5, p.size * 0.7);
        ctx.beginPath();
        ctx.moveTo(p.x - Math.cos(p.rot) * p.size * 2, p.y - Math.sin(p.rot) * p.size * 2);
        ctx.lineTo(p.x + Math.cos(p.rot) * p.size * 2, p.y + Math.sin(p.rot) * p.size * 2);
        ctx.stroke();
      } else if (p.shape === 'petal') {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(p.x, p.y, p.size * 1.5, p.size * 0.7, p.rot, 0, TAU);
        ctx.fill();
      } else if (p.shape === 'fluff') {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 1.2, 0, TAU);
        ctx.arc(p.x + p.size * 0.7, p.y - p.size * 0.2, p.size * 0.85, 0, TAU);
        ctx.arc(p.x - p.size * 0.55, p.y + p.size * 0.15, p.size * 0.8, 0, TAU);
        ctx.fill();
      } else if (p.star || p.shape === 'star') {
        ctx.fillStyle = p.color;
        starPath(ctx, p.x, p.y, p.size * 1.6, p.size * 0.7, p.rot);
        ctx.fill();
      } else {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, TAU);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  }

  function drawFloaters() {
    for (const f of floaters) {
      const p = 1 - f.life / f.max;
      const scale = 1 + 0.5 * Math.max(0, 1 - p * 6);
      ctx.save();
      ctx.globalAlpha = clamp(f.life / (f.max * 0.4), 0, 1);
      ctx.translate(f.x, f.y);
      ctx.scale(scale, scale);
      drawText(f.text, 0, 0, f.size, f.color, { stroke: f.stroke, weight: 900 });
      ctx.restore();
    }
  }

  function drawHudFloaters() {
    for (const f of hudFloaters) {
      const p = 1 - f.life / f.max;
      const scale = 1 + 0.35 * Math.max(0, 1 - p * 5);
      ctx.save();
      ctx.globalAlpha = clamp(f.life / (f.max * 0.35), 0, 1);
      ctx.translate(f.x, f.y);
      ctx.scale(scale, scale);
      drawText(f.text, 0, 0, f.size, f.color, { stroke: f.stroke, weight: 900, maxWidth: W * 0.86 });
      ctx.restore();
    }
  }

  function muteButton() {
    const r = 21;
    return { x: W - r - 14, y: safeTop + r + 12, r };
  }

  function langButton() {
    const mb = muteButton();
    return { x: mb.x - mb.r * 2 - 10, y: mb.y, r: mb.r };
  }

  function drawRoundButton(b, label, emoji) {
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.r, 0, TAU);
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FFFFFF';
    if (emoji) {
      ctx.font = `${Math.round(b.r)}px ${EMOJI_FONT}`;
      ctx.fillText(label, b.x, b.y + 1);
    } else {
      ctx.font = `800 ${Math.round(b.r * 0.72)}px ${UI_FONT}`;
      ctx.fillText(label, b.x, b.y + 1);
    }
  }

  function drawMuteButton() {
    drawRoundButton(muteButton(), Sound.muted ? '🔇' : '🔊', true);
  }

  function drawLangButton() {
    drawRoundButton(langButton(), LANG === 'ko' ? '한' : 'EN', false);
  }

  function drawTitle() {
    // Large star in the sky
    const sx = W / 2;
    const sy = safeTop + H * 0.12;
    const pulse = 1 + Math.sin(time * 2.2) * 0.08;
    const R = S * 0.55 * pulse;
    const glow = ctx.createRadialGradient(sx, sy, R * 0.2, sx, sy, R * 3);
    glow.addColorStop(0, 'rgba(255,240,170,0.85)');
    glow.addColorStop(1, 'rgba(255,240,170,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(sx - R * 3, sy - R * 3, R * 6, R * 6);
    ctx.fillStyle = '#FFE873';
    starPath(ctx, sx, sy, R, R * 0.45, Math.sin(time * 0.8) * 0.15);
    ctx.fill();
    for (let i = 0; i < 4; i++) {
      const a = time * 0.9 + (i * TAU) / 4;
      ctx.globalAlpha = 0.6 + 0.4 * Math.sin(time * 3 + i);
      starPath(ctx, sx + Math.cos(a) * R * 2, sy + Math.sin(a) * R * 1.3, S * 0.08, S * 0.035, 0);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    const titleSize = Math.round(clamp(W * 0.1, 30, 52));
    drawText('Zodiac Tower', W / 2, safeTop + H * 0.24, titleSize, '#FFFFFF', { stroke: 'rgba(60,20,90,0.55)', weight: 900 });
    drawText(t('subtitle'), W / 2, safeTop + H * 0.24 + titleSize * 0.95, Math.round(titleSize * 0.5), '#FFE873', { stroke: 'rgba(60,20,90,0.55)', weight: 800 });
  }

  function drawPrologue() {
    drawTitle();

    // Typing text
    const chars = Array.from(t('prologue'));
    const shown = Math.min(chars.length, Math.floor(typeT / 0.12));
    const done = shown >= chars.length;
    const cursor = !done && Math.floor(time * 3) % 2 === 0 ? '|' : '';
    const size = Math.round(clamp(W * 0.065, 20, 32));
    drawText(chars.slice(0, shown).join('') + cursor, W / 2, H * 0.43, size, '#FFFFFF', { stroke: 'rgba(30,10,60,0.6)', weight: 800 });

    if (done) {
      ctx.globalAlpha = 0.55 + 0.45 * Math.sin(time * 4);
      drawText(t('tapStart'), W / 2, H * 0.43 + size * 1.8, Math.round(size * 0.72), '#FFFFFF', { stroke: 'rgba(30,10,60,0.5)' });
      ctx.globalAlpha = 1;
    }

    if (viewCount != null) {
      const label = t('views', { n: Views.format(viewCount) });
      const vs = Math.round(clamp(W * 0.04, 13, 18));
      drawText(label, W / 2, H - safeBottom - vs * 1.4, vs, 'rgba(255,255,255,0.78)', {
        stroke: 'rgba(30,10,60,0.35)',
        strokeWidth: 3,
        weight: 700,
      });
    }
  }

  function selectButtons() {
    const bw = Math.min(W * 0.86, 380);
    const bh = clamp(H * 0.088, 58, 80);
    const gap = bh * 0.24;
    const top = Math.max(safeTop + H * 0.24 + 70, H * 0.4);
    return MODES.map((m, i) => ({ x: W / 2 - bw / 2, y: top + i * (bh + gap), w: bw, h: bh }));
  }

  function selectRankButton() {
    const modes = selectButtons();
    const last = modes[modes.length - 1];
    const h = Math.max(44, last.h * 0.78);
    return {
      x: last.x,
      y: Math.min(last.y + last.h + last.h * 0.28, H - h - 18),
      w: last.w,
      h,
    };
  }

  function drawSelect() {
    drawTitle();
    const btns = selectButtons();
    const rankBtn = selectRankButton();
    const head = Math.round(clamp(W * 0.055, 17, 26));
    ctx.globalAlpha = clamp(selectT * 4, 0, 1);
    drawText(t('selectDifficulty'), W / 2, btns[0].y - head * 1.1, head, '#FFFFFF', { stroke: 'rgba(30,10,60,0.6)', weight: 900 });
    ctx.globalAlpha = 1;

    btns.forEach((b, i) => {
      const m = MODES[i];
      const mt = modeText(m);
      const appear = clamp((selectT - i * 0.08) / 0.35, 0, 1);
      if (appear <= 0) return;
      const e = easeInOutCubic(appear);
      const r = b.h * 0.32;
      ctx.save();
      ctx.globalAlpha = e;
      ctx.translate((1 - e) * W * 0.6, 0);

      if (i === modeIdx) {
        squirclePath(ctx, b.x - 4, b.y - 4, b.w + 8, b.h + 8, r + 4);
        ctx.fillStyle = `rgba(255,255,255,${0.55 + 0.3 * Math.sin(time * 4)})`;
        ctx.fill();
      }
      squirclePath(ctx, b.x, b.y + 5, b.w, b.h, r);
      ctx.fillStyle = shade(m.color, -0.3);
      ctx.fill();
      squirclePath(ctx, b.x, b.y, b.w, b.h, r);
      ctx.fillStyle = m.color;
      ctx.fill();
      ctx.globalAlpha = e * 0.25;
      squirclePath(ctx, b.x + r * 0.6, b.y + b.h * 0.08, b.w - r * 1.2, b.h * 0.2, b.h * 0.1);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.globalAlpha = e;

      const pad = b.h * 0.3;
      ctx.font = `${Math.round(b.h * 0.46)}px ${EMOJI_FONT}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#000000';
      ctx.fillText(m.icon, b.x + pad + b.h * 0.22, b.y + b.h * 0.5);
      const tx = b.x + pad + b.h * 0.6;
      const chipW = b.h * 0.95;
      const chipH = b.h * 0.3;
      const chipX = b.x + b.w - pad * 0.7 - chipW;
      const textMax = chipX - tx - b.h * 0.12;
      drawText(mt.name, tx, b.y + b.h * 0.36, Math.round(b.h * 0.3), '#FFFFFF', { align: 'left', weight: 900, stroke: shade(m.color, -0.35), strokeWidth: 4, maxWidth: textMax });
      drawText(mt.desc, tx, b.y + b.h * 0.7, Math.round(b.h * 0.18), 'rgba(255,255,255,0.95)', { align: 'left', weight: 700, maxWidth: textMax });

      const chipY = b.y + b.h * 0.14;
      squirclePath(ctx, chipX, chipY, chipW, chipH, chipH / 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      drawText(mt.tier, chipX + chipW / 2, chipY + chipH / 2, Math.round(chipH * 0.62), shade(m.color, -0.25), { weight: 900 });
      const today = Progress.loadPeriod(DAILY_KEY, dayKey()).bests[i] || 0;
      drawText(t('best', { n: bests[i] }), chipX + chipW / 2, b.y + b.h * 0.62, Math.round(b.h * 0.16), '#FFFFFF', { weight: 800, maxWidth: chipW + b.h * 0.1 });
      drawText(t('dailyBest', { n: today }), chipX + chipW / 2, b.y + b.h * 0.82, Math.round(b.h * 0.13), 'rgba(255,255,255,0.9)', { weight: 700, maxWidth: chipW + b.h * 0.15 });
      ctx.restore();
    });

    // Ranking tab under the difficulty list
    const rt = clamp((selectT - 0.24) / 0.35, 0, 1);
    if (rt > 0) {
      const e = easeInOutCubic(rt);
      const r = rankBtn.h * 0.36;
      ctx.save();
      ctx.globalAlpha = e;
      squirclePath(ctx, rankBtn.x, rankBtn.y + 4, rankBtn.w, rankBtn.h, r);
      ctx.fillStyle = 'rgba(40,20,70,0.45)';
      ctx.fill();
      squirclePath(ctx, rankBtn.x, rankBtn.y, rankBtn.w, rankBtn.h, r);
      ctx.fillStyle = '#FFF8EC';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#C9B6F0';
      ctx.stroke();
      drawText(t('globalRanking'), W / 2, rankBtn.y + rankBtn.h / 2, Math.round(rankBtn.h * 0.38), '#6A4BB5', { weight: 900 });
      ctx.restore();
    }
  }

  function drawHUD() {
    const n = blocks.length;
    const top = safeTop + 12;
    const big = Math.round(clamp(W * 0.11, 34, 56));
    const mt = modeText(mode());
    drawText(t('floor', { n }), W / 2, top + big * 0.6, big, '#FFFFFF', { stroke: 'rgba(0,0,0,0.35)', weight: 900 });
    drawText(t('hudBest', { icon: mode().icon, tier: mt.tier, n: bests[modeIdx] }), W / 2, top + big * 1.3, Math.round(big * 0.32), 'rgba(255,255,255,0.92)', { stroke: 'rgba(0,0,0,0.3)' });

    // Balance gauge
    if (n >= 2) {
      const gw = Math.min(W * 0.42, 200);
      const gh = 10;
      const gx = W / 2 - gw / 2 + 18;
      const gy = top + big * 1.75;
      const d = clamp(dangerShown, 0, 1);
      drawText(t('balance'), gx - 24, gy + gh / 2, 13, '#FFFFFF', { stroke: 'rgba(0,0,0,0.35)', weight: 800 });
      squirclePath(ctx, gx, gy, gw, gh, gh / 2);
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      ctx.fill();
      if (d > 0.01) {
        const color = d < 0.4 ? '#6BE36B' : d < 0.7 ? '#FFD93D' : '#FF5E5E';
        ctx.globalAlpha = d > 0.75 ? 0.6 + 0.4 * Math.sin(time * 14) : 1;
        squirclePath(ctx, gx, gy, Math.max(gh, gw * d), gh, gh / 2);
        ctx.fillStyle = color;
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }

    // First block guide
    if (n === 0 && mover.active) {
      const y = moverY() - camY - S * 0.95;
      ctx.globalAlpha = 0.65 + 0.35 * Math.sin(time * 4);
      drawText(t('tapDrop'), W / 2, y, Math.round(clamp(W * 0.05, 16, 24)), '#FFFFFF', { stroke: 'rgba(20,60,120,0.6)' });
      ctx.globalAlpha = 1;
    }
  }

  function gameOverLayout() {
    const pw = Math.min(W * 0.84, 360);
    const ph = Math.min(H * 0.5, 340);
    const px = W / 2 - pw / 2;
    const py = H * 0.42 - ph / 2;
    const unit = ph / 10;
    const bw = pw * 0.62;
    const bh = unit * 1.05;
    return { pw, ph, px, py, unit, change: { x: W / 2 - bw / 2, y: py + unit * 8.85 - bh / 2, w: bw, h: bh } };
  }

  const canRestart = () => goT > panelT + 0.35;

  function drawGameOver() {
    if (goT < panelT) return;
    if (canRestart() && !resultShown) showResultOverlay();
    // 결과/랭킹 HTML 오버레이가 떠 있으면 캔버스에는 어두운 배경만 유지
    if (!els.result.classList.contains('hidden') || !els.rank.classList.contains('hidden')) {
      ctx.fillStyle = 'rgba(0,0,0,0.28)';
      ctx.fillRect(0, 0, W, H);
      return;
    }
    const a = clamp((goT - panelT) / 0.35, 0, 1);
    const { pw, ph, px, py, unit } = gameOverLayout();
    const s = 0.85 + 0.15 * easeInOutCubic(a);

    ctx.save();
    ctx.globalAlpha = a;
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.fillRect(0, 0, W, H);
    ctx.translate(W / 2, H * 0.42);
    ctx.scale(s, s);
    ctx.translate(-W / 2, -H * 0.42);

    squirclePath(ctx, px, py + 6, pw, ph, 28);
    ctx.fillStyle = 'rgba(80,40,120,0.5)';
    ctx.fill();
    squirclePath(ctx, px, py, pw, ph, 28);
    ctx.fillStyle = '#FFF8EC';
    ctx.fill();

    const cx = W / 2;
    const m = mode();
    const mt = modeText(m);
    drawText(t('crashed'), cx, py + unit * 1.2, Math.round(unit * 0.85), '#7A4BC2', { weight: 900 });
    drawText(t('floor', { n: finalScore }), cx, py + unit * 4.2, Math.round(unit * 2), '#FF7A59', { weight: 900, stroke: '#FFFFFF', strokeWidth: 6 });
    drawText(mt.name, cx, py + unit * 6, Math.round(unit * 0.7), '#8A7BA8', { weight: 800 });
    ctx.restore();
  }

  function resultAnimalEmoji() {
    if (finalScore <= 0) return ZODIAC_EMOJI[0];
    return ZODIAC_EMOJI[(finalScore - 1) % 12];
  }

  function fillShareCard() {
    const m = mode();
    const mt = modeText(m);
    els.shareEmoji.textContent = resultAnimalEmoji();
    els.shareFloor.textContent = t('floor', { n: finalScore });
    els.shareMode.textContent = `${m.icon} ${mt.name}`;
    const milestoneLine = lastMilestone ? t(lastMilestone.key) : '';
    els.shareLine.textContent = finalScore > 0
      ? (milestoneLine || t('shareLine'))
      : t('shareLineZero');
  }

  function buildSharePayload() {
    const m = mode();
    const mt = modeText(m);
    const text = finalScore > 0
      ? t('shareText', { n: finalScore, icon: m.icon, mode: mt.name })
      : t('shareTextZero', { icon: m.icon, mode: mt.name });
    return { title: 'Zodiac Tower', text, url: SHARE_URL };
  }

  async function shareResult() {
    const payload = buildSharePayload();
    const full = `${payload.text}\n${payload.url}`;
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share(payload);
        els.resultMsg.textContent = t('shareDone');
        return;
      } catch (e) {
        if (e && e.name === 'AbortError') return;
      }
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(full);
        els.resultMsg.textContent = t('shareCopied');
        return;
      }
    } catch (e) { /* fall through */ }
    try {
      const ta = document.createElement('textarea');
      ta.value = full;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      els.resultMsg.textContent = ok ? t('shareCopied') : t('shareFail');
    } catch (e) {
      els.resultMsg.textContent = t('shareFail');
    }
  }

  function showResultOverlay() {
    resultShown = true;
    uiBusy = true;
    const m = mode();
    const mt = modeText(m);
    els.resultTitle.textContent = t('crashed');
    els.resultMode.textContent = `${m.icon} ${mt.name}`;
    els.resultMode.style.background = m.color;
    els.resultScore.textContent = t('floor', { n: finalScore });
    els.resultBest.textContent = newBest && finalScore > 0
      ? t('newDeviceBest')
      : t('deviceBestFloor', { n: bests[modeIdx] });
    const dailyN = runProgress ? runProgress.daily : (Progress.loadPeriod(DAILY_KEY, dayKey()).bests[modeIdx] || 0);
    const weeklyN = runProgress ? runProgress.weekly : (Progress.loadPeriod(WEEKLY_KEY, weekKey()).bests[modeIdx] || 0);
    els.resultDaily.textContent = `${t('dailyBest', { n: dailyN })} · ${t('weeklyBest', { n: weeklyN })}`;
    const badges = Progress.loadBadges();
    const unlockedNow = new Set((runProgress && runProgress.unlocked || []).map((m) => m.floor));
    els.resultBadges.innerHTML = '';
    MILESTONES.filter((m) => badges.has(m.floor)).slice(-8).forEach((m) => {
      const chip = document.createElement('span');
      chip.className = 'badge-chip' + (unlockedNow.has(m.floor) ? ' new' : '');
      chip.textContent = t(m.key).replace(/!$/, '');
      els.resultBadges.appendChild(chip);
    });
    fillShareCard();
    els.resultShare.textContent = t('html_share');
    els.resultName.value = storage.get(NAME_KEY) || '';
    els.resultName.disabled = finalScore <= 0 || resultSaved;
    els.resultSave.disabled = finalScore <= 0 || resultSaved;
    els.resultSave.textContent = resultSaved ? t('saved') : t('submitScore');
    els.resultMsg.textContent = finalScore > 0
      ? (Rank.enabled() ? t('enterNameHint') : t('firebaseHint'))
      : t('floor0Hint');
    els.result.classList.remove('hidden');
    els.result.setAttribute('aria-hidden', 'false');
    updateFab();
  }

  async function saveResultRecord() {
    if (!resultRecord || resultSaved || finalScore <= 0) return;
    const name = cleanName(els.resultName.value);
    storage.set(NAME_KEY, name);
    const rec = {
      ...resultRecord,
      name,
      score: finalScore,
      mode: mode().id,
      ts: Date.now(),
      startedAt: resultRecord.startedAt || runStartedAt,
    };
    resultRecord = rec;

    if (Rank.enabled() && !Rank.plausible(mode().id, rec.score, rec.startedAt)) {
      els.resultMsg.textContent = t('scoreRejected');
      return;
    }

    resultSaved = true;
    els.resultSave.disabled = true;
    els.resultName.disabled = true;
    els.resultSave.textContent = t('saving');

    if (!Rank.enabled()) {
      els.resultMsg.textContent = t('deviceSavedNoUrl');
      els.resultSave.textContent = t('saved');
      return;
    }

    els.resultMsg.textContent = t('submitting');
    const ok = await Rank.push(mode().id, rec);
    if (!ok) {
      els.resultMsg.textContent = t('submitFail');
      els.resultSave.textContent = t('retry');
      els.resultSave.disabled = false;
      els.resultName.disabled = false;
      resultSaved = false;
      return;
    }
    const ranked = await Rank.rankOf(mode().id, rec.score, rec.ts);
    resultMyRank = ranked;
    if (ranked) {
      Rank.saveLast({ mode: mode().id, name: rec.name, score: rec.score, ts: rec.ts, rank: ranked.rank, capped: ranked.capped });
      els.resultMsg.textContent = ranked.capped
        ? t('submittedTop', { n: ranked.rank })
        : t('submittedRank', { n: ranked.rank });
    } else {
      els.resultMsg.textContent = t('submittedCheck');
    }
    els.resultSave.textContent = t('saved');
  }

  async function openRankOverlay(preferredModeId) {
    Sound.unlock();
    Sound.click();
    rankModeId = preferredModeId || mode().id;
    uiBusy = true;
    els.rank.classList.remove('hidden');
    els.rank.setAttribute('aria-hidden', 'false');
    els.result.classList.add('hidden');
    els.result.setAttribute('aria-hidden', 'true');
    updateFab();
    await buildRankOverlay();
  }

  function closeRankOverlay() {
    Sound.click();
    els.rank.classList.add('hidden');
    els.rank.setAttribute('aria-hidden', 'true');
    if (state === STATE.GAMEOVER && resultShown) {
      els.result.classList.remove('hidden');
      els.result.setAttribute('aria-hidden', 'false');
      uiBusy = true;
    } else {
      uiBusy = false;
    }
    updateFab();
  }

  async function buildRankOverlay() {
    els.rankModes.innerHTML = '';
    MODES.forEach((m) => {
      const mt = modeText(m);
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = `${m.icon} ${mt.tier}`;
      b.className = m.id === rankModeId ? 'on' : '';
      b.style.background = m.id === rankModeId ? m.color : '';
      b.addEventListener('click', () => {
        Sound.click();
        rankModeId = m.id;
        buildRankOverlay();
      });
      els.rankModes.appendChild(b);
    });

    const m = modeById(rankModeId);
    const mt = modeText(m);
    const last = Rank.last();
    if (last && last.mode === rankModeId) {
      els.rankMine.textContent = last.capped
        ? t('recentCapped', { name: last.name, score: last.score, rank: last.rank })
        : t('recentRank', { name: last.name, score: last.score, rank: last.rank });
      els.rankMine.classList.remove('hidden');
    } else if (resultMyRank && mode().id === rankModeId && resultRecord) {
      const who = resultRecord.name || t('you');
      els.rankMine.textContent = resultMyRank.capped
        ? t('thisRunCapped', { name: who, score: finalScore, rank: resultMyRank.rank })
        : t('thisRunRank', { name: who, score: finalScore, rank: resultMyRank.rank });
      els.rankMine.classList.remove('hidden');
    } else {
      const mi = MODES.findIndex((x) => x.id === rankModeId);
      els.rankMine.textContent = t('deviceBestFloor', { n: bests[mi >= 0 ? mi : 0] || 0 });
      els.rankMine.classList.remove('hidden');
    }

    els.rankBody.innerHTML = '';
    if (!Rank.enabled()) {
      els.rankNote.textContent = t('rankUrlHint');
      return;
    }
    els.rankNote.textContent = t('loading');
    const list = await Rank.top(rankModeId);
    if (rankModeId !== m.id) return;
    if (!list) {
      els.rankNote.textContent = t('loadFail');
      return;
    }
    if (!list.length) {
      els.rankNote.textContent = t('noScores');
      return;
    }
    els.rankNote.textContent = t('topList', { icon: m.icon, name: mt.name, n: list.length });
    const myName = cleanName(storage.get(NAME_KEY) || '');
    const myLast = Rank.last();
    list.forEach((r, i) => {
      const row = document.createElement('div');
      row.className = 'rank-row' + (i < 3 ? ` top${i + 1}` : '');
      const isMe = myLast && myLast.mode === rankModeId && myLast.ts === r.ts && cleanName(r.name) === cleanName(myLast.name);
      const isNameMatch = !isMe && myName && cleanName(r.name) === myName;
      if (isMe || isNameMatch) row.classList.add('me');
      row.innerHTML = `<span class="pos">${i + 1}</span><span class="nm">${escHtml(cleanName(r.name))}</span><span class="sc">${escHtml(t('floor', { n: Math.round(r.score) }))}</span>`;
      els.rankBody.appendChild(row);
    });
  }

  function render() {
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    drawSky();
    drawBackdrop();
    drawFlyers();

    let sx = 0;
    let sy = 0;
    if (shake > 0.5) {
      sx = (Math.random() - 0.5) * shake;
      sy = (Math.random() - 0.5) * shake;
    }
    ctx.save();
    ctx.translate(sx - camX, sy - camY);
    drawGround();
    drawCrowd(false);
    drawPedestal();
    if (state === STATE.GAMEOVER) drawBodies();
    else drawTower();
    drawCrowd(true);
    if (state === STATE.PLAYING) drawMoverAndFaller();
    drawParticles();
    drawFloaters();
    ctx.restore();

    if (state === STATE.PROLOGUE) drawPrologue();
    else if (state === STATE.SELECT) drawSelect();
    else if (state === STATE.PLAYING) drawHUD();
    else drawGameOver();
    drawHudFloaters();
    if (perfectFlash > 0) {
      ctx.fillStyle = `rgba(255, 235, 160, ${0.22 * perfectFlash})`;
      ctx.fillRect(0, 0, W, H);
    }
    drawLangButton();
    drawMuteButton();
  }

  // ===================== INPUT =====================
  function onPress(x, y) {
    Sound.unlock();
    if (x >= 0) {
      const mb = muteButton();
      if (Math.hypot(x - mb.x, y - mb.y) < mb.r + 10) {
        Sound.toggleMute();
        return;
      }
      const lb = langButton();
      if (Math.hypot(x - lb.x, y - lb.y) < lb.r + 10) {
        Sound.click();
        toggleLang();
        return;
      }
    }
    if (uiBusy) return;
    const inside = (r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
    if (state === STATE.PROLOGUE) {
      Sound.click();
      openSelect();
    } else if (state === STATE.SELECT) {
      if (selectT < 0.3) return;
      // Keyboard (x < 0) starts immediately with the last chosen difficulty
      if (x < 0) {
        Sound.click();
        startGame(modeIdx);
        return;
      }
      if (inside(selectRankButton())) {
        openRankOverlay(mode().id);
        return;
      }
      const idx = selectButtons().findIndex(inside);
      if (idx >= 0) {
        Sound.click();
        startGame(idx);
      }
    } else if (state === STATE.PLAYING) {
      drop();
    }
  }

  canvas.addEventListener('touchstart', (e) => {
    e.preventDefault();
    const t = e.changedTouches[0];
    onPress(t.clientX, t.clientY);
  }, { passive: false });

  // touchend is a recognized user gesture, used to unlock audio
  canvas.addEventListener('touchend', (e) => {
    e.preventDefault();
    Sound.unlock();
  }, { passive: false });

  canvas.addEventListener('click', (e) => onPress(e.clientX, e.clientY));

  window.addEventListener('keydown', (e) => {
    if (uiBusy) {
      if (e.code === 'Escape' && !els.rank.classList.contains('hidden')) closeRankOverlay();
      return;
    }
    if (e.code === 'Space' || e.code === 'Enter') {
      e.preventDefault();
      if (!e.repeat) onPress(-1, -1);
    } else if (state === STATE.SELECT && ['Digit1', 'Digit2', 'Digit3'].includes(e.code)) {
      Sound.unlock();
      Sound.click();
      startGame(Number(e.code.slice(-1)) - 1);
    }
  });

  document.addEventListener('gesturestart', (e) => e.preventDefault());
  document.addEventListener('contextmenu', (e) => e.preventDefault());

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) Sound.suspend();
    else Sound.resume();
  });

  window.addEventListener('resize', resize);
  window.addEventListener('orientationchange', () => setTimeout(resize, 200));

  // ===================== HTML UI EVENTS =====================
  els.fab.addEventListener('click', (e) => {
    e.stopPropagation();
    openRankOverlay(mode().id);
  });
  els.resultShare.addEventListener('click', () => {
    Sound.unlock();
    Sound.click();
    shareResult();
  });
  els.resultSave.addEventListener('click', () => {
    Sound.unlock();
    Sound.click();
    saveResultRecord();
  });
  els.resultRank.addEventListener('click', () => openRankOverlay(mode().id));
  els.resultRetry.addEventListener('click', () => {
    Sound.unlock();
    Sound.click();
    startGame();
  });
  els.resultModeBtn.addEventListener('click', () => {
    Sound.unlock();
    Sound.click();
    openSelect();
  });
  els.rankClose.addEventListener('click', closeRankOverlay);
  els.resultName.addEventListener('keydown', (e) => {
    if (e.code === 'Enter') {
      e.preventDefault();
      saveResultRecord();
    }
  });
  // Keep overlay touches from leaking through to the canvas
  [els.result, els.rank].forEach((node) => {
    node.addEventListener('touchstart', (e) => e.stopPropagation(), { passive: true });
    node.addEventListener('click', (e) => e.stopPropagation());
  });

  // ===================== MAIN LOOP =====================
  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.1, Math.max(0, (now - last) / 1000));
    last = now;
    update(dt);
    render();
    requestAnimationFrame(frame);
  }

  applyHtmlI18n();
  resize();
  updateFab();
  Views.track();
  requestAnimationFrame(frame);
})();
