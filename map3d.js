/**
 * CrushEAUT — Interactive 2D/3D Campus Map Engine
 * Trường Đại học Công nghệ Đông Á (EAUT) — Cơ sở Hà Nội & Cơ sở Bắc Ninh
 *
 * Pure HTML5 2D Canvas with true tilted perspective 3D <-> flat top-down 2D
 * interpolation, perspective-exact backface culling, OpenStreetMap-inspired
 * Ocean Blue & White cartography (with full Dark Mode support), vertical
 * lollipop markers, 3 modes (Tòa nhà / Môn học / Tiện ích), simulated
 * on-device GPS locate, and animated dashed walking routes.
 *
 * Exports: window.CampusMap3D
 * Zero external dependencies — offline-ready 60fps.
 */
(function (global) {
  'use strict';

  // =========================================================================
  // 1. CARTOGRAPHIC PALETTES (LIGHT OCEAN-WHITE & DARK OCEAN-NAVY)
  // =========================================================================

  var THEMES = {
    light: {
      bg: '#eef3f8',
      campusQuad: '#e7f0fa',
      campusBorder: '#bfd7f2',
      industrialBg: '#ebe6f6',
      industrialBorder: '#d8cef0',
      industrialLabel: '#6b5b95',
      parkBg: '#d8f3dc',
      parkBorder: '#b7e4c7',
      neighborhoodFill: '#e2e8f0',
      neighborhoodStroke: '#cbd5e1',
      roadMainFill: '#fef3c7',
      roadMainBorder: '#e6cf8b',
      roadMainArrow: '#b48a34',
      roadSecFill: '#ffffff',
      roadSecBorder: '#cbd5e1',
      walkwayFill: '#f8fafc',
      walkwayBorder: '#dbeafe',
      roadLabel: '#334155',
      roadLabelHalo: 'rgba(255, 255, 255, 0.92)',
      mainRoadLabel: '#785a1c',
      waterDeep: '#38bdf8',
      waterShallow: '#7dd3fc',
      waterGlint: '#ffffff',
      courtBg: '#22c55e',
      courtInner: '#16a34a',
      courtLine: 'rgba(255, 255, 255, 0.88)',
      bldgTop: '#ffffff',
      bldgTopAcademic: '#f8fbff',
      bldgTopIndustrial: '#e8eef5',
      bldgWallFront: '#d5e0ee',
      bldgWallSide: '#c1d0e4',
      bldgWallIndFront: '#c6d2e1',
      bldgWallIndSide: '#b0bfcf',
      bldgStroke: '#94a3b8',
      bldgHighlight: '#2563eb',
      louverLine: 'rgba(100, 128, 168, 0.42)',
      windowLit: 'rgba(59, 130, 246, 0.16)',
      shadowFill: 'rgba(30, 58, 108, 0.13)',
      stemColor: '#1e3a8a',
      stemDim: 'rgba(30, 58, 138, 0.35)',
      pillBg: 'rgba(255, 255, 255, 0.97)',
      pillBorder: 'rgba(203, 213, 225, 0.95)',
      pillText: '#0f172a',
      pillSub: '#475569',
      pillShadow: 'rgba(15, 23, 42, 0.16)',
      routeColor: '#2563eb',
      routeCasing: 'rgba(255, 255, 255, 0.95)',
      creditBg: 'rgba(255, 255, 255, 0.82)',
      creditText: '#475569',
      treeLow: '#34a853',
      treeHigh: '#52c472'
    },
    dark: {
      bg: '#0f1a30',
      campusQuad: '#162646',
      campusBorder: '#2a4375',
      industrialBg: '#1d1c3d',
      industrialBorder: '#353166',
      industrialLabel: '#a5b4fc',
      parkBg: '#12332f',
      parkBorder: '#1f544d',
      neighborhoodFill: '#1a2846',
      neighborhoodStroke: '#283c66',
      roadMainFill: '#473d2b',
      roadMainBorder: '#6e5d3f',
      roadMainArrow: '#f3cb74',
      roadSecFill: '#22355c',
      roadSecBorder: '#355084',
      walkwayFill: '#1b2d50',
      walkwayBorder: '#2b4372',
      roadLabel: '#dbeafe',
      roadLabelHalo: 'rgba(15, 26, 48, 0.90)',
      mainRoadLabel: '#fde68a',
      waterDeep: '#0369a1',
      waterShallow: '#0ea5e9',
      waterGlint: '#bae6fd',
      courtBg: '#15803d',
      courtInner: '#166534',
      courtLine: 'rgba(226, 252, 236, 0.80)',
      bldgTop: '#2b406b',
      bldgTopAcademic: '#304878',
      bldgTopIndustrial: '#243659',
      bldgWallFront: '#1e3054',
      bldgWallSide: '#172644',
      bldgWallIndFront: '#1c2b48',
      bldgWallIndSide: '#15223b',
      bldgStroke: '#4c6ca6',
      bldgHighlight: '#38bdf8',
      louverLine: 'rgba(147, 197, 253, 0.36)',
      windowLit: 'rgba(253, 224, 71, 0.45)',
      shadowFill: 'rgba(2, 6, 23, 0.45)',
      stemColor: '#60a5fa',
      stemDim: 'rgba(96, 165, 250, 0.38)',
      pillBg: 'rgba(19, 32, 60, 0.95)',
      pillBorder: 'rgba(96, 140, 214, 0.72)',
      pillText: '#f8fafc',
      pillSub: '#94a3b8',
      pillShadow: 'rgba(2, 6, 23, 0.55)',
      routeColor: '#38bdf8',
      routeCasing: 'rgba(15, 23, 42, 0.94)',
      creditBg: 'rgba(19, 32, 60, 0.84)',
      creditText: '#94a3b8',
      treeLow: '#16a34a',
      treeHigh: '#4ade80'
    }
  };

  var SPOT_CAT_COLORS = {
    'Trong trường': '#1d5bd6',
    'Cà phê':       '#0ea5e9',
    'Quán ăn':      '#f97316',
    'Study Space':  '#0d9488',
    'Thể thao':     '#16a34a',
    'Đi chơi':      '#6366f1',
    'PS5':          '#7c3aed',
    'Quán net':     '#2563eb'
  };

  function clamp(v, min, max) {
    return v < min ? min : v > max ? max : v;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function normalizeText(str) {
    if (!str) return '';
    return String(str)
      .trim()
      .toLowerCase()
      .replace(/[–—−]/g, '-')
      .replace(/\s+/g, ' ');
  }

  function isDarkDocument() {
    try {
      return global.document &&
        global.document.documentElement &&
        global.document.documentElement.getAttribute('data-theme') === 'dark';
    } catch (_) {
      return false;
    }
  }

  // =========================================================================
  // 2. CURATED 2-CAMPUS EAUT CARTOGRAPHIC MASTERPLANS (HN & BN)
  // =========================================================================

  var CAMPUS_PLANS = {
    // -----------------------------------------------------------------------
    // CƠ SỞ HÀ NỘI — Phố Phan Tây Nhạc / Trịnh Văn Bô, Xuân Phương
    // Exact spatial arrangement matching the EAUT reference screenshot!
    // -----------------------------------------------------------------------
    hn: {
      id: 'hn',
      name: 'Cơ sở Hà Nội',
      gateLabel: 'Cổng Phan Tây Nhạc (Cơ sở Hà Nội)',
      gatePos: { x: 1.6, y: 11.6 },
      busLabel: '49 - 50 - 97',
      busPos: { x: 5.4, y: 12.6 },
      camera: { x: 0.2, y: -0.6, zoom: 1.0 },
      spineX: 1.6,
      mainRoadY: 12.6,
      quad: { x: -11.6, y: -11.8, w: 26.2, h: 23.2 },
      industrial: { x: -34.0, y: -22.0, w: 20.5, h: 19.4, label: 'Cụm công nghiệp\nvừa và nhỏ Từ Liêm', labelAt: [-17.8, -15.2] },
      parks: [
        { x: -34.0, y: -0.4, w: 20.6, h: 11.8 },
        { x: -11.2, y: 8.6, w: 6.4, h: 2.4 }
      ],
      lakes: [],
      roads: [
        // Main bottom pale-yellow avenue: Phố Phan Tây Nhạc
        { kind: 'main', pts: [[-42, 12.6], [42, 12.6]], w: 2.3, label: 'Phố Phan Tây Nhạc', labelAt: [-6.5, 12.6], arrows: [-15.5, -1.2, 12.5] },
        // Central campus spine: Đường CN1
        { kind: 'sec',  pts: [[1.6, -42.0], [1.6, 12.6]], w: 1.65, label: 'Đường CN1', labelAt: [1.6, -0.8], vertical: true },
        // Left avenue: Đường CN2
        { kind: 'sec',  pts: [[-12.4, -42.0], [-12.4, 28.0]], w: 1.45, label: 'Đường CN2', labelAt: [-12.4, 4.2], vertical: true },
        // Top horizontal road: Đường CN8
        { kind: 'sec',  pts: [[-42, -12.8], [42, -12.8]], w: 1.4, label: 'Đường CN8', labelAt: [-8.6, -12.8] },
        // Mid-left horizontal road: Đường CN9
        { kind: 'sec',  pts: [[-42, -1.4], [1.6, -1.4]], w: 1.25, label: 'Đường CN9', labelAt: [-17.6, -1.4] },
        // Upper-right horizontal road: Đường CN7
        { kind: 'sec',  pts: [[1.6, -5.8], [42, -5.8]], w: 1.25, label: 'Đường CN7', labelAt: [12.8, -5.8] },
        // Far-right vertical street: Ngõ 124 Phố Hòe Thị
        { kind: 'sec',  pts: [[15.8, -42.0], [15.8, 28.0]], w: 1.35, label: 'Ngõ 124 Phố Hòe Thị', labelAt: [15.8, 5.2], vertical: true }
      ],
      walkways: [
        [[-11.2, 5.8], [13.5, 5.8]],
        [[-4.2, -11.4], [-4.2, 10.6]],
        [[1.6, 1.8], [7.2, 1.8]]
      ],
      neighborhoods: [
        // Subtle surrounding blocks (north of CN8, east of Hòe Thị, south of Phan Tây Nhạc, industrial sheds)
        { x: -21.2, y: -12.0, w: 4.0, d: 2.6, h: 1.2 },
        { x: -16.4, y: -11.4, w: 3.4, d: 2.4, h: 1.1 },
        { x: -20.5, y: -6.4,  w: 4.8, d: 3.2, h: 1.3 },
        { x: -15.6, y: -6.2,  w: 3.2, d: 2.8, h: 1.2 },
        { x: -6.0,  y: -15.6, w: 4.6, d: 2.2, h: 1.5 },
        { x: 6.4,   y: -15.6, w: 4.4, d: 2.2, h: 1.4 },
        { x: 12.2,  y: -15.6, w: 3.8, d: 2.2, h: 1.3 },
        { x: 19.6,  y: -9.8,  w: 3.6, d: 3.0, h: 1.6 },
        { x: 20.2,  y: -2.4,  w: 4.0, d: 3.4, h: 1.7 },
        { x: 19.8,  y: 4.4,   w: 3.8, d: 3.2, h: 1.5 },
        { x: 20.0,  y: 9.2,   w: 3.6, d: 2.6, h: 1.4 },
        { x: -16.0, y: 15.8,  w: 4.6, d: 2.4, h: 1.4 },
        { x: -8.6,  y: 15.8,  w: 4.8, d: 2.4, h: 1.5 },
        { x: -1.6,  y: 15.8,  w: 4.4, d: 2.4, h: 1.4 },
        { x: 6.4,   y: 15.8,  w: 4.8, d: 2.4, h: 1.5 },
        { x: 13.8,  y: 15.8,  w: 4.4, d: 2.4, h: 1.3 }
      ],
      trees: [
        [-21.5, 1.8], [-18.2, 2.2], [-15.2, 1.6], [-21.8, 5.4], [-17.4, 6.2],
        [-14.8, 8.4], [-20.4, 9.2], [-16.6, 9.8], [-10.0, 9.8], [-7.2, 9.8],
        [9.6, 8.8], [12.4, 8.8], [12.8, -2.6], [-5.2, -11.4], [1.6, 10.6]
      ],
      // Exact 12 EAUT HN buildings + Parking P matching reference screenshot
      plots: {
        '10': { num: '10', name: 'Tòa Việt Nam',   x: -2.2, y: -9.8,  w: 4.8, d: 2.4, h: 4.2, kind: 'academic', pinColor: '#1d4ed8', louvers: true },
        '11': { num: '11', name: 'Phòng y tế',     x: 4.8,  y: -10.2, w: 3.2, d: 2.1, h: 2.1, kind: 'health',   pinColor: '#0284c7', cross: true },
        '5':  { num: '5',  name: 'Khu thực hành',  x: 10.4, y: -9.0,  w: 5.2, d: 3.2, h: 2.8, kind: 'lab',      pinColor: '#475569' },
        '9':  { num: '9',  name: 'Thuận Thành',    x: -2.2, y: -6.2,  w: 4.6, d: 2.3, h: 3.6, kind: 'academic', pinColor: '#1d4ed8', louvers: true },
        '12': { num: '12', name: 'Phòng GYM',      x: -8.6, y: -5.2,  w: 4.0, d: 2.7, h: 2.3, kind: 'sport',    pinColor: '#16a34a' },
        '1':  { num: '1',  name: 'Đinh Trọng Dật', x: -2.2, y: -2.8,  w: 4.4, d: 2.3, h: 3.4, kind: 'academic', pinColor: '#1d4ed8', louvers: true },
        '6':  { num: '6',  name: 'Xưởng Pilot',    x: 6.2,  y: -3.0,  w: 4.2, d: 2.7, h: 2.5, kind: 'lab',      pinColor: '#475569' },
        'P':  { num: 'P',  name: 'Bãi gửi xe',     x: -0.5, y: 0.6,   w: 2.8, d: 2.1, h: 0.08, kind: 'parking', pinColor: '#2563eb' },
        '8':  { num: '8',  name: 'Tòa EAUT',       x: -7.4, y: 3.2,   w: 5.6, d: 3.2, h: 4.5, kind: 'academic', pinColor: '#1d5bd6', louvers: true, hero: true },
        '3':  { num: '3',  name: 'Gara ô tô',      x: -2.0, y: 4.0,   w: 3.4, d: 2.3, h: 2.0, kind: 'lab',      pinColor: '#475569' },
        '4':  { num: '4',  name: 'Nhà máy bia',    x: 10.4, y: 2.2,   w: 6.0, d: 4.4, h: 2.9, kind: 'lab',      pinColor: '#334155', silos: true },
        '2':  { num: '2',  name: 'Polyco',         x: -1.4, y: 8.2,   w: 5.0, d: 2.8, h: 3.7, kind: 'academic', pinColor: '#1d4ed8', louvers: true },
        '7':  { num: '7',  name: 'Sân thể thao',   x: 5.8,  y: 8.2,   w: 5.4, d: 3.6, h: 0.14, kind: 'court',   pinColor: '#16a34a' },
        'BUS':{ num: 'BUS',name: 'Trạm xe buýt 49 - 50 - 97', x: 5.4, y: 12.6, w: 2.2, d: 1.0, h: 0.1, kind: 'bus', pinColor: '#16a34a' }
      },
      // Perimeter hangout spot slots for `Tiện ích` mode (along Phan Tây Nhạc, Hòe Thị, CN2)
      spotSlots: [
        { x: -10.8, y: 14.8 }, { x: -4.4, y: 14.8 }, { x: 8.8, y: 14.8 }, { x: 14.6, y: 14.8 },
        { x: 18.2, y: 8.2 },   { x: 18.2, y: 1.8 },  { x: 18.2, y: -4.2 }, { x: 18.2, y: -9.8 },
        { x: -15.2, y: 7.4 },  { x: -15.2, y: 1.4 }, { x: -15.2, y: -4.8 }, { x: -15.2, y: -10.0 },
        { x: -7.2, y: -14.8 }, { x: 6.8, y: -14.8 }, { x: 12.6, y: -14.8 }, { x: -1.0, y: 18.2 }
      ]
    },

    // -----------------------------------------------------------------------
    // CƠ SỞ BẮC NINH — Làng Đại học, Phường Võ Cường, TP. Bắc Ninh (~8 ha)
    // -----------------------------------------------------------------------
    bn: {
      id: 'bn',
      name: 'Cơ sở Bắc Ninh',
      gateLabel: 'Cổng Làng Đại học (Cơ sở Bắc Ninh)',
      gatePos: { x: 0.0, y: 11.6 },
      busLabel: 'BN01 - 203',
      busPos: { x: 5.2, y: 12.6 },
      camera: { x: 0.2, y: -0.6, zoom: 1.0 },
      spineX: 0.0,
      mainRoadY: 12.6,
      quad: { x: -13.8, y: -12.0, w: 27.6, h: 23.4 },
      industrial: { x: 15.2, y: -22.0, w: 18.0, h: 33.4, label: 'Khu đô thị\nVõ Cường', labelAt: [19.4, -14.8] },
      parks: [
        { x: -34.0, y: -18.0, w: 18.4, h: 29.4 },
        { x: 1.2, y: 5.8, w: 7.2, h: 5.4 }
      ],
      lakes: [
        { cx: 4.4, cy: 8.6, rx: 3.1, ry: 1.8 }
      ],
      roads: [
        // Main bottom avenue: Đường Làng Đại học (Võ Cường)
        { kind: 'main', pts: [[-42, 12.6], [42, 12.6]], w: 2.3, label: 'Đường Làng Đại học (Võ Cường)', labelAt: [-7.2, 12.6], arrows: [-16.0, -2.5, 11.8] },
        // Central boulevard
        { kind: 'sec',  pts: [[0.0, -42.0], [0.0, 12.6]], w: 1.65, label: 'Đại lộ Đông Á', labelAt: [0.0, 2.2], vertical: true },
        // Left road: Đường Lý Anh Tông
        { kind: 'sec',  pts: [[-14.8, -42.0], [-14.8, 28.0]], w: 1.5, label: 'Đường Lý Anh Tông', labelAt: [-14.8, 4.0], vertical: true },
        // Cross campus avenues
        { kind: 'sec',  pts: [[-14.8, -5.2], [14.6, -5.2]], w: 1.35, label: 'Trục Giảng đường', labelAt: [-5.8, -5.2] },
        { kind: 'sec',  pts: [[-14.8, 3.0], [14.6, 3.0]], w: 1.25 },
        // East boundary road
        { kind: 'sec',  pts: [[14.6, -42.0], [14.6, 28.0]], w: 1.35, label: 'Đường Võ Cường', labelAt: [14.6, -1.5], vertical: true }
      ],
      walkways: [
        [[-10.2, 7.6], [10.4, 7.6]],
        [[4.4, -8.5], [4.4, 6.2]]
      ],
      neighborhoods: [
        { x: 18.4, y: -10.5, w: 4.0, d: 3.0, h: 1.7 },
        { x: 18.8, y: -4.2,  w: 4.2, d: 3.2, h: 1.8 },
        { x: 18.6, y: 2.6,   w: 4.0, d: 3.0, h: 1.6 },
        { x: 18.4, y: 8.6,   w: 4.0, d: 2.8, h: 1.5 },
        { x: -10.0, y: 15.8, w: 4.8, d: 2.4, h: 1.4 },
        { x: -2.6,  y: 15.8, w: 4.4, d: 2.4, h: 1.5 },
        { x: 5.2,   y: 15.8, w: 4.8, d: 2.4, h: 1.4 },
        { x: 12.6,  y: 15.8, w: 4.4, d: 2.4, h: 1.4 }
      ],
      trees: [
        [-20.8, -8.6], [-18.2, -5.2], [-21.4, -1.2], [-18.0, 2.8], [-20.4, 7.4], [-17.4, 9.6],
        [1.4, 6.8], [7.6, 6.6], [7.8, 10.2], [1.6, 10.2], [-9.2, 10.4], [12.4, -3.2], [-3.2, -11.2]
      ],
      // All 12 Bắc Ninh campus buildings + P + BUS
      plots: {
        '1':  { num: '1',  name: 'Nhà Điều hành EAUT',     x: -5.2,  y: 7.4,  w: 5.2, d: 3.0, h: 4.1, kind: 'academic', pinColor: '#1d5bd6', louvers: true, hero: true },
        '2':  { num: '2',  name: 'Giảng đường A',          x: -7.6,  y: -0.8, w: 5.2, d: 3.0, h: 4.2, kind: 'academic', pinColor: '#1d4ed8', louvers: true },
        '3':  { num: '3',  name: 'Giảng đường B',          x: -8.2,  y: -9.0, w: 5.2, d: 2.8, h: 3.8, kind: 'academic', pinColor: '#1d4ed8', louvers: true },
        '4':  { num: '4',  name: 'Giảng đường C',          x: 5.2,   y: -9.0, w: 5.2, d: 2.8, h: 3.8, kind: 'academic', pinColor: '#1d4ed8', louvers: true },
        '5':  { num: '5',  name: 'Xưởng Cơ khí – Điện',    x: -11.2, y: 4.8,  w: 4.4, d: 3.4, h: 2.6, kind: 'lab',      pinColor: '#475569' },
        '6':  { num: '6',  name: 'TT Thực hành Dược',      x: -1.4,  y: -9.4, w: 4.2, d: 2.6, h: 3.2, kind: 'health',   pinColor: '#0284c7', cross: true },
        '7':  { num: '7',  name: 'Thư viện Đông Á',        x: 4.4,   y: -1.4, w: 4.8, d: 3.2, h: 3.6, kind: 'academic', pinColor: '#0ea5e9', louvers: true },
        '8':  { num: '8',  name: 'Ký túc xá EAUT',         x: 11.0,  y: -8.4, w: 4.6, d: 4.2, h: 4.6, kind: 'dorm',     pinColor: '#2563eb', louvers: true },
        '9':  { num: '9',  name: 'Sân vận động',           x: 10.6,  y: -0.6, w: 5.4, d: 4.0, h: 0.14, kind: 'court',   pinColor: '#16a34a' },
        '10': { num: '10', name: 'Nhà thi đấu & GYM',      x: 10.8,  y: 7.4,  w: 4.6, d: 3.0, h: 2.8, kind: 'sport',    pinColor: '#16a34a' },
        '11': { num: '11', name: 'Căng tin & Cafe',        x: 4.2,   y: 4.4,  w: 3.8, d: 2.4, h: 2.1, kind: 'amenity',  pinColor: '#0d9488' },
        '12': { num: '12', name: 'Hồ cảnh quan',           x: 4.4,   y: 8.6,  w: 5.6, d: 3.2, h: 0.05, kind: 'lake',    pinColor: '#0284c7' },
        'P':  { num: 'P',  name: 'Bãi gửi xe',             x: -1.4,  y: 9.8,  w: 2.6, d: 2.0, h: 0.08, kind: 'parking', pinColor: '#2563eb' },
        'BUS':{ num: 'BUS',name: 'Trạm buýt BN01 - 203',   x: 5.2,   y: 12.6, w: 2.2, d: 1.0, h: 0.1, kind: 'bus',      pinColor: '#16a34a' }
      },
      spotSlots: [
        { x: -10.8, y: 14.8 }, { x: -4.2, y: 14.8 }, { x: 8.4, y: 14.8 }, { x: 14.2, y: 14.8 },
        { x: 17.6, y: 6.4 },   { x: 17.6, y: -1.4 }, { x: 17.6, y: -8.6 }, { x: -17.2, y: 6.2 },
        { x: -17.2, y: -2.0 }, { x: -17.2, y: -8.4 }, { x: -6.4, y: -14.6 }, { x: 6.4, y: -14.6 }
      ]
    }
  };

  // Fallback EAUT subjects & spots if data.js is omitted in standalone tests
  var FALLBACK_SUBJECTS = {
    hn: [
      { id: 'sub-hn-1', name: 'Web & AI', fullName: 'Lập trình Web & AI', buildingId: 'hn-8', buildingNum: '8', studyBuddies: 28, icon: '💻', schedule: 'T2, T4 • 14:00' },
      { id: 'sub-hn-2', name: 'Ô tô thực hành', fullName: 'Kỹ thuật Ô tô thực hành', buildingId: 'hn-3', buildingNum: '3', studyBuddies: 19, icon: '🚗', schedule: 'T3, T5 • 08:30' },
      { id: 'sub-hn-3', name: 'CN Lên men', fullName: 'Công nghệ lên men & Bia', buildingId: 'hn-4', buildingNum: '4', studyBuddies: 15, icon: '🍺', schedule: 'T4 • 09:00' },
      { id: 'sub-hn-4', name: 'Marketing / ACCA', fullName: 'Marketing số & Kế toán ACCA', buildingId: 'hn-10', buildingNum: '10', studyBuddies: 34, icon: '📊', schedule: 'T2, T6 • 13:30' },
      { id: 'sub-hn-5', name: 'Tiếng Hàn / Nhật', fullName: 'Tiếng Hàn / Nhật giao tiếp', buildingId: 'hn-9', buildingNum: '9', studyBuddies: 26, icon: '🗣️', schedule: 'T3, T5 • 15:30' },
      { id: 'sub-hn-6', name: 'Dược & Điều dưỡng', fullName: 'Dược lý & Thực hành Điều dưỡng', buildingId: 'hn-1', buildingNum: '1', studyBuddies: 22, icon: '💊', schedule: 'T5 • 08:00' },
      { id: 'sub-hn-7', name: 'GD Thể chất', fullName: 'Giáo dục thể chất & GYM', buildingId: 'hn-7', buildingNum: '7', studyBuddies: 31, icon: '🏀', schedule: 'T6 • 16:30' }
    ],
    bn: [
      { id: 'sub-bn-1', name: 'CTDL & Giải thuật', fullName: 'Cấu trúc dữ liệu & Giải thuật', buildingId: 'bn-2', buildingNum: '2', studyBuddies: 24, icon: '💻', schedule: 'T2, T4 • 08:00' },
      { id: 'sub-bn-2', name: 'Cơ điện tử & PLC', fullName: 'Cơ điện tử & PLC', buildingId: 'bn-5', buildingNum: '5', studyBuddies: 18, icon: '⚙️', schedule: 'T3, T5 • 13:30' },
      { id: 'sub-bn-3', name: 'Thực hành Dược', fullName: 'Thực hành Dược & Điều dưỡng', buildingId: 'bn-6', buildingNum: '6', studyBuddies: 21, icon: '💊', schedule: 'T4 • 08:30' },
      { id: 'sub-bn-4', name: 'QT Khách sạn', fullName: 'Quản trị Khách sạn & Du lịch', buildingId: 'bn-3', buildingNum: '3', studyBuddies: 29, icon: '🏨', schedule: 'T2, T6 • 14:00' },
      { id: 'sub-bn-5', name: 'Anh – Trung', fullName: 'Ngoại ngữ Anh – Trung', buildingId: 'bn-4', buildingNum: '4', studyBuddies: 25, icon: '🌐', schedule: 'T3 • 15:00' },
      { id: 'sub-bn-6', name: 'Ôn thi & ITPEC', fullName: 'Ôn thi nhóm & ITPEC', buildingId: 'bn-7', buildingNum: '7', studyBuddies: 33, icon: '📚', schedule: 'Hàng ngày • 18:00' }
    ]
  };

  // =========================================================================
  // 3. CAMPUSMAP3D CLASS
  // =========================================================================

  function CampusMap3D(canvasEl, options) {
    if (!canvasEl || !canvasEl.getContext) {
      throw new Error('CampusMap3D requires a valid HTMLCanvasElement.');
    }
    options = options || {};
    this.canvas = canvasEl;
    this.ctx = canvasEl.getContext('2d');

    this.onSelectBuilding = typeof options.onSelectBuilding === 'function' ? options.onSelectBuilding : function () {};
    this.onSelectSubject = typeof options.onSelectSubject === 'function' ? options.onSelectSubject : function () {};
    this.onSelectSpot = typeof options.onSelectSpot === 'function' ? options.onSelectSpot : function () {};
    this.onRouteStateChange = typeof options.onRouteStateChange === 'function' ? options.onRouteStateChange : function () {};
    // Backwards-compatible alias
    this.onSelectSchool = typeof options.onSelectSchool === 'function' ? options.onSelectSchool : function () {};

    this.rawData = options.data || global.APP_DATA || {};

    // Active state
    this.campus = 'hn'; // 'hn' | 'bn'
    this.mode = 'buildings'; // 'buildings' | 'subjects' | 'amenities'
    this.viewMode = '3d'; // '3d' | '2d'
    this.spotFilter = { category: 'Tất cả', priceTier: 'Mọi giá' };
    this.isDark = isDarkDocument();

    // Camera state (North-Up tilted perspective 3D <-> flat 2D)
    var initCam = CAMPUS_PLANS.hn.camera;
    this.camX = initCam.x;
    this.camY = initCam.y;
    this.targetCamX = initCam.x;
    this.targetCamY = initCam.y;
    this.zoom = initCam.zoom;
    this.targetZoom = initCam.zoom;
    this.yaw = 0.0;
    this.targetYaw = 0.0;
    this.tilt = 1.0;       // 1.0 = 3D tilted extruded, 0.0 = 2D flat top-down
    this.targetTilt = 1.0;

    // Viewport dimensions
    this.width = 0;
    this.height = 0;
    this.dpr = 1;

    // Interactive markers & route state
    this.hoveredKey = null;
    this.selectedKey = null;
    this.highlightSpotId = null;
    this.highlightSpotUntil = 0;
    this.userLocated = false;
    this.activeRoute = null; // { targetId, targetName, pts:[[x,y],...], distanceMeters, walkMinutes, label }

    this.hitBadges = [];
    this.hitBuildings = [];

    // Pointer / Touch tracking
    this.dragging = false;
    this.orbiting = false;
    this.lastPtrX = 0;
    this.lastPtrY = 0;
    this.dragDist = 0;
    this.activeTouches = Object.create(null);
    this.pinchDist = 0;

    // Data structures per campus
    this.campusData = {
      hn: { buildings: [], subjects: [], spots: [] },
      bn: { buildings: [], subjects: [], spots: [] }
    };

    this._ingestData(this.rawData);

    // Loop & observers
    this.time = 0;
    this._lastFrame = 0;
    this._rafId = null;
    this.destroyed = false;

    this._bindEvents();
    this.resize();
    this._startLoop();
  }

  // -------------------------------------------------------------------------
  // Data Ingestion (Flexible against object or array eautMap schemas!)
  // -------------------------------------------------------------------------

  CampusMap3D.prototype._extractRawCampus = function (data, cid) {
    if (!data || !data.eautMap) return null;
    var em = data.eautMap;
    if (em.campuses) {
      if (Array.isArray(em.campuses)) {
        for (var i = 0; i < em.campuses.length; i++) {
          if (em.campuses[i] && em.campuses[i].id === cid) return em.campuses[i];
        }
      } else if (em.campuses[cid]) {
        return em.campuses[cid];
      }
    }
    if (em[cid]) return em[cid];
    return null;
  };

  CampusMap3D.prototype._ingestData = function (data) {
    this._ingestCampus('hn', data);
    this._ingestCampus('bn', data);

    // Ingest dateSpots / amenities across both campuses
    var rawSpots = [];
    if (data && Array.isArray(data.dateSpots) && data.dateSpots.length) {
      rawSpots = data.dateSpots;
    } else if (data && data.eautMap && Array.isArray(data.eautMap.dateSpots)) {
      rawSpots = data.eautMap.dateSpots;
    }
    for (var i = 0; i < rawSpots.length; i++) {
      this._addSpotInternal(rawSpots[i], false);
    }
  };

  CampusMap3D.prototype._matchPlotKey = function (cid, rawB) {
    var plots = CAMPUS_PLANS[cid].plots;
    if (rawB.num !== undefined && rawB.num !== null) {
      var nKey = String(rawB.num).trim().toUpperCase();
      if (plots[nKey]) return nKey;
    }
    var normName = normalizeText(rawB.name || rawB.shortLabel || '');
    var keys = Object.keys(plots);
    for (var i = 0; i < keys.length; i++) {
      var pk = keys[i];
      var pn = normalizeText(plots[pk].name);
      if (normName && (normName === pn || normName.indexOf(pn) !== -1 || pn.indexOf(normName) !== -1)) {
        return pk;
      }
    }
    if (rawB.type === 'parking') return 'P';
    if (rawB.type === 'bus') return 'BUS';
    return null;
  };

  CampusMap3D.prototype._ingestCampus = function (cid, data) {
    var plan = CAMPUS_PLANS[cid];
    var rawCampus = this._extractRawCampus(data, cid);
    var rawBuildings = (rawCampus && Array.isArray(rawCampus.buildings)) ? rawCampus.buildings : [];
    var usedPlots = Object.create(null);
    var buildings = [];

    // 1. Bind every raw building from data.js onto its exact spatial plot
    for (var i = 0; i < rawBuildings.length; i++) {
      var rb = rawBuildings[i];
      if (!rb) continue;
      var pk = this._matchPlotKey(cid, rb);
      var plot = pk ? plan.plots[pk] : null;
      if (pk) usedPlots[pk] = true;

      var bx, by, bw, bd, bh, bKind, bPin, bLouvers, bHero, bSilos, bCross;
      if (plot) {
        bx = plot.x; by = plot.y; bw = plot.w; bd = plot.d; bh = plot.h;
        bKind = plot.kind; bPin = rb.pinColor || plot.pinColor;
        bLouvers = !!plot.louvers; bHero = !!plot.hero; bSilos = !!plot.silos; bCross = !!plot.cross;
      } else {
        bx = (rb.mapPos && typeof rb.mapPos.x === 'number') ? clamp(rb.mapPos.x, -12, 12) : (-8 + (i % 5) * 4);
        by = (rb.mapPos && typeof rb.mapPos.y === 'number') ? clamp(rb.mapPos.y, -10, 10) : (-6 + Math.floor(i / 5) * 4);
        bw = (rb.footprint && rb.footprint.w) || 3.8;
        bd = (rb.footprint && rb.footprint.d) || 2.4;
        bh = (rb.footprint && rb.footprint.h) || 2.8;
        bKind = rb.type || 'academic';
        bPin = rb.pinColor || '#1d4ed8';
      }

      var bId = rb.id || (cid + '-' + (pk || i));
      var numStr = rb.num !== undefined && rb.num !== null ? String(rb.num) : (pk || '');
      var displayName = rb.shortLabel || rb.name || (plot ? plot.name : 'Tòa nhà');
      if (numStr && displayName.indexOf(numStr + ' ') === 0) {
        displayName = displayName.slice(numStr.length + 1).trim();
      }
      buildings.push({
        key: 'bldg:' + bId,
        id: bId,
        num: numStr,
        name: displayName,
        fullName: rb.name || displayName,
        campus: cid,
        x: bx, y: by, w: bw, d: bd, h: bh,
        kind: bKind,
        pinColor: bPin,
        louvers: bLouvers,
        hero: bHero,
        silos: bSilos,
        cross: bCross,
        activeStudents: rb.activeStudents || 0,
        raw: rb
      });
    }

    // 2. Ensure ALL signature EAUT buildings + P + BUS exist even if data.js omitted some
    var allPlotKeys = Object.keys(plan.plots);
    for (var k = 0; k < allPlotKeys.length; k++) {
      var key = allPlotKeys[k];
      if (usedPlots[key]) continue;
      var pl = plan.plots[key];
      var fbId = cid + '-' + key.toLowerCase();
      var fbRaw = {
        id: fbId,
        num: pl.num,
        name: pl.name,
        shortLabel: pl.name,
        campus: cid,
        type: pl.kind,
        activeStudents: pl.kind === 'academic' ? 120 : (pl.kind === 'sport' || pl.kind === 'court' ? 45 : 30),
        faculties: [],
        desc: pl.name + ' — ' + plan.name + ' (EAUT)'
      };
      buildings.push({
        key: 'bldg:' + fbId,
        id: fbId,
        num: pl.num,
        name: pl.name,
        fullName: pl.name,
        campus: cid,
        x: pl.x, y: pl.y, w: pl.w, d: pl.d, h: pl.h,
        kind: pl.kind,
        pinColor: pl.pinColor,
        louvers: !!pl.louvers,
        hero: !!pl.hero,
        silos: !!pl.silos,
        cross: !!pl.cross,
        activeStudents: fbRaw.activeStudents,
        raw: fbRaw
      });
    }

    this.campusData[cid].buildings = buildings;

    // 3. Ingest subjects linked to host buildings
    var rawSubs = (rawCampus && Array.isArray(rawCampus.subjects) && rawCampus.subjects.length)
      ? rawCampus.subjects
      : FALLBACK_SUBJECTS[cid];
    var subjects = [];
    for (var s = 0; s < rawSubs.length; s++) {
      var rs = rawSubs[s];
      if (!rs) continue;
      var host = this._findBuildingInList(buildings, rs.buildingId, rs.buildingNum, rs.buildingName);
      if (!host && buildings.length) host = buildings[s % buildings.length];
      var sid = rs.id || (cid + '-sub-' + s);
      subjects.push({
        key: 'sub:' + sid,
        id: sid,
        name: rs.shortName || rs.name || 'Môn học EAUT',
        fullName: rs.name || 'Môn học EAUT',
        icon: rs.icon || '📘',
        studyBuddies: rs.studyBuddies || rs.students || 18,
        schedule: rs.schedule || '',
        buildingId: host ? host.id : null,
        building: host,
        x: host ? host.x : 0,
        y: host ? host.y : 0,
        h: host ? host.h : 2.5,
        raw: rs
      });
    }
    this.campusData[cid].subjects = subjects;
  };

  CampusMap3D.prototype._findBuildingInList = function (list, id, num, name) {
    var i;
    if (id) {
      for (i = 0; i < list.length; i++) {
        if (list[i].id === id || (list[i].raw && list[i].raw.id === id)) return list[i];
      }
    }
    if (num !== undefined && num !== null) {
      var ns = String(num).trim().toUpperCase();
      for (i = 0; i < list.length; i++) {
        if (String(list[i].num).toUpperCase() === ns) return list[i];
      }
    }
    if (name) {
      var nn = normalizeText(name);
      for (i = 0; i < list.length; i++) {
        var bn = normalizeText(list[i].fullName || list[i].name);
        if (bn === nn || bn.indexOf(nn) !== -1 || nn.indexOf(bn) !== -1) return list[i];
      }
    }
    return null;
  };

  CampusMap3D.prototype._detectSpotCampus = function (spotObj) {
    if (spotObj.campus === 'bn' || spotObj.campus === 'hn') return spotObj.campus;
    var area = normalizeText(spotObj.area || spotObj.address || '');
    if (area.indexOf('bắc ninh') !== -1 || area.indexOf('bac ninh') !== -1 || area.indexOf('võ cường') !== -1 || area === 'bn') {
      return 'bn';
    }
    return 'hn';
  };

  CampusMap3D.prototype._addSpotInternal = function (spotObj, highlight) {
    if (!spotObj) return null;
    var cid = this._detectSpotCampus(spotObj);
    var list = this.campusData[cid].spots;
    var id = spotObj.id || ('spot-' + Date.now() + '-' + list.length);

    // Deduplicate
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id || list[i].raw === spotObj) {
        if (highlight) this._focusNewSpot(list[i], cid);
        return list[i];
      }
    }

    // Check if this spot corresponds to an on-campus amenity building (GYM, Sân thể thao, Phòng y tế, Căng tin, Thư viện)
    var bldgs = this.campusData[cid].buildings;
    var normSpot = normalizeText((spotObj.name || '') + ' ' + (spotObj.category || ''));
    var matchedHost = null;
    if (normSpot.indexOf('gym') !== -1) matchedHost = this._findBuildingInList(bldgs, null, cid === 'hn' ? '12' : '10');
    else if (normSpot.indexOf('sân thể thao') !== -1 || normSpot.indexOf('sân vận động') !== -1) matchedHost = this._findBuildingInList(bldgs, null, cid === 'hn' ? '7' : '9');
    else if (normSpot.indexOf('y tế') !== -1) matchedHost = this._findBuildingInList(bldgs, null, '11');
    else if (normSpot.indexOf('căng tin') !== -1) matchedHost = this._findBuildingInList(bldgs, null, cid === 'bn' ? '11' : '2');
    else if (normSpot.indexOf('thư viện') !== -1) matchedHost = this._findBuildingInList(bldgs, null, cid === 'bn' ? '7' : '8');

    var sx, sy, sh, isOnCampus;
    if (matchedHost) {
      sx = matchedHost.x;
      sy = matchedHost.y;
      sh = matchedHost.h;
      isOnCampus = true;
    } else {
      var slots = CAMPUS_PLANS[cid].spotSlots;
      var offCount = 0;
      for (var k = 0; k < list.length; k++) {
        if (!list[k].isOnCampus) offCount++;
      }
      var slot = slots[offCount % slots.length];
      sx = slot.x + (offCount >= slots.length ? 1.8 : 0);
      sy = slot.y;
      sh = 1.65;
      isOnCampus = false;
    }

    var cat = spotObj.category || 'Cà phê';
    var entry = {
      key: 'spot:' + id,
      id: id,
      name: spotObj.name || 'Điểm hẹn EAUT',
      category: cat,
      campus: cid,
      area: spotObj.area || CAMPUS_PLANS[cid].name,
      priceTier: spotObj.priceTier || 'Dưới 50k',
      priceLabel: spotObj.priceLabel || spotObj.priceTier || '',
      rating: spotObj.rating || 4.8,
      color: SPOT_CAT_COLORS[cat] || '#2563eb',
      x: sx,
      y: sy,
      h: sh,
      isOnCampus: isOnCampus,
      raw: spotObj
    };
    list.push(entry);

    if (highlight) {
      this._focusNewSpot(entry, cid);
    }
    return entry;
  };

  CampusMap3D.prototype._focusNewSpot = function (entry, cid) {
    if (this.campus !== cid) {
      this.campus = cid;
      this.activeRoute = null;
    }
    this.highlightSpotId = entry.id;
    this.highlightSpotUntil = this.time + 6.5;
    this.selectedKey = entry.key;
    this.targetCamX = entry.x;
    this.targetCamY = entry.y;
    this.targetZoom = 1.45;
  };

  // -------------------------------------------------------------------------
  // Public API (Contract #52, #55, #56)
  // -------------------------------------------------------------------------

  CampusMap3D.prototype.setCampus = function (campus) {
    var next = (campus === 'bn' || normalizeText(campus).indexOf('bắc ninh') !== -1) ? 'bn' : 'hn';
    if (this.campus !== next) {
      this.campus = next;
      this.hoveredKey = null;
      this.selectedKey = null;
      if (this.activeRoute) {
        this.activeRoute = null;
        this.onRouteStateChange(null);
      }
    }
    var preset = CAMPUS_PLANS[this.campus].camera;
    this.targetCamX = preset.x;
    this.targetCamY = preset.y;
    this.targetZoom = preset.zoom;
    this.targetYaw = 0.0;
  };

  CampusMap3D.prototype.setMode = function (mode) {
    var m = normalizeText(mode);
    if (m === 'subjects' || m === 'môn học') this.mode = 'subjects';
    else if (m === 'amenities' || m === 'spots' || m === 'tiện ích') this.mode = 'amenities';
    else this.mode = 'buildings';
    this.hoveredKey = null;
  };

  CampusMap3D.prototype.setViewMode = function (viewMode) {
    var vm = (viewMode === '2d' || viewMode === '2D') ? '2d' : '3d';
    this.viewMode = vm;
    this.targetTilt = vm === '3d' ? 1.0 : 0.0;
    if (vm === '2d') this.targetYaw = 0.0;
    return this.viewMode;
  };

  CampusMap3D.prototype.toggle2D3D = function () {
    return this.setViewMode(this.viewMode === '3d' ? '2d' : '3d');
  };

  CampusMap3D.prototype.focusBuilding = function (buildingId) {
    if (buildingId === undefined || buildingId === null) return null;
    // Search active campus first, then alternate campus
    var order = this.campus === 'hn' ? ['hn', 'bn'] : ['bn', 'hn'];
    for (var o = 0; o < order.length; o++) {
      var cid = order[o];
      var bldgs = this.campusData[cid].buildings;
      var found = this._findBuildingInList(bldgs, buildingId, buildingId, buildingId);
      if (found) {
        if (this.campus !== cid) this.setCampus(cid);
        this.selectedKey = found.key;
        this.targetCamX = found.x;
        this.targetCamY = found.y - 0.8;
        this.targetZoom = 1.42;
        return found.raw;
      }
    }
    return null;
  };

  CampusMap3D.prototype.locateUser = function () {
    var plan = CAMPUS_PLANS[this.campus];
    this.userLocated = true;
    this.targetCamX = plan.gatePos.x;
    this.targetCamY = plan.gatePos.y - 3.0;
    this.targetZoom = Math.max(this.targetZoom, 1.22);
    return {
      label: plan.gateLabel,
      campus: this.campus,
      x: plan.gatePos.x,
      y: plan.gatePos.y
    };
  };

  CampusMap3D.prototype.routeTo = function (targetId) {
    if (targetId === undefined || targetId === null) return null;
    var cid = this.campus;
    var cData = this.campusData[cid];
    var target = null;
    var targetName = '';
    var tx = 0, ty = 0;

    // 1. Match building
    target = this._findBuildingInList(cData.buildings, targetId, targetId, targetId);
    if (target) {
      targetName = target.fullName || target.name;
      tx = target.x; ty = target.y;
      this.selectedKey = target.key;
    }
    // 2. Match subject -> route to host building
    if (!target) {
      for (var s = 0; s < cData.subjects.length; s++) {
        var sub = cData.subjects[s];
        if (sub.id === targetId || (sub.raw && sub.raw.id === targetId)) {
          target = sub;
          targetName = sub.fullName + (sub.building ? ' (' + sub.building.name + ')' : '');
          tx = sub.x; ty = sub.y;
          this.selectedKey = sub.key;
          break;
        }
      }
    }
    // 3. Match spot / amenity
    if (!target) {
      for (var p = 0; p < cData.spots.length; p++) {
        var sp = cData.spots[p];
        if (sp.id === targetId || (sp.raw && sp.raw.id === targetId)) {
          target = sp;
          targetName = sp.name;
          tx = sp.x; ty = sp.y;
          this.selectedKey = sp.key;
          break;
        }
      }
    }
    if (!target) return null;

    var plan = CAMPUS_PLANS[cid];
    this.userLocated = true;

    // Build authentic street-following walking waypoints from campus gate to target!
    var gx = plan.gatePos.x;
    var gy = plan.gatePos.y;
    var spineX = plan.spineX;
    var pts = [[gx, gy]];

    if (ty > plan.mainRoadY - 0.5) {
      // Target is along the main bottom avenue (e.g. Phan Tây Nhạc cafe)
      pts.push([gx, plan.mainRoadY]);
      pts.push([tx, plan.mainRoadY]);
      pts.push([tx, ty]);
    } else if (Math.abs(tx - spineX) < 3.2) {
      // Directly off central spine road
      pts.push([spineX, ty]);
      pts.push([tx, ty]);
    } else {
      // Walk up central spine to nearest cross-axis, then turn cleanly into building!
      var crossY = ty;
      if (cid === 'hn') {
        if (ty < -7.0) crossY = -12.8;
        else if (ty < -0.5 && tx < spineX) crossY = -1.4;
        else if (ty < -3.5 && tx > spineX) crossY = -5.8;
        else if (ty > 4.8) crossY = 5.8;
      } else {
        if (ty < -3.0) crossY = -5.2;
        else if (ty > 1.2 && ty < 6.0) crossY = 3.0;
        else if (ty >= 6.0) crossY = 7.6;
      }
      pts.push([spineX, crossY]);
      pts.push([tx, crossY]);
      if (Math.abs(crossY - ty) > 0.25) {
        pts.push([tx, ty]);
      }
    }

    // Compute realistic campus walking distance (~12 meters per world unit)
    var worldLen = 0;
    for (var i = 1; i < pts.length; i++) {
      worldLen += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    }
    var meters = Math.max(35, Math.round((worldLen * 11.5) / 5) * 5);
    var mins = Math.max(1, Math.round(meters / 75));
    var label = meters + 'm • ~' + mins + ' phút đi bộ';

    this.activeRoute = {
      active: true,
      targetId: target.id,
      targetName: targetName,
      pts: pts,
      distanceMeters: meters,
      walkMinutes: mins,
      label: label
    };

    // Frame both gate and destination nicely
    this.targetCamX = (gx + tx) * 0.5;
    this.targetCamY = (gy + ty) * 0.5 - 0.6;
    this.targetZoom = clamp(1.22 - worldLen * 0.012, 0.92, 1.32);

    this.onRouteStateChange({
      active: true,
      targetId: target.id,
      targetName: targetName,
      distanceMeters: meters,
      walkMinutes: mins,
      label: label
    });
    return this.activeRoute;
  };

  CampusMap3D.prototype.clearRoute = function () {
    if (this.activeRoute) {
      this.activeRoute = null;
      this.onRouteStateChange(null);
    }
  };

  CampusMap3D.prototype.setSpotFilter = function (filter) {
    filter = filter || {};
    if (filter.category !== undefined) {
      this.spotFilter.category = filter.category || 'Tất cả';
    }
    if (filter.priceTier !== undefined) {
      this.spotFilter.priceTier = filter.priceTier || 'Mọi giá';
    }
  };

  CampusMap3D.prototype.addSpot = function (spotObj) {
    return this._addSpotInternal(spotObj, true);
  };

  CampusMap3D.prototype.resetCamera = function () {
    var preset = CAMPUS_PLANS[this.campus].camera;
    this.targetCamX = preset.x;
    this.targetCamY = preset.y;
    this.targetZoom = preset.zoom;
    this.targetYaw = 0.0;
    this.clearRoute();
  };

  // Backwards-safe no-op / helper aliases
  CampusMap3D.prototype.setSchoolZone = function (zone) {
    if (zone === 'bn') this.setCampus('bn');
    else this.setCampus('hn');
  };
  CampusMap3D.prototype.setSpotArea = function (area) {
    if (normalizeText(area).indexOf('bắc ninh') !== -1 || area === 'bn') this.setCampus('bn');
    else this.setCampus('hn');
  };

  CampusMap3D.prototype.resize = function () {
    if (this.destroyed) return;
    this.isDark = isDarkDocument();
    var parent = this.canvas.parentElement;
    var rect = parent ? parent.getBoundingClientRect() : this.canvas.getBoundingClientRect();
    var w = Math.floor(rect.width || this.canvas.clientWidth || 0);
    var h = Math.floor(rect.height || this.canvas.clientHeight || 0);
    if (w <= 0 || h <= 0) return;

    var dpr = clamp(global.devicePixelRatio || 1, 1, 2);
    if (w !== this.width || h !== this.height || dpr !== this.dpr) {
      this.width = w;
      this.height = h;
      this.dpr = dpr;
      this.canvas.width = Math.round(w * dpr);
      this.canvas.height = Math.round(h * dpr);
      this.canvas.style.width = w + 'px';
      this.canvas.style.height = h + 'px';
    }
  };

  CampusMap3D.prototype.destroy = function () {
    if (this.destroyed) return;
    this.destroyed = true;
    if (this._rafId !== null) {
      global.cancelAnimationFrame(this._rafId);
      this._rafId = null;
    }
    this._unbindEvents();
  };

  // -------------------------------------------------------------------------
  // Events: Drag Pan, Right/Shift Gentle Rotate, Wheel/Pinch Zoom, Click
  // -------------------------------------------------------------------------

  CampusMap3D.prototype._bindEvents = function () {
    var self = this;
    var c = this.canvas;
    c.style.touchAction = 'none';
    c.style.cursor = 'grab';

    this._onContextMenu = function (e) { e.preventDefault(); };

    this._onPointerDown = function (e) {
      if (self.destroyed) return;
      if (e.pointerType === 'touch') {
        self.activeTouches[e.pointerId] = { x: e.clientX, y: e.clientY };
        var keys = Object.keys(self.activeTouches);
        if (keys.length === 2) {
          var t0 = self.activeTouches[keys[0]];
          var t1 = self.activeTouches[keys[1]];
          self.pinchDist = Math.hypot(t1.x - t0.x, t1.y - t0.y);
          self.dragging = false;
          return;
        }
      }
      self.dragging = true;
      self.orbiting = (e.button === 2 || e.shiftKey) && self.viewMode === '3d';
      self.lastPtrX = e.clientX;
      self.lastPtrY = e.clientY;
      self.dragDist = 0;
      c.style.cursor = 'grabbing';
      if (c.setPointerCapture) {
        try { c.setPointerCapture(e.pointerId); } catch (_) {}
      }
    };

    this._onPointerMove = function (e) {
      if (self.destroyed) return;
      var rect = c.getBoundingClientRect();
      var lx = e.clientX - rect.left;
      var ly = e.clientY - rect.top;

      if (e.pointerType === 'touch' && self.activeTouches[e.pointerId]) {
        self.activeTouches[e.pointerId] = { x: e.clientX, y: e.clientY };
        var keys = Object.keys(self.activeTouches);
        if (keys.length === 2) {
          var t0 = self.activeTouches[keys[0]];
          var t1 = self.activeTouches[keys[1]];
          var nd = Math.hypot(t1.x - t0.x, t1.y - t0.y);
          if (self.pinchDist > 4) {
            self.targetZoom = clamp(self.targetZoom * (nd / self.pinchDist), 0.65, 2.6);
          }
          self.pinchDist = nd;
          return;
        }
      }

      if (self.dragging) {
        var dx = e.clientX - self.lastPtrX;
        var dy = e.clientY - self.lastPtrY;
        self.lastPtrX = e.clientX;
        self.lastPtrY = e.clientY;
        self.dragDist += Math.hypot(dx, dy);

        if (self.orbiting) {
          self.targetYaw = clamp(self.targetYaw + dx * 0.0055, -0.65, 0.65);
        } else {
          var delta = self._screenDeltaToWorld(dx, dy);
          self.targetCamX = clamp(self.targetCamX + delta.x, -16, 16);
          self.targetCamY = clamp(self.targetCamY + delta.y, -13, 13);
        }
        return;
      }

      var hit = self._hitTest(lx, ly);
      self.hoveredKey = hit ? hit.key : null;
      c.style.cursor = hit ? 'pointer' : 'grab';
    };

    this._onPointerUp = function (e) {
      if (self.destroyed) return;
      if (e.pointerType === 'touch') {
        delete self.activeTouches[e.pointerId];
        if (Object.keys(self.activeTouches).length < 2) self.pinchDist = 0;
      }
      var wasDrag = self.dragging;
      var totalDist = self.dragDist;
      self.dragging = false;
      self.orbiting = false;
      c.style.cursor = self.hoveredKey ? 'pointer' : 'grab';
      if (c.releasePointerCapture) {
        try { c.releasePointerCapture(e.pointerId); } catch (_) {}
      }

      if (wasDrag && totalDist < 7 && e.button !== 2) {
        var rect = c.getBoundingClientRect();
        var hit = self._hitTest(e.clientX - rect.left, e.clientY - rect.top);
        if (hit) {
          self.selectedKey = hit.key;
          if (hit.type === 'building') {
            self.onSelectBuilding(hit.item.raw);
          } else if (hit.type === 'subject') {
            self.onSelectSubject(hit.item.raw);
          } else if (hit.type === 'spot') {
            self.onSelectSpot(hit.item.raw);
          }
        }
      }
    };

    this._onPointerLeave = function () {
      if (!self.dragging) {
        self.hoveredKey = null;
        c.style.cursor = 'grab';
      }
    };

    this._onWheel = function (e) {
      if (self.destroyed) return;
      e.preventDefault();
      var factor = Math.exp(-e.deltaY * 0.0011);
      self.targetZoom = clamp(self.targetZoom * factor, 0.65, 2.6);
    };

    this._onWinResize = function () { self.resize(); };

    c.addEventListener('contextmenu', this._onContextMenu);
    c.addEventListener('pointerdown', this._onPointerDown);
    c.addEventListener('pointermove', this._onPointerMove);
    c.addEventListener('pointerup', this._onPointerUp);
    c.addEventListener('pointercancel', this._onPointerUp);
    c.addEventListener('pointerleave', this._onPointerLeave);
    c.addEventListener('wheel', this._onWheel, { passive: false });
    global.addEventListener('resize', this._onWinResize);

    if (typeof global.ResizeObserver === 'function') {
      this._resizeObserver = new global.ResizeObserver(function () { self.resize(); });
      this._resizeObserver.observe(c.parentElement || c);
    }

    if (typeof global.MutationObserver === 'function' && global.document && global.document.documentElement) {
      this._themeObserver = new global.MutationObserver(function () {
        self.isDark = isDarkDocument();
      });
      this._themeObserver.observe(global.document.documentElement, {
        attributes: true,
        attributeFilter: ['data-theme']
      });
    }
  };

  CampusMap3D.prototype._unbindEvents = function () {
    var c = this.canvas;
    c.removeEventListener('contextmenu', this._onContextMenu);
    c.removeEventListener('pointerdown', this._onPointerDown);
    c.removeEventListener('pointermove', this._onPointerMove);
    c.removeEventListener('pointerup', this._onPointerUp);
    c.removeEventListener('pointercancel', this._onPointerUp);
    c.removeEventListener('pointerleave', this._onPointerLeave);
    c.removeEventListener('wheel', this._onWheel);
    global.removeEventListener('resize', this._onWinResize);
    if (this._resizeObserver) { this._resizeObserver.disconnect(); this._resizeObserver = null; }
    if (this._themeObserver) { this._themeObserver.disconnect(); this._themeObserver = null; }
  };

  CampusMap3D.prototype._hitTest = function (lx, ly) {
    for (var i = this.hitBadges.length - 1; i >= 0; i--) {
      var b = this.hitBadges[i];
      if (lx >= b.x - 4 && lx <= b.x + b.w + 4 && ly >= b.y - 4 && ly <= b.y + b.h + 4) {
        return b;
      }
    }
    for (var j = this.hitBuildings.length - 1; j >= 0; j--) {
      var g = this.hitBuildings[j];
      if (lx >= g.minX && lx <= g.maxX && ly >= g.minY && ly <= g.maxY) {
        return g;
      }
    }
    return null;
  };

  // -------------------------------------------------------------------------
  // Tilted 3D Perspective <-> Flat 2D Projection Math
  // -------------------------------------------------------------------------

  CampusMap3D.prototype._baseScale = function () {
    // Fits entire campus cleanly below top 2-row pill bar and above bottom campus pill
    var sx = this.width / 38.5;
    var sy = this.height / 27.8;
    return Math.max(11, Math.min(sx, sy));
  };

  CampusMap3D.prototype._updateProjCache = function () {
    this._cosY = Math.cos(this.yaw);
    this._sinY = Math.sin(this.yaw);
    this._scale = this._baseScale() * this.zoom;
    this._yScale = lerp(1.0, 0.66, this.tilt);
    this._zScale = 0.86 * this.tilt;
    this._perspK = 0.0080 * this.tilt;
    this._cx = this.width * 0.5;
    // Slight downward center shift so top buildings clear the 2-row floating top chrome
    this._cy = this.height * 0.585;
  };

  CampusMap3D.prototype._project = function (wx, wy, wz) {
    var dx = wx - this.camX;
    var dy = wy - this.camY;
    var rx = dx * this._cosY - dy * this._sinY;
    var ry = dx * this._sinY + dy * this._cosY;
    var persp = this._perspK > 0.0001
      ? 1 / clamp(1 - ry * this._perspK, 0.58, 1.85)
      : 1.0;
    return {
      x: this._cx + rx * this._scale * persp,
      y: this._cy + (ry * this._yScale - (wz || 0) * this._zScale) * this._scale * persp,
      depth: ry,
      persp: persp
    };
  };

  CampusMap3D.prototype._depthOf = function (wx, wy) {
    return (wx - this.camX) * this._sinY + (wy - this.camY) * this._cosY;
  };

  CampusMap3D.prototype._screenDeltaToWorld = function (dSx, dSy) {
    var scale = this._baseScale() * this.zoom;
    var yScale = lerp(1.0, 0.66, this.tilt);
    var dRx = -dSx / scale;
    var dRy = -dSy / (scale * yScale);
    var cosY = Math.cos(this.yaw);
    var sinY = Math.sin(this.yaw);
    return {
      x: dRx * cosY + dRy * sinY,
      y: -dRx * sinY + dRy * cosY
    };
  };

  // -------------------------------------------------------------------------
  // Animation Loop
  // -------------------------------------------------------------------------

  CampusMap3D.prototype._startLoop = function () {
    var self = this;
    function tick(now) {
      if (self.destroyed) return;
      self._rafId = global.requestAnimationFrame(tick);
      if (!self._lastFrame) self._lastFrame = now;
      var dt = clamp((now - self._lastFrame) / 1000, 0.001, 0.05);
      self._lastFrame = now;
      self._update(dt);
      self._render();
    }
    this._rafId = global.requestAnimationFrame(tick);
  };

  CampusMap3D.prototype._update = function (dt) {
    this.time += dt;
    var k = 1 - Math.exp(-9.0 * dt);
    this.camX += (this.targetCamX - this.camX) * k;
    this.camY += (this.targetCamY - this.camY) * k;
    this.zoom += (this.targetZoom - this.zoom) * k;
    this.yaw += (this.targetYaw - this.yaw) * k;
    this.tilt += (this.targetTilt - this.tilt) * k;
    if (Math.abs(this.tilt - this.targetTilt) < 0.002) this.tilt = this.targetTilt;
  };

  // =========================================================================
  // 4. CARTOGRAPHIC & 3D ARCHITECTURAL PRIMITIVES
  // =========================================================================

  CampusMap3D.prototype._fillPoly = function (pts, fill, stroke, lw) {
    var ctx = this.ctx;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1; ctx.stroke(); }
  };

  CampusMap3D.prototype._drawRectGround = function (x, y, w, h, fill, stroke, lw) {
    var pts = [
      this._project(x, y, 0),
      this._project(x + w, y, 0),
      this._project(x + w, y + h, 0),
      this._project(x, y + h, 0)
    ];
    this._fillPoly(pts, fill, stroke, lw);
  };

  CampusMap3D.prototype._drawEllipseGround = function (cx, cy, rx, ry, segs, z, fill, stroke, lw) {
    var pts = [];
    for (var i = 0; i < segs; i++) {
      var a = (i / segs) * Math.PI * 2;
      pts.push(this._project(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, z || 0));
    }
    this._fillPoly(pts, fill, stroke, lw);
  };

  CampusMap3D.prototype._roundRectPath = function (x, y, w, h, r) {
    var ctx = this.ctx;
    var rad = Math.min(r, w * 0.5, h * 0.5);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  };

  /**
   * True Extruded 3D Architectural Block with Perspective-Exact Backface Culling,
   * Horizontal Louver Stripes (matching Polyco / Tòa EAUT), and Soft Drop Shadow!
   */
  CampusMap3D.prototype._drawBuildingBox = function (cfg, theme, highlight) {
    var cx = cfg.x, cy = cfg.y, w = cfg.w, d = cfg.d;
    var h = cfg.h;
    var hw = w * 0.5, hd = d * 0.5;
    var corners = [
      [cx - hw, cy - hd], // 0 NW
      [cx + hw, cy - hd], // 1 NE
      [cx + hw, cy + hd], // 2 SE
      [cx - hw, cy + hd]  // 3 SW
    ];

    // Soft architectural ground drop shadow (scales smoothly with 3D tilt)
    if (this.tilt > 0.04 && h > 0.3) {
      var shX = h * 0.42 * this.tilt;
      var shY = h * 0.24 * this.tilt;
      var shPts = [
        this._project(corners[0][0] + shX, corners[0][1] + shY, 0),
        this._project(corners[1][0] + shX, corners[1][1] + shY, 0),
        this._project(corners[2][0] + shX, corners[2][1] + shY, 0),
        this._project(corners[3][0] + shX, corners[3][1] + shY, 0)
      ];
      this._fillPoly(shPts, theme.shadowFill);
    }

    var bot = [];
    var top = [];
    var minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (var i = 0; i < 4; i++) {
      var pb = this._project(corners[i][0], corners[i][1], 0);
      var pt = this._project(corners[i][0], corners[i][1], h);
      bot.push(pb);
      top.push(pt);
      if (pb.x < minX) minX = pb.x; if (pb.x > maxX) maxX = pb.x;
      if (pt.x < minX) minX = pt.x; if (pt.x > maxX) maxX = pt.x;
      if (pb.y < minY) minY = pb.y; if (pb.y > maxY) maxY = pb.y;
      if (pt.y < minY) minY = pt.y; if (pt.y > maxY) maxY = pt.y;
    }

    var isInd = cfg.kind === 'lab';
    var wallFront = isInd ? theme.bldgWallIndFront : theme.bldgWallFront;
    var wallSide = isInd ? theme.bldgWallIndSide : theme.bldgWallSide;
    var roofCol = cfg.roofFill || (isInd ? theme.bldgTopIndustrial : (cfg.kind === 'academic' ? theme.bldgTopAcademic : theme.bldgTop));
    var strokeCol = highlight ? theme.bldgHighlight : theme.bldgStroke;
    var strokeW = highlight ? 2.0 : 0.85;

    // Extruded vertical walls (only when in 3D / tilting!)
    if (this.tilt > 0.02 && h > 0.15) {
      for (var f = 0; f < 4; f++) {
        var n = (f + 1) % 4;
        var bA = bot[f], bB = bot[n], tA = top[f], tB = top[n];
        // Perspective-exact screen-space frontface test!
        var cross = (bB.x - bA.x) * (tA.y - bA.y) - (bB.y - bA.y) * (tA.x - bA.x);
        if (cross <= 0.4) continue;

        var isSouthFace = (f === 2);
        this._fillPoly([bA, bB, tB, tA], isSouthFace ? wallFront : wallSide, strokeCol, 0.75);

        // Signature horizontal architectural louver / window bands!
        if (!cfg.subtle && h >= 1.6) {
          var floors = Math.max(2, Math.min(6, Math.round(h * 1.15)));
          var ctx = this.ctx;
          ctx.strokeStyle = theme.louverLine;
          ctx.lineWidth = Math.max(1.0, this._scale * 0.075);
          for (var fl = 1; fl < floors; fl++) {
            var frac = fl / (floors + 0.2);
            var ax = lerp(corners[f][0], corners[n][0], 0.06);
            var ay = lerp(corners[f][1], corners[n][1], 0.06);
            var bx = lerp(corners[f][0], corners[n][0], 0.94);
            var by = lerp(corners[f][1], corners[n][1], 0.94);
            var p0 = this._project(ax, ay, h * frac);
            var p1 = this._project(bx, by, h * frac);
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.stroke();

            // Subtle ribbon window panes on hero/louvered buildings (glows softly in Dark Mode!)
            if (cfg.louvers) {
              var zLow = h * (frac - 0.07);
              var zHi = h * (frac + 0.03);
              var w0 = this._project(ax, ay, zLow);
              var w1 = this._project(bx, by, zLow);
              var w2 = this._project(bx, by, zHi);
              var w3 = this._project(ax, ay, zHi);
              this._fillPoly([w0, w1, w2, w3], theme.windowLit);
            }
          }
        }
      }
    }

    // Crisp architectural rooftop
    this._fillPoly(top, roofCol, strokeCol, strokeW);

    // Subtle inset roof parapet line on primary buildings
    if (!cfg.subtle && w >= 2.8 && d >= 2.0) {
      var ins = 0.28;
      var innerPts = [
        this._project(cx - hw + ins, cy - hd + ins, h),
        this._project(cx + hw - ins, cy - hd + ins, h),
        this._project(cx + hw - ins, cy + hd - ins, h),
        this._project(cx - hw + ins, cy + hd - ins, h)
      ];
      this._fillPoly(innerPts, null, highlight ? 'rgba(37, 99, 235, 0.35)' : 'rgba(148, 163, 184, 0.35)', 0.8);
    }

    // Brewery silos detail for `4 Nhà máy bia`
    if (cfg.silos) {
      for (var sl = 0; sl < 3; sl++) {
        this._drawEllipseGround(cx - hw + 0.95 + sl * 0.95, cy - hd + 0.95, 0.36, 0.36, 12, h + 0.35, theme.bldgWallFront, theme.bldgStroke, 0.8);
      }
    }

    // Subtle clinic cross on `Phòng y tế` / `TT Thực hành Dược`
    if (cfg.cross) {
      var cP = this._project(cx, cy, h + 0.02);
      var cs = Math.max(3, this._scale * 0.28);
      var ctx2 = this.ctx;
      ctx2.fillStyle = '#0ea5e9';
      ctx2.fillRect(cP.x - cs, cP.y - cs * 0.32, cs * 2, cs * 0.64);
      ctx2.fillRect(cP.x - cs * 0.32, cP.y - cs, cs * 0.64, cs * 2);
    }

    return {
      minX: minX, minY: minY, maxX: maxX, maxY: maxY,
      anchor: this._project(cx, cy, h)
    };
  };

  CampusMap3D.prototype._drawSportsCourt = function (b, theme, highlight) {
    var cx = b.x, cy = b.y, hw = b.w * 0.5, hd = b.d * 0.5;
    var outer = [
      this._project(cx - hw, cy - hd, 0.04),
      this._project(cx + hw, cy - hd, 0.04),
      this._project(cx + hw, cy + hd, 0.04),
      this._project(cx - hw, cy + hd, 0.04)
    ];
    this._fillPoly(outer, theme.courtBg, highlight ? theme.bldgHighlight : '#15803d', highlight ? 2.2 : 1.1);

    // Inner pitch markings
    var ihw = hw * 0.84, ihd = hd * 0.80;
    var inner = [
      this._project(cx - ihw, cy - ihd, 0.06),
      this._project(cx + ihw, cy - ihd, 0.06),
      this._project(cx + ihw, cy + ihd, 0.06),
      this._project(cx - ihw, cy + ihd, 0.06)
    ];
    this._fillPoly(inner, theme.courtInner, theme.courtLine, 1.3);

    // Halfway line & center circle
    var m0 = this._project(cx, cy - ihd, 0.07);
    var m1 = this._project(cx, cy + ihd, 0.07);
    var ctx = this.ctx;
    ctx.beginPath(); ctx.moveTo(m0.x, m0.y); ctx.lineTo(m1.x, m1.y);
    ctx.strokeStyle = theme.courtLine; ctx.lineWidth = 1.2; ctx.stroke();
    this._drawEllipseGround(cx, cy, 0.65, 0.65, 16, 0.07, null, theme.courtLine, 1.2);

    var minX = Math.min(outer[0].x, outer[1].x, outer[2].x, outer[3].x);
    var maxX = Math.max(outer[0].x, outer[1].x, outer[2].x, outer[3].x);
    var minY = Math.min(outer[0].y, outer[1].y, outer[2].y, outer[3].y);
    var maxY = Math.max(outer[0].y, outer[1].y, outer[2].y, outer[3].y);
    return { minX: minX, minY: minY, maxX: maxX, maxY: maxY, anchor: this._project(cx, cy, 0.08) };
  };

  CampusMap3D.prototype._drawParkingLot = function (b, theme, highlight) {
    var cx = b.x, cy = b.y, hw = b.w * 0.5, hd = b.d * 0.5;
    var pts = [
      this._project(cx - hw, cy - hd, 0.03),
      this._project(cx + hw, cy - hd, 0.03),
      this._project(cx + hw, cy + hd, 0.03),
      this._project(cx - hw, cy + hd, 0.03)
    ];
    this._fillPoly(pts, this.isDark ? '#1e2f52' : '#dbeafe', highlight ? theme.bldgHighlight : '#60a5fa', highlight ? 2.0 : 1.0);
    // Parking bay lines
    var ctx = this.ctx;
    ctx.strokeStyle = this.isDark ? 'rgba(147,197,253,0.45)' : 'rgba(255,255,255,0.85)';
    ctx.lineWidth = 1.0;
    for (var s = -1; s <= 1; s++) {
      var lx = cx + s * (hw * 0.52);
      var p0 = this._project(lx, cy - hd * 0.72, 0.04);
      var p1 = this._project(lx, cy + hd * 0.72, 0.04);
      ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.stroke();
    }
    var minX = Math.min(pts[0].x, pts[1].x, pts[2].x, pts[3].x);
    var maxX = Math.max(pts[0].x, pts[1].x, pts[2].x, pts[3].x);
    var minY = Math.min(pts[0].y, pts[1].y, pts[2].y, pts[3].y);
    var maxY = Math.max(pts[0].y, pts[1].y, pts[2].y, pts[3].y);
    return { minX: minX, minY: minY, maxX: maxX, maxY: maxY, anchor: this._project(cx, cy, 0.06) };
  };

  CampusMap3D.prototype._drawTree = function (tx, ty, theme) {
    var base = this._project(tx, ty, 0.02);
    var top = this._project(tx, ty, 0.95);
    var r = Math.max(3.5, this._scale * 0.34 * base.persp);
    var ctx = this.ctx;
    // Soft shadow
    ctx.beginPath();
    ctx.ellipse(base.x + r * 0.35, base.y + r * 0.15, r * 0.95, r * 0.55, 0, 0, Math.PI * 2);
    ctx.fillStyle = theme.shadowFill;
    ctx.fill();
    // Minimalist crisp tree canopy
    ctx.beginPath();
    ctx.arc(top.x, top.y, r, 0, Math.PI * 2);
    ctx.fillStyle = theme.treeLow;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(top.x - r * 0.22, top.y - r * 0.22, r * 0.55, 0, Math.PI * 2);
    ctx.fillStyle = theme.treeHigh;
    ctx.fill();
  };

  // =========================================================================
  // 5. GROUND CARTOGRAPHY, ROADS, LABELS, GPS & ANIMATED WALKING ROUTE
  // =========================================================================

  CampusMap3D.prototype._drawCartography = function (plan, theme) {
    var ctx = this.ctx;

    // Base map backdrop
    ctx.fillStyle = theme.bg;
    ctx.fillRect(0, 0, this.width, this.height);

    // Industrial / Urban adjacent district block (e.g. Cụm CN vừa và nhỏ Từ Liêm / KĐT Võ Cường)
    if (plan.industrial) {
      var ind = plan.industrial;
      this._drawRectGround(ind.x, ind.y, ind.w, ind.h, theme.industrialBg, theme.industrialBorder, 1.0);
    }

    // Mint-green parklands
    for (var p = 0; p < plan.parks.length; p++) {
      var pk = plan.parks[p];
      this._drawRectGround(pk.x, pk.y, pk.w, pk.h, theme.parkBg, theme.parkBorder, 1.0);
    }

    // Main EAUT Campus ground quad
    var q = plan.quad;
    this._drawRectGround(q.x, q.y, q.w, q.h, theme.campusQuad, theme.campusBorder, 1.3);

    // Campus internal pedestrian walkways
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (var w = 0; w < plan.walkways.length; w++) {
      var wk = plan.walkways[w];
      var wp0 = this._project(wk[0][0], wk[0][1], 0.01);
      var wp1 = this._project(wk[1][0], wk[1][1], 0.01);
      ctx.beginPath(); ctx.moveTo(wp0.x, wp0.y); ctx.lineTo(wp1.x, wp1.y);
      ctx.strokeStyle = theme.walkwayBorder;
      ctx.lineWidth = Math.max(5, this._scale * 0.65);
      ctx.stroke();
      ctx.strokeStyle = theme.walkwayFill;
      ctx.lineWidth = Math.max(3, this._scale * 0.45);
      ctx.stroke();
    }

    // Campus lakes (e.g. Bắc Ninh 12 Hồ cảnh quan)
    for (var l = 0; l < plan.lakes.length; l++) {
      var lk = plan.lakes[l];
      this._drawEllipseGround(lk.cx, lk.cy, lk.rx + 0.25, lk.ry + 0.22, 24, 0.01, theme.walkwayFill, theme.campusBorder, 1.0);
      this._drawEllipseGround(lk.cx, lk.cy, lk.rx, lk.ry, 24, 0.02, theme.waterDeep, theme.waterShallow, 1.5);
      this._drawEllipseGround(lk.cx - 0.3, lk.cy - 0.2, lk.rx * 0.65, lk.ry * 0.58, 20, 0.025, theme.waterShallow);
      // Gentle shimmering water lines
      ctx.strokeStyle = theme.waterGlint;
      ctx.globalAlpha = 0.55;
      ctx.lineWidth = 1.2;
      for (var r = 0; r < 5; r++) {
        var shift = Math.sin(this.time * 1.6 + r * 1.4) * 0.35;
        var rx0 = lk.cx - 1.4 + r * 0.7 + shift;
        var ry0 = lk.cy - 0.6 + (r % 3) * 0.55;
        var rp0 = this._project(rx0 - 0.4, ry0, 0.03);
        var rp1 = this._project(rx0 + 0.4, ry0, 0.03);
        ctx.beginPath(); ctx.moveTo(rp0.x, rp0.y); ctx.lineTo(rp1.x, rp1.y); ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    // Roads (Casing pass first, then clean fill pass so intersections merge seamlessly like OSM!)
    var i, rd, p0, p1, pxW;
    for (i = 0; i < plan.roads.length; i++) {
      rd = plan.roads[i];
      p0 = this._project(rd.pts[0][0], rd.pts[0][1], 0.02);
      p1 = this._project(rd.pts[1][0], rd.pts[1][1], 0.02);
      pxW = Math.max(8, rd.w * this._scale * ((p0.persp + p1.persp) * 0.5));
      ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y);
      ctx.strokeStyle = rd.kind === 'main' ? theme.roadMainBorder : theme.roadSecBorder;
      ctx.lineWidth = pxW + 2.4;
      ctx.stroke();
    }
    for (i = 0; i < plan.roads.length; i++) {
      rd = plan.roads[i];
      p0 = this._project(rd.pts[0][0], rd.pts[0][1], 0.025);
      p1 = this._project(rd.pts[1][0], rd.pts[1][1], 0.025);
      pxW = Math.max(7, rd.w * this._scale * ((p0.persp + p1.persp) * 0.5));
      ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y);
      ctx.strokeStyle = rd.kind === 'main' ? theme.roadMainFill : theme.roadSecFill;
      ctx.lineWidth = pxW;
      ctx.stroke();
    }

    // Road labels & directional arrows on main avenue (e.g. "→ Phố Phan Tây Nhạc")
    ctx.save();
    for (i = 0; i < plan.roads.length; i++) {
      rd = plan.roads[i];
      if (rd.arrows && rd.arrows.length) {
        ctx.font = '700 ' + Math.round(clamp(this._scale * 0.55, 11, 16)) + 'px "Segoe UI", system-ui, sans-serif';
        ctx.fillStyle = theme.roadMainArrow;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (var a = 0; a < rd.arrows.length; a++) {
          var ap = this._project(rd.arrows[a], rd.pts[0][1], 0.03);
          ctx.fillText('→', ap.x, ap.y);
        }
      }
      if (rd.label && rd.labelAt) {
        var lp = this._project(rd.labelAt[0], rd.labelAt[1], 0.03);
        var pA = this._project(rd.pts[0][0], rd.pts[0][1], 0.03);
        var pB = this._project(rd.pts[1][0], rd.pts[1][1], 0.03);
        var ang = Math.atan2(pB.y - pA.y, pB.x - pA.x);
        if (ang > Math.PI * 0.5) ang -= Math.PI;
        if (ang < -Math.PI * 0.5) ang += Math.PI;

        ctx.save();
        ctx.translate(lp.x, lp.y);
        ctx.rotate(ang);
        var fSize = rd.kind === 'main'
          ? Math.round(clamp(this._scale * 0.56, 11, 14))
          : Math.round(clamp(this._scale * 0.44, 10, 12.5));
        ctx.font = (rd.kind === 'main' ? '700 ' : '600 ') + fSize + 'px "Segoe UI", system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.lineWidth = 3.2;
        ctx.strokeStyle = theme.roadLabelHalo;
        ctx.strokeText(rd.label, 0, 0);
        ctx.fillStyle = rd.kind === 'main' ? theme.mainRoadLabel : theme.roadLabel;
        ctx.fillText(rd.label, 0, 0);
        ctx.restore();
      }
    }

    // Industrial / neighboring district watermark label
    if (plan.industrial && plan.industrial.label) {
      var ind2 = plan.industrial;
      var lPos = ind2.labelAt || [ind2.x + ind2.w * 0.5, ind2.y + ind2.h * 0.45];
      var ip = this._project(lPos[0], lPos[1], 0.04);
      var lines = ind2.label.split('\n');
      ctx.font = '600 ' + Math.round(clamp(this._scale * 0.44, 10, 12.5)) + 'px "Segoe UI", system-ui, sans-serif';
      ctx.lineWidth = 3.0;
      ctx.strokeStyle = theme.roadLabelHalo;
      ctx.fillStyle = theme.industrialLabel;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (var li = 0; li < lines.length; li++) {
        var ly = ip.y + (li - (lines.length - 1) * 0.5) * 15;
        ctx.strokeText(lines[li], ip.x, ly);
        ctx.fillText(lines[li], ip.x, ly);
      }
    }
    ctx.restore();
  };

  CampusMap3D.prototype._drawWalkingRoute = function (theme) {
    var route = this.activeRoute;
    if (!route || !route.pts || route.pts.length < 2) return;
    var ctx = this.ctx;
    var screenPts = [];
    for (var i = 0; i < route.pts.length; i++) {
      screenPts.push(this._project(route.pts[i][0], route.pts[i][1], 0.14));
    }

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Crisp white casing under route
    ctx.beginPath();
    ctx.moveTo(screenPts[0].x, screenPts[0].y);
    for (var j = 1; j < screenPts.length; j++) ctx.lineTo(screenPts[j].x, screenPts[j].y);
    ctx.strokeStyle = theme.routeCasing;
    ctx.lineWidth = 8.5;
    ctx.stroke();

    // Animated dashed ocean-blue walking line!
    ctx.beginPath();
    ctx.moveTo(screenPts[0].x, screenPts[0].y);
    for (var k = 1; k < screenPts.length; k++) ctx.lineTo(screenPts[k].x, screenPts[k].y);
    ctx.strokeStyle = theme.routeColor;
    ctx.lineWidth = 4.6;
    ctx.setLineDash([10, 8]);
    ctx.lineDashOffset = -(this.time * 32) % 18;
    ctx.stroke();
    ctx.setLineDash([]);

    // Pulsing arrival beacon at destination
    var endP = screenPts[screenPts.length - 1];
    var pulse = 1 + Math.sin(this.time * 5.2) * 0.25;
    ctx.beginPath();
    ctx.arc(endP.x, endP.y, 11 * pulse, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(37, 99, 235, 0.25)';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(endP.x, endP.y, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.lineWidth = 2.6;
    ctx.strokeStyle = theme.routeColor;
    ctx.stroke();
    ctx.restore();
  };

  CampusMap3D.prototype._drawRouteBadge = function (theme) {
    var route = this.activeRoute;
    if (!route || !route.pts || route.pts.length < 2) return;
    var ctx = this.ctx;
    var screenPts = [];
    for (var i = 0; i < route.pts.length; i++) {
      screenPts.push(this._project(route.pts[i][0], route.pts[i][1], 0.14));
    }
    // Place badge at midpoint of the longest visible segment (usually the central spine road!)
    var bestIdx = 0;
    var bestLen = -1;
    for (var s = 0; s < screenPts.length - 1; s++) {
      var segL = Math.hypot(screenPts[s + 1].x - screenPts[s].x, screenPts[s + 1].y - screenPts[s].y);
      if (segL > bestLen) { bestLen = segL; bestIdx = s; }
    }
    var mx = (screenPts[bestIdx].x + screenPts[bestIdx + 1].x) * 0.5;
    var my = (screenPts[bestIdx].y + screenPts[bestIdx + 1].y) * 0.5;
    var text = '🚶 ' + route.label;

    ctx.save();
    ctx.font = '700 11.5px "Segoe UI", system-ui, sans-serif';
    var tw = ctx.measureText(text).width + 20;
    var th = 25;
    var rx = clamp(mx - tw * 0.5, 10, this.width - tw - 10);
    var ry = clamp(my - th * 0.5, 108, this.height - 72);

    this._roundRectPath(rx, ry + 2.2, tw, th, 12.5);
    ctx.fillStyle = theme.pillShadow;
    ctx.fill();
    this._roundRectPath(rx, ry, tw, th, 12.5);
    ctx.fillStyle = '#1d5bd6';
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, rx + tw * 0.5, ry + th * 0.5 + 0.5);
    ctx.restore();
  };

  CampusMap3D.prototype._drawUserGpsDot = function (plan, theme) {
    if (!this.userLocated) return;
    var p = this._project(plan.gatePos.x, plan.gatePos.y, 0.16);
    var ctx = this.ctx;
    var wave = (this.time * 0.85) % 1;

    ctx.save();
    // Expanding translucent ocean-blue radar pulse
    ctx.beginPath();
    ctx.arc(p.x, p.y, 9 + wave * 24, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(37, 99, 235, ' + ((1 - wave) * 0.34).toFixed(3) + ')';
    ctx.fill();

    // Soft halo
    ctx.beginPath();
    ctx.arc(p.x, p.y, 11, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(56, 189, 248, 0.28)';
    ctx.fill();

    // Crisp white ring + solid ocean blue GPS dot
    ctx.beginPath();
    ctx.arc(p.x, p.y, 7.2, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(p.x, p.y, 4.9, 0, Math.PI * 2);
    ctx.fillStyle = '#2563eb';
    ctx.fill();

    // Compact label chip tucked cleanly to the left of the GPS dot (zero overlap with bus pill!)
    var txt = 'Bạn ở đây';
    ctx.font = '700 10px "Segoe UI", system-ui, sans-serif';
    var tw = ctx.measureText(txt).width + 14;
    var tx = clamp(p.x - tw - 12, 8, this.width - tw - 8);
    var ty = p.y - 9;
    this._roundRectPath(tx, ty, tw, 18, 9);
    ctx.fillStyle = theme.pillBg;
    ctx.fill();
    ctx.strokeStyle = 'rgba(37, 99, 235, 0.55)';
    ctx.lineWidth = 1.1;
    ctx.stroke();
    ctx.fillStyle = theme.pillText;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(txt, tx + tw * 0.5, ty + 9.5);
    ctx.restore();
  };

  // =========================================================================
  // 6. FULL RENDER PIPELINE + SIGNATURE LOLLIPOP PINS
  // =========================================================================

  CampusMap3D.prototype._matchesSpotFilter = function (spot) {
    var catF = normalizeText(this.spotFilter.category);
    var priceF = normalizeText(this.spotFilter.priceTier);
    var catOk = !catF || catF === 'tất cả' || catF === 'all'
      || normalizeText(spot.category) === catF
      || (catF === 'trong trường' && spot.isOnCampus);
    var priceOk = !priceF || priceF === 'mọi giá' || priceF === 'tất cả' || priceF === 'all'
      || normalizeText(spot.priceTier) === priceF;
    return catOk && priceOk;
  };

  CampusMap3D.prototype._render = function () {
    if (this.width <= 0 || this.height <= 0) return;
    var ctx = this.ctx;
    var theme = this.isDark ? THEMES.dark : THEMES.light;
    var plan = CAMPUS_PLANS[this.campus];
    var cData = this.campusData[this.campus];

    ctx.save();
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this._updateProjCache();

    // 1. Cartographic Base Map (roads, parks, campus quad, lakes, road labels)
    this._drawCartography(plan, theme);

    // 2. Depth-Sorted 3D Buildings, Courts, Parking, Trees & Off-Campus Spot Buildings
    this.hitBadges = [];
    this.hitBuildings = [];
    var badges = [];
    var queue = [];
    var self = this;

    // Surrounding subtle neighborhood buildings
    for (var n = 0; n < plan.neighborhoods.length; n++) {
      (function (nb) {
        queue.push({
          depth: self._depthOf(nb.x, nb.y),
          draw: function () {
            self._drawBuildingBox({
              x: nb.x, y: nb.y, w: nb.w, d: nb.d, h: nb.h,
              roofFill: theme.neighborhoodFill, subtle: true
            }, theme, false);
          }
        });
      })(plan.neighborhoods[n]);
    }

    // Trees
    for (var t = 0; t < plan.trees.length; t++) {
      (function (tr) {
        queue.push({
          depth: self._depthOf(tr[0], tr[1]),
          draw: function () { self._drawTree(tr[0], tr[1], theme); }
        });
      })(plan.trees[t]);
    }

    // Map of buildings hosting active subjects (for `subjects` mode highlight)
    var subjectHostIds = Object.create(null);
    if (this.mode === 'subjects') {
      for (var su = 0; su < cData.subjects.length; su++) {
        if (cData.subjects[su].buildingId) subjectHostIds[cData.subjects[su].buildingId] = true;
      }
    }

    // Campus buildings (all 12 + P + BUS)
    for (var b = 0; b < cData.buildings.length; b++) {
      (function (bldg) {
        var depth = self._depthOf(bldg.x, bldg.y);
        queue.push({
          depth: depth,
          draw: function () {
            var isHov = self.hoveredKey === bldg.key;
            var isSel = self.selectedKey === bldg.key;
            var isSubHost = self.mode === 'subjects' && !!subjectHostIds[bldg.id];
            var isHi = isHov || isSel || isSubHost;
            var res = null;

            if (bldg.kind === 'court') {
              res = self._drawSportsCourt(bldg, theme, isHi);
            } else if (bldg.kind === 'parking') {
              res = self._drawParkingLot(bldg, theme, isHi);
            } else if (bldg.kind === 'lake') {
              var lp = self._project(bldg.x, bldg.y, 0.08);
              res = { minX: lp.x - 42, minY: lp.y - 24, maxX: lp.x + 42, maxY: lp.y + 24, anchor: lp };
            } else if (bldg.kind === 'bus') {
              var bp = self._project(bldg.x, bldg.y, 0.08);
              res = { minX: bp.x - 36, minY: bp.y - 14, maxX: bp.x + 36, maxY: bp.y + 14, anchor: bp };
            } else {
              res = self._drawBuildingBox(bldg, theme, isHi);
            }

            if (self.mode === 'buildings') {
              self.hitBuildings.push({
                key: bldg.key, type: 'building', item: bldg,
                minX: res.minX, minY: res.minY, maxX: res.maxX, maxY: res.maxY
              });
              badges.push({
                key: bldg.key,
                type: 'building',
                item: bldg,
                variant: bldg.kind === 'parking' ? 'parking' : (bldg.kind === 'bus' ? 'bus' : 'numbered'),
                num: bldg.num,
                title: bldg.kind === 'bus' ? plan.busLabel : bldg.name,
                sub: '',
                color: bldg.pinColor,
                anchorX: res.anchor.x,
                anchorY: res.anchor.y,
                stemHeight: bldg.kind === 'bus' ? 0 : (bldg.kind === 'parking' ? 22 : (bldg.hero ? 36 : 30)),
                hovered: isHov,
                selected: isSel,
                dimmed: false,
                depth: depth
              });
            } else if (bldg.kind === 'bus') {
              // Keep green bus stop pill subtly visible as cartographic landmark across modes
              badges.push({
                key: bldg.key,
                type: 'building',
                item: bldg,
                variant: 'bus',
                num: 'BUS',
                title: plan.busLabel,
                color: '#16a34a',
                anchorX: res.anchor.x,
                anchorY: res.anchor.y,
                stemHeight: 0,
                hovered: false,
                selected: false,
                dimmed: true,
                depth: depth - 10
              });
            }
          }
        });
      })(cData.buildings[b]);
    }

    // In `amenities` (`Tiện ích`) mode: render off-campus student hangout spot blocks + all filtered spot badges
    var matchedSpotCount = 0;
    if (this.mode === 'amenities') {
      for (var sp = 0; sp < cData.spots.length; sp++) {
        (function (spot) {
          var matched = self._matchesSpotFilter(spot);
          if (matched) matchedSpotCount++;
          var depth = self._depthOf(spot.x, spot.y);
          queue.push({
            depth: depth + 0.1,
            draw: function () {
              var isHov = matched && self.hoveredKey === spot.key;
              var isSel = matched && self.selectedKey === spot.key;
              var isNew = matched && self.highlightSpotId === spot.id && self.time < self.highlightSpotUntil;
              var anchor;

              if (!spot.isOnCampus) {
                var boxRes = self._drawBuildingBox({
                  x: spot.x, y: spot.y, w: 3.1, d: 2.2, h: spot.h,
                  roofFill: matched ? (self.isDark ? '#1e3a6e' : '#eff6ff') : theme.neighborhoodFill,
                  louvers: matched
                }, theme, isHov || isSel || isNew);
                anchor = boxRes.anchor;
                if (matched) {
                  self.hitBuildings.push({
                    key: spot.key, type: 'spot', item: spot,
                    minX: boxRes.minX, minY: boxRes.minY, maxX: boxRes.maxX, maxY: boxRes.maxY
                  });
                }
              } else {
                anchor = self._project(spot.x, spot.y, spot.h);
                if (matched) {
                  self.hitBuildings.push({
                    key: spot.key, type: 'spot', item: spot,
                    minX: anchor.x - 24, minY: anchor.y - 24, maxX: anchor.x + 24, maxY: anchor.y + 24
                  });
                }
              }

              if (isNew || isSel || isHov) {
                var pulse = 1 + Math.sin(self.time * 6) * 0.14;
                self._drawEllipseGround(spot.x, spot.y, 2.2 * pulse, 1.8 * pulse, 18, 0.08, 'rgba(37, 99, 235, 0.22)', '#2563eb', 2.0);
              }

              if (matched) {
                var shortN = spot.name.length > 22 ? spot.name.slice(0, 20) + '…' : spot.name;
                badges.push({
                  key: spot.key,
                  type: 'spot',
                  item: spot,
                  variant: 'spot',
                  title: shortN,
                  sub: spot.priceLabel || ('★ ' + spot.rating),
                  color: spot.color,
                  anchorX: anchor.x,
                  anchorY: anchor.y,
                  stemHeight: 28,
                  hovered: isHov,
                  selected: isSel,
                  isNew: isNew,
                  depth: depth
                });
              }
            }
          });
        })(cData.spots[sp]);
      }
    }

    // Sort & execute 3D queue back-to-front
    queue.sort(function (a, b) { return a.depth - b.depth; });
    for (var qi = 0; qi < queue.length; qi++) queue[qi].draw();

    // In `subjects` (`Môn học`) mode: queue floating subject-cluster lollipop pins above host buildings
    if (this.mode === 'subjects') {
      for (var si = 0; si < cData.subjects.length; si++) {
        var sub = cData.subjects[si];
        var sAnchor = this._project(sub.x, sub.y, sub.h);
        var sHov = this.hoveredKey === sub.key;
        var sSel = this.selectedKey === sub.key;
        badges.push({
          key: sub.key,
          type: 'subject',
          item: sub,
          variant: 'subject',
          icon: sub.icon,
          title: sub.name,
          sub: sub.studyBuddies + ' SV',
          color: '#1d5bd6',
          anchorX: sAnchor.x,
          anchorY: sAnchor.y,
          stemHeight: 34,
          hovered: sHov,
          selected: sSel,
          depth: this._depthOf(sub.x, sub.y)
        });
      }
    }

    // 3. Animated Dashed Walking Route & On-Device GPS Dot
    this._drawWalkingRoute(theme);
    this._drawUserGpsDot(plan, theme);

    // 4. Floating Lollipop Markers & Pill Badges
    this._renderLollipopBadges(badges, theme);

    // 4b. Route distance & walking-time pill always crisp above markers!
    this._drawRouteBadge(theme);

    // Empty filter hint in `amenities` mode
    if (this.mode === 'amenities' && matchedSpotCount === 0) {
      var msg = 'Chưa có tiện ích khớp bộ lọc tại ' + plan.name;
      ctx.save();
      ctx.font = '600 13px "Segoe UI", system-ui, sans-serif';
      var tw = ctx.measureText(msg).width + 28;
      var px = (this.width - tw) * 0.5;
      var py = this.height * 0.52;
      this._roundRectPath(px, py, tw, 34, 17);
      ctx.fillStyle = theme.pillBg; ctx.fill();
      ctx.strokeStyle = theme.pillBorder; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.fillStyle = theme.pillText;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(msg, this.width * 0.5, py + 17);
      ctx.restore();
    }

    // 5. Subtle Bottom-Left Cartographic Credit ("Sơ đồ EAUT • vị trí ước lượng")
    this._drawCredit(theme);

    ctx.restore();
  };

  CampusMap3D.prototype._renderLollipopBadges = function (badges, theme) {
    if (!badges.length) return;
    var ctx = this.ctx;
    var compact = this.width < 640;
    var fontTitle = compact ? '700 10.5px "Segoe UI", system-ui, sans-serif' : '700 11.5px "Segoe UI", system-ui, sans-serif';
    var fontSub = compact ? '600 10px "Segoe UI", system-ui, sans-serif' : '600 10.5px "Segoe UI", system-ui, sans-serif';
    var pillH = compact ? 23 : 26;

    // 1. Measure & compute initial positions (vertical stem shrinks cleanly to 0 in 2D mode!)
    var laid = [];
    for (var i = 0; i < badges.length; i++) {
      var b = badges[i];
      var stem = (b.stemHeight || 0) * this.tilt;
      var w, h;

      if (b.variant === 'parking') {
        w = 24; h = 24;
      } else if (b.variant === 'bus') {
        ctx.font = '700 10.5px "Segoe UI", system-ui, sans-serif';
        w = ctx.measureText('🚌 ' + b.title).width + 16;
        h = 22;
      } else if (b.variant === 'numbered') {
        ctx.font = fontTitle;
        var tw = ctx.measureText(b.title).width;
        w = 24 + tw + 11;
        h = pillH;
      } else if (b.variant === 'subject') {
        ctx.font = fontTitle;
        var stw = ctx.measureText((b.icon ? b.icon + ' ' : '') + b.title).width;
        ctx.font = fontSub;
        var ssw = b.sub ? ctx.measureText('• ' + b.sub).width + 5 : 0;
        w = 12 + stw + ssw + 10;
        h = pillH;
      } else {
        ctx.font = fontTitle;
        var ptw = ctx.measureText(b.title).width;
        ctx.font = fontSub;
        var psw = b.sub ? ctx.measureText(b.sub).width + 7 : 0;
        w = 20 + ptw + psw + 10;
        h = pillH;
      }

      var cx = b.anchorX;
      var cy = b.anchorY - stem - (b.variant === 'bus' ? 0 : h * 0.5);
      laid.push({ badge: b, cx: cx, cy: cy, origX: cx, origY: cy, w: w, h: h });
    }

    // 2. Gentle 3-pass anti-overlap relaxation so every label stays crystal clear
    var gap = 4;
    for (var pass = 0; pass < 3; pass++) {
      for (var a = 0; a < laid.length; a++) {
        if (laid[a].badge.variant === 'bus') continue;
        for (var c = a + 1; c < laid.length; c++) {
          if (laid[c].badge.variant === 'bus') continue;
          var A = laid[a], B = laid[c];
          var ox = (A.w + B.w) * 0.5 + gap - Math.abs(A.cx - B.cx);
          var oy = (A.h + B.h) * 0.5 + gap - Math.abs(A.cy - B.cy);
          if (ox > 0 && oy > 0) {
            if (oy < ox) {
              var sy = (A.cy <= B.cy ? -1 : 1) * oy * 0.54;
              A.cy += sy; B.cy -= sy;
            } else {
              var sx = (A.cx <= B.cx ? -1 : 1) * ox * 0.54;
              A.cx += sx; B.cx -= sx;
            }
          }
        }
      }
      for (var m = 0; m < laid.length; m++) {
        var L = laid[m];
        L.cx = clamp(L.cx, L.origX - 28, L.origX + 28);
        L.cy = clamp(L.cy, L.origY - 26, L.origY + 14);
      }
    }

    // 3. Sort back-to-front (hovered/selected/new always on top)
    laid.sort(function (a, b) {
      var pa = (a.badge.hovered || a.badge.selected || a.badge.isNew) ? 1 : 0;
      var pb = (b.badge.hovered || b.badge.selected || b.badge.isNew) ? 1 : 0;
      if (pa !== pb) return pa - pb;
      return a.badge.depth - b.badge.depth;
    });

    for (var k = 0; k < laid.length; k++) {
      var item = laid[k];
      var bd = item.badge;
      var x = item.cx - item.w * 0.5;
      var y = item.cy - item.h * 0.5;

      if (bd.anchorX < -30 || bd.anchorX > this.width + 30 || y + item.h < -20 || y > this.height + 20) continue;
      if (x < 8) x = 8;
      if (x + item.w > this.width - 8) x = Math.max(8, this.width - 8 - item.w);
      var pillCx = x + item.w * 0.5;

      if (bd.isNew) y -= Math.abs(Math.sin(this.time * 5.2)) * 5.0;

      // Vertical Lollipop Pin Stem (in 3D mode!)
      if (bd.stemHeight > 0 && this.tilt > 0.08) {
        ctx.beginPath();
        ctx.moveTo(bd.anchorX, bd.anchorY);
        ctx.lineTo(pillCx, y + item.h - 2);
        ctx.strokeStyle = (bd.hovered || bd.selected || bd.isNew)
          ? '#2563eb'
          : (bd.dimmed ? theme.stemDim : theme.stemColor);
        ctx.lineWidth = (bd.hovered || bd.selected) ? 2.0 : 1.45;
        ctx.stroke();

        // Crisp rooftop pin foot dot
        ctx.beginPath();
        ctx.arc(bd.anchorX, bd.anchorY, (bd.hovered || bd.selected) ? 3.2 : 2.3, 0, Math.PI * 2);
        ctx.fillStyle = (bd.hovered || bd.selected) ? '#2563eb' : theme.stemColor;
        ctx.fill();
      }

      // Hover / active ocean-blue outer glow
      if (bd.hovered || bd.selected || bd.isNew) {
        this._roundRectPath(x - 3, y - 3, item.w + 6, item.h + 6, bd.variant === 'parking' ? 9 : (item.h + 6) * 0.5);
        ctx.fillStyle = 'rgba(37, 99, 235, 0.22)';
        ctx.fill();
      }

      // Variant-specific rendering
      if (bd.variant === 'parking') {
        this._roundRectPath(x, y + 2, item.w, item.h, 6);
        ctx.fillStyle = theme.pillShadow; ctx.fill();
        this._roundRectPath(x, y, item.w, item.h, 6);
        ctx.fillStyle = '#2563eb'; ctx.fill();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.6; ctx.stroke();
        ctx.font = '800 13px "Segoe UI", system-ui, sans-serif';
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('P', x + item.w * 0.5, y + item.h * 0.5 + 0.5);
      } else if (bd.variant === 'bus') {
        this._roundRectPath(x, y + 1.5, item.w, item.h, 11);
        ctx.fillStyle = theme.pillShadow; ctx.fill();
        this._roundRectPath(x, y, item.w, item.h, 11);
        ctx.fillStyle = '#16a34a'; ctx.fill();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.4; ctx.stroke();
        ctx.font = '700 10.5px "Segoe UI", system-ui, sans-serif';
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('🚌 ' + bd.title, x + item.w * 0.5, y + item.h * 0.5 + 0.5);
      } else {
        // White (or frosted dark-navy) rounded pill matching reference screenshot!
        this._roundRectPath(x, y + 2.2, item.w, item.h, item.h * 0.5);
        ctx.fillStyle = theme.pillShadow; ctx.fill();

        this._roundRectPath(x, y, item.w, item.h, item.h * 0.5);
        ctx.fillStyle = (bd.variant === 'subject' && (bd.hovered || bd.selected))
          ? '#1d5bd6'
          : theme.pillBg;
        ctx.fill();
        ctx.strokeStyle = (bd.hovered || bd.selected || bd.isNew) ? '#2563eb' : theme.pillBorder;
        ctx.lineWidth = (bd.hovered || bd.selected || bd.isNew) ? 1.8 : 1.0;
        ctx.stroke();

        var cyMid = y + item.h * 0.5;
        if (bd.variant === 'numbered') {
          // Circular colored number badge on left + bold building name!
          var nr = (item.h - 6) * 0.5;
          var ncx = x + 3 + nr;
          ctx.beginPath();
          ctx.arc(ncx, cyMid, nr, 0, Math.PI * 2);
          ctx.fillStyle = bd.color || '#1d4ed8';
          ctx.fill();

          ctx.font = '800 ' + (String(bd.num).length > 1 ? '9.5px' : '10.5px') + ' "Segoe UI", system-ui, sans-serif';
          ctx.fillStyle = '#ffffff';
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(String(bd.num), ncx, cyMid + 0.5);

          ctx.font = fontTitle;
          ctx.fillStyle = theme.pillText;
          ctx.textAlign = 'left';
          ctx.fillText(bd.title, ncx + nr + 6, cyMid + 0.5);
        } else if (bd.variant === 'subject') {
          var inv = bd.hovered || bd.selected;
          var labelStr = (bd.icon ? bd.icon + ' ' : '') + bd.title;
          ctx.font = fontTitle;
          ctx.fillStyle = inv ? '#ffffff' : theme.pillText;
          ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
          ctx.fillText(labelStr, x + 10, cyMid + 0.5);
          if (bd.sub) {
            var lwTitle = ctx.measureText(labelStr).width;
            ctx.font = fontSub;
            ctx.fillStyle = inv ? '#dbeafe' : '#1d5bd6';
            ctx.fillText('• ' + bd.sub, x + 10 + lwTitle + 5, cyMid + 0.5);
          }
        } else {
          // Amenity / Date spot pill
          ctx.beginPath();
          ctx.arc(x + 11, cyMid, 4.0, 0, Math.PI * 2);
          ctx.fillStyle = bd.color || '#2563eb';
          ctx.fill();

          ctx.font = fontTitle;
          ctx.fillStyle = theme.pillText;
          ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
          ctx.fillText(bd.title, x + 19, cyMid + 0.5);
          if (bd.sub) {
            var swTitle = ctx.measureText(bd.title).width;
            ctx.font = fontSub;
            ctx.fillStyle = theme.pillSub;
            ctx.fillText(bd.sub, x + 19 + swTitle + 6, cyMid + 0.5);
          }
        }
      }

      // Sparkle "★ MỚI" ribbon above newly added spot
      if (bd.isNew) {
        var tag = '★ MỚI';
        ctx.font = '800 9.5px "Segoe UI", system-ui, sans-serif';
        var tagW = ctx.measureText(tag).width + 12;
        var tagX = pillCx - tagW * 0.5;
        var tagY = y - 18;
        this._roundRectPath(tagX, tagY, tagW, 15, 7.5);
        ctx.fillStyle = '#2563eb'; ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(tag, pillCx, tagY + 7.8);
      }

      if (!bd.dimmed) {
        this.hitBadges.push({
          key: bd.key, type: bd.type, item: bd.item,
          x: x, y: y, w: item.w, h: item.h
        });
      }
    }
  };

  CampusMap3D.prototype._drawCredit = function (theme) {
    var ctx = this.ctx;
    var text = 'Sơ đồ EAUT • vị trí ước lượng';
    ctx.save();
    ctx.font = '500 10.5px "Segoe UI", system-ui, sans-serif';
    var tw = ctx.measureText(text).width + 16;
    var x = 12;
    var y = this.height - 28;
    this._roundRectPath(x, y, tw, 20, 10);
    ctx.fillStyle = theme.creditBg;
    ctx.fill();
    ctx.fillStyle = theme.creditText;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, x + 8, y + 10.5);
    ctx.restore();
  };

  // Export globally per Contract #52
  global.CampusMap3D = CampusMap3D;
})(typeof window !== 'undefined' ? window : this);
