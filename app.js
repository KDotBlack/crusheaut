(() => {
  'use strict';

  /* ==========================================================================
     CrushEAUT — Complete Interactive Application Logic (app.js)
     Trường Đại học Công nghệ Đông Á (EAUT — @eaut.edu.vn)
     Ocean Blue & White dual-theme SPA, Tinder drag-to-swipe, 2D/3D 2-Campus Map
     (Cơ sở Hà Nội — Phan Tây Nhạc & Cơ sở Bắc Ninh — Võ Cường), Secret Crush,
     24h Match Expiry Chat, and CrushEAUT Pro (20.000 đ/năm + Voucher Codes).
     ========================================================================== */

  const STORAGE_THEME_KEY = 'crusheaut_theme_v1';
  const DAILY_LIKE_LIMIT = 6;
  const PRO_REDEEM_CODES = ['EAUT2026', 'PROFREE', 'DONGAA20K', 'CAMPUS2026'];

  const ACCEPTED_DOMAINS = {
    otp: ['@eaut.edu.vn', 'Cơ sở Hà Nội', 'Cơ sở Bắc Ninh'],
    google: ['@eaut.edu.vn (Google Workspace)']
  };

  const AMENITY_CATEGORIES = [
    'Tất cả',
    'Trong trường',
    'Cà phê',
    'Quán ăn',
    'Study Space',
    'Thể thao',
    'Đi chơi'
  ];

  const PRICE_TIERS = ['Mọi giá', 'Miễn phí', 'Dưới 50k', '50k–150k', 'Trên 150k'];

  const CAMPUS_SWITCHER = [
    { id: 'hn', label: 'Cơ sở Hà Nội (Phan Tây Nhạc)', shortLabel: 'Cơ sở Hà Nội' },
    { id: 'bn', label: 'Cơ sở Bắc Ninh (Võ Cường)', shortLabel: 'Cơ sở Bắc Ninh' }
  ];

  const SPOT_AREAS = ['Hà Nội (Phan Tây Nhạc)', 'Bắc Ninh (Võ Cường)'];

  const REPORT_REASONS = [
    'Tài khoản giả mạo / Không phải sinh viên EAUT',
    'Nội dung phản cảm hoặc không phù hợp',
    'Quấy rối, lừa đảo hoặc gạ gẫm',
    'Spam / Quảng cáo trái phép'
  ];

  const EXTRA_DEMO_SCENES = [
    { type: 'coffee', label: 'Cà phê Phan Tây Nhạc', title: 'Cà phê gần trường', sub: 'Góc nhỏ Xuân Phương' },
    { type: 'sunsetLake', label: 'Hoàng hôn sân trường', title: 'Chiều muộn EAUT', sub: 'Sau giờ thực hành' },
    { type: 'bookstore', label: 'Góc ôn thi nhóm', title: 'Thư viện Đông Á', sub: 'Chuẩn bị mùa thi' },
    { type: 'cityNight', label: 'Dạo phố cuối tuần', title: 'Đêm Hà Nội – Bắc Ninh', sub: 'Gió mát cùng bạn mới' }
  ];

  /* --------------------------------------------------------------------------
     Utilities
     -------------------------------------------------------------------------- */

  function deepClone(obj) {
    try {
      return JSON.parse(JSON.stringify(obj));
    } catch (_) {
      return obj;
    }
  }

  function esc(val) {
    return String(val == null ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatNowTime() {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }

  function uid(prefix) {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  function makeFallbackSvg(label, bg1 = '#dbeafe', bg2 = '#eff6ff', accent = '#1d5bd6', icon = '✨') {
    const safeLabel = String(label || 'CrushEAUT').slice(0, 26).replace(/[<>&"]/g, '');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bg1}"/>
          <stop offset="100%" stop-color="${bg2}"/>
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill="url(#g)"/>
      <circle cx="200" cy="205" r="76" fill="#ffffff" fill-opacity="0.72"/>
      <text x="200" y="226" font-size="60" text-anchor="middle" font-family="Segoe UI, sans-serif">${icon}</text>
      <rect x="52" y="344" width="296" height="54" rx="18" fill="#ffffff" fill-opacity="0.9"/>
      <text x="200" y="378" font-size="19" font-weight="700" fill="${accent}" text-anchor="middle" font-family="Segoe UI, sans-serif">${safeLabel}</text>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  function makeVietQrDemoSvg() {
    const modules = [
      '1111111010101111111',
      '1000001001001000001',
      '1011101011101011101',
      '1011101000101011101',
      '1011101010001011101',
      '1000001001101000001',
      '1111111010101111111',
      '0000000011000000000',
      '1011011101101101011',
      '0100100010010010100',
      '1101111011101110110',
      '0000000010100101001',
      '1111111001011010110',
      '1000001010100101001',
      '1011101011011110110',
      '1011101000100010101',
      '1011101011101101011',
      '1000001001000100100',
      '1111111010111011011'
    ];
    let rects = '';
    const cell = 6;
    const pad = 10;
    modules.forEach((row, r) => {
      for (let c = 0; c < row.length; c++) {
        if (row[c] === '1') {
          rects += `<rect x="${pad + c * cell}" y="${pad + r * cell}" width="${cell}" height="${cell}" rx="1.1" fill="#0f172a"/>`;
        }
      }
    });
    const size = pad * 2 + modules.length * cell;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}">
      <rect width="${size}" height="${size}" rx="10" fill="#ffffff"/>
      ${rects}
      <rect x="${size / 2 - 18}" y="${size / 2 - 10}" width="36" height="20" rx="5" fill="#1d5bd6"/>
      <text x="${size / 2}" y="${size / 2 + 3.5}" font-size="8.5" font-weight="700" fill="#ffffff" text-anchor="middle" font-family="Segoe UI, sans-serif">EAUT</text>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  function injectMinimalHelperStyles() {
    if (document.getElementById('cc-app-runtime-css')) return;
    const style = document.createElement('style');
    style.id = 'cc-app-runtime-css';
    style.textContent = `
      .cc-shake { animation: ccShake 0.34s ease; }
      @keyframes ccShake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-6px); }
        75% { transform: translateX(6px); }
      }
      .cc-superlike-overlay {
        position: absolute;
        inset: 0;
        z-index: 12;
        display: flex;
        align-items: center;
        justify-content: center;
        pointer-events: none;
        background: radial-gradient(circle, rgba(37, 99, 235, 0.38), transparent 68%);
        animation: ccSuperPop 0.46s ease forwards;
      }
      .cc-superlike-star {
        font-size: 4.5rem;
        color: #2563eb;
        filter: drop-shadow(0 8px 24px rgba(37, 99, 235, 0.68));
      }
      @keyframes ccSuperPop {
        0% { opacity: 0; transform: scale(0.5); }
        45% { opacity: 1; transform: scale(1.16); }
        100% { opacity: 0; transform: scale(1.38); }
      }
      .cc-overlay-row {
        display: flex;
        align-items: flex-end;
        justify-content: space-between;
        gap: 12px;
      }
      .cc-chevron-btn {
        pointer-events: auto;
        width: 36px;
        height: 36px;
        border-radius: 50%;
        border: 1px solid rgba(255, 255, 255, 0.42);
        background: rgba(255, 255, 255, 0.18);
        backdrop-filter: blur(6px);
        color: #ffffff;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-size: 1.15rem;
        flex-shrink: 0;
        transition: background-color 0.16s ease, transform 0.16s ease;
      }
      .cc-chevron-btn:hover { background: var(--primary, #2563eb); transform: translateY(-1px); }
      .modal-card.cc-modal-shell {
        padding: 0;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        background: var(--bg-surface, var(--surface, #ffffff));
        color: var(--ink-primary, var(--text, #0f172a));
      }
      .modal-card.cc-modal-shell .modal-body { overflow-y: auto; }
      .setting-row h4, .modal-card h3, .modal-card h4 {
        color: var(--ink-primary, var(--text, #0f172a));
      }
      .cc-photo-add-tile {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 4px;
        border: 1.5px dashed var(--border-strong, #bfdbfe);
        color: var(--primary, #2563eb);
        background: var(--bg-surface-soft, #f8fafc);
        font-weight: 700;
        font-size: 0.78rem;
      }
      .cc-photo-add-tile:hover { background: var(--primary-soft, rgba(37, 99, 235, 0.1)); }
      .cc-unread-dot {
        position: absolute;
        top: 0;
        right: 0;
        width: 11px;
        height: 11px;
        border-radius: 50%;
        background: var(--primary, #2563eb);
        border: 2px solid var(--bg-surface, #fff);
      }
      .chat-room-header .chat-back-btn { display: inline-flex; }
      .pro-blur-lock {
        backdrop-filter: blur(11px);
        -webkit-backdrop-filter: blur(11px);
        background: rgba(15, 23, 42, 0.46);
      }
      .chat-bubble.me .contact-card-bubble {
        background: var(--bg-surface, #ffffff);
        color: var(--ink-primary, #0f172a);
        border: 1px solid var(--border-subtle, #dbeafe);
      }
      .photo-grid-item .photo-grid-label {
        top: 8px;
        right: 8px;
        left: auto;
        bottom: auto;
      }
      /* Zero-specificity fallbacks for new EAUT map controls so styles.css wins cleanly */
      :where(.map-quick-strip) {
        display: flex;
        align-items: center;
        gap: 7px;
        overflow-x: auto;
        max-width: 100%;
        padding: 3px 2px;
        scrollbar-width: none;
      }
      :where(.map-quick-strip)::-webkit-scrollbar { display: none; }
      :where(.map-quick-chip) {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 6px 12px;
        border-radius: 999px;
        background: var(--bg-glass-strong, rgba(255,255,255,0.95));
        border: 1px solid var(--border-subtle, #dbeafe);
        color: var(--ink-primary, #0f172a);
        font-size: 0.78rem;
        font-weight: 700;
        white-space: nowrap;
        flex-shrink: 0;
        box-shadow: 0 4px 12px rgba(15, 23, 42, 0.08);
        transition: all 0.16s ease;
      }
      :where(.map-quick-chip:hover) { border-color: var(--primary, #2563eb); color: var(--primary, #2563eb); }
      :where(.map-quick-chip.active) {
        background: var(--primary-gradient, linear-gradient(135deg, #2563eb, #1d4ed8));
        color: #ffffff;
        border-color: transparent;
      }
      :where(.map-chip-num) {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 20px;
        height: 20px;
        padding: 0 5px;
        border-radius: 999px;
        font-size: 0.7rem;
        font-weight: 800;
        background: var(--primary-soft, rgba(37, 99, 235, 0.12));
        color: var(--primary, #1d5bd6);
      }
      :where(.map-quick-chip.active .map-chip-num) {
        background: rgba(255, 255, 255, 0.24);
        color: #ffffff;
      }
      :where(#map-overlay-right) {
        position: absolute;
        top: 126px;
        right: 16px;
        z-index: 14;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      :where(.map-right-btn) {
        width: 42px;
        height: 42px;
        border-radius: 12px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        background: var(--bg-glass-strong, rgba(255,255,255,0.96));
        border: 1px solid var(--border-subtle, #dbeafe);
        color: var(--ink-primary, #0f172a);
        font-size: 0.84rem;
        font-weight: 800;
        box-shadow: 0 6px 18px rgba(15, 23, 42, 0.12);
        transition: all 0.16s ease;
      }
      :where(.map-right-btn:hover), :where(.map-right-btn.active) {
        border-color: var(--primary, #2563eb);
        color: var(--primary, #2563eb);
        transform: translateY(-1px);
      }
      :where(.map-route-pill) {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 6px 12px;
        border-radius: 999px;
        background: var(--primary-gradient, linear-gradient(135deg, #2563eb, #1d4ed8));
        color: #ffffff;
        font-size: 0.78rem;
        font-weight: 700;
        box-shadow: 0 8px 20px rgba(37, 99, 235, 0.28);
        align-self: flex-start;
      }
      .map-cat-strip {
        display: flex;
        flex-wrap: wrap;
        gap: 5px;
        flex: 1 1 260px;
        min-width: 0;
      }
      @media (max-width: 640px) {
        .map-cat-strip {
          flex: 1 1 100%;
          flex-wrap: nowrap;
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: none;
        }
        .map-cat-strip::-webkit-scrollbar { display: none; }
      }
      @media (max-width: 960px) {
        .discover-layout, .likes-layout, .profile-layout { padding: 14px 14px 24px; }
        .detail-panel.cc-mobile-collapsed { display: none; }
        #view-chat .chat-layout { border-radius: 0; }
      }
    `;
    document.head.appendChild(style);
  }

  /* --------------------------------------------------------------------------
     State Management
     -------------------------------------------------------------------------- */

  let state = null;
  let mapInstance = null;
  const replyTimers = new Map();
  let isSwiping = false;
  let lastSwipeDragEnd = 0;
  let pendingFacultyFilterAfterPro = null;
  let currentModalKey = null;

  function loadSavedTheme() {
    try {
      const saved = window.localStorage.getItem(STORAGE_THEME_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch (_) {
      // ignore storage errors on file://
    }
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function saveTheme(theme) {
    try {
      window.localStorage.setItem(STORAGE_THEME_KEY, theme);
    } catch (_) {
      // ignore
    }
  }

  function buildInitialState() {
    const raw = window.APP_DATA || {};
    const schoolGroups = deepClone(raw.schoolGroups || []);
    const profiles = deepClone(raw.profiles || []);
    const eautMap = deepClone(raw.eautMap || null);
    const dateSpots = deepClone(raw.dateSpots || (eautMap && eautMap.dateSpots) || []);
    const campuses = deepClone(raw.campuses || [
      'Cơ sở Hà Nội (Phan Tây Nhạc)',
      'Trịnh Văn Bô, Xuân Phương',
      'Nhổn / Cầu Diễn, Hà Nội',
      'Mỹ Đình, Hà Nội',
      'Cơ sở Bắc Ninh (Võ Cường)',
      'Làng Đại học, TP. Bắc Ninh',
      'KTX Bắc Ninh'
    ]);
    const intents = deepClone(raw.intents || [
      'Mối quan hệ lâu dài',
      'Hẹn hò và tìm hiểu',
      'Kết bạn mới'
    ]);
    const hobbies = deepClone(raw.hobbies || []);
    const icebreakers = deepClone(raw.icebreakers || [
      'Bạn học bên Cơ sở Hà Nội hay Bắc Ninh thế?',
      'Tan ca ở tòa EAUT/Polyco hay ngồi quán nào quanh Phan Tây Nhạc?',
      'Cuối tuần này rảnh đi cà phê học nhóm không?'
    ]);

    const currentUser = deepClone(raw.currentUser || {
      name: 'Hoàng Nam',
      age: 21,
      gender: 'Nam',
      schoolCode: 'CNTT',
      schoolName: 'Khoa Công nghệ Thông tin — EAUT',
      major: 'Công nghệ Thông tin',
      year: 'Năm 3',
      campus: 'Cơ sở Hà Nội (Phan Tây Nhạc)',
      hometown: 'Bắc Ninh',
      height: 175,
      weight: 66,
      intent: 'Hẹn hò và tìm hiểu',
      bio: 'Sinh viên CNTT EAUT, hay học ở Tòa EAUT & Polyco, thích cà phê quanh Phan Tây Nhạc và chạy bộ cuối tuần.',
      hobbies: ['Cà phê specialty', 'Coding & AI', 'Cầu lông'],
      photos: [{ id: 'me_1', label: 'Ảnh 1', svgDataUri: makeFallbackSvg('Hoàng Nam') }],
      fbHandle: 'fb.com/hoangnam.eaut.demo',
      igHandle: '@hoangnam.eaut',
      isPro: false
    });

    const initialLikesMe = (raw.initialLikesMe || []).map((item) =>
      typeof item === 'string' ? item : item.id
    );

    const secretCrushPool = deepClone(raw.initialSecretCrushPool || []);
    let selectedSecretCrushIds = [];
    if (Array.isArray(raw.initialSelectedCrushes) && raw.initialSelectedCrushes.length > 0) {
      selectedSecretCrushIds = deepClone(raw.initialSelectedCrushes);
    } else {
      secretCrushPool.forEach((item) => {
        if (item.selected && !item.matched) selectedSecretCrushIds.push(item.id);
      });
      if (selectedSecretCrushIds.length === 0) {
        for (const item of secretCrushPool) {
          if (!item.matched && !item.mutualSecret && selectedSecretCrushIds.length < 2) {
            selectedSecretCrushIds.push(item.id);
          }
        }
      }
    }

    const matches = deepClone(raw.initialMatches || []).map((m) => ({
      id: m.id || uid('match'),
      profileId: m.profileId,
      status: m.status || 'new',
      hoursLeft: typeof m.hoursLeft === 'number' ? m.hoursLeft : 18,
      closeness: typeof m.closeness === 'number' ? m.closeness : 24,
      unread: m.status === 'new' ? 1 : (m.status === 'active' ? 1 : 0),
      contactShared: (m.messages || []).some((msg) => Boolean(msg.contactCard && msg.from === 'me')),
      messages: (m.messages || []).map((msg) => ({
        id: msg.id || uid('msg'),
        from: msg.from || 'them',
        text: msg.text || '',
        time: msg.time || '19:40',
        quotedPhoto: msg.quotedPhoto || null,
        dateInvite: msg.dateInvite || null,
        contactCard: msg.contactCard || null
      }))
    }));

    return {
      loggedIn: false,
      authMode: 'otp',
      activeTab: 'discover',
      theme: loadSavedTheme(),

      schoolGroups,
      campuses,
      intents,
      hobbies,
      icebreakers,
      profiles,
      dateSpots,
      eautMap,
      currentUser,

      // Discover
      dailyLikesUsed: 0,
      swipedIds: [],
      swipeHistory: [],
      activePhotoIndex: 0,
      mobileDetailOpen: false,
      filters: {
        schools: [], // EAUT faculty codes (Pro gated)
        campus: 'Tất cả',
        ageMin: 18,
        ageMax: 35,
        heightAny: true,
        heightMin: 150,
        heightMax: 190,
        intent: 'Tất cả'
      },

      // EAUT 2D/3D Campus Map
      mapCampus: 'hn', // 'hn' | 'bn'
      mapMode: 'buildings', // 'buildings' | 'subjects' | 'amenities'
      mapViewMode: '3d', // '3d' | '2d'
      mapSpotCategory: 'Tất cả',
      mapSpotPrice: 'Mọi giá',
      mapSelectedBuildingId: null,
      mapSelectedSubjectId: null,
      mapSelectedSpot: null,
      mapDetailType: null, // 'building' | 'subject' | 'spot'
      mapDetailItem: null,
      mapActiveRoute: null, // { targetId, targetName, distanceText, minutesText }
      mapUserLocated: false,

      // Likes & Secret Crush
      likesSubTab: 'received',
      likesMe: initialLikesMe,
      likedByMe: [],
      secretCrushPool,
      selectedSecretCrushIds,
      secretCrushExpanded: false,

      // Chat
      matches,
      activeMatchId: null,
      chatSearch: '',
      typingMatchIds: {},

      // Profile & Settings
      profileSubTab: 'preview',
      settings: {
        webPushDemo: true,
        hideProfile: false
      },

      // Safety
      blockedIds: [],
      reports: []
    };
  }

  /* --------------------------------------------------------------------------
     Data Selectors & Helpers
     -------------------------------------------------------------------------- */

  function getAllFaculties() {
    const out = [];
    for (const grp of state.schoolGroups) {
      for (const s of grp.schools || []) {
        out.push({ ...s, groupId: grp.id, groupLabel: grp.label });
      }
    }
    return out;
  }

  function findFacultyByCode(code) {
    return getAllFaculties().find((s) => s.code === code) || null;
  }

  function getCampusMapData(campusId) {
    const id = campusId || state.mapCampus || 'hn';
    const campuses = state.eautMap && state.eautMap.campuses;
    if (!campuses) return { id, name: id === 'bn' ? 'Cơ sở Bắc Ninh' : 'Cơ sở Hà Nội', buildings: [], subjects: [] };
    if (Array.isArray(campuses)) {
      return campuses.find((c) => c.id === id) || campuses[0] || { id, buildings: [], subjects: [] };
    }
    return campuses[id] || campuses.hn || Object.values(campuses)[0] || { id, buildings: [], subjects: [] };
  }

  function getActiveCampusBuildings() {
    const data = getCampusMapData(state.mapCampus);
    const list = Array.isArray(data.buildings) ? data.buildings : [];
    // Show numbered/main buildings in quick-jump strip (keep parking/bus too if no separate filter)
    return list.filter((b) => b && b.type !== 'parking' && b.type !== 'bus');
  }

  function getAllCampusBuildings(campusId) {
    const data = getCampusMapData(campusId || state.mapCampus);
    return Array.isArray(data.buildings) ? data.buildings : [];
  }

  function getActiveCampusSubjects() {
    const data = getCampusMapData(state.mapCampus);
    return Array.isArray(data.subjects) ? data.subjects : [];
  }

  function getProfileById(id) {
    return state.profiles.find((p) => p.id === id) || null;
  }

  function getProfilePhoto(profile, index = 0) {
    if (!profile || !Array.isArray(profile.photos) || profile.photos.length === 0) {
      return {
        id: 'fallback',
        label: 'Ảnh 1',
        caption: profile ? profile.name : 'CrushEAUT',
        svgDataUri: makeFallbackSvg(profile ? profile.name : 'CrushEAUT')
      };
    }
    const safeIdx = ((index % profile.photos.length) + profile.photos.length) % profile.photos.length;
    const ph = profile.photos[safeIdx];
    return {
      id: ph.id || `ph_${safeIdx}`,
      label: ph.label || `Ảnh ${safeIdx + 1}`,
      caption: ph.caption || ph.label || `Ảnh ${safeIdx + 1}`,
      svgDataUri: ph.svgDataUri || makeFallbackSvg(profile.name)
    };
  }

  function getUserAvatar() {
    const u = state.currentUser;
    if (u.photos && u.photos[0] && u.photos[0].svgDataUri) {
      return u.photos[0].svgDataUri;
    }
    return makeFallbackSvg(u.name || 'Bạn');
  }

  function getActiveFilterCount() {
    const f = state.filters;
    let count = 0;
    if (state.currentUser.isPro && f.schools.length > 0) count++;
    if (f.campus && f.campus !== 'Tất cả') count++;
    if (f.ageMin > 18 || f.ageMax < 35) count++;
    if (!f.heightAny) count++;
    if (f.intent && f.intent !== 'Tất cả') count++;
    return count;
  }

  function campusMatchesFilter(profileCampus, filterCampus) {
    if (!filterCampus || filterCampus === 'Tất cả') return true;
    const p = (profileCampus || '').toLowerCase();
    const f = filterCampus.toLowerCase();
    if (f === 'cơ sở hà nội' || f === 'hà nội') {
      return p.includes('hà nội') || p.includes('phan tây nhạc') || p.includes('trịnh văn bô') || p.includes('xuân phương') || p.includes('nhổn') || p.includes('cầu diễn') || p.includes('mỹ đình');
    }
    if (f === 'cơ sở bắc ninh' || f === 'bắc ninh') {
      return p.includes('bắc ninh') || p.includes('võ cường') || p.includes('làng đại học') || p.includes('ktx bắc ninh');
    }
    return p.includes(f) || f.includes(p);
  }

  function spotAreaMatches(spotArea, filterArea) {
    if (!filterArea || filterArea === 'Tất cả') return true;
    const a = (spotArea || '').toLowerCase();
    const f = filterArea.toLowerCase();
    if (f.includes('hà nội') || f === 'hn') return a.includes('hà nội') || a.includes('phan tây nhạc') || a === 'hn';
    if (f.includes('bắc ninh') || f === 'bn') return a.includes('bắc ninh') || a.includes('võ cường') || a === 'bn';
    return a.includes(f) || f.includes(a);
  }

  function getDiscoverDeck() {
    const f = state.filters;
    const swipedSet = new Set(state.swipedIds);
    const blockedSet = new Set(state.blockedIds);
    const matchedProfileSet = new Set(state.matches.map((m) => m.profileId));

    return state.profiles.filter((p) => {
      if (blockedSet.has(p.id)) return false;
      if (swipedSet.has(p.id)) return false;
      if (matchedProfileSet.has(p.id)) return false;

      if (state.currentUser.isPro && f.schools.length > 0 && !f.schools.includes(p.schoolCode)) {
        return false;
      }
      if (!campusMatchesFilter(p.campus, f.campus)) return false;
      if (typeof p.age === 'number' && (p.age < f.ageMin || p.age > f.ageMax)) return false;
      if (!f.heightAny && typeof p.height === 'number') {
        if (p.height < f.heightMin || p.height > f.heightMax) return false;
      }
      if (f.intent && f.intent !== 'Tất cả' && p.intent !== f.intent) return false;
      return true;
    });
  }

  function getVisibleLikesMe() {
    const blockedSet = new Set(state.blockedIds);
    const matchedSet = new Set(state.matches.map((m) => m.profileId));
    return state.likesMe
      .filter((id) => !blockedSet.has(id) && !matchedSet.has(id))
      .map(getProfileById)
      .filter(Boolean);
  }

  function getVisibleMatches() {
    const blockedSet = new Set(state.blockedIds);
    return state.matches.filter((m) => !blockedSet.has(m.profileId) && getProfileById(m.profileId));
  }

  function computeProfileCompletion() {
    const u = state.currentUser;
    const checks = [
      Boolean(u.name && u.name.trim()),
      Boolean(u.age),
      Boolean(u.schoolCode),
      Boolean(u.major && u.major.trim()),
      Boolean(u.campus),
      Boolean(u.hometown && u.hometown.trim()),
      Boolean(u.height && u.weight),
      Boolean(u.intent),
      Boolean(u.bio && u.bio.trim().length >= 15),
      Array.isArray(u.hobbies) && u.hobbies.length >= 3,
      Array.isArray(u.photos) && u.photos.length >= 3,
      Boolean((u.fbHandle && u.fbHandle.trim()) || (u.igHandle && u.igHandle.trim()))
    ];
    return Math.round((checks.filter(Boolean).length / checks.length) * 100);
  }

  function ensureMatchForProfile(profileId, initialStatus = 'new') {
    let match = state.matches.find((m) => m.profileId === profileId);
    if (!match) {
      match = {
        id: uid('match'),
        profileId,
        status: initialStatus,
        hoursLeft: 24,
        closeness: 22,
        unread: initialStatus === 'new' ? 1 : 0,
        contactShared: false,
        messages: []
      };
      state.matches.unshift(match);
    } else if (match.status === 'expired' && initialStatus !== 'expired') {
      match.status = initialStatus;
      match.hoursLeft = 24;
    }

    state.secretCrushPool.forEach((sc) => {
      if (sc.profileId === profileId) sc.matched = true;
    });

    return match;
  }

  function recordLikedByMe(profileId, superLike = false) {
    const existing = state.likedByMe.find((x) => x.profileId === profileId);
    if (existing) {
      if (superLike) existing.superLike = true;
    } else {
      state.likedByMe.unshift({ profileId, superLike, time: formatNowTime() });
    }
  }

  /* --------------------------------------------------------------------------
     Toast & Modal System
     -------------------------------------------------------------------------- */

  function showToast(message, variant = 'info', duration = 3000) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const cls = variant === 'warn' ? 'warning' : variant;
    const toast = document.createElement('div');
    toast.className = `toast ${cls}`;
    toast.setAttribute('role', 'status');
    toast.textContent = message;
    container.appendChild(toast);
    window.setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(16px)';
      toast.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
      window.setTimeout(() => toast.remove(), 220);
    }, duration);
  }

  function openModal(html, modalKey = 'generic', ariaLabel = '') {
    const backdrop = document.getElementById('modal-backdrop');
    const container = document.getElementById('modal-container');
    if (!backdrop || !container) return;
    currentModalKey = modalKey;
    if (ariaLabel) container.setAttribute('aria-label', ariaLabel);
    else container.removeAttribute('aria-label');
    container.innerHTML = html;
    backdrop.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    const backdrop = document.getElementById('modal-backdrop');
    const container = document.getElementById('modal-container');
    if (backdrop) backdrop.classList.add('hidden');
    if (container) container.innerHTML = '';
    currentModalKey = null;
    document.body.style.overflow = '';
  }

  /* --------------------------------------------------------------------------
     Theme & Global Badges
     -------------------------------------------------------------------------- */

  function applyTheme(theme) {
    state.theme = theme === 'dark' ? 'dark' : 'light';
    const isDark = state.theme === 'dark';

    if (isDark) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    saveTheme(state.theme);

    const tooltip = isDark
      ? 'Chuyển sang giao diện Sáng (Xanh biển – Trắng)'
      : 'Chuyển sang giao diện Tối (Deep Ocean Navy)';

    const loginBtn = document.getElementById('btn-login-theme');
    if (loginBtn) {
      loginBtn.setAttribute('aria-pressed', String(isDark));
      loginBtn.setAttribute('title', tooltip);
      if (!loginBtn.querySelector('svg')) {
        loginBtn.textContent = isDark ? '☀️ Giao diện Sáng' : '🌙 Giao diện Tối';
      }
    }
    const topBtn = document.getElementById('btn-theme-toggle');
    if (topBtn) {
      topBtn.setAttribute('aria-pressed', String(isDark));
      topBtn.setAttribute('title', tooltip);
      if (!topBtn.querySelector('svg')) {
        topBtn.textContent = isDark ? '☀️ Sáng' : '🌙 Tối';
      }
    }

    // Sync map cartography theme smoothly
    if (mapInstance) {
      if (typeof mapInstance.setTheme === 'function') mapInstance.setTheme(state.theme);
      if (typeof mapInstance.resize === 'function') mapInstance.resize();
    }

    if (state.loggedIn && state.activeTab === 'profile' && state.profileSubTab === 'settings') {
      renderProfile();
    }
  }

  function toggleTheme() {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  }

  function updateGlobalBadges() {
    const likesCount = getVisibleLikesMe().length;
    const likesDot = document.getElementById('nav-likes-dot');
    if (likesDot) {
      likesDot.classList.toggle('hidden', likesCount === 0);
      likesDot.setAttribute('title', `${likesCount} người đã thích bạn`);
    }
    document.querySelectorAll('[data-badge="likes-dot"]').forEach((el) => {
      el.classList.toggle('hidden', likesCount === 0);
    });

    const visibleMatches = getVisibleMatches();
    const chatCount = visibleMatches.reduce((sum, m) => {
      if (m.status === 'new') return sum + 1;
      if (m.status === 'active' && m.unread > 0) return sum + m.unread;
      return sum;
    }, 0);

    const badgeText = chatCount > 9 ? '9+' : String(chatCount);
    const chatBadge = document.getElementById('nav-chat-badge');
    if (chatBadge) {
      chatBadge.textContent = badgeText;
      chatBadge.classList.toggle('hidden', chatCount === 0);
    }
    document.querySelectorAll('[data-badge="chat-badge"]').forEach((el) => {
      el.textContent = badgeText;
      el.classList.toggle('hidden', chatCount === 0);
    });

    const isPro = Boolean(state.currentUser.isPro);
    const proStatus = document.getElementById('badge-pro-status');
    if (proStatus) {
      proStatus.textContent = isPro ? 'Pro ✓' : 'Free';
      proStatus.classList.toggle('is-pro', isPro);
    }
    const proBtn = document.getElementById('btn-open-pro');
    if (proBtn) {
      const span = proBtn.querySelector('span');
      if (span) span.textContent = isPro ? 'Quản lý Pro' : 'Nâng cấp Pro';
      else proBtn.textContent = isPro ? '👑 Quản lý Pro' : '👑 Nâng cấp Pro';
    }
  }

  /* --------------------------------------------------------------------------
     1. Login / Onboarding (#login-overlay)
     -------------------------------------------------------------------------- */

  function renderAuthModeInfo() {
    const overlay = document.getElementById('login-overlay');
    if (!overlay) return;

    const tabOtp = document.getElementById('auth-tab-otp');
    const tabGoogle = document.getElementById('auth-tab-google');
    const emailInput = document.getElementById('auth-email-input');
    const modeDesc = document.getElementById('auth-mode-desc');
    const domainPills = document.getElementById('auth-domain-pills');
    const submitBtn = document.getElementById('btn-auth-submit');

    const isOtp = state.authMode === 'otp';
    if (tabOtp) {
      tabOtp.classList.toggle('active', isOtp);
      tabOtp.setAttribute('aria-selected', String(isOtp));
    }
    if (tabGoogle) {
      tabGoogle.classList.toggle('active', !isOtp);
      tabGoogle.setAttribute('aria-selected', String(!isOtp));
    }

    const descText = isOtp
      ? 'Nhập email sinh viên @eaut.edu.vn (Cơ sở Hà Nội hoặc Cơ sở Bắc Ninh) để nhận mã OTP 6 số xác thực tài khoản.'
      : 'Đăng nhập nhanh 1 chạm bằng tài khoản Google Workspace @eaut.edu.vn cấp bởi Trường Đại học Công nghệ Đông Á.';

    if (modeDesc) modeDesc.textContent = descText;

    const domains = ACCEPTED_DOMAINS[state.authMode] || ['@eaut.edu.vn'];
    if (domainPills) {
      domainPills.innerHTML = domains
        .map((d) => `<span class="domain-pill">${esc(d)}</span>`)
        .join('');
    }

    if (emailInput) {
      emailInput.placeholder = isOtp
        ? 'vd: 20221688@eaut.edu.vn'
        : 'vd: 20221688@eaut.edu.vn (Google Workspace)';
      if (!emailInput.value || !emailInput.value.includes('@eaut.edu.vn')) {
        emailInput.value = 'hoangnam.k13@eaut.edu.vn';
      }
    }

    if (submitBtn) {
      submitBtn.textContent = isOtp ? 'Gửi mã OTP @eaut.edu.vn' : 'Tiếp tục với Google @eaut.edu.vn';
    }
  }

  function enterAppShell(welcomeMessage) {
    state.loggedIn = true;
    const loginOverlay = document.getElementById('login-overlay');
    const appShell = document.getElementById('app-shell');

    if (loginOverlay) loginOverlay.classList.add('hidden');
    if (appShell) appShell.classList.remove('hidden');

    updateGlobalBadges();
    switchTab(state.activeTab || 'discover', { silent: true });

    if (welcomeMessage) {
      showToast(welcomeMessage, 'success', 3200);
    }
  }

  function logoutToLogin() {
    state.loggedIn = false;
    closeModal();
    const loginOverlay = document.getElementById('login-overlay');
    const appShell = document.getElementById('app-shell');
    if (appShell) appShell.classList.add('hidden');
    if (loginOverlay) loginOverlay.classList.remove('hidden');
    showToast('Đã quay lại màn hình đăng nhập sinh viên EAUT.', 'info');
  }

  function handleStandardLoginSubmit(e) {
    if (e) e.preventDefault();
    const consent = document.getElementById('auth-consent-check');
    const emailInput = document.getElementById('auth-email-input');

    if (consent && !consent.checked) {
      const row = consent.closest('.consent-row, label') || consent;
      row.classList.remove('cc-shake');
      void row.offsetWidth;
      row.classList.add('cc-shake');
      consent.focus();
      showToast('Vui lòng tick xác nhận đủ 18 tuổi và đồng ý Điều khoản bảo mật trước khi tiếp tục.', 'warn');
      return;
    }

    const emailVal = (emailInput ? emailInput.value : '').trim().toLowerCase();
    if (!emailVal || !emailVal.endsWith('@eaut.edu.vn')) {
      if (emailInput) {
        emailInput.value = 'hoangnam.k13@eaut.edu.vn';
        emailInput.focus();
      }
      showToast('Chỉ hỗ trợ email sinh viên @eaut.edu.vn — đã điền sẵn email mẫu EAUT để bạn thử!', 'warn');
      return;
    }

    if (state.authMode === 'otp') {
      enterAppShell(`Đã xác thực OTP (Demo) cho ${emailVal}! Chào mừng tới CrushEAUT 💙`);
    } else {
      enterAppShell(`Đã đăng nhập Google Workspace (${emailVal}) thành công!`);
    }
  }

  function initLogin() {
    const tabOtp = document.getElementById('auth-tab-otp');
    const tabGoogle = document.getElementById('auth-tab-google');
    const btnDemo = document.getElementById('btn-demo-enter');
    const btnLoginTheme = document.getElementById('btn-login-theme');
    const authForm = document.getElementById('auth-form');

    if (tabOtp) {
      tabOtp.addEventListener('click', () => {
        state.authMode = 'otp';
        renderAuthModeInfo();
      });
    }
    if (tabGoogle) {
      tabGoogle.addEventListener('click', () => {
        state.authMode = 'google';
        renderAuthModeInfo();
      });
    }
    if (btnLoginTheme) {
      btnLoginTheme.addEventListener('click', toggleTheme);
    }
    if (btnDemo) {
      btnDemo.addEventListener('click', () => {
        const consent = document.getElementById('auth-consent-check');
        let note = `Chào mừng ${state.currentUser.name} đến với bản Demo CrushEAUT!`;
        if (consent && !consent.checked) {
          consent.checked = true;
          note = 'Đã tự động xác nhận điều khoản 18+ cho chế độ Demo CrushEAUT!';
        }
        enterAppShell(note);
      });
    }
    if (authForm) {
      authForm.addEventListener('submit', handleStandardLoginSubmit);
    }

    renderAuthModeInfo();
  }

  /* --------------------------------------------------------------------------
     2. Navigation & CrushEAUT Pro Modal
     -------------------------------------------------------------------------- */

  function switchTab(tab, opts = {}) {
    const validTabs = ['discover', 'map', 'likes', 'chat', 'profile'];
    if (!validTabs.includes(tab)) return;
    state.activeTab = tab;

    document.querySelectorAll('#sidebar-nav [data-tab], #mobile-nav [data-tab]').forEach((btn) => {
      const isActive = btn.getAttribute('data-tab') === tab;
      btn.classList.toggle('active', isActive);
      if (isActive) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });

    validTabs.forEach((t) => {
      const view = document.getElementById(`view-${t}`);
      if (view) view.classList.toggle('hidden', t !== tab);
    });

    if (tab === 'discover') renderDiscover();
    if (tab === 'map') mountOrUpdateMap();
    if (tab === 'likes') renderLikes();
    if (tab === 'chat') renderChat();
    if (tab === 'profile') renderProfile();

    updateGlobalBadges();

    if (!opts.silent) {
      const main = document.querySelector('.main-content');
      if (main) main.scrollTop = 0;
    }
  }

  function openProModal(options = '') {
    const opts = typeof options === 'string'
      ? { reason: options, limitReached: false }
      : (options || {});
    const reasonText = opts.reason || '';
    const limitReached = Boolean(opts.limitReached);
    const isPro = Boolean(state.currentUser.isPro);
    const qrUri = makeVietQrDemoSvg();

    const bannerHtml = limitReached
      ? '<div class="pro-limit-banner">Bạn đã thích đủ 6 người hôm nay. Quay lại vào ngày mai hoặc nâng cấp Pro.</div>'
      : reasonText
        ? `<div class="pro-limit-banner">🔒 ${esc(reasonText)}</div>`
        : isPro
          ? '<div class="pro-limit-banner active-pro" style="color:var(--accent-green);font-weight:700;">✓ Gói CrushEAUT Pro 1 năm của bạn đang hoạt động.</div>'
          : '';

    openModal(`
      <div class="modal-card cc-modal-shell">
        <div class="modal-header">
          <h3>CrushEAUT Pro</h3>
          <button type="button" class="btn btn-icon" data-modal-close aria-label="Đóng">✕</button>
        </div>

        <div class="modal-body">
          ${bannerHtml}

          <div class="pro-perk-list">
            <div class="pro-perk-row">
              <span class="pro-perk-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.74-8z"/>
                </svg>
              </span>
              <div>
                <div style="font-weight:700;font-size:14px;color:var(--ink-primary,var(--text));">Thích không giới hạn</div>
                <div style="font-size:12.5px;color:var(--ink-secondary,var(--text-muted));margin-top:2px;">Bản thường thích tối đa 6 người mỗi ngày.</div>
              </div>
            </div>

            <div class="pro-perk-row">
              <span class="pro-perk-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
              </span>
              <div>
                <div style="font-weight:700;font-size:14px;color:var(--ink-primary,var(--text));">Xem ai thích bạn</div>
                <div style="font-size:12.5px;color:var(--ink-secondary,var(--text-muted));margin-top:2px;">Mở cả hồ sơ trước khi thích lại. Bản thường xem được 1 người mỗi ngày.</div>
              </div>
            </div>

            <div class="pro-perk-row">
              <span class="pro-perk-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="1 4 1 10 7 10"/>
                  <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>
                </svg>
              </span>
              <div>
                <div style="font-weight:700;font-size:14px;color:var(--ink-primary,var(--text));">Xem lại người bạn đã thích</div>
                <div style="font-size:12.5px;color:var(--ink-secondary,var(--text-muted));margin-top:2px;">Mở lại hồ sơ của những người chưa thích lại bạn.</div>
              </div>
            </div>

            <div class="pro-perk-row">
              <span class="pro-perk-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                  <path d="M6 12v5c3 3 9 3 12 0v-5"/>
                </svg>
              </span>
              <div>
                <div style="font-weight:700;font-size:14px;color:var(--ink-primary,var(--text));">Lọc theo khoa</div>
                <div style="font-size:12.5px;color:var(--ink-secondary,var(--text-muted));margin-top:2px;">Chỉ gặp sinh viên các khoa EAUT bạn chọn.</div>
              </div>
            </div>
          </div>

          <div>
            <div class="pro-section-label">Mua Pro</div>
            <button type="button" class="pro-plan-card" data-action="toggle-pro-qr" aria-expanded="${isPro ? 'true' : 'false'}">
              <span class="pro-plan-name"><strong>Pro 1 năm</strong></span>
              <span class="pro-plan-price"><strong>20.000 đ</strong></span>
            </button>

            <div id="cc-pro-qr-drawer" class="pro-qr-drawer ${isPro ? '' : 'hidden'}">
              <div class="vietqr-box" style="margin-top:10px;">
                <img class="vietqr-code" src="${qrUri}" alt="Mã VietQR Demo 20.000 đ" />
                <div style="flex:1;min-width:185px;font-size:0.82rem;line-height:1.5;">
                  <div style="font-weight:800;color:var(--primary);margin-bottom:2px;">Chuyển khoản 1 lần qua VietQR / SePay (Demo)</div>
                  <div>Ngân hàng: <strong>MB Bank (Demo)</strong> • STK: <strong>0988 000 2026</strong></div>
                  <div>Nội dung: <code>CREAUT20K</code> • <strong>20.000 đ</strong></div>
                  <div class="text-muted" style="font-size:0.74rem;margin-top:3px;">Không tự động gia hạn • Mã QR minh họa, không trừ tiền thật.</div>
                </div>
              </div>
              <button type="button" class="btn ${isPro ? 'btn-outline' : 'btn-primary'} btn-sm w-full" style="margin-top:10px;" data-action="toggle-pro-demo">
                ${isPro ? 'Chuyển về bản thường (Demo)' : '✓ Xác nhận đã chuyển khoản (Demo)'}
              </button>
            </div>
          </div>

          <div>
            <div class="pro-section-label">Nhập mã</div>
            <form id="cc-pro-redeem-form" class="pro-redeem-row">
              <input id="cc-pro-code-input" class="pro-redeem-input" type="text" placeholder="Nhập mã ưu đãi (vd: EAUT2026)" autocomplete="off" />
              <button type="submit" class="pro-redeem-btn">Kích hoạt</button>
            </form>
            <div id="cc-pro-redeem-feedback" class="text-muted" style="font-size:0.77rem;margin-top:6px;"></div>
          </div>
        </div>
      </div>
    `, 'pro', 'CrushEAUT Pro');
  }

  function applyProStateChange(nowPro, customToast = '') {
    state.currentUser.isPro = Boolean(nowPro);
    updateGlobalBadges();
    closeModal();

    if (state.currentUser.isPro && pendingFacultyFilterAfterPro) {
      const code = pendingFacultyFilterAfterPro;
      pendingFacultyFilterAfterPro = null;
      state.filters.schools = [code];
      state.activePhotoIndex = 0;
      showToast(customToast || `🎉 Đã kích hoạt CrushEAUT Pro & lọc sinh viên khoa ${code}!`, 'success', 3400);
      switchTab('discover');
      return;
    }

    pendingFacultyFilterAfterPro = null;
    showToast(
      customToast || (state.currentUser.isPro
        ? '🎉 Đã kích hoạt CrushEAUT Pro 1 năm (Demo)! Thích không giới hạn & lọc theo khoa đã mở.'
        : 'Đã chuyển về bản thường (giới hạn 6 lượt thích/ngày & xem 1 người thích bạn).'),
      state.currentUser.isPro ? 'success' : 'info',
      3200
    );

    if (state.activeTab === 'discover') renderDiscover();
    if (state.activeTab === 'likes') renderLikes();
    if (state.activeTab === 'profile') renderProfile();
    if (state.activeTab === 'chat') renderChatRoom();
    if (state.activeTab === 'map' && state.mapDetailItem) {
      renderMapDetailCard(state.mapDetailType, state.mapDetailItem);
    }
  }

  function toggleProDemo() {
    applyProStateChange(!state.currentUser.isPro);
  }

  /* --------------------------------------------------------------------------
     3. Tab 1 — Khám phá (#discover-root) — Full Tinder Drag-to-Swipe Deck
     -------------------------------------------------------------------------- */

  function renderDiscover() {
    const root = document.getElementById('discover-root');
    if (!root) return;

    const deck = getDiscoverDeck();
    const filterCount = getActiveFilterCount();
    const headerArea = state.filters.campus !== 'Tất cả'
      ? state.filters.campus
      : (state.currentUser.campus || 'Cơ sở Hà Nội (Phan Tây Nhạc)');
    const facultyHint = state.currentUser.isPro && state.filters.schools.length > 0
      ? ` • Khoa ${state.filters.schools.join(', ')}`
      : '';
    const canUndo = state.swipeHistory.length > 0;
    const isPro = Boolean(state.currentUser.isPro);
    const likesRemaining = Math.max(0, DAILY_LIKE_LIMIT - state.dailyLikesUsed);

    const dailyLikesPillHtml = `
      <button type="button" class="daily-likes-pill ${isPro ? 'is-pro' : (likesRemaining <= 1 ? 'low' : '')}" data-action="open-pro" title="Xem quyền lợi CrushEAUT Pro">
        ${isPro
          ? '∞ Thích không giới hạn (Pro)'
          : `♥ Còn ${likesRemaining}/${DAILY_LIKE_LIMIT} lượt thích hôm nay`}
      </button>
    `;

    if (deck.length === 0) {
      const hasFilters = filterCount > 0;
      root.innerHTML = `
        <div class="discover-layout" style="grid-template-columns:minmax(320px,540px);justify-content:center;">
          <div class="swipe-stage">
            <div class="discover-header">
              <button type="button" class="btn btn-icon" data-action="discover-undo" ${canUndo ? '' : 'disabled'} title="Hoàn tác hồ sơ vừa lướt" aria-label="Hoàn tác">
                ↺
              </button>
              <div class="discover-header-center">
                <h2>Khám phá</h2>
                <p>${esc(headerArea)}${esc(facultyHint)}</p>
              </div>
              <button type="button" class="filter-btn" data-action="open-filter">
                <span>⚙ Bộ lọc</span>
                ${filterCount ? `<span class="filter-count-badge">${filterCount}</span>` : ''}
              </button>
            </div>
            ${dailyLikesPillHtml}

            <div class="empty-state w-full">
              <div class="empty-state-icon">🎓</div>
              <h3 style="margin:0;">${hasFilters ? 'Chưa có sinh viên EAUT khớp bộ lọc hiện tại' : 'Bạn đã lướt hết danh sách gợi ý demo!'}</h3>
              <p style="margin:0;max-width:380px;font-size:0.88rem;">
                ${hasFilters
                  ? 'Thử nới lỏng khoa, cơ sở Hà Nội/Bắc Ninh hoặc độ tuổi để xem thêm nhiều hồ sơ phù hợp.'
                  : 'Đặt lại danh sách demo hoặc ghé Bản đồ trường EAUT & Secret Crush để khám phá thêm nhiều bạn mới nhé.'}
              </p>
              <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:6px;">
                ${hasFilters ? '<button type="button" class="btn btn-primary" data-action="clear-filters-now">Xóa bộ lọc</button>' : ''}
                <button type="button" class="btn ${hasFilters ? 'btn-secondary' : 'btn-primary'}" data-action="reset-discover-deck">
                  ↺ Đặt lại danh sách demo
                </button>
                <button type="button" class="btn btn-outline" data-action="goto-map">🗺 Mở Bản đồ trường</button>
              </div>
            </div>
          </div>
        </div>
      `;
      return;
    }

    const profile = deck[0];
    const nextProfile = deck.length > 1 ? deck[1] : null;
    const nextPhoto = nextProfile ? getProfilePhoto(nextProfile, 0) : null;
    const photos = Array.isArray(profile.photos) && profile.photos.length
      ? profile.photos
      : [getProfilePhoto(profile, 0)];
    if (state.activePhotoIndex >= photos.length) state.activePhotoIndex = 0;
    const currentPhoto = getProfilePhoto(profile, state.activePhotoIndex);

    const dotsHtml = photos.map((_, idx) => `
      <button type="button"
        class="photo-dot ${idx === state.activePhotoIndex ? 'active' : ''}"
        data-action="select-photo"
        data-photo-idx="${idx}"
        aria-label="Ảnh ${idx + 1}"></button>
    `).join('');

    const underCardHtml = nextProfile ? `
      <article class="profile-card under-card" aria-hidden="true">
        <img class="profile-card-img" src="${esc(nextPhoto.svgDataUri)}" alt="" draggable="false" />
        <div class="profile-card-overlay">
          <div class="cc-overlay-row">
            <div>
              <h3 class="profile-card-name">
                <span>${esc(nextProfile.name)}</span>
                <span class="age">${esc(nextProfile.age)}</span>
              </h3>
              <p class="profile-card-meta">${esc(nextProfile.major)} • Khoa ${esc(nextProfile.schoolCode)}</p>
              <div class="profile-card-badges">
                ${nextProfile.verified !== false ? '<span class="verified-badge">✓ Đã xác thực @eaut.edu.vn</span>' : ''}
              </div>
            </div>
          </div>
        </div>
      </article>
    ` : '';

    root.innerHTML = `
      <div class="discover-layout">
        <div class="swipe-stage">
          <div class="discover-header">
            <button type="button" class="btn btn-icon" data-action="discover-undo" ${canUndo ? '' : 'disabled'} title="Hoàn tác (↺)" aria-label="Hoàn tác">
              ↺
            </button>
            <div class="discover-header-center">
              <h2>Khám phá</h2>
              <p>${esc(headerArea)}${esc(facultyHint)}</p>
            </div>
            <button type="button" class="filter-btn" data-action="open-filter">
              <span>⚙ Bộ lọc</span>
              ${filterCount ? `<span class="filter-count-badge">${filterCount}</span>` : ''}
            </button>
          </div>
          ${dailyLikesPillHtml}

          <div class="profile-card-stack swipe-deck" id="discover-swipe-deck">
            ${underCardHtml}
            <article class="profile-card active-card" id="active-swipe-card" data-profile-id="${esc(profile.id)}">
              <div class="swipe-stamp like">THÍCH</div>
              <div class="swipe-stamp pass">BỎ QUA</div>
              <div class="swipe-stamp super">SUPER LIKE</div>

              <img class="profile-card-img" src="${esc(currentPhoto.svgDataUri)}" alt="${esc(profile.name)} — ${esc(currentPhoto.label)}" draggable="false" />

              <div class="photo-tap-zones">
                <div class="photo-tap-prev" data-action="prev-photo" title="Ảnh trước"></div>
                <div class="photo-tap-next" data-action="next-photo" title="Ảnh tiếp theo"></div>
              </div>

              ${state.activePhotoIndex > 0 ? `
              <span class="photo-caption-pill">
                ${esc(currentPhoto.label)}/${photos.length} • ${esc(currentPhoto.caption)}
              </span>
              ` : ''}

              <button type="button" class="reply-pill-btn" data-action="open-compliment" data-profile-id="${esc(profile.id)}">
                💬 Trả lời
              </button>

              <div class="photo-dots" role="tablist" aria-label="Chọn ảnh">
                ${dotsHtml}
              </div>

              <div class="profile-card-overlay">
                <div class="cc-overlay-row">
                  <div>
                    <h3 class="profile-card-name">
                      <span>${esc(profile.name)}</span>
                      <span class="age">${esc(profile.age)}</span>
                    </h3>
                    <p class="profile-card-meta">${esc(profile.major)} • Khoa ${esc(profile.schoolCode)}</p>
                    <div class="profile-card-badges">
                      ${profile.verified !== false ? '<span class="verified-badge">✓ Đã xác thực @eaut.edu.vn</span>' : ''}
                    </div>
                  </div>
                  <button type="button" class="cc-chevron-btn" data-action="toggle-mobile-detail" aria-label="Xem thông tin chi tiết" title="Xem thông tin chi tiết">
                    ${state.mobileDetailOpen ? '⌃' : '⌄'}
                  </button>
                </div>
              </div>
            </article>
          </div>

          <div class="card-actions" aria-label="Hành động">
            <button type="button" class="action-btn pass" data-action="swipe-pass" data-profile-id="${esc(profile.id)}" title="Bỏ qua (✕)" aria-label="Bỏ qua">
              ✕
            </button>
            <button type="button" class="action-btn like" data-action="swipe-like" data-profile-id="${esc(profile.id)}" title="Thích (♥)" aria-label="Thích">
              ♥
            </button>
            <button type="button" class="action-btn super" data-action="swipe-super" data-profile-id="${esc(profile.id)}" title="Super Like (★)" aria-label="Super Like">
              ★
            </button>
          </div>
          <div class="swipe-hint">Kéo thẻ trái / phải như Tinder hoặc dùng phím ← → ↑</div>
          <div class="text-muted" style="font-size:0.74rem;text-align:center;">
            Còn ${deck.length} hồ sơ gợi ý • Chạm trái/phải ảnh để đổi ảnh
          </div>
        </div>

        <aside class="detail-panel ${state.mobileDetailOpen ? '' : 'cc-mobile-collapsed'}" id="discover-detail-panel">
          <div class="detail-panel-header">
            <div>
              <h3>${esc(profile.name)}, ${esc(profile.age)}</h3>
              <p>${esc(profile.major)} • ${esc(profile.year || 'Sinh viên EAUT')}</p>
              <div style="margin-top:8px;display:flex;flex-wrap:wrap;gap:6px;">
                <span class="school-badge">EAUT • ${esc(profile.schoolCode)}</span>
                <span class="verified-badge">✓ Đã xác thực @eaut.edu.vn</span>
              </div>
            </div>
            <button type="button" class="compliment-icon-btn" data-action="open-compliment" data-profile-id="${esc(profile.id)}" title="Gửi lời khen" aria-label="Gửi lời khen">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="22" y1="2" x2="11" y2="13"/>
                <polygon points="22 2 15 22 11 13 2 9 22 2"/>
              </svg>
            </button>
          </div>

          <p class="detail-bio">${esc(profile.bio)}</p>

          <div class="detail-section">
            <span class="detail-section-title">Thông tin học tập &amp; cá nhân</span>
            <div class="detail-info-grid">
              <div class="detail-info-item">
                <span>Khoa (EAUT)</span>
                <strong>${esc(profile.schoolCode)} — ${esc(profile.schoolName)}</strong>
              </div>
              <div class="detail-info-item">
                <span>Cơ sở / Khu vực học</span>
                <strong>📍 ${esc(profile.campus)}</strong>
              </div>
              <div class="detail-info-item">
                <span>Chiều cao, cân nặng</span>
                <strong>${esc(profile.height)} cm • ${esc(profile.weight)} kg</strong>
              </div>
              <div class="detail-info-item">
                <span>Mong muốn tìm</span>
                <strong>${esc(profile.intent)}</strong>
              </div>
              <div class="detail-info-item" style="grid-column:1 / -1;">
                <span>Quê quán</span>
                <strong>${esc(profile.hometown || 'Việt Nam')}</strong>
              </div>
            </div>
          </div>

          <div class="detail-section">
            <span class="detail-section-title">Sở thích</span>
            <div class="hobbies-grid">
              ${(profile.hobbies || []).map((h) => `<span class="hobby-pill">${esc(h)}</span>`).join('')}
            </div>
          </div>

          <div class="detail-safety-links">
            <button type="button" class="safety-link" data-action="open-block" data-profile-id="${esc(profile.id)}">🚫 Chặn</button>
            <button type="button" class="safety-link" data-action="open-report" data-profile-id="${esc(profile.id)}">⚑ Báo cáo</button>
          </div>
        </aside>
      </div>
    `;

    attachSwipeDragHandlers();
  }

  function attachSwipeDragHandlers() {
    const card = document.getElementById('active-swipe-card');
    if (!card) return;

    const deckEl = document.getElementById('discover-swipe-deck');
    const underCard = deckEl ? deckEl.querySelector('.profile-card.under-card') : null;
    const stampLike = card.querySelector('.swipe-stamp.like');
    const stampPass = card.querySelector('.swipe-stamp.pass');
    const stampSuper = card.querySelector('.swipe-stamp.super');
    const root = document.getElementById('discover-root');
    const btnPass = root ? root.querySelector('.action-btn.pass') : null;
    const btnLike = root ? root.querySelector('.action-btn.like') : null;
    const btnSuper = root ? root.querySelector('.action-btn.super') : null;
    const profileId = card.getAttribute('data-profile-id');

    let activePointerId = null;
    let startX = 0;
    let startY = 0;
    let lastX = 0;
    let lastTime = 0;
    let vx = 0;
    let dx = 0;
    let dy = 0;
    let hasDragged = false;
    let snapTimer = null;

    const setActionHighlight = (dir) => {
      if (btnPass) btnPass.classList.toggle('drag-active', dir === 'pass');
      if (btnLike) btnLike.classList.toggle('drag-active', dir === 'like');
      if (btnSuper) btnSuper.classList.toggle('drag-active', dir === 'super');
    };

    const setStampOpacities = (likeOp, passOp, superOp) => {
      if (stampLike) stampLike.style.opacity = String(likeOp);
      if (stampPass) stampPass.style.opacity = String(passOp);
      if (stampSuper) stampSuper.style.opacity = String(superOp);
    };

    const cleanupWindowListeners = () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerEnd);
      window.removeEventListener('pointercancel', onPointerEnd);
    };

    const onPointerDown = (e) => {
      if (isSwiping) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (e.target.closest('button, .photo-dots, a, input')) return;

      if (snapTimer) {
        window.clearTimeout(snapTimer);
        snapTimer = null;
      }

      activePointerId = e.pointerId;
      startX = e.clientX;
      startY = e.clientY;
      lastX = e.clientX;
      lastTime = performance.now();
      vx = 0;
      dx = 0;
      dy = 0;
      hasDragged = false;

      card.classList.remove('snapping');
      window.addEventListener('pointermove', onPointerMove);
      window.addEventListener('pointerup', onPointerEnd);
      window.addEventListener('pointercancel', onPointerEnd);
    };

    const onPointerMove = (e) => {
      if (activePointerId === null || e.pointerId !== activePointerId || isSwiping) return;

      dx = e.clientX - startX;
      dy = e.clientY - startY;

      const now = performance.now();
      const dt = Math.max(1, now - lastTime);
      const instantVx = (e.clientX - lastX) / dt;
      vx = vx * 0.45 + instantVx * 0.55;
      lastX = e.clientX;
      lastTime = now;

      if (!hasDragged) {
        if (Math.hypot(dx, dy) <= 8) return;
        hasDragged = true;
        card.classList.add('dragging');
        card.classList.remove('snapping');
        try {
          card.setPointerCapture(e.pointerId);
        } catch (_) {
          // ignore
        }
      }

      const rot = Math.max(-22, Math.min(22, dx * 0.065));
      card.style.transform = `translate3d(${dx.toFixed(1)}px, ${(dy * 0.32).toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg)`;

      const isSuperDrag = dy < -36 && Math.abs(dy) > Math.abs(dx) * 1.15;
      const likeOp = !isSuperDrag && dx > 12 ? Math.min(1, (dx - 12) / 90) : 0;
      const passOp = !isSuperDrag && dx < -12 ? Math.min(1, (-dx - 12) / 90) : 0;
      const superOp = isSuperDrag ? Math.min(1, (-dy - 36) / 85) : 0;
      setStampOpacities(likeOp.toFixed(3), passOp.toFixed(3), superOp.toFixed(3));

      if (underCard) {
        const p = Math.min(1, Math.max(Math.abs(dx) / 120, Math.max(0, -dy) / 120));
        underCard.style.transition = 'none';
        underCard.style.transform = `scale(${(0.95 + 0.05 * p).toFixed(3)}) translateY(${(8 * (1 - p)).toFixed(1)}px)`;
        underCard.style.opacity = (0.92 + 0.08 * p).toFixed(3);
      }

      if (superOp > 0.25) setActionHighlight('super');
      else if (likeOp > 0.25) setActionHighlight('like');
      else if (passOp > 0.25) setActionHighlight('pass');
      else setActionHighlight(null);
    };

    const onPointerEnd = (e) => {
      if (activePointerId === null || e.pointerId !== activePointerId) return;
      cleanupWindowListeners();
      try {
        if (card.hasPointerCapture && card.hasPointerCapture(e.pointerId)) {
          card.releasePointerCapture(e.pointerId);
        }
      } catch (_) {
        // ignore
      }
      activePointerId = null;
      setActionHighlight(null);

      if (!hasDragged) return;

      lastSwipeDragEnd = Date.now();
      card.classList.remove('dragging');

      const snapBackCard = () => {
        card.classList.add('snapping');
        card.style.transform = 'translate3d(0, 0, 0) rotate(0deg)';
        setStampOpacities(0, 0, 0);
        if (underCard) {
          underCard.style.transition = '';
          underCard.style.transform = '';
          underCard.style.opacity = '';
        }
        snapTimer = window.setTimeout(() => {
          card.classList.remove('snapping');
          card.style.transform = '';
          snapTimer = null;
        }, 380);
      };

      if (e.type !== 'pointercancel') {
        const commitSuper = dy <= -110 && Math.abs(dy) > Math.abs(dx) * 1.15;
        const commitLike = !commitSuper && (dx >= 105 || (vx > 0.55 && dx > 42));
        const commitPass = !commitSuper && (dx <= -105 || (vx < -0.55 && dx < -42));

        if (commitSuper || commitLike) {
          if (!state.currentUser.isPro && state.dailyLikesUsed >= DAILY_LIKE_LIMIT) {
            snapBackCard();
            openProModal({ limitReached: true });
            return;
          }
          handleSwipe(profileId, commitSuper ? 'super' : 'like', { fromDrag: true, dx, dy });
          return;
        }
        if (commitPass) {
          handleSwipe(profileId, 'pass', { fromDrag: true, dx, dy });
          return;
        }
      }

      snapBackCard();
    };

    card.addEventListener('pointerdown', onPointerDown);
  }

  function handleSwipe(profileId, action, opts = {}) {
    if (isSwiping) return;
    const profile = getProfileById(profileId);
    if (!profile) return;

    if ((action === 'like' || action === 'super') && !state.currentUser.isPro && state.dailyLikesUsed >= DAILY_LIKE_LIMIT) {
      openProModal({ limitReached: true });
      return;
    }

    isSwiping = true;

    const card = document.getElementById('active-swipe-card');
    const deckEl = document.getElementById('discover-swipe-deck');
    const underCard = deckEl ? deckEl.querySelector('.profile-card.under-card') : null;
    const root = document.getElementById('discover-root');
    const actionBtn = root ? root.querySelector(`.action-btn.${action}`) : null;

    if (actionBtn) actionBtn.classList.add('drag-active');

    if (card) {
      const stampLike = card.querySelector('.swipe-stamp.like');
      const stampPass = card.querySelector('.swipe-stamp.pass');
      const stampSuper = card.querySelector('.swipe-stamp.super');
      if (stampLike) stampLike.style.opacity = action === 'like' ? '1' : '0';
      if (stampPass) stampPass.style.opacity = action === 'pass' ? '1' : '0';
      if (stampSuper) stampSuper.style.opacity = action === 'super' ? '1' : '0';

      if (action === 'super') {
        const burst = document.createElement('div');
        burst.className = 'cc-superlike-overlay';
        burst.innerHTML = '<div class="cc-superlike-star">★</div>';
        card.appendChild(burst);
      }

      card.classList.remove('dragging', 'snapping');
      card.classList.add('flying-out');
      void card.offsetWidth;

      const flyDy = opts.fromDrag ? Math.round((opts.dy || 0) * 0.4) : 18;
      if (action === 'like') {
        card.style.transform = `translate3d(140%, ${flyDy}px, 0) rotate(26deg)`;
      } else if (action === 'pass') {
        card.style.transform = `translate3d(-140%, ${flyDy}px, 0) rotate(-26deg)`;
      } else {
        card.style.transform = 'translate3d(0, -135%, 0) rotate(-5deg)';
      }
      card.style.opacity = '0';
    }

    if (underCard) {
      underCard.style.transition = '';
      void underCard.offsetWidth;
      underCard.style.transform = 'scale(1) translateY(0)';
      underCard.style.opacity = '1';
    }

    window.setTimeout(() => {
      isSwiping = false;
      state.swipedIds.push(profile.id);
      state.activePhotoIndex = 0;
      state.mobileDetailOpen = false;

      let createdMatchId = null;
      let countedDailyLike = false;
      if (action === 'like' || action === 'super') {
        if (!state.currentUser.isPro) {
          state.dailyLikesUsed = Math.min(DAILY_LIKE_LIMIT, state.dailyLikesUsed + 1);
          countedDailyLike = true;
        }
        recordLikedByMe(profile.id, action === 'super');
        if (action === 'super') {
          showToast(`★ Đã gửi Super Like tới ${profile.name}!`, 'success');
        }
        if (profile.likesUser) {
          const match = ensureMatchForProfile(profile.id, 'new');
          createdMatchId = match.id;
          state.likesMe = state.likesMe.filter((id) => id !== profile.id);
          openMatchCelebrationModal(profile, match, action === 'super' ? 'Super Like trùng khớp!' : 'Trùng khớp rồi!');
        } else if (action === 'like') {
          showToast(`♥ Đã thả tim cho ${profile.name}.`, 'info', 2000);
        }
      }

      state.swipeHistory.push({ profileId: profile.id, action, createdMatchId, countedDailyLike });
      updateGlobalBadges();
      renderDiscover();
    }, 300);
  }

  function handleDiscoverUndo() {
    if (state.swipeHistory.length === 0) {
      showToast('Chưa có hồ sơ nào để hoàn tác.', 'info');
      return;
    }
    const last = state.swipeHistory.pop();
    state.swipedIds = state.swipedIds.filter((id) => id !== last.profileId);
    if (last.action === 'like' || last.action === 'super') {
      state.likedByMe = state.likedByMe.filter((x) => x.profileId !== last.profileId);
      if (last.countedDailyLike) {
        state.dailyLikesUsed = Math.max(0, state.dailyLikesUsed - 1);
      }
    }
    if (last.createdMatchId) {
      state.matches = state.matches.filter((m) => m.id !== last.createdMatchId);
      if (state.activeMatchId === last.createdMatchId) state.activeMatchId = null;
    }
    state.activePhotoIndex = 0;
    const p = getProfileById(last.profileId);
    showToast(`↺ Đã hoàn tác hồ sơ của ${p ? p.name : 'sinh viên vừa lướt'}!`, 'success');
    updateGlobalBadges();
    renderDiscover();
  }

  function openMatchCelebrationModal(profile, match, headline = 'Trùng khớp rồi!', subtitle = '') {
    const pPhoto = getProfilePhoto(profile, 0).svgDataUri;
    const uPhoto = getUserAvatar();
    openModal(`
      <div class="modal-card cc-modal-shell">
        <div class="modal-body">
          <div class="match-celebration">
            <div style="font-size:2.2rem;">🎉💙🎉</div>
            <h3 style="margin:0;font-size:1.45rem;color:var(--primary);">${esc(headline)}</h3>
            <p class="text-secondary" style="margin:0;font-size:0.9rem;max-width:400px;">
              ${esc(subtitle || `Bạn và ${profile.name} (Khoa ${profile.schoolCode} • EAUT) đều thích nhau. Gửi tin nhắn đầu tiên trong vòng 24 giờ để giữ kết nối nhé!`)}
            </p>
            <div class="match-avatars-pair">
              <img src="${esc(uPhoto)}" alt="Bạn" />
              <img src="${esc(pPhoto)}" alt="${esc(profile.name)}" />
            </div>
            <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:6px;">
              <button type="button" class="btn btn-outline" data-modal-close>Tiếp tục khám phá</button>
              <button type="button" class="btn btn-primary" data-action="open-chat-match" data-match-id="${esc(match.id)}">
                💬 Nhắn tin ngay
              </button>
            </div>
          </div>
        </div>
      </div>
    `, 'match', headline);
  }

  function openComplimentModal(profileId, photoIdx) {
    const profile = getProfileById(profileId);
    if (!profile) return;
    const idx = typeof photoIdx === 'number' ? photoIdx : state.activePhotoIndex;
    const ph = getProfilePhoto(profile, idx);

    openModal(`
      <div class="modal-card cc-modal-shell">
        <div class="modal-header">
          <h3>Gửi lời khen cho ${esc(profile.name)}</h3>
          <button type="button" class="btn btn-icon" data-modal-close aria-label="Đóng">✕</button>
        </div>

        <form id="cc-compliment-form" data-profile-id="${esc(profile.id)}" data-photo-idx="${idx}">
          <div class="modal-body">
            <div class="quoted-photo-card" style="margin-bottom:0;">
              <img src="${esc(ph.svgDataUri)}" alt="${esc(ph.label)}" />
              <div>
                <div class="quoted-photo-label">Đang trả lời ${esc(ph.label)}</div>
                <div style="font-size:0.86rem;font-weight:700;">${esc(ph.caption)}</div>
                <div class="text-muted" style="font-size:0.76rem;">${esc(profile.name)} • Khoa ${esc(profile.schoolCode)}</div>
              </div>
            </div>

            <div>
              <span class="detail-section-title" style="display:block;margin-bottom:8px;">Gợi ý câu mở đầu chuẩn sinh viên EAUT</span>
              <div class="icebreaker-list">
                ${state.icebreakers.map((prompt) => `
                  <button type="button" class="icebreaker-chip" data-action="pick-icebreaker" data-prompt="${esc(prompt)}">
                    ✨ ${esc(prompt)}
                  </button>
                `).join('')}
              </div>
            </div>

            <div class="form-group">
              <label for="cc-compliment-input" class="form-label">Lời mở đầu của bạn</label>
              <textarea id="cc-compliment-input" class="form-textarea" maxlength="240" placeholder="Viết lời mở đầu của bạn..." required></textarea>
            </div>
          </div>

          <div class="modal-footer">
            <button type="button" class="btn btn-outline" data-modal-close>Hủy</button>
            <button type="submit" class="btn btn-primary">✈ Gửi lời khen</button>
          </div>
        </form>
      </div>
    `, 'compliment', 'Gửi lời khen');
  }

  function submitCompliment(profileId, photoIdx, text) {
    const profile = getProfileById(profileId);
    if (!profile) return;
    const cleanText = text.trim();
    if (!cleanText) {
      showToast('Hãy chọn gợi ý hoặc viết lời khen trước khi gửi nhé!', 'warn');
      return;
    }

    const ph = getProfilePhoto(profile, photoIdx);
    const match = ensureMatchForProfile(profile.id, 'active');
    match.status = 'active';
    match.unread = 0;
    match.closeness = Math.min(100, (match.closeness || 20) + 8);
    match.messages.push({
      id: uid('msg'),
      from: 'me',
      text: cleanText,
      time: formatNowTime(),
      quotedPhoto: {
        label: ph.label || `Ảnh ${photoIdx + 1}`,
        svgDataUri: ph.svgDataUri
      }
    });

    if (!state.swipedIds.includes(profile.id)) state.swipedIds.push(profile.id);
    state.likesMe = state.likesMe.filter((id) => id !== profile.id);
    recordLikedByMe(profile.id, false);
    state.activeMatchId = match.id;

    closeModal();
    updateGlobalBadges();
    showToast(`✈ Đã gửi lời khen tới ${profile.name} và mở đoạn chat!`, 'success');
    switchTab('chat');
    scheduleSimulatedReply(match.id, cleanText, 'compliment');
  }

  function openFilterModal() {
    const f = deepClone(state.filters);
    const isPro = Boolean(state.currentUser.isPro);

    const campusOptions = ['Tất cả', 'Cơ sở Hà Nội', 'Cơ sở Bắc Ninh'];
    const addCampus = (c) => {
      if (c && !campusOptions.includes(c)) campusOptions.push(c);
    };
    state.campuses.forEach(addCampus);
    state.profiles.forEach((p) => addCampus(p.campus));

    const groupsHtml = state.schoolGroups.map((grp) => {
      const hasCount = /\(\d+\)\s*$/.test(grp.label || '');
      const groupHeading = hasCount ? grp.label : `${grp.label} (${(grp.schools || []).length})`;
      return `
        <div class="school-group-block">
          <div class="school-group-label">${esc(groupHeading)}</div>
          <div class="school-chip-grid">
            ${(grp.schools || []).map((s) => {
              const active = isPro && f.schools.includes(s.code);
              return `
                <button type="button"
                  class="school-chip ${active ? 'active' : ''} ${!isPro ? 'locked' : ''}"
                  data-action="filter-toggle-school"
                  data-school-code="${esc(s.code)}"
                  title="${esc(s.name)}">
                  ${!isPro ? '🔒 ' : ''}${esc(s.code)}
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }).join('');

    openModal(`
      <div class="modal-card cc-modal-shell" id="cc-filter-modal">
        <div class="modal-header">
          <h3>Bộ lọc khám phá</h3>
          <button type="button" class="btn btn-icon" data-modal-close aria-label="Đóng">✕</button>
        </div>

        <div class="modal-body">
          <div class="filter-group">
            <div class="filter-group-head">
              <span class="filter-group-title">Khoa trực thuộc EAUT</span>
              ${isPro
                ? '<span class="verified-badge">👑 Pro đã mở khóa</span>'
                : '<button type="button" class="pro-badge" data-action="open-pro" data-pro-reason="Lọc sinh viên theo từng khoa EAUT là đặc quyền CrushEAUT Pro (20.000 đ/năm).">🔒 Pro</button>'}
            </div>
            ${groupsHtml}
          </div>

          <div class="filter-group">
            <div class="filter-group-head">
              <span class="filter-group-title">Cơ sở / Khu vực học (ở)</span>
              <span class="verified-badge">Miễn phí</span>
            </div>
            <div class="filter-chip-grid" id="cc-filter-campus-list">
              ${campusOptions.map((c) => `
                <button type="button" class="filter-chip ${f.campus === c ? 'active' : ''}" data-action="filter-pick-campus" data-campus="${esc(c)}">
                  ${esc(c)}
                </button>
              `).join('')}
            </div>
          </div>

          <div class="filter-group">
            <div class="filter-group-head">
              <span class="filter-group-title">Độ tuổi</span>
              <strong class="text-primary" id="cc-filter-age-readout">${f.ageMin} – ${f.ageMax} tuổi</strong>
            </div>
            <div class="range-row">
              <label class="range-field">
                <span>Từ</span>
                <input id="cc-age-min" type="range" min="18" max="35" value="${f.ageMin}" />
              </label>
              <label class="range-field">
                <span>Đến</span>
                <input id="cc-age-max" type="range" min="18" max="35" value="${f.ageMax}" />
              </label>
            </div>
          </div>

          <div class="filter-group">
            <div class="filter-group-head">
              <span class="filter-group-title">Chiều cao</span>
              <label style="display:inline-flex;align-items:center;gap:6px;font-size:0.82rem;font-weight:700;cursor:pointer;">
                <input id="cc-height-any" type="checkbox" ${f.heightAny ? 'checked' : ''} /> Tất cả
              </label>
            </div>
            <div id="cc-height-controls" style="${f.heightAny ? 'opacity:0.45;pointer-events:none;' : ''}">
              <div class="text-primary" style="font-size:0.84rem;font-weight:700;margin-bottom:6px;" id="cc-filter-height-readout">
                ${f.heightMin} cm – ${f.heightMax} cm
              </div>
              <div class="range-row">
                <label class="range-field">
                  <span>Từ (cm)</span>
                  <input id="cc-height-min" type="range" min="145" max="200" value="${f.heightMin}" />
                </label>
                <label class="range-field">
                  <span>Đến (cm)</span>
                  <input id="cc-height-max" type="range" min="145" max="200" value="${f.heightMax}" />
                </label>
              </div>
            </div>
          </div>

          <div class="filter-group">
            <div class="filter-group-head">
              <span class="filter-group-title">Mong muốn tìm</span>
            </div>
            <div class="filter-chip-grid" id="cc-filter-intent-list">
              ${['Tất cả', ...state.intents].map((intent) => `
                <button type="button" class="filter-chip ${f.intent === intent ? 'active' : ''}" data-action="filter-pick-intent" data-intent="${esc(intent)}">
                  ${esc(intent)}
                </button>
              `).join('')}
            </div>
          </div>
        </div>

        <div class="modal-footer" style="justify-content:space-between;">
          <button type="button" class="btn btn-outline" data-action="filter-reset">Xóa bộ lọc</button>
          <button type="button" class="btn btn-primary" data-action="filter-apply">Áp dụng</button>
        </div>
      </div>
    `, 'filter', 'Bộ lọc khám phá');

    const modal = document.getElementById('cc-filter-modal');
    if (!modal) return;
    modal._draftFilters = f;

    const ageMinEl = modal.querySelector('#cc-age-min');
    const ageMaxEl = modal.querySelector('#cc-age-max');
    const ageOut = modal.querySelector('#cc-filter-age-readout');
    const syncAge = (changed) => {
      let a = Number(ageMinEl.value);
      let b = Number(ageMaxEl.value);
      if (a > b) {
        if (changed === 'min') b = a;
        else a = b;
        ageMinEl.value = String(a);
        ageMaxEl.value = String(b);
      }
      modal._draftFilters.ageMin = a;
      modal._draftFilters.ageMax = b;
      ageOut.textContent = `${a} – ${b} tuổi`;
    };
    ageMinEl.addEventListener('input', () => syncAge('min'));
    ageMaxEl.addEventListener('input', () => syncAge('max'));

    const hAnyEl = modal.querySelector('#cc-height-any');
    const hBox = modal.querySelector('#cc-height-controls');
    const hMinEl = modal.querySelector('#cc-height-min');
    const hMaxEl = modal.querySelector('#cc-height-max');
    const hOut = modal.querySelector('#cc-filter-height-readout');
    hAnyEl.addEventListener('change', () => {
      modal._draftFilters.heightAny = hAnyEl.checked;
      hBox.style.opacity = hAnyEl.checked ? '0.45' : '1';
      hBox.style.pointerEvents = hAnyEl.checked ? 'none' : 'auto';
    });
    const syncHeight = (changed) => {
      let a = Number(hMinEl.value);
      let b = Number(hMaxEl.value);
      if (a > b) {
        if (changed === 'min') b = a;
        else a = b;
        hMinEl.value = String(a);
        hMaxEl.value = String(b);
      }
      modal._draftFilters.heightMin = a;
      modal._draftFilters.heightMax = b;
      hOut.textContent = `${a} cm – ${b} cm`;
    };
    hMinEl.addEventListener('input', () => syncHeight('min'));
    hMaxEl.addEventListener('input', () => syncHeight('max'));
  }

  function clearFilters() {
    state.filters = {
      schools: [],
      campus: 'Tất cả',
      ageMin: 18,
      ageMax: 35,
      heightAny: true,
      heightMin: 150,
      heightMax: 190,
      intent: 'Tất cả'
    };
    state.activePhotoIndex = 0;
  }

  /* --------------------------------------------------------------------------
     Safety Modals (Block & Report)
     -------------------------------------------------------------------------- */

  function openBlockModal(profileId) {
    const profile = getProfileById(profileId);
    if (!profile) return;
    openModal(`
      <div class="modal-card cc-modal-shell">
        <div class="modal-header">
          <h3>Chặn ${esc(profile.name)}?</h3>
          <button type="button" class="btn btn-icon" data-modal-close aria-label="Đóng">✕</button>
        </div>
        <div class="modal-body">
          <p class="text-secondary" style="margin:0;line-height:1.55;">
            Sau khi chặn, <strong>${esc(profile.name)}</strong> sẽ bị ẩn khỏi Khám phá, Lượt thích và không thể nhắn tin với bạn. Họ sẽ không nhận được thông báo khi bị chặn.
          </p>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-outline" data-modal-close>Hủy</button>
          <button type="button" class="btn btn-danger" data-action="confirm-block" data-profile-id="${esc(profile.id)}">
            Xác nhận chặn
          </button>
        </div>
      </div>
    `, 'block', 'Chặn người dùng');
  }

  function openReportModal(profileId) {
    const profile = getProfileById(profileId);
    if (!profile) return;
    openModal(`
      <div class="modal-card cc-modal-shell">
        <div class="modal-header">
          <h3>Báo cáo ${esc(profile.name)}</h3>
          <button type="button" class="btn btn-icon" data-modal-close aria-label="Đóng">✕</button>
        </div>
        <form id="cc-report-form" data-profile-id="${esc(profile.id)}">
          <div class="modal-body">
            <p class="text-secondary" style="margin:0;font-size:0.86rem;">
              Báo cáo của bạn được bảo mật và giúp giữ cộng đồng sinh viên EAUT an toàn.
            </p>
            <div style="display:grid;gap:8px;">
              ${REPORT_REASONS.map((r, i) => `
                <label class="consent-row" style="padding:10px 12px;border:1px solid var(--border-subtle);border-radius:var(--radius-sm);cursor:pointer;">
                  <input type="radio" name="reportReason" value="${esc(r)}" ${i === 0 ? 'checked' : ''} />
                  <span>${esc(r)}</span>
                </label>
              `).join('')}
            </div>
            <div class="form-group">
              <label for="cc-report-note" class="form-label">Chi tiết bổ sung (không bắt buộc)</label>
              <textarea id="cc-report-note" class="form-textarea" placeholder="Mô tả thêm để đội ngũ kiểm duyệt xử lý nhanh hơn..."></textarea>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-outline" data-modal-close>Hủy</button>
            <button type="submit" class="btn btn-danger">Gửi báo cáo &amp; Ẩn hồ sơ</button>
          </div>
        </form>
      </div>
    `, 'report', 'Báo cáo người dùng');
  }

  function blockProfile(profileId, toastText) {
    if (!state.blockedIds.includes(profileId)) state.blockedIds.push(profileId);
    state.likesMe = state.likesMe.filter((id) => id !== profileId);
    const affectedMatch = state.matches.find((m) => m.profileId === profileId);
    if (affectedMatch && state.activeMatchId === affectedMatch.id) state.activeMatchId = null;
    closeModal();
    updateGlobalBadges();
    showToast(toastText || 'Đã chặn và ẩn hồ sơ khỏi danh sách của bạn.', 'info');
    if (state.activeTab === 'discover') renderDiscover();
    if (state.activeTab === 'likes') renderLikes();
    if (state.activeTab === 'chat') renderChat();
  }

  /* --------------------------------------------------------------------------
     4. Tab 2 — Bản đồ trường EAUT 2D/3D (#view-map + window.CampusMap3D)
     -------------------------------------------------------------------------- */

  function renderMapOverlays() {
    const topEl = document.getElementById('map-overlay-top');
    const rightEl = document.getElementById('map-overlay-right');
    const bottomEl = document.getElementById('map-overlay-bottom');
    if (!topEl || !bottomEl) return;

    const mode = state.mapMode;
    let row2Html = '';

    if (mode === 'buildings') {
      const buildings = getActiveCampusBuildings();
      row2Html = `
        <div class="map-quick-strip" role="list" aria-label="Chọn nhanh tòa nhà EAUT">
          ${buildings.map((b) => {
            const isActive = state.mapSelectedBuildingId === b.id;
            const label = b.shortLabel || b.name;
            return `
              <button type="button"
                class="map-quick-chip map-building-chip ${isActive ? 'active' : ''}"
                data-action="map-quick-building"
                data-building-id="${esc(b.id)}">
                ${b.num != null ? `<span class="map-chip-num ${esc(b.type || '')}">${esc(b.num)}</span>` : ''}
                <span>${esc(label)}</span>
              </button>
            `;
          }).join('')}
        </div>
      `;
    } else if (mode === 'subjects') {
      const subjects = getActiveCampusSubjects();
      row2Html = `
        <div class="map-quick-strip" role="list" aria-label="Môn học và nhóm học EAUT">
          ${subjects.map((s) => {
            const isActive = state.mapSelectedSubjectId === s.id;
            const count = s.studyBuddies != null ? s.studyBuddies : (s.count || 12);
            return `
              <button type="button"
                class="map-quick-chip map-subject-chip ${isActive ? 'active' : ''}"
                data-action="map-quick-subject"
                data-subject-id="${esc(s.id)}">
                <span>${esc(s.icon || '📚')} ${esc(s.shortName || s.name || s.title)}</span>
                <span class="map-chip-num">${esc(count)}</span>
              </button>
            `;
          }).join('')}
        </div>
      `;
    } else {
      row2Html = `
        <div class="map-filter-strip">
          <button type="button" class="btn btn-primary btn-sm" data-action="open-add-spot">+ Thêm quán</button>
          <select class="map-select" id="cc-map-price-select" aria-label="Lọc theo mức giá">
            ${PRICE_TIERS.map((tier) => `
              <option value="${esc(tier)}" ${state.mapSpotPrice === tier ? 'selected' : ''}>${esc(tier)}</option>
            `).join('')}
          </select>
          <div class="map-cat-strip" role="group" aria-label="Danh mục tiện ích & điểm hẹn">
            ${AMENITY_CATEGORIES.map((cat) => `
              <button type="button"
                class="map-pill ${state.mapSpotCategory === cat ? 'active' : ''}"
                style="padding:6px 11px;font-size:0.78rem;"
                data-action="map-spot-cat"
                data-category="${esc(cat)}">
                ${esc(cat)}
              </button>
            `).join('')}
          </div>
        </div>
      `;
    }

    const routeBannerHtml = state.mapActiveRoute ? `
      <div class="map-route-pill">
        <span>🧭 Chỉ đường tới ${esc(state.mapActiveRoute.targetName || 'đích')}${state.mapActiveRoute.distanceText ? ` • ${esc(state.mapActiveRoute.distanceText)}` : ''}</span>
        <button type="button" style="color:#fff;font-weight:800;padding:0 4px;" data-action="map-clear-route" aria-label="Xóa đường đi">✕</button>
      </div>
    ` : '';

    topEl.innerHTML = `
      <div class="map-overlay-row">
        <div class="map-pill-group map-mode-tabs map-tabs-bar" role="tablist" aria-label="Chế độ bản đồ trường EAUT">
          <button type="button" class="map-pill ${mode === 'buildings' ? 'active' : ''}" data-action="map-mode" data-mode="buildings">
            Tòa nhà
          </button>
          <button type="button" class="map-pill ${mode === 'subjects' ? 'active' : ''}" data-action="map-mode" data-mode="subjects">
            Môn học
          </button>
          <button type="button" class="map-pill ${mode === 'amenities' ? 'active' : ''}" data-action="map-mode" data-mode="amenities">
            Tiện ích
          </button>
        </div>
      </div>
      ${row2Html}
      ${routeBannerHtml}
    `;

    if (rightEl) {
      const nextDimLabel = state.mapViewMode === '3d' ? '2D' : '3D';
      const dimTitle = state.mapViewMode === '3d' ? 'Chuyển sang bản đồ 2D phẳng' : 'Chuyển sang bản đồ 3D nổi';
      rightEl.innerHTML = `
        <button type="button" class="map-right-btn map-control-btn" data-action="map-toggle-2d3d" title="${dimTitle}" aria-label="${dimTitle}">
          ${nextDimLabel}
        </button>
        <button type="button" class="map-right-btn map-control-btn ${state.mapUserLocated ? 'active' : ''}" data-action="map-locate" title="Định vị trên thiết bị (mô phỏng)" aria-label="Định vị trên thiết bị">
          ◎
        </button>
        <button type="button" class="map-right-btn map-control-btn" data-action="map-reset-camera" title="Đặt lại góc nhìn" aria-label="Đặt lại góc nhìn">
          ↺
        </button>
      `;
    }

    bottomEl.innerHTML = `
      <div class="map-pill-group" role="tablist" aria-label="Chuyển đổi cơ sở EAUT">
        ${CAMPUS_SWITCHER.map((c) => `
          <button type="button"
            class="map-pill ${state.mapCampus === c.id ? 'active' : ''}"
            data-action="map-campus"
            data-campus-id="${esc(c.id)}">
            📍 ${esc(c.label)}
          </button>
        `).join('')}
      </div>
    `;
  }

  function hideMapDetailCard() {
    state.mapDetailType = null;
    state.mapDetailItem = null;
    state.mapSelectedBuildingId = null;
    state.mapSelectedSubjectId = null;
    state.mapSelectedSpot = null;
    const card = document.getElementById('map-detail-card');
    if (card) {
      card.classList.add('hidden');
      card.innerHTML = '';
    }
  }

  function renderMapDetailCard(type, item) {
    const card = document.getElementById('map-detail-card');
    if (!card || !item) return;

    state.mapDetailType = type;
    state.mapDetailItem = item;
    const campusLabel = state.mapCampus === 'bn' ? 'Cơ sở Bắc Ninh (Võ Cường)' : 'Cơ sở Hà Nội (Phan Tây Nhạc)';
    const isRoutingThis = state.mapActiveRoute && state.mapActiveRoute.targetId === (item.buildingId || item.id);

    if (type === 'building') {
      state.mapSelectedBuildingId = item.id;
      const faculties = Array.isArray(item.faculties) ? item.faculties : [];
      const activeCount = item.activeStudents || 42;
      const primaryFac = faculties[0] || '';

      card.innerHTML = `
        <div class="map-detail-header">
          <div style="display:flex;align-items:center;gap:9px;min-width:0;">
            ${item.num != null ? `<span class="map-chip-num" style="min-width:26px;height:26px;font-size:0.8rem;background:${esc(item.pinColor || '#1d5bd6')};color:#fff;">${esc(item.num)}</span>` : ''}
            <h3 style="margin:0;">${esc(item.name)}</h3>
          </div>
          <button type="button" class="btn btn-icon" style="width:30px;height:30px;" data-action="close-map-detail" aria-label="Đóng">✕</button>
        </div>
        <div class="map-detail-meta">
          <span class="school-badge">👥 ${esc(activeCount)} sinh viên EAUT</span>
          <span class="verified-badge">📍 ${esc(campusLabel)}</span>
          ${faculties.slice(0, 3).map((fc) => `<span class="badge" style="background:var(--bg-surface-muted);color:var(--ink-secondary);">Khoa ${esc(fc)}</span>`).join('')}
        </div>
        <p class="map-detail-desc">
          ${esc(item.desc || 'Khu học tập và sinh hoạt sinh viên thuộc Trường Đại học Công nghệ Đông Á.')}
          ${item.rooms ? `<br/><strong>Phòng / Khu:</strong> ${esc(Array.isArray(item.rooms) ? item.rooms.join(', ') : item.rooms)}` : ''}
        </p>
        <div class="map-detail-actions">
          <button type="button" class="btn btn-outline btn-sm" style="flex:1;" data-action="${isRoutingThis ? 'map-clear-route' : 'map-route-to'}" data-target-id="${esc(item.id)}" data-target-name="${esc(item.name)}">
            ${isRoutingThis ? '✕ Xóa đường đi' : '🧭 Chỉ đường'}
          </button>
          <button type="button" class="btn btn-primary btn-sm" style="flex:1.25;" data-action="map-filter-building" data-campus-id="${esc(state.mapCampus)}" data-faculty="${esc(primaryFac)}">
            👀 Xem sinh viên khu này
          </button>
        </div>
      `;
    } else if (type === 'subject') {
      state.mapSelectedSubjectId = item.id;
      const hostBuilding = getAllCampusBuildings(state.mapCampus).find((b) => b.id === item.buildingId);
      const bName = hostBuilding ? hostBuilding.name : (item.buildingName || 'Giảng đường EAUT');
      const buddies = item.studyBuddies != null ? item.studyBuddies : (item.count || 18);

      card.innerHTML = `
        <div class="map-detail-header">
          <div>
            <h3>${esc(item.icon || '📚')} ${esc(item.name || item.title)}</h3>
          </div>
          <button type="button" class="btn btn-icon" style="width:30px;height:30px;" data-action="close-map-detail" aria-label="Đóng">✕</button>
        </div>
        <div class="map-detail-meta">
          <span class="school-badge">👥 ${esc(buddies)} bạn cùng môn</span>
          <span class="verified-badge">🏫 ${esc(bName)}</span>
        </div>
        <p class="map-detail-desc">
          ${item.schedule ? `🕒 <strong>Lịch học nhóm:</strong> ${esc(item.schedule)}<br/>` : ''}
          ${esc(item.desc || `Kết nối nhanh với sinh viên EAUT đang học ${item.name || 'môn này'} tại ${bName}.`)}
        </p>
        <div class="map-detail-actions">
          <button type="button" class="btn btn-outline btn-sm" style="flex:1;" data-action="${isRoutingThis ? 'map-clear-route' : 'map-route-to'}" data-target-id="${esc(item.buildingId || item.id)}" data-target-name="${esc(bName)}">
            ${isRoutingThis ? '✕ Xóa đường đi' : '🧭 Chỉ đường đến phòng'}
          </button>
          <button type="button" class="btn btn-primary btn-sm" style="flex:1.15;" data-action="map-filter-subject" data-campus-id="${esc(state.mapCampus)}" data-faculty="${esc(item.faculty || item.facultyCode || '')}" data-subject-name="${esc(item.name || item.title || '')}">
            📚 Tìm bạn cùng môn
          </button>
        </div>
      `;
    } else {
      state.mapSelectedSpot = item;
      card.innerHTML = `
        <div class="map-detail-header">
          <div>
            <h3>${esc(item.name)}</h3>
          </div>
          <button type="button" class="btn btn-icon" style="width:30px;height:30px;" data-action="close-map-detail" aria-label="Đóng">✕</button>
        </div>
        <div class="map-detail-meta">
          <span class="school-badge">${esc(item.category || 'Tiện ích')}</span>
          <span class="badge" style="background:var(--accent-gold-soft);color:var(--accent-gold);">★ ${esc(item.rating || '4.8')}</span>
          <span class="badge" style="background:var(--bg-surface-muted);color:var(--ink-secondary);">${esc(item.priceLabel || item.priceTier || '')}</span>
        </div>
        <p class="map-detail-desc">
          📍 ${esc(item.address || item.area || campusLabel)}<br/>
          ${item.vibe ? `✨ ${esc(item.vibe)}` : ''}
        </p>
        <div class="map-detail-actions">
          <button type="button" class="btn btn-outline btn-sm" style="flex:0.9;" data-action="${isRoutingThis ? 'map-clear-route' : 'map-route-to'}" data-target-id="${esc(item.id)}" data-target-name="${esc(item.name)}">
            ${isRoutingThis ? '✕ Hủy lộ trình' : '🧭 Chỉ đường'}
          </button>
          <button type="button" class="btn btn-primary btn-sm" style="flex:1.25;" data-action="map-invite-spot" data-spot-id="${esc(item.id)}">
            💌 Mời đi hẹn ở đây
          </button>
        </div>
      `;
    }

    card.classList.remove('hidden');
  }

  function applyMapSpotFilter() {
    if (!mapInstance || typeof mapInstance.setSpotFilter !== 'function') return;
    mapInstance.setSpotFilter({
      category: state.mapSpotCategory,
      priceTier: state.mapSpotPrice
    });
  }

  function mountOrUpdateMap() {
    renderMapOverlays();
    const canvas = document.getElementById('campus-map-canvas');
    if (!canvas) return;

    window.requestAnimationFrame(() => {
      if (!mapInstance) {
        if (typeof window.CampusMap3D !== 'function') {
          showToast('Không tìm thấy engine Bản đồ trường (map3d.js).', 'warn');
          return;
        }
        try {
          mapInstance = new window.CampusMap3D(canvas, {
            data: {
              ...(window.APP_DATA || {}),
              eautMap: state.eautMap,
              dateSpots: state.dateSpots,
              schoolGroups: state.schoolGroups
            },
            onSelectBuilding: (building) => {
              if (!building) return;
              state.mapSelectedBuildingId = building.id;
              renderMapOverlays();
              renderMapDetailCard('building', building);
            },
            onSelectSubject: (subject) => {
              if (!subject) return;
              state.mapSelectedSubjectId = subject.id;
              renderMapOverlays();
              renderMapDetailCard('subject', subject);
            },
            onSelectSpot: (spot) => {
              if (!spot) return;
              state.mapSelectedSpot = spot;
              renderMapDetailCard('spot', spot);
            },
            onRouteStateChange: (routeInfo) => {
              if (routeInfo && routeInfo.active !== false) {
                state.mapActiveRoute = {
                  targetId: routeInfo.targetId || (state.mapDetailItem && (state.mapDetailItem.buildingId || state.mapDetailItem.id)),
                  targetName: routeInfo.targetName || (state.mapDetailItem && (state.mapDetailItem.name || state.mapDetailItem.title)) || 'đích',
                  distanceText: routeInfo.label || routeInfo.distanceText || (routeInfo.distanceMeters ? `${routeInfo.distanceMeters}m • ~${routeInfo.walkMinutes || 2} phút đi bộ` : '')
                };
              } else {
                state.mapActiveRoute = null;
              }
              renderMapOverlays();
              if (state.mapDetailItem) renderMapDetailCard(state.mapDetailType, state.mapDetailItem);
            }
          });

          if (typeof mapInstance.setCampus === 'function') mapInstance.setCampus(state.mapCampus);
          if (typeof mapInstance.setMode === 'function') mapInstance.setMode(state.mapMode);
          if (typeof mapInstance.setViewMode === 'function') mapInstance.setViewMode(state.mapViewMode);
          if (typeof mapInstance.setTheme === 'function') mapInstance.setTheme(state.theme);
          if (typeof mapInstance.resize === 'function') mapInstance.resize();
        } catch (err) {
          console.error('CampusMap3D init error:', err);
          showToast('Có lỗi khi khởi tạo Bản đồ trường EAUT.', 'error');
        }
      } else if (typeof mapInstance.resize === 'function') {
        mapInstance.resize();
      }
    });
  }

  function openAddSpotModal() {
    const defaultArea = state.mapCampus === 'bn' ? 'Bắc Ninh (Võ Cường)' : 'Hà Nội (Phan Tây Nhạc)';
    openModal(`
      <div class="modal-card cc-modal-shell">
        <div class="modal-header">
          <h3>+ Thêm quán / tiện ích quanh EAUT</h3>
          <button type="button" class="btn btn-icon" data-modal-close aria-label="Đóng">✕</button>
        </div>
        <form id="cc-add-spot-form">
          <div class="modal-body">
            <div class="form-grid-2">
              <div class="form-group" style="grid-column:1 / -1;">
                <label for="spot-name" class="form-label">Tên quán / địa điểm *</label>
                <input id="spot-name" class="form-input" type="text" required placeholder="VD: Cà Phê Phố Phan Tây Nhạc" maxlength="60" />
              </div>
              <div class="form-group">
                <label for="spot-area" class="form-label">Cơ sở / Khu vực</label>
                <select id="spot-area" class="form-select">
                  ${SPOT_AREAS.map((a) => `<option value="${esc(a)}" ${defaultArea === a ? 'selected' : ''}>${esc(a)}</option>`).join('')}
                </select>
              </div>
              <div class="form-group">
                <label for="spot-category" class="form-label">Danh mục</label>
                <select id="spot-category" class="form-select">
                  ${AMENITY_CATEGORIES.filter((c) => c !== 'Tất cả').map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join('')}
                </select>
              </div>
              <div class="form-group">
                <label for="spot-price" class="form-label">Mức giá</label>
                <select id="spot-price" class="form-select">
                  <option value="Miễn phí">Miễn phí</option>
                  <option value="Dưới 50k">Dưới 50k (20k – 45k)</option>
                  <option value="50k–150k" selected>50k–150k (60k – 120k)</option>
                  <option value="Trên 150k">Trên 150k (160k – 240k)</option>
                </select>
              </div>
              <div class="form-group">
                <label for="spot-address" class="form-label">Địa chỉ ngắn</label>
                <input id="spot-address" class="form-input" type="text" placeholder="VD: Phố Phan Tây Nhạc, Xuân Phương" maxlength="80" />
              </div>
              <div class="form-group" style="grid-column:1 / -1;">
                <label for="spot-vibe" class="form-label">Mô tả vibe / điểm đặc biệt</label>
                <textarea id="spot-vibe" class="form-textarea" placeholder="VD: Cách cổng EAUT 3 phút đi bộ, wifi mạnh, có bàn học nhóm..."></textarea>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-outline" data-modal-close>Hủy</button>
            <button type="submit" class="btn btn-primary">📍 Thêm lên Bản đồ trường</button>
          </div>
        </form>
      </div>
    `, 'add-spot', 'Thêm quán mới');
  }

  function openQuickSpotInviteModal(spot) {
    const matches = getVisibleMatches().filter((m) => m.status !== 'expired');
    if (matches.length === 0) {
      showToast('Bạn chưa có kết nối nào đang mở — hãy thả tim ở Khám phá trước nhé!', 'warn');
      switchTab('discover');
      return;
    }

    openModal(`
      <div class="modal-card cc-modal-shell">
        <div class="modal-header">
          <h3>💌 Mời đi hẹn tại ${esc(spot.name)}</h3>
          <button type="button" class="btn btn-icon" data-modal-close aria-label="Đóng">✕</button>
        </div>
        <form id="cc-map-invite-form" data-spot-id="${esc(spot.id)}">
          <div class="modal-body">
            <div class="date-invite-card" style="width:100%;">
              <span class="date-invite-tag">📍 ${esc(spot.category)} • ${esc(spot.area || 'EAUT')}</span>
              <h4>${esc(spot.name)}</h4>
              <p>${esc(spot.vibe || spot.address || '')}</p>
            </div>
            <div class="form-group">
              <label for="invite-match-select" class="form-label">Chọn người bạn muốn rủ</label>
              <select id="invite-match-select" class="form-select">
                ${matches.map((m) => {
                  const p = getProfileById(m.profileId);
                  return `<option value="${esc(m.id)}">${esc(p.name)} (Khoa ${esc(p.schoolCode)})</option>`;
                }).join('')}
              </select>
            </div>
            <div class="form-group">
              <label for="invite-time-input" class="form-label">Thời gian đề xuất</label>
              <input id="invite-time-input" class="form-input" type="text" value="Chiều thứ 6 sau ca học (17:30)" required />
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-outline" data-modal-close>Hủy</button>
            <button type="submit" class="btn btn-primary">✈ Gửi lời mời hẹn</button>
          </div>
        </form>
      </div>
    `, 'map-invite', 'Mời đi hẹn');
  }

  /* --------------------------------------------------------------------------
     5. Tab 3 — Lượt thích & Secret Crush (#likes-root)
     -------------------------------------------------------------------------- */

  function renderLikes() {
    const root = document.getElementById('likes-root');
    if (!root) return;

    const isPro = Boolean(state.currentUser.isPro);
    const likesMeProfiles = getVisibleLikesMe();
    const isReceived = state.likesSubTab === 'received';

    let bodyHtml = '';

    if (isReceived) {
      const cardsHtml = likesMeProfiles.length === 0
        ? `<div class="empty-state">
             <div class="empty-state-icon">💙</div>
             <h3 style="margin:0;">Bạn đã phản hồi hết các lượt thích hiện có!</h3>
             <p style="margin:0;font-size:0.88rem;">Khám phá thêm bạn mới EAUT hoặc chọn Secret Crush ngay bên dưới nhé.</p>
           </div>`
        : `<div class="likes-grid">
            ${likesMeProfiles.map((p, idx) => {
              const locked = !isPro && idx >= 1;
              const imgUri = getProfilePhoto(p, 0).svgDataUri;
              return `
                <article class="like-card ${locked ? 'locked' : ''}">
                  <div class="like-card-photo">
                    <img src="${esc(imgUri)}" alt="${esc(p.name)}" />
                    ${locked ? `
                      <div class="pro-blur-lock">
                        <span class="pro-badge">🔒 Pro</span>
                        <div style="font-size:0.84rem;font-weight:700;">Mở khóa để xem ai thích bạn</div>
                        <button type="button" class="btn btn-primary btn-xs" data-action="open-pro" data-pro-reason="Bản thường xem được 1 người mỗi ngày. Nâng cấp CrushEAUT Pro (20.000 đ/năm) để mở toàn bộ!">
                          Mở khóa ngay
                        </button>
                      </div>
                    ` : ''}
                  </div>
                  <div class="like-card-body">
                    <h4 class="like-card-name">${locked ? 'Sinh viên EAUT ẩn danh' : `${esc(p.name)}, ${esc(p.age)}`}</h4>
                    <p class="like-card-meta">${locked ? `Khoa ${esc(p.schoolCode)} • Đã xác thực` : `${esc(p.major)} • Khoa ${esc(p.schoolCode)}`}</p>
                    ${locked ? `
                      <button type="button" class="btn btn-secondary btn-sm w-full" data-action="open-pro" data-pro-reason="Nâng cấp CrushEAUT Pro để mở khóa toàn bộ danh sách Ai thích bạn.">
                        🔒 Mở với Pro
                      </button>
                    ` : `
                      <div class="like-card-actions">
                        <button type="button" class="btn btn-outline btn-sm" data-action="likes-remove" data-profile-id="${esc(p.id)}">✕ Xóa</button>
                        <button type="button" class="btn btn-primary btn-sm" data-action="likes-match-back" data-profile-id="${esc(p.id)}">♥ Thích lại</button>
                      </div>
                    `}
                  </div>
                </article>
              `;
            }).join('')}
          </div>`;

      const selectedSet = new Set(state.selectedSecretCrushIds);
      const pool = state.secretCrushPool;
      const limit = state.secretCrushExpanded ? pool.length : Math.min(pool.length, 10);
      const visiblePool = pool.slice(0, limit);
      const hasMore = pool.length > 10;

      bodyHtml = `
        <section>
          <div class="likes-section-head">
            <div>
              <h2>Ai thích bạn (${likesMeProfiles.length})</h2>
              <p class="text-secondary" style="margin:3px 0 0;font-size:0.84rem;">
                ${isPro ? '👑 Đã mở khóa toàn bộ lượt thích nhờ CrushEAUT Pro.' : 'Bản thường xem được 1 người mỗi ngày — nâng cấp Pro để mở khóa toàn bộ.'}
              </p>
            </div>
            ${!isPro ? '<button type="button" class="pro-badge" data-action="open-pro" data-pro-reason="Mở khóa toàn bộ thẻ bị mờ trong mục Ai thích bạn với CrushEAUT Pro.">🔒 Mở khóa toàn bộ</button>' : ''}
          </div>
          ${cardsHtml}
        </section>

        <section class="secret-crush-section">
          <div class="crush-header">
            <div>
              <h3>💙 Secret Crush EAUT</h3>
              <p>Lưu tối đa 9 sinh viên EAUT bạn thầm thích. Chỉ thông báo trùng khớp khi cả hai cùng chọn nhau!</p>
            </div>
            <span class="crush-counter">${state.selectedSecretCrushIds.length}/9</span>
          </div>

          <div class="crush-grid">
            ${visiblePool.map((item) => {
              const isSelected = selectedSet.has(item.id);
              const isMatched = Boolean(item.matched);
              const avatar = item.avatarSvg || makeFallbackSvg(item.name);
              return `
                <button type="button"
                  class="crush-item ${isMatched ? 'matched' : ''}"
                  data-action="toggle-secret-crush"
                  data-crush-id="${esc(item.id)}"
                  ${isMatched ? 'disabled' : ''}
                  title="${isMatched ? 'Đã kết nối' : (isSelected ? 'Bỏ chọn Secret Crush' : 'Chọn làm Secret Crush')}">
                  <div class="crush-avatar ${isSelected && !isMatched ? 'selected' : ''} ${isMatched ? 'matched' : ''}">
                    <img src="${esc(avatar)}" alt="${esc(item.name)}" />
                  </div>
                  <span class="crush-name">${esc(item.name)}</span>
                  ${isMatched
                    ? '<span class="crush-matched-pill">Đã kết nối</span>'
                    : `<span class="crush-school">Khoa ${esc(item.schoolCode || 'EAUT')}</span>`}
                </button>
              `;
            }).join('')}
          </div>

          ${hasMore ? `
            <div style="text-align:center;margin-top:16px;">
              <button type="button" class="btn btn-secondary btn-sm" data-action="toggle-crush-expand">
                ${state.secretCrushExpanded ? 'Thu gọn danh sách' : `Xem thêm (${pool.length - 10} người)`}
              </button>
            </div>
          ` : ''}
        </section>
      `;
    } else if (!isPro) {
      bodyHtml = `
        <div class="empty-state">
          <span class="pro-badge" style="font-size:0.78rem;padding:5px 12px;">🔒 TÍNH NĂNG CRUSHEAUT PRO</span>
          <h3 style="margin:4px 0 0;">Xem lại danh sách "Bạn đã thích"</h3>
          <p style="margin:0;max-width:440px;font-size:0.9rem;">
            Bạn đã thả tim <strong>${state.likedByMe.length}</strong> hồ sơ trong phiên này. Nâng cấp CrushEAUT Pro (20.000 đ/năm hoặc nhập mã ưu đãi) để mở lại hồ sơ bạn đã thích!
          </p>
          <button type="button" class="btn btn-primary" data-action="open-pro" data-pro-reason="Mở khóa tab Bạn đã thích với CrushEAUT Pro.">
            👑 Mở khóa CrushEAUT Pro
          </button>
        </div>
      `;
    } else {
      const sentItems = state.likedByMe
        .filter((item) => !state.blockedIds.includes(item.profileId))
        .map((item) => ({ ...item, profile: getProfileById(item.profileId) }))
        .filter((item) => item.profile);

      bodyHtml = sentItems.length === 0
        ? `<div class="empty-state">
             <div class="empty-state-icon">💌</div>
             <h3 style="margin:0;">Bạn chưa thả tim hồ sơ nào</h3>
             <p style="margin:0;font-size:0.88rem;">Quay lại tab Khám phá để thả tim hoặc gửi Super Like nhé!</p>
             <button type="button" class="btn btn-primary btn-sm" data-action="goto-discover">Tới Khám phá</button>
           </div>`
        : `<div class="likes-grid">
            ${sentItems.map(({ profile: p, superLike, time }) => {
              const match = state.matches.find((m) => m.profileId === p.id);
              return `
                <article class="like-card">
                  <div class="like-card-photo">
                    <img src="${esc(getProfilePhoto(p, 0).svgDataUri)}" alt="${esc(p.name)}" />
                  </div>
                  <div class="like-card-body">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                      <h4 class="like-card-name">${esc(p.name)}, ${esc(p.age)}</h4>
                      ${superLike ? '<span class="badge" style="background:var(--primary-soft);color:var(--primary);">★ Super</span>' : ''}
                    </div>
                    <p class="like-card-meta">Khoa ${esc(p.schoolCode)} • Đã thích lúc ${esc(time)}</p>
                    ${match
                      ? `<button type="button" class="btn btn-primary btn-sm w-full" data-action="open-chat-match" data-match-id="${esc(match.id)}">💬 Mở trò chuyện</button>`
                      : `<button type="button" class="btn btn-secondary btn-sm w-full" data-action="open-compliment" data-profile-id="${esc(p.id)}">✈ Gửi lời khen</button>`}
                  </div>
                </article>
              `;
            }).join('')}
          </div>`;
    }

    root.innerHTML = `
      <div class="likes-layout">
        <div class="segmented-tabs" role="tablist">
          <button type="button" class="segmented-tab ${isReceived ? 'active' : ''}" data-action="likes-tab" data-subtab="received">
            Thích bạn ${likesMeProfiles.length ? `(${likesMeProfiles.length})` : ''}
          </button>
          <button type="button" class="segmented-tab ${!isReceived ? 'active' : ''}" data-action="likes-tab" data-subtab="sent">
            <span>Bạn đã thích</span>
            ${!isPro ? '<span class="pro-badge">🔒 Pro</span>' : `<span>(${state.likedByMe.length})</span>`}
          </button>
        </div>
        ${bodyHtml}
      </div>
    `;
  }

  function handleToggleSecretCrush(crushId) {
    const item = state.secretCrushPool.find((c) => c.id === crushId);
    if (!item || item.matched) return;

    const idx = state.selectedSecretCrushIds.indexOf(crushId);
    if (idx >= 0) {
      state.selectedSecretCrushIds.splice(idx, 1);
      showToast(`Đã bỏ ${item.name} khỏi danh sách Secret Crush.`, 'info', 2000);
      renderLikes();
      return;
    }

    if (state.selectedSecretCrushIds.length >= 9) {
      showToast('Bạn chỉ có thể chọn tối đa 9 Secret Crush cùng lúc!', 'warn');
      return;
    }

    state.selectedSecretCrushIds.push(crushId);

    if (item.mutualSecret) {
      item.matched = true;
      let profile = (item.profileId && getProfileById(item.profileId))
        || state.profiles.find((p) => p.isSecretCrushMutual || (p.name === item.name && p.schoolCode === item.schoolCode));

      if (!profile) {
        const fac = findFacultyByCode(item.schoolCode);
        profile = {
          id: `sc_${item.id}`,
          name: item.name,
          age: 20,
          gender: 'Nữ',
          schoolCode: item.schoolCode || 'QTKD',
          schoolName: fac ? fac.name : 'Đại học Công nghệ Đông Á (EAUT)',
          major: 'Quản trị Kinh doanh',
          year: 'Năm 2',
          campus: 'Cơ sở Hà Nội (Phan Tây Nhạc)',
          hometown: 'Hà Nội',
          height: 164,
          weight: 50,
          intent: 'Hẹn hò và tìm hiểu',
          bio: 'Không ngờ cậu cũng chọn tớ trong Secret Crush EAUT luôn đó!',
          hobbies: ['Cà phê specialty', 'Chụp ảnh film', 'Cầu lông'],
          verified: true,
          likesUser: true,
          isSecretCrushMutual: true,
          photos: [{ id: 'sc_p1', label: 'Ảnh 1', caption: 'Secret Crush EAUT', svgDataUri: item.avatarSvg || makeFallbackSvg(item.name) }],
          fbHandle: `fb.com/${item.id}.eaut.demo`,
          igHandle: `@${item.id}.eaut`
        };
        state.profiles.push(profile);
      }

      const match = ensureMatchForProfile(profile.id, 'new');
      match.closeness = Math.max(match.closeness, 36);
      match.messages.push({
        id: uid('msg'),
        from: 'system',
        text: `💙 Secret Crush trùng khớp! Cả bạn và ${profile.name} đều bí mật chọn nhau.`,
        time: formatNowTime()
      });

      updateGlobalBadges();
      renderLikes();
      openMatchCelebrationModal(
        profile,
        match,
        'Secret Crush trùng khớp! 💙',
        `Bất ngờ chưa! ${profile.name} (Khoa ${profile.schoolCode} • EAUT) cũng đã thêm bạn vào danh sách Secret Crush của họ!`
      );
      return;
    }

    showToast(`Đã bí mật lưu ${item.name} vào Secret Crush (${state.selectedSecretCrushIds.length}/9).`, 'success', 2300);
    renderLikes();
  }

  /* --------------------------------------------------------------------------
     6. Tab 4 — Trò chuyện (#chat-root)
     -------------------------------------------------------------------------- */

  function renderChatListSections() {
    const body = document.getElementById('cc-chat-list-body');
    if (!body) return;

    const q = state.chatSearch.trim().toLowerCase();
    const all = getVisibleMatches().filter((m) => {
      if (!q) return true;
      const p = getProfileById(m.profileId);
      return p && (p.name.toLowerCase().includes(q) || (p.schoolCode || '').toLowerCase().includes(q));
    });

    const newMatches = all.filter((m) => m.status === 'new');
    const activeMatches = all.filter((m) => m.status === 'active');
    const expiredMatches = all.filter((m) => m.status === 'expired');

    const renderRow = (m) => {
      const p = getProfileById(m.profileId);
      const isSelected = state.activeMatchId === m.id;
      const avatar = getProfilePhoto(p, 0).svgDataUri;
      const lastMsg = m.messages[m.messages.length - 1];

      let preview = 'Gửi tin nhắn đầu tiên ngay nhé!';
      if (m.status === 'new') preview = 'Gửi tin nhắn đầu tiên trước khi hết 24 giờ!';
      else if (m.status === 'expired') preview = 'Đã qua 24 giờ mà chưa có tin nhắn đầu tiên.';
      else if (lastMsg) {
        if (lastMsg.dateInvite) preview = `📍 Lời mời hẹn: ${lastMsg.dateInvite.spotName}`;
        else if (lastMsg.contactCard) preview = '🪪 Đã chia sẻ danh thiếp FB/IG';
        else preview = lastMsg.text;
      }

      return `
        <button type="button"
          class="match-item ${isSelected ? 'active' : ''} ${m.status === 'expired' ? 'expired' : ''}"
          data-action="select-match"
          data-match-id="${esc(m.id)}">
          <div style="position:relative;flex-shrink:0;">
            <img class="match-avatar" src="${esc(avatar)}" alt="${esc(p.name)}" />
            ${m.unread > 0 && m.status !== 'expired' ? '<span class="cc-unread-dot" aria-hidden="true"></span>' : ''}
          </div>
          <div class="match-info">
            <div class="match-info-top">
              <span class="match-name">${esc(p.name)}</span>
              ${m.status === 'new'
                ? `<span class="expiry-badge">⏱ Còn ${esc(m.hoursLeft)} giờ</span>`
                : m.status === 'expired'
                  ? '<span class="expiry-badge expired">Hết hạn</span>'
                  : `<span class="text-muted" style="font-size:0.72rem;">${esc(lastMsg ? lastMsg.time : '')}</span>`}
            </div>
            <p class="match-preview">${esc(preview)}</p>
          </div>
        </button>
      `;
    };

    const renderSection = (title, items, emptyNote) => `
      <div class="chat-section">
        <div class="chat-section-title">
          <span>${esc(title)}</span>
          <span>${items.length}</span>
        </div>
        ${items.length
          ? items.map(renderRow).join('')
          : (emptyNote ? `<div class="text-muted" style="font-size:0.8rem;padding:4px 10px;">${esc(emptyNote)}</div>` : '')}
      </div>
    `;

    body.innerHTML = `
      ${renderSection('Kết nối mới', newMatches, 'Chưa có kết nối mới.')}
      ${renderSection('Tin nhắn', activeMatches, 'Chưa có hội thoại nào.')}
      ${renderSection('Đã hết hạn', expiredMatches, '')}
    `;
  }

  function renderChatRoom() {
    const pane = document.getElementById('cc-chat-room-pane');
    if (!pane) return;

    const match = getVisibleMatches().find((m) => m.id === state.activeMatchId);
    if (!match) {
      pane.innerHTML = `
        <div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:28px;text-align:center;">
          <div class="empty-state-icon" style="margin-bottom:12px;">💬</div>
          <h3 style="margin:0 0 6px;">Chọn một cuộc trò chuyện</h3>
          <p class="text-secondary" style="margin:0;max-width:340px;font-size:0.88rem;">
            Nhắn tin trong vòng 24 giờ cho Kết nối mới để giữ lửa, chọn điểm hẹn quanh EAUT từ Bản đồ trường hoặc trao đổi danh thiếp FB/IG!
          </p>
        </div>
      `;
      return;
    }

    const p = getProfileById(match.profileId);
    const avatar = getProfilePhoto(p, 0).svgDataUri;
    const isExpired = match.status === 'expired';
    const isTyping = Boolean(state.typingMatchIds[match.id]);

    const messagesHtml = match.messages.length === 0
      ? `<div class="chat-bubble-row system">
           <div class="chat-bubble system">
             ${isExpired
               ? '⏳ Đã qua 24 giờ mà chưa có tin nhắn đầu tiên.'
               : `✨ Bạn và ${esc(p.name)} vừa kết nối! Gửi tin nhắn đầu tiên ngay (còn ${esc(match.hoursLeft)} giờ).`}
           </div>
         </div>`
      : match.messages.map((msg) => {
          if (msg.from === 'system') {
            return `<div class="chat-bubble-row system"><div class="chat-bubble system">${esc(msg.text)}</div></div>`;
          }
          const cls = msg.from === 'me' ? 'me' : 'them';
          return `
            <div class="chat-bubble-row ${cls}">
              <div class="chat-bubble ${cls}">
                ${msg.quotedPhoto ? `
                  <div class="quoted-photo-card">
                    <img src="${esc(msg.quotedPhoto.svgDataUri)}" alt="${esc(msg.quotedPhoto.label)}" />
                    <div>
                      <div class="quoted-photo-label">Đã trả lời ${esc(msg.quotedPhoto.label || 'Ảnh')}</div>
                      <div style="font-size:0.75rem;opacity:0.85;">Lời khen trước khi kết nối</div>
                    </div>
                  </div>
                ` : ''}

                ${msg.text ? `<div>${esc(msg.text)}</div>` : ''}

                ${msg.dateInvite ? `
                  <div class="date-invite-card" style="margin-top:8px;">
                    <span class="date-invite-tag">📍 Lời mời hẹn hò</span>
                    <h4>${esc(msg.dateInvite.spotName)}</h4>
                    <p>Khu vực: ${esc(msg.dateInvite.area)}</p>
                    <p style="font-weight:700;margin-top:4px;color:var(--primary);">🕒 ${esc(msg.dateInvite.timeText)}</p>
                  </div>
                ` : ''}

                ${msg.contactCard ? `
                  <div class="contact-card-bubble" style="margin-top:8px;">
                    <div class="contact-card-title">🪪 Danh thiếp kết nối</div>
                    <div class="contact-card-row"><span>Facebook</span><strong>${esc(msg.contactCard.fb || 'Chưa cập nhật')}</strong></div>
                    <div class="contact-card-row"><span>Instagram</span><strong>${esc(msg.contactCard.ig || 'Chưa cập nhật')}</strong></div>
                  </div>
                ` : ''}
              </div>
              <span class="chat-bubble-time">${esc(msg.time || '')}</span>
            </div>
          `;
        }).join('');

    pane.innerHTML = `
      <header class="chat-room-header">
        <div class="chat-room-peer">
          <button type="button" class="btn btn-icon chat-back-btn" data-action="chat-back" aria-label="Quay lại danh sách" title="Quay lại danh sách">‹</button>
          <img class="match-avatar" style="width:42px;height:42px;" src="${esc(avatar)}" alt="${esc(p.name)}" />
          <div class="chat-room-peer-info">
            <h3>${esc(p.name)}</h3>
            <p>Khoa ${esc(p.schoolCode)} • <span style="color:var(--accent-green);font-weight:700;">✓ Đã xác thực @eaut.edu.vn</span></p>
          </div>
        </div>
        <span class="closeness-badge">💙 Độ thân thiết ${esc(match.closeness)}%</span>
      </header>

      <div class="chat-action-bar">
        ${!isExpired ? `
          <button type="button" class="btn btn-secondary btn-xs" data-action="chat-pick-spot" data-match-id="${esc(match.id)}">
            📍 Chọn chỗ hẹn
          </button>
          <button type="button" class="btn ${match.contactShared ? 'btn-primary' : 'btn-outline'} btn-xs" data-action="chat-send-contact" data-match-id="${esc(match.id)}">
            🪪 ${match.contactShared ? 'Đã gửi danh thiếp' : 'Gửi danh thiếp'}
          </button>
        ` : ''}
        <button type="button" class="btn btn-ghost btn-xs" data-action="open-block" data-profile-id="${esc(p.id)}">Chặn</button>
        <button type="button" class="btn btn-ghost btn-xs" data-action="open-report" data-profile-id="${esc(p.id)}">Báo cáo</button>
        <button type="button" class="btn btn-danger btn-xs" data-action="chat-delete" data-match-id="${esc(match.id)}">Xóa đoạn chat</button>
      </div>

      <div class="chat-messages" id="cc-chat-messages-scroll">
        <span class="chat-time-divider">Hôm nay</span>
        ${messagesHtml}
        ${isTyping ? `
          <div class="chat-bubble-row them">
            <div class="chat-bubble them" style="font-style:italic;opacity:0.78;">${esc(p.name)} đang nhập...</div>
          </div>
        ` : ''}
      </div>

      ${isExpired ? `
        <div class="chat-composer" style="justify-content:center;flex-wrap:wrap;font-size:0.86rem;">
          <span class="text-secondary">Đã qua 24 giờ mà chưa có tin nhắn đầu tiên.</span>
          ${state.currentUser.isPro
            ? `<button type="button" class="btn btn-primary btn-xs" data-action="chat-revive" data-match-id="${esc(match.id)}">👑 Mở lại kết nối (Pro)</button>`
            : `<button type="button" class="pro-badge" data-action="open-pro" data-pro-reason="CrushEAUT Pro cho phép mở lại kết nối đã hết hạn 24 giờ.">🔒 Mở lại với Pro</button>`}
        </div>
      ` : `
        <form id="cc-chat-composer" class="chat-composer" data-match-id="${esc(match.id)}">
          <input id="cc-chat-input" class="form-input" type="text" placeholder="Viết tin nhắn..." autocomplete="off" />
          <button type="submit" class="btn btn-primary" aria-label="Gửi tin nhắn">➤</button>
        </form>
      `}
    `;

    const scroller = document.getElementById('cc-chat-messages-scroll');
    if (scroller) scroller.scrollTop = scroller.scrollHeight;
  }

  function renderChat() {
    const root = document.getElementById('chat-root');
    if (!root) return;

    const visible = getVisibleMatches();
    if (state.activeMatchId && !visible.some((m) => m.id === state.activeMatchId)) {
      state.activeMatchId = null;
    }
    if (!state.activeMatchId && window.innerWidth > 960 && visible.length > 0) {
      const firstActive = visible.find((m) => m.status === 'active') || visible[0];
      state.activeMatchId = firstActive.id;
      firstActive.unread = 0;
      updateGlobalBadges();
    }

    root.innerHTML = `
      <div class="chat-layout ${state.activeMatchId ? 'room-open' : ''}" id="cc-chat-layout">
        <aside class="chat-sidebar">
          <div class="chat-search-box">
            <input id="cc-chat-search" class="form-input" type="search" placeholder="🔍 Tìm theo tên..." value="${esc(state.chatSearch)}" style="border-radius:var(--radius-pill);padding:9px 14px;" />
          </div>
          <div class="chat-list-scroll" id="cc-chat-list-body"></div>
        </aside>
        <section class="chat-room" id="cc-chat-room-pane"></section>
      </div>
    `;

    const searchInput = document.getElementById('cc-chat-search');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        state.chatSearch = e.target.value;
        renderChatListSections();
      });
    }

    renderChatListSections();
    renderChatRoom();
  }

  function generateStudentReply(profile, userText, kind) {
    const t = (userText || '').toLowerCase();
    if (kind === 'dateInvite') {
      return `Chỗ đó gần trường quá tiện luôn! Sinh viên Khoa ${profile.schoolCode} tụi mình cũng hay qua đó, chốt lịch nhé ✨`;
    }
    if (kind === 'contactCard') {
      return `Mình lưu FB/IG của cậu rồi nha! Nick mình là ${profile.igHandle || '@eaut.student'}, để mình kết bạn liền 😊`;
    }
    if (kind === 'compliment') {
      return `Cảm ơn lời khen dễ thương của cậu nha! Cậu đang học ở ${state.currentUser.campus || 'Cơ sở Hà Nội'} đúng không?`;
    }
    if (t.includes('cà phê') || t.includes('cafe') || t.includes('coffee')) {
      return 'Mình cực kỳ mê ngồi cà phê quanh Phan Tây Nhạc sau ca học luôn! Cậu hay ngồi quán nào? ☕';
    }
    if (t.includes('bắc ninh') || t.includes('hà nội') || t.includes('polyco') || t.includes('tòa eaut')) {
      return 'Haha chuẩn dân EAUT rồi! Tuần này cậu có nhiều ca thực hành ở Tòa EAUT hay Polyco không? 😄';
    }
    if (t.includes('chào') || t.includes('hi') || t.includes('hello')) {
      return `Chào cậu nha! Rất vui được trùng khớp với đồng môn Khoa ${state.currentUser.schoolCode || 'EAUT'}, tuần này có bận đồ án không?`;
    }
    const defaults = [
      'Nghe thú vị ghê! Cậu kể thêm đi, mình cũng đang muốn tìm bạn cùng gu trong trường EAUT đó 😊',
      'Haha hợp ý mình quá! Cuối tuần này cậu rảnh đi cà phê hay học nhóm không?',
      `Đúng chất sinh viên Khoa ${state.currentUser.schoolCode || 'EAUT'} luôn! Khi nào tan ca ghé Bản đồ trường chọn quán gần đây nha ✨`
    ];
    return defaults[Math.floor(Math.random() * defaults.length)];
  }

  function scheduleSimulatedReply(matchId, userText, kind = 'text') {
    if (replyTimers.has(matchId)) {
      window.clearTimeout(replyTimers.get(matchId));
      replyTimers.delete(matchId);
    }

    state.typingMatchIds[matchId] = true;
    if (state.activeTab === 'chat' && state.activeMatchId === matchId) renderChatRoom();

    const timer = window.setTimeout(() => {
      replyTimers.delete(matchId);
      delete state.typingMatchIds[matchId];
      const match = state.matches.find((m) => m.id === matchId);
      if (!match || state.blockedIds.includes(match.profileId)) return;
      const profile = getProfileById(match.profileId);
      if (!profile) return;

      match.messages.push({
        id: uid('msg'),
        from: 'them',
        text: generateStudentReply(profile, userText, kind),
        time: formatNowTime()
      });
      match.closeness = Math.min(100, (match.closeness || 20) + 3);
      if (state.activeTab !== 'chat' || state.activeMatchId !== matchId) {
        match.unread = (match.unread || 0) + 1;
      }

      updateGlobalBadges();
      if (state.activeTab === 'chat') {
        renderChatListSections();
        if (state.activeMatchId === matchId) renderChatRoom();
      }
    }, 900);

    replyTimers.set(matchId, timer);
  }

  function sendChatMessage(matchId, payload) {
    const match = state.matches.find((m) => m.id === matchId);
    if (!match || match.status === 'expired') return;

    const wasNew = match.status === 'new';
    match.status = 'active';
    match.unread = 0;
    match.closeness = Math.min(100, (match.closeness || 20) + (payload.closenessBoost || 5));

    match.messages.push({
      id: uid('msg'),
      from: 'me',
      text: payload.text || '',
      time: formatNowTime(),
      quotedPhoto: payload.quotedPhoto || null,
      dateInvite: payload.dateInvite || null,
      contactCard: payload.contactCard || null
    });

    if (wasNew) {
      showToast('✨ Kết nối mới đã chuyển sang Tin nhắn — không còn giới hạn 24 giờ!', 'success', 2400);
    }

    updateGlobalBadges();
    if (state.activeTab === 'chat') {
      renderChatListSections();
      renderChatRoom();
    }

    scheduleSimulatedReply(matchId, payload.text, payload.kind || 'text');
  }

  function renderSpotPickerRows(areaFilter) {
    const spots = state.dateSpots.filter((s) => spotAreaMatches(s.area, areaFilter));
    return spots.map((s) => `
      <div class="setting-row" style="padding:11px 14px;">
        <div style="min-width:0;">
          <h4 style="margin:0 0 2px;font-size:0.9rem;">${esc(s.name)}</h4>
          <p style="margin:0;font-size:0.78rem;">${esc(s.category)} • ${esc(s.area)} • ${esc(s.priceLabel || s.priceTier)}</p>
        </div>
        <button type="button" class="btn btn-primary btn-xs" data-action="send-picked-spot" data-spot-id="${esc(s.id)}">Mời</button>
      </div>
    `).join('');
  }

  function openChatSpotPickerModal(matchId) {
    const match = state.matches.find((m) => m.id === matchId);
    if (!match) return;
    const p = getProfileById(match.profileId);

    openModal(`
      <div class="modal-card cc-modal-shell" id="cc-spot-picker-modal" data-match-id="${esc(matchId)}">
        <div class="modal-header">
          <h3>📍 Chọn chỗ hẹn quanh EAUT với ${esc(p ? p.name : 'bạn ấy')}</h3>
          <button type="button" class="btn btn-icon" data-modal-close aria-label="Đóng">✕</button>
        </div>
        <div class="modal-body">
          <div class="filter-chip-grid">
            ${['Tất cả', ...SPOT_AREAS].map((area, idx) => `
              <button type="button" class="filter-chip ${idx === 0 ? 'active' : ''}" data-action="picker-filter-area" data-area="${esc(area)}">
                ${esc(area)}
              </button>
            `).join('')}
          </div>
          <div class="form-group">
            <label for="cc-picker-time" class="form-label">Thời gian hẹn</label>
            <input id="cc-picker-time" class="form-input" type="text" value="Chiều thứ 6 sau ca học (17:30)" />
          </div>
          <div id="cc-picker-spots-list" style="display:flex;flex-direction:column;gap:8px;max-height:280px;overflow-y:auto;">
            ${renderSpotPickerRows('Tất cả')}
          </div>
        </div>
      </div>
    `, 'spot-picker', 'Chọn chỗ hẹn');
  }

  /* --------------------------------------------------------------------------
     7. Tab 5 — Hồ sơ (#profile-root)
     -------------------------------------------------------------------------- */

  function renderProfile() {
    const root = document.getElementById('profile-root');
    if (!root) return;

    const u = state.currentUser;
    const pct = computeProfileCompletion();
    const tab = state.profileSubTab;
    const allFaculties = getAllFaculties();

    let contentHtml = '';

    if (tab === 'preview') {
      const photos = Array.isArray(u.photos) ? u.photos : [];
      const tiles = [];
      for (let i = 0; i < 6; i++) {
        if (photos[i]) {
          tiles.push(`
            <div class="photo-grid-item">
              <img src="${esc(photos[i].svgDataUri)}" alt="${esc(photos[i].label || `Ảnh ${i + 1}`)}" />
              <span class="photo-grid-label">${esc(photos[i].label || `Ảnh ${i + 1}`)}</span>
            </div>
          `);
        } else {
          tiles.push(`
            <button type="button" class="photo-grid-item cc-photo-add-tile" data-action="profile-add-demo-photo">
              <span style="font-size:1.4rem;">+</span>
              <span>Thêm ảnh</span>
            </button>
          `);
        }
      }

      contentHtml = `
        <div class="profile-preview-grid">
          <aside class="profile-summary-card">
            <div class="profile-avatar-ring">
              <img src="${esc(getUserAvatar())}" alt="${esc(u.name)}" />
            </div>
            <div>
              <h2>${esc(u.name)}, ${esc(u.age)}</h2>
              <p>${esc(u.major)} • Khoa ${esc(u.schoolCode)} (EAUT)</p>
            </div>
            <span class="verified-badge">✓ Đã xác thực @eaut.edu.vn</span>

            <div class="completion-box">
              <div class="completion-head">
                <span>Hồ sơ hoàn thiện</span>
                <span class="text-primary">${pct}%</span>
              </div>
              <div class="completion-meter">
                <div class="completion-fill" style="width:${pct}%;"></div>
              </div>
            </div>

            <button type="button" class="btn btn-primary w-full" data-action="profile-tab" data-subtab="edit">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 20h9"/>
                <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
              </svg>
              <span>Chỉnh sửa hồ sơ</span>
            </button>
          </aside>

          <div class="profile-details-card">
            <div class="detail-section">
              <span class="detail-section-title">Bộ ảnh hồ sơ (${photos.length}/6)</span>
              <div class="photo-grid-6">${tiles.join('')}</div>
            </div>

            <div class="detail-section">
              <span class="detail-section-title">Giới thiệu</span>
              <p class="detail-bio">${esc(u.bio || 'Chưa có giới thiệu.')}</p>
            </div>

            <div class="detail-section">
              <span class="detail-section-title">Sở thích</span>
              <div class="hobbies-grid">
                ${(u.hobbies || []).map((h) => `<span class="hobby-pill active">${esc(h)}</span>`).join('')}
              </div>
            </div>

            <div class="detail-section">
              <span class="detail-section-title">Thông tin chi tiết</span>
              <div class="profile-attr-list">
                <div class="profile-attr-row"><span>Giới tính</span><strong>${esc(u.gender || 'Chưa chọn')}</strong></div>
                <div class="profile-attr-row"><span>Chiều cao</span><strong>${esc(u.height)} cm</strong></div>
                <div class="profile-attr-row"><span>Cân nặng</span><strong>${esc(u.weight)} kg</strong></div>
                <div class="profile-attr-row"><span>Quê quán</span><strong>${esc(u.hometown || 'Chưa cập nhật')}</strong></div>
                <div class="profile-attr-row"><span>Khoa (EAUT)</span><strong>${esc(u.schoolCode)} — ${esc(u.schoolName)}</strong></div>
                <div class="profile-attr-row"><span>Cơ sở / Khu vực học</span><strong>${esc(u.campus)}</strong></div>
                <div class="profile-attr-row"><span>Ngành học</span><strong>${esc(u.major)}</strong></div>
                <div class="profile-attr-row"><span>Năm học</span><strong>${esc(u.year)}</strong></div>
                <div class="profile-attr-row"><span>Mong muốn tìm</span><strong>${esc(u.intent)}</strong></div>
                <div class="profile-attr-row"><span>Facebook</span><strong>${esc(u.fbHandle || 'Chưa cập nhật')}</strong></div>
                <div class="profile-attr-row" style="grid-column:1 / -1;"><span>Instagram</span><strong>${esc(u.igHandle || 'Chưa cập nhật')}</strong></div>
              </div>
            </div>
          </div>
        </div>
      `;
    } else if (tab === 'edit') {
      const selectedHobbies = new Set(u.hobbies || []);
      const hobbyPool = Array.from(new Set([...state.hobbies, ...(u.hobbies || [])]));
      const campusPool = Array.from(new Set([...state.campuses, u.campus].filter(Boolean)));

      contentHtml = `
        <form id="cc-profile-edit-form" class="profile-edit-form">
          <h3 style="margin:0;font-size:1.12rem;font-weight:800;">Chỉnh sửa hồ sơ sinh viên EAUT</h3>
          <div class="form-grid-2">
            <div class="form-group">
              <label for="edit-name" class="form-label">Tên hiển thị</label>
              <input id="edit-name" class="form-input" type="text" required value="${esc(u.name)}" maxlength="40" />
            </div>
            <div class="form-group">
              <label for="edit-age" class="form-label">Tuổi (18–35)</label>
              <input id="edit-age" class="form-input" type="number" min="18" max="35" required value="${esc(u.age)}" />
            </div>
            <div class="form-group">
              <label for="edit-gender" class="form-label">Giới tính</label>
              <select id="edit-gender" class="form-select">
                ${['Nam', 'Nữ', 'Khác'].map((g) => `<option value="${g}" ${u.gender === g ? 'selected' : ''}>${g}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label for="edit-school" class="form-label">Khoa trực thuộc EAUT</label>
              <select id="edit-school" class="form-select">
                ${allFaculties.map((s) => `<option value="${esc(s.code)}" ${u.schoolCode === s.code ? 'selected' : ''}>${esc(s.code)} — ${esc(s.name)}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label for="edit-major" class="form-label">Ngành học</label>
              <input id="edit-major" class="form-input" type="text" value="${esc(u.major)}" maxlength="60" />
            </div>
            <div class="form-group">
              <label for="edit-year" class="form-label">Năm học</label>
              <select id="edit-year" class="form-select">
                ${['Năm 1', 'Năm 2', 'Năm 3', 'Năm 4', 'Năm 5', 'Cao học'].map((y) => `<option value="${y}" ${u.year === y ? 'selected' : ''}>${y}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label for="edit-campus" class="form-label">Cơ sở / Khu vực học</label>
              <select id="edit-campus" class="form-select">
                ${campusPool.map((c) => `<option value="${esc(c)}" ${u.campus === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label for="edit-hometown" class="form-label">Quê quán</label>
              <input id="edit-hometown" class="form-input" type="text" value="${esc(u.hometown || '')}" maxlength="40" />
            </div>
            <div class="form-group">
              <label for="edit-height" class="form-label">Chiều cao (cm)</label>
              <input id="edit-height" class="form-input" type="number" min="140" max="210" value="${esc(u.height)}" />
            </div>
            <div class="form-group">
              <label for="edit-weight" class="form-label">Cân nặng (kg)</label>
              <input id="edit-weight" class="form-input" type="number" min="35" max="140" value="${esc(u.weight)}" />
            </div>
            <div class="form-group" style="grid-column:1 / -1;">
              <label for="edit-intent" class="form-label">Mong muốn tìm</label>
              <select id="edit-intent" class="form-select">
                ${state.intents.map((i) => `<option value="${esc(i)}" ${u.intent === i ? 'selected' : ''}>${esc(i)}</option>`).join('')}
              </select>
            </div>
            <div class="form-group" style="grid-column:1 / -1;">
              <label for="edit-bio" class="form-label">Giới thiệu bản thân</label>
              <textarea id="edit-bio" class="form-textarea" maxlength="280">${esc(u.bio || '')}</textarea>
            </div>
            <div class="form-group">
              <label for="edit-fb" class="form-label">Facebook (dùng khi gửi danh thiếp)</label>
              <input id="edit-fb" class="form-input" type="text" value="${esc(u.fbHandle || '')}" placeholder="fb.com/ten.eaut" />
            </div>
            <div class="form-group">
              <label for="edit-ig" class="form-label">Instagram (dùng khi gửi danh thiếp)</label>
              <input id="edit-ig" class="form-input" type="text" value="${esc(u.igHandle || '')}" placeholder="@ten.eaut" />
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Sở thích (chạm để bật/tắt)</label>
            <div class="hobby-selector" id="cc-edit-hobbies-wrap">
              ${hobbyPool.map((h) => `
                <button type="button" class="hobby-toggle-btn ${selectedHobbies.has(h) ? 'active' : ''}" data-action="edit-toggle-hobby" data-hobby="${esc(h)}">
                  ${esc(h)}
                </button>
              `).join('')}
            </div>
          </div>

          <div style="display:flex;justify-content:flex-end;gap:10px;padding-top:12px;border-top:1px solid var(--border-subtle);">
            <button type="button" class="btn btn-outline" data-action="profile-tab" data-subtab="preview">Hủy</button>
            <button type="submit" class="btn btn-primary">💾 Lưu thay đổi</button>
          </div>
        </form>
      `;
    } else {
      const isDark = state.theme === 'dark';
      const isPro = Boolean(u.isPro);
      contentHtml = `
        <div class="settings-list" style="max-width:720px;">
          <div class="setting-row">
            <div>
              <h4>👑 Gói CrushEAUT Pro</h4>
              <p>${isPro ? 'Đang hoạt động (Pro 1 năm Demo) — thích không giới hạn & đã mở lọc theo khoa.' : 'Bản thường (6 lượt thích/ngày, xem 1 người thích bạn/ngày) — Pro 1 năm chỉ 20.000 đ hoặc nhập mã ưu đãi.'}</p>
            </div>
            <button type="button" class="btn btn-pro btn-sm" data-action="open-pro">
              ${isPro ? 'Quản lý Pro' : 'Nâng cấp Pro'}
            </button>
          </div>

          <div class="setting-row">
            <div>
              <h4>Giao diện Tối (Dark Mode)</h4>
              <p>Chuyển mượt giữa giao diện Sáng (Xanh biển – Trắng) và Tối (Deep Ocean Navy).</p>
            </div>
            <label class="toggle-switch">
              <input type="checkbox" ${isDark ? 'checked' : ''} data-toggle="settings-theme" aria-label="Bật giao diện tối" />
              <span class="toggle-slider"></span>
            </label>
          </div>

          <div class="setting-row">
            <div>
              <h4>Thông báo Web Push (Demo)</h4>
              <p>Nhận thông báo khi có kết nối mới, Secret Crush trùng khớp hoặc sắp hết 24h.</p>
            </div>
            <label class="toggle-switch">
              <input type="checkbox" ${state.settings.webPushDemo ? 'checked' : ''} data-toggle="settings-push" aria-label="Bật thông báo Web Push" />
              <span class="toggle-slider"></span>
            </label>
          </div>

          <div class="setting-row">
            <div>
              <h4>Tạm ẩn hồ sơ khỏi Khám phá</h4>
              <p>Hồ sơ sẽ không hiện với người mới, bạn vẫn nhắn tin bình thường với người đã kết nối.</p>
            </div>
            <label class="toggle-switch">
              <input type="checkbox" ${state.settings.hideProfile ? 'checked' : ''} data-toggle="settings-hide" aria-label="Tạm ẩn hồ sơ" />
              <span class="toggle-slider"></span>
            </label>
          </div>

          <div class="setting-row" style="flex-wrap:wrap;">
            <div>
              <h4>Quyền riêng tư, Điều khoản &amp; Dữ liệu Demo</h4>
              <p>Xem cam kết 18+, quyền riêng tư vị trí trên thiết bị hoặc đặt lại phiên mô phỏng.</p>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;">
              <button type="button" class="btn btn-outline btn-sm" data-action="open-legal-modal">🛡 Điều khoản &amp; Bảo mật</button>
              <button type="button" class="btn btn-danger btn-sm" data-action="reset-all-demo">↺ Đặt lại dữ liệu Demo</button>
            </div>
          </div>
        </div>
      `;
    }

    root.innerHTML = `
      <div class="profile-layout">
        <div class="segmented-tabs" role="tablist">
          <button type="button" class="segmented-tab ${tab === 'preview' ? 'active' : ''}" data-action="profile-tab" data-subtab="preview">Xem trước</button>
          <button type="button" class="segmented-tab ${tab === 'edit' ? 'active' : ''}" data-action="profile-tab" data-subtab="edit">Chỉnh sửa</button>
          <button type="button" class="segmented-tab ${tab === 'settings' ? 'active' : ''}" data-action="profile-tab" data-subtab="settings">Cài đặt</button>
        </div>
        ${contentHtml}
      </div>
    `;
  }

  function openLegalModal() {
    openModal(`
      <div class="modal-card cc-modal-shell">
        <div class="modal-header">
          <h3>🛡 Quyền riêng tư &amp; Điều khoản sử dụng</h3>
          <button type="button" class="btn btn-icon" data-modal-close aria-label="Đóng">✕</button>
        </div>
        <div class="modal-body" style="font-size:0.88rem;line-height:1.6;">
          <p style="margin:0;"><strong>1. Dự án sinh viên độc lập:</strong> CrushEAUT là dự án sinh viên độc lập, <em>không phải kênh chính thức</em> của Trường Đại học Công nghệ Đông Á (EAUT).</p>
          <p style="margin:0;"><strong>2. Điều kiện 18+ &amp; Dữ liệu mô phỏng:</strong> Chỉ dành cho sinh viên EAUT từ 18 tuổi trở lên xác thực email <code>@eaut.edu.vn</code>. Toàn bộ hồ sơ, ảnh và tin nhắn trong bản Prototype này đều là dữ liệu giả lập (synthetic), không chứa thông tin cá nhân thật.</p>
          <p style="margin:0;"><strong>3. Quyền riêng tư vị trí Bản đồ trường:</strong> Bấm <strong>◎</strong> hoặc <strong>Chỉ đường</strong> thì mới hỏi vị trí. Vị trí chỉ dùng trên máy bạn, không gửi lên máy chủ.</p>
          <p style="margin:0;"><strong>4. Minh bạch tin nhắn &amp; Tự xóa tài khoản:</strong> Tin nhắn mã hóa khi truyền tải (TLS, non-E2EE) để hỗ trợ kiểm duyệt báo cáo vi phạm; bạn có thể ẩn/xóa tài khoản bất cứ lúc nào (log báo cáo lưu tối đa 90 ngày).</p>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-primary" data-modal-close>Đã hiểu</button>
        </div>
      </div>
    `, 'legal', 'Quyền riêng tư và Điều khoản');
  }

  function resetAllDemoState() {
    replyTimers.forEach((t) => window.clearTimeout(t));
    replyTimers.clear();
    const keepLoggedIn = state.loggedIn;
    const keepTheme = state.theme;
    const keepTab = state.activeTab;

    if (mapInstance && typeof mapInstance.destroy === 'function') {
      try {
        mapInstance.destroy();
      } catch (_) {
        // ignore
      }
      mapInstance = null;
    }

    state = buildInitialState();
    state.loggedIn = keepLoggedIn;
    state.theme = keepTheme;
    state.activeTab = keepTab;
    hideMapDetailCard();
    closeModal();
    updateGlobalBadges();
    switchTab(state.activeTab, { silent: true });
    showToast('↺ Đã đặt lại toàn bộ dữ liệu Demo CrushEAUT về ban đầu!', 'success', 3000);
  }

  /* --------------------------------------------------------------------------
     Delegated Event Dispatcher (Clean, Zero Leaks)
     -------------------------------------------------------------------------- */

  function bindGlobalEvents() {
    const btnPro = document.getElementById('btn-open-pro');
    const badgePro = document.getElementById('badge-pro-status');
    const btnTheme = document.getElementById('btn-theme-toggle');
    const btnLogout = document.getElementById('btn-logout-demo');

    if (btnPro) btnPro.addEventListener('click', () => openProModal());
    if (badgePro) {
      badgePro.style.cursor = 'pointer';
      badgePro.addEventListener('click', () => openProModal());
    }
    if (btnTheme) btnTheme.addEventListener('click', toggleTheme);
    if (btnLogout) btnLogout.addEventListener('click', logoutToLogin);

    ['sidebar-nav', 'mobile-nav'].forEach((navId) => {
      const nav = document.getElementById(navId);
      if (!nav) return;
      nav.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-tab]');
        if (!btn) return;
        const tab = btn.getAttribute('data-tab');
        if (tab) switchTab(tab);
      });
    });

    const modalBackdrop = document.getElementById('modal-backdrop');
    if (modalBackdrop) {
      modalBackdrop.addEventListener('click', (e) => {
        if (e.target === modalBackdrop || e.target.closest('[data-modal-close]')) {
          closeModal();
        }
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && currentModalKey) {
        closeModal();
        return;
      }
      if (!state.loggedIn || currentModalKey || state.activeTab !== 'discover') return;
      const tag = (e.target && e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      const deck = getDiscoverDeck();
      if (!deck[0]) return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handleSwipe(deck[0].id, 'pass');
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleSwipe(deck[0].id, 'like');
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        handleSwipe(deck[0].id, 'super');
      }
    });

    window.addEventListener('resize', () => {
      if (state.loggedIn && state.activeTab === 'map' && mapInstance && typeof mapInstance.resize === 'function') {
        mapInstance.resize();
      }
    });

    document.addEventListener('change', (e) => {
      const target = e.target;
      if (!target) return;
      if (target.id === 'cc-map-price-select') {
        state.mapSpotPrice = target.value;
        applyMapSpotFilter();
        return;
      }
      const toggleKey = target.getAttribute('data-toggle');
      if (toggleKey === 'settings-theme') {
        applyTheme(target.checked ? 'dark' : 'light');
      } else if (toggleKey === 'settings-push') {
        state.settings.webPushDemo = target.checked;
        showToast(
          target.checked
            ? '🔔 Đã bật thông báo Web Push (Demo): bạn sẽ nhận tin khi có kết nối mới.'
            : '🔕 Đã tắt thông báo Web Push (Demo).',
          'info'
        );
      } else if (toggleKey === 'settings-hide') {
        state.settings.hideProfile = target.checked;
        showToast(
          target.checked
            ? '🙈 Đã tạm ẩn hồ sơ khỏi Khám phá.'
            : '👀 Hồ sơ của bạn đang hiển thị trở lại trong Khám phá.',
          'info'
        );
      }
    });

    document.addEventListener('click', (e) => {
      const target = e.target.closest('[data-action]');
      if (!target) return;
      const action = target.getAttribute('data-action');

      switch (action) {
        case 'open-pro':
          openProModal(target.getAttribute('data-pro-reason') || '');
          break;
        case 'toggle-pro-qr': {
          const drawer = document.getElementById('cc-pro-qr-drawer');
          if (drawer) {
            const willShow = drawer.classList.contains('hidden');
            drawer.classList.toggle('hidden', !willShow);
            target.setAttribute('aria-expanded', String(willShow));
          }
          break;
        }
        case 'toggle-pro-demo':
          toggleProDemo();
          break;
        case 'goto-map':
          switchTab('map');
          break;
        case 'goto-discover':
          switchTab('discover');
          break;

        /* Discover */
        case 'prev-photo': {
          if (Date.now() - lastSwipeDragEnd < 240) return;
          const deck = getDiscoverDeck();
          if (deck[0] && deck[0].photos && deck[0].photos.length > 1) {
            state.activePhotoIndex = (state.activePhotoIndex - 1 + deck[0].photos.length) % deck[0].photos.length;
            renderDiscover();
          }
          break;
        }
        case 'next-photo': {
          if (Date.now() - lastSwipeDragEnd < 240) return;
          const deck = getDiscoverDeck();
          if (deck[0] && deck[0].photos && deck[0].photos.length > 1) {
            state.activePhotoIndex = (state.activePhotoIndex + 1) % deck[0].photos.length;
            renderDiscover();
          }
          break;
        }
        case 'select-photo': {
          const idx = Number(target.getAttribute('data-photo-idx'));
          if (!Number.isNaN(idx)) {
            state.activePhotoIndex = idx;
            renderDiscover();
          }
          break;
        }
        case 'toggle-mobile-detail': {
          state.mobileDetailOpen = !state.mobileDetailOpen;
          renderDiscover();
          if (state.mobileDetailOpen) {
            const panel = document.getElementById('discover-detail-panel');
            if (panel) panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
          break;
        }
        case 'swipe-pass':
          handleSwipe(target.getAttribute('data-profile-id'), 'pass');
          break;
        case 'swipe-like':
          handleSwipe(target.getAttribute('data-profile-id'), 'like');
          break;
        case 'swipe-super':
          handleSwipe(target.getAttribute('data-profile-id'), 'super');
          break;
        case 'discover-undo':
          handleDiscoverUndo();
          break;
        case 'open-compliment':
          openComplimentModal(target.getAttribute('data-profile-id'));
          break;
        case 'pick-icebreaker': {
          const input = document.getElementById('cc-compliment-input');
          if (input) {
            input.value = target.getAttribute('data-prompt') || '';
            input.focus();
          }
          break;
        }
        case 'open-filter':
          openFilterModal();
          break;
        case 'clear-filters-now':
          clearFilters();
          showToast('Đã xóa toàn bộ bộ lọc.', 'info');
          renderDiscover();
          break;
        case 'reset-discover-deck':
          state.swipedIds = [];
          state.swipeHistory = [];
          state.activePhotoIndex = 0;
          showToast('↺ Đã đặt lại danh sách gợi ý demo!', 'success');
          renderDiscover();
          break;

        /* Filter modal */
        case 'filter-toggle-school': {
          if (!state.currentUser.isPro) {
            openProModal('Lọc sinh viên theo từng khoa EAUT là đặc quyền CrushEAUT Pro (20.000 đ/năm).');
            return;
          }
          const modal = document.getElementById('cc-filter-modal');
          if (!modal || !modal._draftFilters) return;
          const code = target.getAttribute('data-school-code');
          const arr = modal._draftFilters.schools;
          const idx = arr.indexOf(code);
          if (idx >= 0) {
            arr.splice(idx, 1);
            target.classList.remove('active');
          } else {
            arr.push(code);
            target.classList.add('active');
          }
          break;
        }
        case 'filter-pick-campus': {
          const modal = document.getElementById('cc-filter-modal');
          if (!modal || !modal._draftFilters) return;
          modal._draftFilters.campus = target.getAttribute('data-campus') || 'Tất cả';
          modal.querySelectorAll('#cc-filter-campus-list .filter-chip').forEach((b) => {
            b.classList.toggle('active', b === target);
          });
          break;
        }
        case 'filter-pick-intent': {
          const modal = document.getElementById('cc-filter-modal');
          if (!modal || !modal._draftFilters) return;
          modal._draftFilters.intent = target.getAttribute('data-intent') || 'Tất cả';
          modal.querySelectorAll('#cc-filter-intent-list .filter-chip').forEach((b) => {
            b.classList.toggle('active', b === target);
          });
          break;
        }
        case 'filter-reset':
          clearFilters();
          closeModal();
          showToast('Đã xóa bộ lọc khám phá.', 'info');
          renderDiscover();
          break;
        case 'filter-apply': {
          const modal = document.getElementById('cc-filter-modal');
          if (modal && modal._draftFilters) {
            state.filters = deepClone(modal._draftFilters);
            state.activePhotoIndex = 0;
          }
          closeModal();
          showToast(`Đã áp dụng bộ lọc — tìm thấy ${getDiscoverDeck().length} hồ sơ phù hợp.`, 'success');
          renderDiscover();
          break;
        }

        /* Safety */
        case 'open-block':
          openBlockModal(target.getAttribute('data-profile-id'));
          break;
        case 'confirm-block':
          blockProfile(target.getAttribute('data-profile-id'), 'Đã chặn người dùng và ẩn khỏi danh sách.');
          break;
        case 'open-report':
          openReportModal(target.getAttribute('data-profile-id'));
          break;

        /* EAUT 2D/3D Campus Map actions */
        case 'map-mode': {
          const rawMode = target.getAttribute('data-mode');
          const nextMode = ['buildings', 'subjects', 'amenities'].includes(rawMode) ? rawMode : 'buildings';
          state.mapMode = nextMode;
          hideMapDetailCard();
          renderMapOverlays();
          if (mapInstance && typeof mapInstance.setMode === 'function') {
            mapInstance.setMode(nextMode);
            if (nextMode === 'amenities') applyMapSpotFilter();
          }
          break;
        }
        case 'map-campus': {
          const campusId = target.getAttribute('data-campus-id') === 'bn' ? 'bn' : 'hn';
          state.mapCampus = campusId;
          state.mapActiveRoute = null;
          state.mapUserLocated = false;
          hideMapDetailCard();
          renderMapOverlays();
          if (mapInstance) {
            if (typeof mapInstance.clearRoute === 'function') mapInstance.clearRoute();
            if (typeof mapInstance.setCampus === 'function') mapInstance.setCampus(campusId);
          }
          break;
        }
        case 'map-quick-building': {
          const bId = target.getAttribute('data-building-id');
          const building = getAllCampusBuildings(state.mapCampus).find((b) => b.id === bId);
          if (!building) return;
          state.mapSelectedBuildingId = building.id;
          renderMapOverlays();
          if (mapInstance && typeof mapInstance.focusBuilding === 'function') {
            mapInstance.focusBuilding(building.id);
          }
          renderMapDetailCard('building', building);
          break;
        }
        case 'map-quick-subject': {
          const sId = target.getAttribute('data-subject-id');
          const subj = getActiveCampusSubjects().find((s) => s.id === sId);
          if (!subj) return;
          state.mapSelectedSubjectId = subj.id;
          renderMapOverlays();
          if (mapInstance && subj.buildingId && typeof mapInstance.focusBuilding === 'function') {
            mapInstance.focusBuilding(subj.buildingId);
          }
          renderMapDetailCard('subject', subj);
          break;
        }
        case 'map-spot-cat':
          state.mapSpotCategory = target.getAttribute('data-category') || 'Tất cả';
          renderMapOverlays();
          applyMapSpotFilter();
          break;
        case 'map-toggle-2d3d': {
          if (mapInstance && typeof mapInstance.toggle2D3D === 'function') {
            const nextView = mapInstance.toggle2D3D();
            state.mapViewMode = nextView === '2d' ? '2d' : '3d';
          } else {
            state.mapViewMode = state.mapViewMode === '3d' ? '2d' : '3d';
            if (mapInstance && typeof mapInstance.setViewMode === 'function') {
              mapInstance.setViewMode(state.mapViewMode);
            }
          }
          renderMapOverlays();
          showToast(
            state.mapViewMode === '2d' ? '🗺 Đã chuyển sang chế độ bản đồ 2D phẳng.' : '🏢 Đã chuyển sang chế độ bản đồ 3D nổi.',
            'info',
            1800
          );
          break;
        }
        case 'map-locate': {
          state.mapUserLocated = true;
          let locLabel = state.mapCampus === 'bn' ? 'Cổng Làng Đại học Bắc Ninh' : 'Cổng Phố Phan Tây Nhạc';
          if (mapInstance && typeof mapInstance.locateUser === 'function') {
            const res = mapInstance.locateUser();
            if (res && res.label) locLabel = res.label;
          }
          renderMapOverlays();
          showToast(`◎ Đã định vị mô phỏng tại ${locLabel} — vị trí chỉ dùng trên máy bạn, không gửi lên máy chủ.`, 'info', 3200);
          break;
        }
        case 'map-reset-camera':
          state.mapActiveRoute = null;
          if (mapInstance) {
            if (typeof mapInstance.clearRoute === 'function') mapInstance.clearRoute();
            if (typeof mapInstance.resetCamera === 'function') mapInstance.resetCamera();
          }
          renderMapOverlays();
          if (state.mapDetailItem) renderMapDetailCard(state.mapDetailType, state.mapDetailItem);
          showToast('↺ Đã đặt lại góc nhìn Bản đồ trường EAUT.', 'info', 1800);
          break;
        case 'map-route-to': {
          const targetId = target.getAttribute('data-target-id');
          const targetName = target.getAttribute('data-target-name') || 'đích';
          state.mapUserLocated = true;
          let routeRes = null;
          if (mapInstance && typeof mapInstance.routeTo === 'function') {
            routeRes = mapInstance.routeTo(targetId);
          }
          const distText = routeRes && routeRes.label
            ? routeRes.label
            : (routeRes && routeRes.distanceText
              ? routeRes.distanceText
              : (routeRes && routeRes.distanceMeters ? `${routeRes.distanceMeters}m • ~${routeRes.walkMinutes || 2} phút đi bộ` : '~180m • 2 phút đi bộ'));
          state.mapActiveRoute = { targetId, targetName, distanceText: distText };
          renderMapOverlays();
          if (state.mapDetailItem) renderMapDetailCard(state.mapDetailType, state.mapDetailItem);
          showToast(`🧭 Đã vẽ lộ trình đi bộ trên thiết bị tới ${targetName} (${distText}).`, 'success', 2800);
          break;
        }
        case 'map-clear-route':
          state.mapActiveRoute = null;
          if (mapInstance && typeof mapInstance.clearRoute === 'function') mapInstance.clearRoute();
          renderMapOverlays();
          if (state.mapDetailItem) renderMapDetailCard(state.mapDetailType, state.mapDetailItem);
          break;
        case 'close-map-detail':
          hideMapDetailCard();
          renderMapOverlays();
          break;
        case 'map-filter-building': {
          const cId = target.getAttribute('data-campus-id') || state.mapCampus;
          const fac = target.getAttribute('data-faculty') || '';
          state.filters.campus = cId === 'bn' ? 'Cơ sở Bắc Ninh' : 'Cơ sở Hà Nội';
          if (state.currentUser.isPro && fac) {
            state.filters.schools = [fac];
          }
          state.activePhotoIndex = 0;
          hideMapDetailCard();
          showToast(`👀 Đang hiển thị sinh viên EAUT tại ${state.filters.campus}${state.currentUser.isPro && fac ? ` (Khoa ${fac})` : ''}!`, 'success');
          switchTab('discover');
          break;
        }
        case 'map-filter-subject': {
          const cId = target.getAttribute('data-campus-id') || state.mapCampus;
          const fac = target.getAttribute('data-faculty') || '';
          const subjName = target.getAttribute('data-subject-name') || 'môn này';
          state.filters.campus = cId === 'bn' ? 'Cơ sở Bắc Ninh' : 'Cơ sở Hà Nội';
          if (state.currentUser.isPro && fac) state.filters.schools = [fac];
          state.activePhotoIndex = 0;
          hideMapDetailCard();
          showToast(`📚 Đang tìm bạn học cùng môn "${subjName}" tại ${state.filters.campus}!`, 'success');
          switchTab('discover');
          break;
        }
        case 'map-invite-spot': {
          const spotId = target.getAttribute('data-spot-id');
          const spot = state.dateSpots.find((s) => s.id === spotId) || state.mapSelectedSpot;
          if (spot) openQuickSpotInviteModal(spot);
          break;
        }
        case 'open-add-spot':
          openAddSpotModal();
          break;

        /* Likes & Secret Crush */
        case 'likes-tab':
          state.likesSubTab = target.getAttribute('data-subtab') === 'sent' ? 'sent' : 'received';
          renderLikes();
          break;
        case 'likes-match-back': {
          const profileId = target.getAttribute('data-profile-id');
          const profile = getProfileById(profileId);
          if (!profile) return;
          state.likesMe = state.likesMe.filter((id) => id !== profileId);
          recordLikedByMe(profileId, false);
          const match = ensureMatchForProfile(profileId, 'new');
          updateGlobalBadges();
          renderLikes();
          openMatchCelebrationModal(profile, match, 'Trùng khớp rồi! 🎉');
          break;
        }
        case 'likes-remove': {
          const profileId = target.getAttribute('data-profile-id');
          const profile = getProfileById(profileId);
          state.likesMe = state.likesMe.filter((id) => id !== profileId);
          updateGlobalBadges();
          renderLikes();
          showToast(`Đã xóa lượt thích từ ${profile ? profile.name : 'hồ sơ này'}.`, 'info');
          break;
        }
        case 'toggle-secret-crush':
          handleToggleSecretCrush(target.getAttribute('data-crush-id'));
          break;
        case 'toggle-crush-expand':
          state.secretCrushExpanded = !state.secretCrushExpanded;
          renderLikes();
          break;

        /* Chat */
        case 'open-chat-match': {
          const matchId = target.getAttribute('data-match-id');
          closeModal();
          state.activeMatchId = matchId;
          const m = state.matches.find((x) => x.id === matchId);
          if (m) m.unread = 0;
          updateGlobalBadges();
          switchTab('chat');
          break;
        }
        case 'select-match': {
          const matchId = target.getAttribute('data-match-id');
          state.activeMatchId = matchId;
          const m = state.matches.find((x) => x.id === matchId);
          if (m) m.unread = 0;
          updateGlobalBadges();
          const layout = document.getElementById('cc-chat-layout');
          if (layout) layout.classList.add('room-open');
          renderChatListSections();
          renderChatRoom();
          break;
        }
        case 'chat-back': {
          state.activeMatchId = null;
          const layout = document.getElementById('cc-chat-layout');
          if (layout) layout.classList.remove('room-open');
          renderChatListSections();
          renderChatRoom();
          break;
        }
        case 'chat-pick-spot':
          openChatSpotPickerModal(target.getAttribute('data-match-id'));
          break;
        case 'picker-filter-area': {
          const area = target.getAttribute('data-area') || 'Tất cả';
          const modal = document.getElementById('cc-spot-picker-modal');
          if (!modal) return;
          modal.querySelectorAll('[data-action="picker-filter-area"]').forEach((b) => {
            b.classList.toggle('active', b === target);
          });
          const list = document.getElementById('cc-picker-spots-list');
          if (list) list.innerHTML = renderSpotPickerRows(area);
          break;
        }
        case 'send-picked-spot': {
          const modal = document.getElementById('cc-spot-picker-modal');
          if (!modal) return;
          const matchId = modal.getAttribute('data-match-id');
          const spotId = target.getAttribute('data-spot-id');
          const spot = state.dateSpots.find((s) => s.id === spotId);
          const timeInput = document.getElementById('cc-picker-time');
          const timeText = (timeInput && timeInput.value.trim()) || 'Chiều thứ 6 sau ca học (17:30)';
          if (!spot) return;
          closeModal();
          sendChatMessage(matchId, {
            text: `Mình rủ cậu đi hẹn ở ${spot.name} nhé!`,
            dateInvite: { spotName: spot.name, area: spot.area, timeText },
            kind: 'dateInvite',
            closenessBoost: 7
          });
          showToast(`📍 Đã gửi lời mời hẹn tới ${spot.name}!`, 'success');
          break;
        }
        case 'chat-send-contact': {
          const matchId = target.getAttribute('data-match-id');
          const match = state.matches.find((m) => m.id === matchId);
          if (!match) return;
          match.contactShared = !match.contactShared;
          if (match.contactShared) {
            sendChatMessage(matchId, {
              text: 'Mình gửi cậu danh thiếp FB & IG để tiện kết bạn nhé!',
              contactCard: {
                fb: state.currentUser.fbHandle || 'fb.com/crusheaut.demo',
                ig: state.currentUser.igHandle || '@crusheaut.demo'
              },
              kind: 'contactCard',
              closenessBoost: 6
            });
            showToast('🪪 Đã gửi danh thiếp FB/IG trong đoạn chat!', 'success');
          } else {
            showToast('Đã tắt trạng thái chia sẻ danh thiếp.', 'info');
            renderChatRoom();
          }
          break;
        }
        case 'chat-delete': {
          const matchId = target.getAttribute('data-match-id');
          if (replyTimers.has(matchId)) {
            window.clearTimeout(replyTimers.get(matchId));
            replyTimers.delete(matchId);
          }
          state.matches = state.matches.filter((m) => m.id !== matchId);
          if (state.activeMatchId === matchId) state.activeMatchId = null;
          updateGlobalBadges();
          renderChat();
          showToast('Đã xóa đoạn trò chuyện.', 'info');
          break;
        }
        case 'chat-revive': {
          const matchId = target.getAttribute('data-match-id');
          const match = state.matches.find((m) => m.id === matchId);
          if (!match) return;
          match.status = 'new';
          match.hoursLeft = 24;
          match.messages.push({
            id: uid('msg'),
            from: 'system',
            text: '👑 Đã mở lại kết nối thêm 24 giờ nhờ CrushEAUT Pro.',
            time: formatNowTime()
          });
          updateGlobalBadges();
          renderChatListSections();
          renderChatRoom();
          showToast('👑 Đã mở lại kết nối thêm 24 giờ!', 'success');
          break;
        }

        /* Profile */
        case 'profile-tab':
          state.profileSubTab = target.getAttribute('data-subtab') || 'preview';
          renderProfile();
          break;
        case 'profile-add-demo-photo': {
          const u = state.currentUser;
          if (!Array.isArray(u.photos)) u.photos = [];
          if (u.photos.length >= 6) return;
          const scene = EXTRA_DEMO_SCENES[u.photos.length % EXTRA_DEMO_SCENES.length];
          const svgUri = typeof window.makeSceneSvg === 'function'
            ? window.makeSceneSvg(scene.type, { title: scene.title, sub: scene.sub })
            : makeFallbackSvg(scene.label);
          u.photos.push({
            id: uid('uphoto'),
            label: `Ảnh ${u.photos.length + 1}`,
            svgDataUri: svgUri
          });
          showToast(`📸 Đã thêm "${scene.label}" vào bộ ảnh hồ sơ!`, 'success');
          renderProfile();
          break;
        }
        case 'edit-toggle-hobby':
          target.classList.toggle('active');
          break;
        case 'open-legal-modal':
          openLegalModal();
          break;
        case 'reset-all-demo':
          resetAllDemoState();
          break;
        default:
          break;
      }
    });

    document.addEventListener('submit', (e) => {
      const form = e.target;
      if (!form || !form.id) return;

      if (form.id === 'cc-pro-redeem-form') {
        e.preventDefault();
        const input = form.querySelector('#cc-pro-code-input');
        const feedback = document.getElementById('cc-pro-redeem-feedback');
        const rawCode = (input ? input.value : '').trim().toUpperCase();
        if (PRO_REDEEM_CODES.includes(rawCode)) {
          applyProStateChange(true, `🎉 Mã "${rawCode}" hợp lệ! Đã kích hoạt CrushEAUT Pro 1 năm!`);
        } else {
          const msg = 'Mã không hợp lệ — thử mã demo: EAUT2026, PROFREE hoặc DONGAA20K.';
          if (feedback) {
            feedback.textContent = msg;
            feedback.style.color = 'var(--accent-danger, #ef4444)';
          }
          if (input) input.focus();
          showToast(msg, 'warn');
        }
      } else if (form.id === 'cc-compliment-form') {
        e.preventDefault();
        const profileId = form.getAttribute('data-profile-id');
        const photoIdx = Number(form.getAttribute('data-photo-idx') || 0);
        const input = form.querySelector('#cc-compliment-input');
        submitCompliment(profileId, photoIdx, input ? input.value : '');
      } else if (form.id === 'cc-report-form') {
        e.preventDefault();
        const profileId = form.getAttribute('data-profile-id');
        const reasonEl = form.querySelector('input[name="reportReason"]:checked');
        const noteEl = form.querySelector('#cc-report-note');
        state.reports.push({
          id: uid('rep'),
          profileId,
          reason: reasonEl ? reasonEl.value : 'Khác',
          note: noteEl ? noteEl.value.trim() : '',
          time: formatNowTime()
        });
        blockProfile(profileId, 'Đã gửi báo cáo ẩn danh và ẩn hồ sơ khỏi danh sách của bạn.');
      } else if (form.id === 'cc-add-spot-form') {
        e.preventDefault();
        const name = (form.querySelector('#spot-name')?.value || '').trim();
        const area = form.querySelector('#spot-area')?.value || 'Hà Nội (Phan Tây Nhạc)';
        const category = form.querySelector('#spot-category')?.value || 'Cà phê';
        const priceTier = form.querySelector('#spot-price')?.value || '50k–150k';
        const address = (form.querySelector('#spot-address')?.value || '').trim() || `Quanh ${area}`;
        const vibe = (form.querySelector('#spot-vibe')?.value || '').trim() || 'Không gian ấm cúng do sinh viên EAUT đề xuất';
        if (!name) return;

        const priceLabelMap = {
          'Miễn phí': 'Miễn phí',
          'Dưới 50k': '20k – 45k',
          '50k–150k': '60k – 120k',
          'Trên 150k': '160k – 240k'
        };

        const targetCampus = area.toLowerCase().includes('bắc ninh') ? 'bn' : 'hn';
        const newSpot = {
          id: uid('spot'),
          name,
          category,
          area,
          campus: targetCampus,
          priceTier,
          priceLabel: priceLabelMap[priceTier] || priceTier,
          rating: 4.8,
          vibe,
          address,
          mapPos: {
            x: Number((Math.random() * 4 - 2).toFixed(2)),
            y: Number((Math.random() * 3 - 1.5).toFixed(2))
          }
        };

        state.dateSpots.push(newSpot);
        state.mapCampus = targetCampus;
        state.mapMode = 'amenities';
        state.mapSpotCategory = 'Tất cả';
        state.mapSpotPrice = 'Mọi giá';
        closeModal();
        renderMapOverlays();

        if (mapInstance) {
          if (typeof mapInstance.setCampus === 'function') mapInstance.setCampus(targetCampus);
          if (typeof mapInstance.setMode === 'function') mapInstance.setMode('amenities');
          applyMapSpotFilter();
          if (typeof mapInstance.addSpot === 'function') mapInstance.addSpot(newSpot);
        }
        renderMapDetailCard('spot', newSpot);
        showToast(`📍 Đã thêm "${newSpot.name}" lên Bản đồ trường EAUT!`, 'success', 3200);
      } else if (form.id === 'cc-map-invite-form') {
        e.preventDefault();
        const spotId = form.getAttribute('data-spot-id');
        const spot = state.dateSpots.find((s) => s.id === spotId);
        const matchId = form.querySelector('#invite-match-select')?.value;
        const timeText = (form.querySelector('#invite-time-input')?.value || '').trim() || 'Chiều thứ 6 sau ca học (17:30)';
        if (!spot || !matchId) return;
        closeModal();
        state.activeMatchId = matchId;
        switchTab('chat');
        sendChatMessage(matchId, {
          text: `Mình vừa thấy ${spot.name} trên Bản đồ trường EAUT hay lắm, đi hẹn ở đây nhé!`,
          dateInvite: { spotName: spot.name, area: spot.area, timeText },
          kind: 'dateInvite',
          closenessBoost: 7
        });
        showToast(`💌 Đã gửi lời mời hẹn tại ${spot.name}!`, 'success');
      } else if (form.id === 'cc-chat-composer') {
        e.preventDefault();
        const matchId = form.getAttribute('data-match-id');
        const input = form.querySelector('#cc-chat-input');
        const text = input ? input.value.trim() : '';
        if (!text) return;
        input.value = '';
        sendChatMessage(matchId, { text, kind: 'text', closenessBoost: 5 });
      } else if (form.id === 'cc-profile-edit-form') {
        e.preventDefault();
        const u = state.currentUser;
        u.name = (form.querySelector('#edit-name')?.value || u.name).trim() || u.name;
        u.age = Math.max(18, Math.min(35, Number(form.querySelector('#edit-age')?.value || u.age)));
        u.gender = form.querySelector('#edit-gender')?.value || u.gender;
        const newCode = form.querySelector('#edit-school')?.value || u.schoolCode;
        const foundFac = findFacultyByCode(newCode);
        u.schoolCode = newCode;
        if (foundFac) u.schoolName = foundFac.name;
        u.major = (form.querySelector('#edit-major')?.value || '').trim() || u.major;
        u.year = form.querySelector('#edit-year')?.value || u.year;
        u.campus = form.querySelector('#edit-campus')?.value || u.campus;
        u.hometown = (form.querySelector('#edit-hometown')?.value || '').trim();
        u.height = Number(form.querySelector('#edit-height')?.value || u.height);
        u.weight = Number(form.querySelector('#edit-weight')?.value || u.weight);
        u.intent = form.querySelector('#edit-intent')?.value || u.intent;
        u.bio = (form.querySelector('#edit-bio')?.value || '').trim();
        u.fbHandle = (form.querySelector('#edit-fb')?.value || '').trim();
        u.igHandle = (form.querySelector('#edit-ig')?.value || '').trim();

        u.hobbies = Array.from(form.querySelectorAll('#cc-edit-hobbies-wrap .hobby-toggle-btn.active'))
          .map((btn) => btn.getAttribute('data-hobby'))
          .filter(Boolean);

        state.profileSubTab = 'preview';
        showToast('💾 Đã lưu hồ sơ cá nhân thành công!', 'success');
        renderProfile();
      }
    });
  }

  /* --------------------------------------------------------------------------
     Bootstrap
     -------------------------------------------------------------------------- */

  function bootstrap() {
    injectMinimalHelperStyles();
    state = buildInitialState();
    applyTheme(state.theme);
    initLogin();
    bindGlobalEvents();
    updateGlobalBadges();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})();
