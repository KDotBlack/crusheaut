/* ==========================================================================
   CrushEAUT — 100% Synthetic EAUT Dataset & Ocean-Blue Offline SVG Studio
   Target: Trường Đại học Công nghệ Đông Á (EAUT — eaut.edu.vn)
   2 Official Campuses (Hà Nội & Bắc Ninh), 12 Faculties — ZERO real PII.
   ========================================================================== */
(function () {
  'use strict';

  function svgToDataUri(svg) {
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg.trim());
  }

  function escXml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /**
   * Generates a crisp, airy illustrated EAUT student portrait card (400x500)
   * harmonized with the Ocean Blue & White aesthetic.
   */
  function makeAvatarSvg(cfg) {
    var bg1 = cfg.bg1 || '#dbeafe';
    var bg2 = cfg.bg2 || '#e0f7fa';
    var accent = cfg.accent || '#1d5bd6';
    var skin = cfg.skin || '#f6cfa9';
    var hair = cfg.hair || '#1e2433';
    var shirt = cfg.shirt || '#ffffff';
    var jacket = cfg.jacket || '#2563eb';
    var hairStyle = cfg.hairStyle || 'longWave';
    var glasses = !!cfg.glasses;
    var prop = cfg.prop || 'sparkles';
    var label = cfg.badge || '';
    var uid = 'av_' + (cfg.id || Math.random().toString(36).slice(2, 7));

    var backHair = '';
    var frontHair = '';
    if (hairStyle === 'longWave') {
      backHair =
        '<path d="M122 185 C112 275, 118 345, 140 375 L260 375 C282 345, 288 275, 278 185 C272 122, 128 122, 122 185 Z" fill="' + hair + '"/>';
      frontHair =
        '<path d="M132 182 C136 122, 264 122, 268 182 C252 152, 224 148, 200 154 C172 148, 146 158, 132 182 Z" fill="' + hair + '"/>' +
        '<path d="M142 158 C156 174, 178 176, 198 160 C216 176, 240 174, 258 158" fill="none" stroke="' + hair + '" stroke-width="10" stroke-linecap="round"/>';
    } else if (hairStyle === 'bob') {
      backHair =
        '<path d="M126 184 C120 245, 128 288, 152 296 L248 296 C272 288, 280 245, 274 184 C268 124, 132 124, 126 184 Z" fill="' + hair + '"/>';
      frontHair =
        '<path d="M132 184 C140 126, 260 126, 268 184 C244 162, 224 156, 200 158 C176 156, 154 164, 132 184 Z" fill="' + hair + '"/>';
    } else if (hairStyle === 'ponytail') {
      backHair =
        '<ellipse cx="268" cy="186" rx="34" ry="52" transform="rotate(18 268 186)" fill="' + hair + '"/>' +
        '<circle cx="252" cy="150" r="11" fill="' + accent + '"/>';
      frontHair =
        '<path d="M134 188 C136 120, 264 120, 266 188 C246 158, 224 152, 200 154 C174 152, 152 162, 134 188 Z" fill="' + hair + '"/>';
    } else if (hairStyle === 'bun') {
      backHair =
        '<circle cx="200" cy="108" r="32" fill="' + hair + '"/>' +
        '<path d="M174 128 Q200 116 226 128" fill="none" stroke="' + accent + '" stroke-width="6" stroke-linecap="round"/>';
      frontHair =
        '<path d="M134 188 C136 124, 264 124, 266 188 C246 156, 222 152, 200 155 C178 152, 154 160, 134 188 Z" fill="' + hair + '"/>';
    } else if (hairStyle === 'shortCurtain') {
      backHair =
        '<path d="M134 184 C132 126, 268 126, 266 184 L262 212 L138 212 Z" fill="' + hair + '"/>';
      frontHair =
        '<path d="M132 184 C136 118, 264 118, 268 184 C252 156, 224 148, 202 166 C188 148, 152 154, 132 184 Z" fill="' + hair + '"/>';
    } else if (hairStyle === 'curlyShort') {
      backHair =
        '<circle cx="152" cy="144" r="24" fill="' + hair + '"/>' +
        '<circle cx="182" cy="130" r="28" fill="' + hair + '"/>' +
        '<circle cx="218" cy="130" r="28" fill="' + hair + '"/>' +
        '<circle cx="248" cy="144" r="24" fill="' + hair + '"/>' +
        '<circle cx="140" cy="172" r="18" fill="' + hair + '"/>' +
        '<circle cx="260" cy="172" r="18" fill="' + hair + '"/>';
      frontHair =
        '<path d="M144 164 Q172 146 200 162 Q228 146 256 164 Q236 138 200 140 Q164 138 144 164 Z" fill="' + hair + '"/>';
    } else {
      backHair =
        '<path d="M136 186 C134 124, 266 124, 264 186 L258 212 L142 212 Z" fill="' + hair + '"/>';
      frontHair =
        '<path d="M134 182 C138 118, 262 118, 266 176 C242 152, 204 146, 166 166 C152 172, 142 178, 134 182 Z" fill="' + hair + '"/>';
    }

    var glassesMarkup = glasses
      ? '<g stroke="#1e293b" stroke-width="3.2" fill="rgba(255,255,255,0.25)">' +
          '<circle cx="174" cy="212" r="17"/>' +
          '<circle cx="226" cy="212" r="17"/>' +
          '<line x1="191" y1="212" x2="209" y2="212"/>' +
        '</g>'
      : '';

    var propMarkup = '';
    if (prop === 'headphones') {
      propMarkup =
        '<path d="M150 326 Q200 356 250 326" fill="none" stroke="' + accent + '" stroke-width="10" stroke-linecap="round"/>' +
        '<rect x="136" y="314" width="18" height="30" rx="8" fill="#1e293b"/>' +
        '<rect x="246" y="314" width="18" height="30" rx="8" fill="#1e293b"/>';
    } else if (prop === 'camera') {
      propMarkup =
        '<path d="M155 322 L176 410 M245 322 L224 410" stroke="#1e293b" stroke-width="5"/>' +
        '<rect x="166" y="392" width="68" height="44" rx="10" fill="#1e293b"/>' +
        '<circle cx="200" cy="414" r="14" fill="#3b82f6" stroke="#e2e8f0" stroke-width="3"/>' +
        '<circle cx="200" cy="414" r="6" fill="#0f172a"/>';
    } else if (prop === 'scarf') {
      propMarkup =
        '<rect x="150" y="308" width="100" height="34" rx="16" fill="' + accent + '"/>' +
        '<path d="M214 334 L240 412 L212 418 L196 338 Z" fill="' + accent + '" opacity="0.92"/>';
    } else if (prop === 'labcoat') {
      propMarkup =
        '<path d="M138 336 L166 500 L118 500 Z" fill="#ffffff" opacity="0.9"/>' +
        '<path d="M262 336 L234 500 L282 500 Z" fill="#ffffff" opacity="0.9"/>';
    } else {
      propMarkup =
        '<g fill="#ffffff" opacity="0.76">' +
          '<circle cx="72" cy="96" r="6"/>' +
          '<circle cx="332" cy="116" r="8"/>' +
          '<path d="M312 72 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4z"/>' +
          '<path d="M84 162 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z"/>' +
        '</g>';
    }

    var badgeMarkup = label
      ? '<g transform="translate(24, 24)">' +
          '<rect x="0" y="0" width="' + (label.length * 8.4 + 28) + '" height="30" rx="15" fill="rgba(255,255,255,0.86)"/>' +
          '<circle cx="15" cy="15" r="5" fill="' + accent + '"/>' +
          '<text x="27" y="19.5" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="700" fill="#0f172a">' + escXml(label) + '</text>' +
        '</g>'
      : '';

    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500" width="400" height="500">' +
        '<defs>' +
          '<linearGradient id="' + uid + '_bg" x1="0" y1="0" x2="1" y2="1">' +
            '<stop offset="0%" stop-color="' + bg1 + '"/>' +
            '<stop offset="100%" stop-color="' + bg2 + '"/>' +
          '</linearGradient>' +
          '<radialGradient id="' + uid + '_glow" cx="50%" cy="35%" r="55%">' +
            '<stop offset="0%" stop-color="#ffffff" stop-opacity="0.55"/>' +
            '<stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>' +
          '</radialGradient>' +
        '</defs>' +
        '<rect width="400" height="500" fill="url(#' + uid + '_bg)"/>' +
        '<circle cx="200" cy="185" r="175" fill="url(#' + uid + '_glow)"/>' +
        '<circle cx="62" cy="390" r="95" fill="' + accent + '" opacity="0.1"/>' +
        '<circle cx="354" cy="340" r="78" fill="#ffffff" opacity="0.25"/>' +
        '<path d="M56 500 L56 176 A144 144 0 0 1 344 176 L344 500 Z" fill="#ffffff" opacity="0.22"/>' +
        backHair +
        '<path d="M74 500 C82 372, 128 326, 200 326 C272 326, 318 372, 326 500 Z" fill="' + jacket + '"/>' +
        '<path d="M156 328 L200 418 L244 328 C222 322, 178 322, 156 328 Z" fill="' + shirt + '"/>' +
        '<path d="M174 322 L200 356 L226 322" fill="none" stroke="' + accent + '" stroke-width="4" opacity="0.45"/>' +
        '<rect x="179" y="276" width="42" height="58" rx="18" fill="' + skin + '"/>' +
        '<path d="M179 294 Q200 308 221 294 L221 282 L179 282 Z" fill="#d99a74" opacity="0.26"/>' +
        '<circle cx="136" cy="218" r="15" fill="' + skin + '"/>' +
        '<circle cx="264" cy="218" r="15" fill="' + skin + '"/>' +
        '<rect x="138" y="136" width="124" height="156" rx="60" fill="' + skin + '"/>' +
        '<ellipse cx="162" cy="236" rx="14" ry="8" fill="#fb7185" opacity="0.28"/>' +
        '<ellipse cx="238" cy="236" rx="14" ry="8" fill="#fb7185" opacity="0.28"/>' +
        '<path d="M158 194 Q174 186 188 193" fill="none" stroke="' + hair + '" stroke-width="3.6" stroke-linecap="round"/>' +
        '<path d="M212 193 Q226 186 242 194" fill="none" stroke="' + hair + '" stroke-width="3.6" stroke-linecap="round"/>' +
        '<circle cx="174" cy="213" r="6.2" fill="#0f172a"/>' +
        '<circle cx="226" cy="213" r="6.2" fill="#0f172a"/>' +
        '<circle cx="176.5" cy="210.5" r="2.2" fill="#ffffff"/>' +
        '<circle cx="228.5" cy="210.5" r="2.2" fill="#ffffff"/>' +
        '<path d="M200 218 Q196 232 203 235" fill="none" stroke="#c88e6b" stroke-width="2.6" stroke-linecap="round"/>' +
        '<path d="M184 252 Q200 267 216 252" fill="none" stroke="#be4b62" stroke-width="3.6" stroke-linecap="round"/>' +
        glassesMarkup +
        frontHair +
        propMarkup +
        badgeMarkup +
      '</svg>';

    return svgToDataUri(svg);
  }

  /**
   * Generates crisp EAUT campus & lifestyle photo scenes (400x500).
   */
  function makeSceneSvg(sceneType, cfg) {
    cfg = cfg || {};
    var title = cfg.title || 'Khoảnh khắc sinh viên EAUT';
    var sub = cfg.sub || 'CrushEAUT';
    var uid = 'sc_' + sceneType + '_' + Math.random().toString(36).slice(2, 6);
    var body = '';

    if (sceneType === 'coffee') {
      body =
        '<linearGradient id="' + uid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#dbeafe"/><stop offset="100%" stop-color="#93c5fd"/></linearGradient>' +
        '<rect width="400" height="500" fill="url(#' + uid + ')"/>' +
        '<rect x="36" y="42" width="160" height="210" rx="80" fill="#ffffff" opacity="0.62"/>' +
        '<ellipse cx="200" cy="395" rx="190" ry="95" fill="#1e3a5f"/>' +
        '<ellipse cx="200" cy="382" rx="185" ry="86" fill="#2b4c7e"/>' +
        '<ellipse cx="200" cy="356" rx="82" ry="28" fill="#f8fafc"/>' +
        '<path d="M142 292 L154 352 Q200 374 246 352 L258 292 Z" fill="#ffffff"/>' +
        '<path d="M254 304 C282 304, 282 340, 248 342" fill="none" stroke="#ffffff" stroke-width="10" stroke-linecap="round"/>' +
        '<ellipse cx="200" cy="292" rx="58" ry="18" fill="#b47148"/>' +
        '<path d="M186 292 Q200 280 214 292 Q200 304 186 292 Z" fill="#fff3e2"/>' +
        '<path d="M182 252 Q174 228 188 206 M206 246 Q198 218 214 194 M224 256 Q218 232 230 212" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.8"/>' +
        '<ellipse cx="98" cy="386" rx="46" ry="22" fill="#f5b864" transform="rotate(-14 98 386)"/>' +
        '<rect x="272" y="346" width="88" height="62" rx="8" fill="#eff6ff" transform="rotate(11 316 377)"/>' +
        '<line x1="286" y1="364" x2="340" y2="374" stroke="#3b82f6" stroke-width="3"/>' +
        '<line x1="282" y1="380" x2="334" y2="390" stroke="#60a5fa" stroke-width="3"/>';
    } else if (sceneType === 'guitar') {
      body =
        '<linearGradient id="' + uid + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="55%" stop-color="#93c5fd"/><stop offset="100%" stop-color="#1e3a8a"/></linearGradient>' +
        '<rect width="400" height="500" fill="url(#' + uid + ')"/>' +
        '<circle cx="305" cy="112" r="54" fill="#fff7d6" opacity="0.9"/>' +
        '<path d="M0 320 Q110 275 210 315 T400 295 L400 500 L0 500 Z" fill="#172554" opacity="0.68"/>' +
        '<g transform="translate(200 295) rotate(-18)">' +
          '<rect x="-11" y="-175" width="22" height="145" rx="5" fill="#5e3722"/>' +
          '<rect x="-16" y="-195" width="32" height="30" rx="6" fill="#3d2214"/>' +
          '<circle cx="0" cy="-14" r="54" fill="#d98a45"/>' +
          '<circle cx="0" cy="54" r="74" fill="#c77532"/>' +
          '<circle cx="0" cy="12" r="24" fill="#3a2013" stroke="#f7d5a8" stroke-width="4"/>' +
          '<rect x="-26" y="54" width="52" height="12" rx="4" fill="#3a2013"/>' +
          '<line x1="-5" y1="-175" x2="-5" y2="54" stroke="#fff4e0" stroke-width="1.3"/>' +
          '<line x1="0" y1="-175" x2="0" y2="54" stroke="#fff4e0" stroke-width="1.3"/>' +
          '<line x1="5" y1="-175" x2="5" y2="54" stroke="#fff4e0" stroke-width="1.3"/>' +
        '</g>' +
        '<text x="72" y="138" font-size="34" fill="#ffffff" opacity="0.88">♪</text>' +
        '<text x="114" y="102" font-size="26" fill="#e0f2fe" opacity="0.88">♫</text>';
    } else if (sceneType === 'camera') {
      body =
        '<linearGradient id="' + uid + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f172a"/><stop offset="100%" stop-color="#1d4ed8"/></linearGradient>' +
        '<rect width="400" height="500" fill="url(#' + uid + ')"/>' +
        '<circle cx="88" cy="110" r="46" fill="#38bdf8" opacity="0.28"/>' +
        '<circle cx="318" cy="148" r="64" fill="#60a5fa" opacity="0.22"/>' +
        '<circle cx="290" cy="378" r="52" fill="#0ea5e9" opacity="0.24"/>' +
        '<rect x="52" y="294" width="118" height="134" rx="8" fill="#ffffff" transform="rotate(-11 111 361)"/>' +
        '<rect x="64" y="306" width="94" height="92" rx="4" fill="#93c5fd" transform="rotate(-11 111 361)"/>' +
        '<rect x="234" y="306" width="116" height="132" rx="8" fill="#ffffff" transform="rotate(10 292 372)"/>' +
        '<rect x="246" y="318" width="92" height="90" rx="4" fill="#7dd3fc" transform="rotate(10 292 372)"/>' +
        '<rect x="92" y="158" width="216" height="138" rx="22" fill="#1e293b"/>' +
        '<rect x="92" y="158" width="216" height="44" rx="16" fill="#e2e8f0"/>' +
        '<rect x="130" y="138" width="54" height="24" rx="7" fill="#cbd5e1"/>' +
        '<circle cx="272" cy="180" r="10" fill="#2563eb"/>' +
        '<circle cx="200" cy="232" r="46" fill="#334155" stroke="#e2e8f0" stroke-width="6"/>' +
        '<circle cx="200" cy="232" r="28" fill="#0f172a"/>' +
        '<circle cx="190" cy="222" r="8" fill="#38bdf8" opacity="0.78"/>';
    } else if (sceneType === 'sunsetLake') {
      body =
        '<linearGradient id="' + uid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="48%" stop-color="#bae6fd"/><stop offset="70%" stop-color="#fef3c7"/><stop offset="100%" stop-color="#1d4ed8"/></linearGradient>' +
        '<rect width="400" height="500" fill="url(#' + uid + ')"/>' +
        '<circle cx="200" cy="238" r="64" fill="#fffbeb"/>' +
        '<path d="M0 280 Q90 245 190 272 T400 264 L400 302 L0 302 Z" fill="#1e3a8a" opacity="0.65"/>' +
        '<rect x="0" y="294" width="400" height="206" fill="#1e40af" opacity="0.74"/>' +
        '<ellipse cx="200" cy="316" rx="72" ry="8" fill="#fef08a" opacity="0.72"/>' +
        '<ellipse cx="200" cy="342" rx="52" ry="6" fill="#bae6fd" opacity="0.6"/>' +
        '<ellipse cx="200" cy="368" rx="34" ry="5" fill="#7dd3fc" opacity="0.52"/>' +
        '<path d="M40 302 Q200 232 360 302" fill="none" stroke="#0f172a" stroke-width="10"/>';
    } else if (sceneType === 'bookstore') {
      body =
        '<linearGradient id="' + uid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e0f2fe"/><stop offset="100%" stop-color="#bfdbfe"/></linearGradient>' +
        '<rect width="400" height="500" fill="url(#' + uid + ')"/>' +
        '<rect x="44" y="64" width="312" height="12" rx="4" fill="#1e3a8a"/>' +
        '<rect x="44" y="196" width="312" height="12" rx="4" fill="#1e3a8a"/>' +
        '<rect x="44" y="330" width="312" height="12" rx="4" fill="#1e3a8a"/>' +
        '<rect x="64" y="92" width="30" height="104" rx="4" fill="#2563eb"/>' +
        '<rect x="98" y="106" width="26" height="90" rx="4" fill="#0ea5e9"/>' +
        '<rect x="128" y="84" width="34" height="112" rx="4" fill="#f59e0b"/>' +
        '<rect x="166" y="102" width="28" height="94" rx="4" fill="#10b981"/>' +
        '<rect x="200" y="94" width="32" height="102" rx="4" fill="#1d4ed8"/>' +
        '<rect x="242" y="108" width="28" height="88" rx="4" fill="#0284c7" transform="rotate(-8 256 152)"/>' +
        '<rect x="74" y="226" width="36" height="104" rx="4" fill="#334155"/>' +
        '<rect x="114" y="218" width="28" height="112" rx="4" fill="#3b82f6"/>' +
        '<rect x="148" y="236" width="34" height="94" rx="4" fill="#06b6d4"/>' +
        '<rect x="224" y="256" width="104" height="24" rx="4" fill="#1d5bd6"/>' +
        '<rect x="234" y="282" width="96" height="22" rx="4" fill="#38bdf8"/>' +
        '<rect x="228" y="306" width="102" height="24" rx="4" fill="#0f172a"/>';
    } else if (sceneType === 'labTech') {
      body =
        '<linearGradient id="' + uid + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e0f2fe"/><stop offset="100%" stop-color="#dbeafe"/></linearGradient>' +
        '<rect width="400" height="500" fill="url(#' + uid + ')"/>' +
        '<rect x="0" y="338" width="400" height="162" fill="#cbd5e1"/>' +
        '<path d="M126 168 L126 248 L88 332 Q82 346 98 346 L186 346 Q202 346 196 332 L158 248 L158 168 Z" fill="#ffffff" stroke="#1d5bd6" stroke-width="5"/>' +
        '<path d="M106 300 L178 300 L190 332 Q194 342 182 342 L102 342 Q90 342 94 332 Z" fill="#38bdf8" opacity="0.8"/>' +
        '<circle cx="132" cy="316" r="6" fill="#ffffff"/><circle cx="152" cy="284" r="5" fill="#0ea5e9"/>' +
        '<rect x="234" y="180" width="96" height="166" rx="16" fill="#1e293b"/>' +
        '<rect x="248" y="198" width="68" height="86" rx="8" fill="#0ea5e9" opacity="0.85"/>' +
        '<path d="M258 256 L274 234 L288 248 L306 218" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>' +
        '<circle cx="282" cy="314" r="14" fill="#22c55e"/>';
    } else if (sceneType === 'autoGarage') {
      body =
        '<linearGradient id="' + uid + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1e3a8a"/><stop offset="100%" stop-color="#0ea5e9"/></linearGradient>' +
        '<rect width="400" height="500" fill="url(#' + uid + ')"/>' +
        '<rect x="0" y="346" width="400" height="154" fill="#1e293b"/>' +
        '<path d="M72 308 L108 238 Q120 220 144 220 L256 220 Q280 220 294 238 L330 308 Z" fill="#eff6ff"/>' +
        '<rect x="64" y="294" width="272" height="58" rx="18" fill="#2563eb"/>' +
        '<rect x="116" y="236" width="168" height="50" rx="10" fill="#bae6fd"/>' +
        '<circle cx="122" cy="352" r="30" fill="#0f172a" stroke="#cbd5e1" stroke-width="6"/>' +
        '<circle cx="278" cy="352" r="30" fill="#0f172a" stroke="#cbd5e1" stroke-width="6"/>' +
        '<rect x="84" y="310" width="28" height="12" rx="4" fill="#fef08a"/>' +
        '<rect x="288" y="310" width="28" height="12" rx="4" fill="#fef08a"/>';
    } else if (sceneType === 'cityNight') {
      body =
        '<linearGradient id="' + uid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0b1324"/><stop offset="60%" stop-color="#13264c"/><stop offset="100%" stop-color="#1d4ed8"/></linearGradient>' +
        '<rect width="400" height="500" fill="url(#' + uid + ')"/>' +
        '<circle cx="312" cy="96" r="30" fill="#fef08a"/>' +
        '<circle cx="324" cy="88" r="26" fill="#0d1931"/>' +
        '<circle cx="80" cy="84" r="3" fill="#ffffff"/><circle cx="144" cy="64" r="2.5" fill="#ffffff"/><circle cx="222" cy="108" r="3" fill="#ffffff"/>' +
        '<rect x="34" y="216" width="64" height="284" fill="#152445"/>' +
        '<rect x="110" y="164" width="76" height="336" fill="#1b305c"/>' +
        '<rect x="200" y="204" width="66" height="296" fill="#142342"/>' +
        '<rect x="278" y="148" width="84" height="352" fill="#1e3668"/>' +
        '<g fill="#7dd3fc" opacity="0.9">' +
          '<rect x="48" y="238" width="14" height="16"/><rect x="72" y="238" width="14" height="16"/>' +
          '<rect x="48" y="274" width="14" height="16"/><rect x="128" y="190" width="16" height="18"/>' +
          '<rect x="154" y="190" width="16" height="18"/><rect x="128" y="226" width="16" height="18"/>' +
          '<rect x="218" y="232" width="14" height="16"/><rect x="296" y="176" width="18" height="20"/>' +
          '<rect x="326" y="176" width="18" height="20"/><rect x="296" y="214" width="18" height="20"/>' +
        '</g>' +
        '<path d="M0 144 Q200 202 400 134" fill="none" stroke="#38bdf8" stroke-width="2.5"/>' +
        '<circle cx="72" cy="162" r="6" fill="#fde047"/><circle cx="152" cy="176" r="6" fill="#38bdf8"/>' +
        '<circle cx="242" cy="174" r="6" fill="#93c5fd"/><circle cx="328" cy="156" r="6" fill="#fde047"/>';
    } else if (sceneType === 'studyDesk') {
      body =
        '<linearGradient id="' + uid + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e0f2fe"/><stop offset="100%" stop-color="#dbeafe"/></linearGradient>' +
        '<rect width="400" height="500" fill="url(#' + uid + ')"/>' +
        '<rect x="0" y="346" width="400" height="154" fill="#cbd5e1"/>' +
        '<rect x="96" y="178" width="208" height="142" rx="12" fill="#0f172a"/>' +
        '<rect x="108" y="190" width="184" height="118" rx="6" fill="#1e293b"/>' +
        '<rect x="122" y="206" width="84" height="10" rx="4" fill="#38bdf8"/>' +
        '<rect x="122" y="226" width="128" height="8" rx="4" fill="#60a5fa"/>' +
        '<rect x="122" y="244" width="104" height="8" rx="4" fill="#22d3ee"/>' +
        '<rect x="122" y="262" width="142" height="8" rx="4" fill="#34d399"/>' +
        '<path d="M74 320 L326 320 L348 352 L52 352 Z" fill="#94a3b8"/>' +
        '<rect x="318" y="274" width="46" height="68" rx="10" fill="#bae6fd"/>' +
        '<rect x="322" y="286" width="38" height="44" rx="6" fill="#0ea5e9" opacity="0.72"/>' +
        '<line x1="346" y1="242" x2="338" y2="292" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>' +
        '<rect x="34" y="286" width="44" height="54" rx="10" fill="#2563eb"/>' +
        '<circle cx="56" cy="272" r="22" fill="#10b981"/>';
    } else if (sceneType === 'badminton') {
      body =
        '<linearGradient id="' + uid + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#10b981"/></linearGradient>' +
        '<rect width="400" height="500" fill="url(#' + uid + ')"/>' +
        '<rect x="0" y="340" width="400" height="160" fill="#0f766e"/>' +
        '<line x1="0" y1="364" x2="400" y2="364" stroke="#ffffff" stroke-width="4" opacity="0.72"/>' +
        '<g transform="translate(178 242) rotate(-28)">' +
          '<ellipse cx="0" cy="-64" rx="48" ry="62" fill="none" stroke="#ffffff" stroke-width="7"/>' +
          '<line x1="0" y1="-2" x2="0" y2="122" stroke="#0f172a" stroke-width="8" stroke-linecap="round"/>' +
          '<line x1="0" y1="78" x2="0" y2="126" stroke="#2563eb" stroke-width="14" stroke-linecap="round"/>' +
        '</g>' +
        '<g transform="translate(274 156) rotate(26)">' +
          '<polygon points="0,0 -22,-36 22,-36" fill="#ffffff" opacity="0.94"/>' +
          '<circle cx="0" cy="4" r="10" fill="#2563eb"/>' +
        '</g>';
    } else {
      // campusWalk / streetFood
      body =
        '<linearGradient id="' + uid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1d4ed8"/><stop offset="100%" stop-color="#0ea5e9"/></linearGradient>' +
        '<rect width="400" height="500" fill="url(#' + uid + ')"/>' +
        '<circle cx="92" cy="96" r="26" fill="#fef08a"/><circle cx="200" cy="84" r="28" fill="#bae6fd"/><circle cx="308" cy="98" r="26" fill="#fef08a"/>' +
        '<path d="M92 296 Q200 412 308 296 Z" fill="#ffffff"/>' +
        '<ellipse cx="200" cy="296" rx="108" ry="30" fill="#38bdf8"/>' +
        '<ellipse cx="200" cy="296" rx="92" ry="22" fill="#e0f2fe"/>' +
        '<circle cx="170" cy="294" r="14" fill="#f97316"/><circle cx="222" cy="292" r="12" fill="#22c55e"/>' +
        '<line x1="234" y1="210" x2="296" y2="288" stroke="#fef08a" stroke-width="6" stroke-linecap="round"/>' +
        '<line x1="248" y1="202" x2="310" y2="280" stroke="#fef08a" stroke-width="6" stroke-linecap="round"/>';
    }

    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500" width="400" height="500">' +
        body +
        '<rect x="20" y="422" width="360" height="58" rx="16" fill="rgba(11,19,36,0.58)"/>' +
        '<text x="36" y="447" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="700" fill="#ffffff">' + escXml(title) + '</text>' +
        '<text x="36" y="467" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="500" fill="#dbeafe">' + escXml(sub) + '</text>' +
      '</svg>';

    return svgToDataUri(svg);
  }

  /* ========================================================================
     1. 12 OFFICIAL EAUT FACULTIES GROUPED INTO 3 TRAINING BLOCKS
     Used in Discovery Filter ("Khoa 🔒 Pro") & student profiles
     ======================================================================== */
  var schoolGroups = [
    {
      id: 'tech',
      label: 'Khối Kỹ thuật – Công nghệ (6)',
      schools: [
        { code: 'CNTT', name: 'Khoa Công nghệ Thông tin', count: 640, group: 'tech', color: '#1d5bd6', mapPos: { x: -2.6, y: -0.4 }, height: 3.4 },
        { code: 'CK', name: 'Khoa Cơ khí (Ô tô • Chế tạo máy • Cơ điện tử)', count: 520, group: 'tech', color: '#2563eb', mapPos: { x: -0.4, y: 2.2 }, height: 3.0 },
        { code: 'DDT', name: 'Khoa Điện – Điện tử & Tự động hóa', count: 410, group: 'tech', color: '#0284c7', mapPos: { x: 2.4, y: -2.2 }, height: 2.8 },
        { code: 'CNNL', name: 'Khoa Công nghệ Năng lượng & Môi trường', count: 185, group: 'tech', color: '#0ea5e9', mapPos: { x: 2.0, y: -0.6 }, height: 2.2 },
        { code: 'CNTP', name: 'Khoa Công nghệ Thực phẩm', count: 260, group: 'tech', color: '#0369a1', mapPos: { x: 3.2, y: 0.8 }, height: 2.5 },
        { code: 'XD', name: 'Khoa Xây dựng & Kiến trúc', count: 230, group: 'tech', color: '#3b82f6', mapPos: { x: -1.4, y: -2.6 }, height: 2.4 }
      ]
    },
    {
      id: 'econ',
      label: 'Khối Kinh tế – Xã hội – Ngôn ngữ (4)',
      schools: [
        { code: 'QTKD', name: 'Khoa Quản trị Kinh doanh (Kế toán • Marketing)', count: 590, group: 'econ', color: '#1d4ed8', mapPos: { x: 0.3, y: -3.2 }, height: 3.2 },
        { code: 'DLKS', name: 'Khoa Du lịch – Khách sạn', count: 340, group: 'econ', color: '#0891b2', mapPos: { x: 0.5, y: 3.0 }, height: 2.7 },
        { code: 'NN', name: 'Khoa Ngoại ngữ (Anh • Hàn • Nhật • Trung)', count: 480, group: 'econ', color: '#0284c7', mapPos: { x: 0.2, y: -1.6 }, height: 3.0 },
        { code: 'LUAT', name: 'Khoa Luật', count: 215, group: 'econ', color: '#334155', mapPos: { x: -0.2, y: 0.1 }, height: 2.3 }
      ]
    },
    {
      id: 'health',
      label: 'Khối Sức khỏe (2)',
      schools: [
        { code: 'DUOC', name: 'Khoa Dược', count: 390, group: 'health', color: '#0d9488', mapPos: { x: -0.3, y: 0.8 }, height: 2.8 },
        { code: 'DD', name: 'Khoa Điều dưỡng', count: 295, group: 'health', color: '#14b8a6', mapPos: { x: 0.2, y: -4.4 }, height: 2.6 }
      ]
    }
  ];

  var campuses = [
    'Cơ sở Hà Nội (Phan Tây Nhạc)',
    'Trịnh Văn Bô, Xuân Phương',
    'Nhổn / Cầu Diễn, Hà Nội',
    'Mỹ Đình, Hà Nội',
    'Cơ sở Bắc Ninh (Võ Cường)',
    'Làng Đại học, TP. Bắc Ninh',
    'KTX Bắc Ninh'
  ];

  var intents = [
    'Mối quan hệ lâu dài',
    'Hẹn hò và tìm hiểu',
    'Kết bạn mới'
  ];

  var hobbies = [
    'Cà phê học nhóm',
    'Chụp ảnh film',
    'Chơi guitar',
    'Đọc sách',
    'Bóng chuyền & GYM',
    'Board game',
    'Xem phim rạp',
    'Phượt cuối tuần',
    'Cầu lông',
    'Nấu ăn',
    'Thiết kế & UI/UX',
    'Nghe nhạc Indie',
    'Lập trình & AI',
    'Ô tô & Công nghệ',
    'Trà sữa & ăn vặt',
    'Thể thao điện tử'
  ];

  var icebreakers = [
    'Bạn học bên Cơ sở Hà Nội hay Bắc Ninh thế?',
    'Tan ca ở tòa EAUT/Polyco hay ngồi quán nào quanh Phan Tây Nhạc?',
    'Cuối tuần này rảnh đi cà phê học nhóm không?'
  ];

  /* ========================================================================
     2. EAUT 2-CAMPUS 2D/3D MAP DATASET (Hà Nội & Bắc Ninh)
     Exact numbered building layout matching reference screenshot (#52/#55)
     ======================================================================== */
  var dateSpots = [
    // Hà Nội (Phan Tây Nhạc / Trịnh Văn Bô) — 8 spots
    { id: 'sp_hn_1', campus: 'hn', area: 'Hà Nội (Phan Tây Nhạc)', name: 'Phòng GYM EAUT', category: 'Thể thao', priceTier: 'Dưới 50k', priceLabel: 'Miễn phí / Thẻ SV', rating: 4.8, vibe: 'Phòng tập ngay cạnh Tòa EAUT, máy tập hiện đại cho sinh viên', address: 'Khu 12 — Cơ sở Hà Nội, Phố Phan Tây Nhạc', mapPos: { x: -3.6, y: -2.4 } },
    { id: 'sp_hn_2', campus: 'hn', area: 'Hà Nội (Phan Tây Nhạc)', name: 'Sân thể thao EAUT', category: 'Thể thao', priceTier: 'Dưới 50k', priceLabel: 'Miễn phí SV EAUT', rating: 4.9, vibe: 'Sân bóng rổ & bóng chuyền ngay gần cổng Polyco, chiều cực đông vui', address: 'Khu 7 — Phố Phan Tây Nhạc, Xuân Phương', mapPos: { x: 2.8, y: 3.1 } },
    { id: 'sp_hn_3', campus: 'hn', area: 'Hà Nội (Phan Tây Nhạc)', name: 'Phòng y tế EAUT', category: 'Trong trường', priceTier: 'Dưới 50k', priceLabel: 'Hỗ trợ SV 24/7', rating: 4.7, vibe: 'Tư vấn sức khỏe & sơ cứu nhanh gần Tòa Việt Nam', address: 'Khu 11 — Cuối đường CN1, Cơ sở Hà Nội', mapPos: { x: 0.4, y: -4.5 } },
    { id: 'sp_hn_4', campus: 'hn', area: 'Hà Nội (Phan Tây Nhạc)', name: 'Căng tin Polyco & Trà đá cổng trường', category: 'Trong trường', priceTier: 'Dưới 50k', priceLabel: '20k – 40k', rating: 4.6, vibe: 'Điểm tụ tập kinh điển giữa giờ giải lao của sinh viên EAUT', address: 'Tầng 1 Tòa 2 Polyco, Phố Phan Tây Nhạc', mapPos: { x: 0.5, y: 3.5 } },
    { id: 'sp_hn_5', campus: 'hn', area: 'Hà Nội (Phan Tây Nhạc)', name: 'Blue Wave Coffee — Phan Tây Nhạc', category: 'Cà phê', priceTier: 'Dưới 50k', priceLabel: '32k – 49k', rating: 4.9, vibe: 'Tông xanh trắng thoáng mát, nhiều ổ cắm, cực hợp buổi hẹn đầu', address: '26 Phố Phan Tây Nhạc, Xuân Phương', mapPos: { x: -2.4, y: 4.4 } },
    { id: 'sp_hn_6', campus: 'hn', area: 'Hà Nội (Phan Tây Nhạc)', name: 'Bếp Nướng Xuân Phương 99k', category: 'Quán ăn', priceTier: '50k–150k', priceLabel: '99k – 139k', rating: 4.7, vibe: 'Lẩu nướng sinh viên cách cổng trường 3 phút đi bộ', address: '118 Đường Trịnh Văn Bô, Nam Từ Liêm', mapPos: { x: 3.6, y: 4.5 } },
    { id: 'sp_hn_7', campus: 'hn', area: 'Hà Nội (Phan Tây Nhạc)', name: 'EastAsia Study Space', category: 'Study Space', priceTier: 'Dưới 50k', priceLabel: '35k / buổi', rating: 4.8, vibe: 'Yên tĩnh chạy đồ án CNTT & ôn thi nhóm, wifi siêu nhanh', address: 'Ngõ 124 Phố Hòe Thị, Xuân Phương', mapPos: { x: 4.8, y: 0.4 } },
    { id: 'sp_hn_8', campus: 'hn', area: 'Hà Nội (Phan Tây Nhạc)', name: 'Mỹ Đình Billiards & Boardgame Club', category: 'Đi chơi', priceTier: 'Trên 150k', priceLabel: '160k / combo 2 người', rating: 4.8, vibe: 'Hơn 70 bộ board game & bi-a giải trí sau giờ thi', address: 'Đường Trịnh Văn Bô kéo dài, Nam Từ Liêm', mapPos: { x: -4.4, y: 3.8 } },

    // Bắc Ninh (Làng Đại học, Phường Võ Cường) — 8 spots
    { id: 'sp_bn_1', campus: 'bn', area: 'Bắc Ninh (Võ Cường)', name: 'Căng tin & Cafe Đông Á', category: 'Trong trường', priceTier: 'Dưới 50k', priceLabel: '18k – 42k', rating: 4.8, vibe: 'View nhìn thẳng ra Hồ cảnh quan cực mát, đồ uống giá sinh viên', address: 'Khu 11 — Cơ sở Bắc Ninh, Võ Cường', mapPos: { x: 2.2, y: 2.8 } },
    { id: 'sp_bn_2', campus: 'bn', area: 'Bắc Ninh (Võ Cường)', name: 'Nhà thi đấu & GYM Bắc Ninh', category: 'Thể thao', priceTier: 'Dưới 50k', priceLabel: 'Miễn phí SV EAUT', rating: 4.8, vibe: 'Sân cầu lông trong nhà & khu tập GYM rộng rãi', address: 'Khu 10 — Làng Đại học, Võ Cường', mapPos: { x: -3.2, y: 2.4 } },
    { id: 'sp_bn_3', campus: 'bn', area: 'Bắc Ninh (Võ Cường)', name: 'Hồ cảnh quan EAUT', category: 'Đi chơi', priceTier: 'Dưới 50k', priceLabel: 'Miễn phí', rating: 4.9, vibe: 'Đi dạo hóng gió hoàng hôn quanh bờ hồ ngay trong khuôn viên 8 ha', address: 'Khu 12 — Cơ sở Bắc Ninh, Võ Cường', mapPos: { x: 3.4, y: 1.2 } },
    { id: 'sp_bn_4', campus: 'bn', area: 'Bắc Ninh (Võ Cường)', name: 'Thư viện Đông Á — Phòng Học Nhóm', category: 'Study Space', priceTier: 'Dưới 50k', priceLabel: 'Miễn phí', rating: 4.9, vibe: 'Không gian điều hòa mát lạnh, bàn nhóm cho đội thi ITPEC & Dược', address: 'Khu 7 — Cơ sở Bắc Ninh, Võ Cường', mapPos: { x: 0.4, y: -1.6 } },
    { id: 'sp_bn_5', campus: 'bn', area: 'Bắc Ninh (Võ Cường)', name: 'Kinh Bắc Specialty Coffee', category: 'Cà phê', priceTier: 'Dưới 50k', priceLabel: '30k – 48k', rating: 4.8, vibe: 'Quán cà phê sân vườn phong cách tối giản ngay mặt đường Làng ĐH', address: 'Đường Làng Đại học, Phường Võ Cường', mapPos: { x: -2.2, y: 4.3 } },
    { id: 'sp_bn_6', campus: 'bn', area: 'Bắc Ninh (Võ Cường)', name: 'Lẩu Nướng Võ Cường Student', category: 'Quán ăn', priceTier: '50k–150k', priceLabel: '105k – 145k', rating: 4.7, vibe: 'Đồ nướng ướp đậm đà, tụ họp lớp & cặp đôi cuối tuần', address: 'Khu đô thị Võ Cường, TP. Bắc Ninh', mapPos: { x: 3.0, y: 4.4 } },
    { id: 'sp_bn_7', campus: 'bn', area: 'Bắc Ninh (Võ Cường)', name: 'Lý Anh Tông Tea & Study', category: 'Study Space', priceTier: '50k–150k', priceLabel: '55k + trà trái cây', rating: 4.7, vibe: 'Góc bàn đôi ánh sáng dịu, hợp học ngoại ngữ & ôn thi', address: 'Đường Lý Anh Tông, Võ Cường, Bắc Ninh', mapPos: { x: -4.2, y: 0.6 } },
    { id: 'sp_bn_8', campus: 'bn', area: 'Bắc Ninh (Võ Cường)', name: 'Acoustic Rooftop TP. Bắc Ninh', category: 'Đi chơi', priceTier: 'Trên 150k', priceLabel: '170k / cặp đôi', rating: 4.9, vibe: 'Nhạc live tối thứ 6 – Chủ nhật, ngắm toàn cảnh phố Võ Cường', address: 'Khu vực Ngã 6 – Võ Cường, TP. Bắc Ninh', mapPos: { x: 4.5, y: -1.8 } }
  ];

  var eautMap = {
    campuses: {
      hn: {
        id: 'hn',
        name: 'Cơ sở Hà Nội',
        shortName: 'Cơ sở Hà Nội (Phan Tây Nhạc)',
        subtitle: 'Phố Phan Tây Nhạc / Trịnh Văn Bô, Xuân Phương, Nam Từ Liêm, Hà Nội',
        busLines: '49 - 50 - 97',
        gateLabel: 'Cổng Phan Tây Nhạc',
        buildings: [
          { id: 'hn_b1', num: '1', name: 'Đinh Trọng Dật', shortLabel: '1 Đinh Trọng Dật', campus: 'hn', type: 'academic', faculties: ['DUOC', 'DD', 'CNTT'], activeStudents: 420, desc: 'Khu giảng đường & phòng thí nghiệm Y – Dược, Điều dưỡng và các lớp đại cương.', rooms: 'P.101 – P.508 • Lab Dược lý', mapPos: { x: -0.2, y: 0.5 }, footprint: { w: 2.3, d: 1.5, h: 2.4 }, pinColor: '#1d5bd6', icon: '🏛' },
          { id: 'hn_b2', num: '2', name: 'Polyco', shortLabel: '2 Polyco', campus: 'hn', type: 'admin', faculties: ['QTKD', 'DLKS', 'CNTT'], activeStudents: 510, desc: 'Tòa nhà biểu tượng Polyco ngay mặt Phố Phan Tây Nhạc — sảnh đón tiếp, phòng đào tạo & căng tin sinh viên.', rooms: 'Sảnh Polyco • P.Đào tạo • Căng tin', mapPos: { x: 0.6, y: 3.1 }, footprint: { w: 2.9, d: 1.7, h: 3.1 }, pinColor: '#1d5bd6', icon: '🏢' },
          { id: 'hn_b3', num: '3', name: 'Gara ô tô', shortLabel: '3 Gara ô tô', campus: 'hn', type: 'lab', faculties: ['CK'], activeStudents: 215, desc: 'Xưởng thực hành Công nghệ Kỹ thuật Ô tô trang bị cầu nâng, động cơ & hệ thống chẩn đoán thực tế.', rooms: 'Xưởng Ô tô 1 & 2 • Khu bảo dưỡng', mapPos: { x: -0.5, y: 1.9 }, footprint: { w: 2.1, d: 1.3, h: 1.6 }, pinColor: '#475569', icon: '🚗' },
          { id: 'hn_b4', num: '4', name: 'Nhà máy bia', shortLabel: '4 Nhà máy bia', campus: 'hn', type: 'lab', faculties: ['CNTP', 'CNNL'], activeStudents: 175, desc: 'Tổ hợp thực hành công nghệ lên men, sản xuất đồ uống & thiết bị nhiệt – lạnh chuẩn công nghiệp.', rooms: 'Xưởng Lên men • Phòng kiểm nghiệm', mapPos: { x: 3.1, y: 0.8 }, footprint: { w: 2.8, d: 2.1, h: 2.1 }, pinColor: '#475569', icon: '🏭' },
          { id: 'hn_b5', num: '5', name: 'Khu thực hành', shortLabel: '5 Khu thực hành', campus: 'hn', type: 'lab', faculties: ['DDT', 'CK', 'CNNL'], activeStudents: 290, desc: 'Khu xưởng thực hành Điện – Điện tử, tự động hóa PLC, cơ khí CNC và năng lượng.', rooms: 'Xưởng CNC • Lab PLC • Tự động hóa', mapPos: { x: 2.4, y: -2.1 }, footprint: { w: 2.4, d: 1.6, h: 2.0 }, pinColor: '#475569', icon: '⚙️' },
          { id: 'hn_b6', num: '6', name: 'Xưởng Pilot', shortLabel: '6 Xưởng Pilot', campus: 'hn', type: 'lab', faculties: ['CNTP', 'DDT'], activeStudents: 145, desc: 'Xưởng Pilot mô phỏng dây chuyền sản xuất thực phẩm và thử nghiệm công nghệ mới.', rooms: 'Dây chuyền Pilot • Phòng mẫu', mapPos: { x: 2.1, y: -0.5 }, footprint: { w: 1.9, d: 1.3, h: 1.7 }, pinColor: '#475569', icon: '🧪' },
          { id: 'hn_b7', num: '7', name: 'Sân thể thao', shortLabel: '7 Sân thể thao', campus: 'hn', type: 'sport', faculties: ['ALL'], activeStudents: 340, desc: 'Sân bóng rổ, bóng chuyền & sinh hoạt câu lạc bộ sinh viên EAUT sôi động mỗi buổi chiều.', rooms: 'Sân ngoài trời • CLB Thể thao', mapPos: { x: 2.9, y: 2.9 }, footprint: { w: 2.5, d: 1.7, h: 0.3 }, pinColor: '#16a34a', icon: '🏀' },
          { id: 'hn_b8', num: '8', name: 'Tòa EAUT', shortLabel: '8 Tòa EAUT', campus: 'hn', type: 'academic', faculties: ['CNTT', 'XD', 'DDT'], activeStudents: 640, desc: 'Tòa giảng đường hiện đại trung tâm của sinh viên CNTT, Xây dựng & Công nghệ với phòng lab máy tính.', rooms: 'P.201 – P.710 • Lab AI & Web', mapPos: { x: -2.6, y: -0.4 }, footprint: { w: 2.6, d: 2.0, h: 3.4 }, pinColor: '#1d5bd6', icon: '💻' },
          { id: 'hn_b9', num: '9', name: 'Thuận Thành', shortLabel: '9 Thuận Thành', campus: 'hn', type: 'academic', faculties: ['NN', 'DLKS', 'LUAT'], activeStudents: 460, desc: 'Khu giảng đường khoa Ngoại ngữ (Anh – Hàn – Nhật – Trung), Du lịch và các phòng seminar.', rooms: 'P.101 – P.506 • Phòng nghe nhìn', mapPos: { x: 0.2, y: -1.5 }, footprint: { w: 2.3, d: 1.5, h: 2.6 }, pinColor: '#1d5bd6', icon: '🌐' },
          { id: 'hn_b10', num: '10', name: 'Tòa Việt Nam', shortLabel: '10 Tòa Việt Nam', campus: 'hn', type: 'academic', faculties: ['QTKD', 'LUAT', 'NN'], activeStudents: 580, desc: 'Tòa giảng đường lớn nhất khối Kinh tế – Quản trị Kinh doanh, Kế toán ACCA, Marketing & Hội trường.', rooms: 'P.101 – P.808 • Hội trường lớn', mapPos: { x: 0.3, y: -3.1 }, footprint: { w: 2.7, d: 1.7, h: 3.3 }, pinColor: '#1d5bd6', icon: '🏫' },
          { id: 'hn_b11', num: '11', name: 'Phòng y tế', shortLabel: '11 Phòng y tế', campus: 'hn', type: 'health', faculties: ['DD', 'DUOC'], activeStudents: 65, desc: 'Trạm y tế chăm sóc sức khỏe ban đầu, hỗ trợ sơ cứu và khám sức khỏe định kỳ cho sinh viên.', rooms: 'Khu Y tế • Phòng nghỉ sinh viên', mapPos: { x: 0.4, y: -4.4 }, footprint: { w: 1.6, d: 1.1, h: 1.4 }, pinColor: '#0ea5e9', icon: '🩺' },
          { id: 'hn_b12', num: '12', name: 'Phòng GYM', shortLabel: '12 Phòng GYM', campus: 'hn', type: 'sport', faculties: ['ALL'], activeStudents: 245, desc: 'Phòng tập GYM & Fitness dành riêng cho sinh viên EAUT ngay phía tây bắc Tòa EAUT.', rooms: 'Tầng 1–2 Khu GYM • Phòng Locker', mapPos: { x: -3.6, y: -2.4 }, footprint: { w: 1.9, d: 1.3, h: 1.6 }, pinColor: '#16a34a', icon: '💪' },
          { id: 'hn_p', num: 'P', name: 'Bãi gửi xe', shortLabel: 'P Bãi gửi xe', campus: 'hn', type: 'parking', faculties: ['ALL'], activeStudents: 380, desc: 'Bãi gửi xe máy và xe đạp điện sinh viên ngay dọc Đường CN1, quẹt thẻ tự động.', rooms: 'Khu A & Khu B — Đường CN1', mapPos: { x: -0.6, y: 1.1 }, footprint: { w: 1.4, d: 1.1, h: 0.4 }, pinColor: '#2563eb', icon: '🅿️' },
          { id: 'hn_bus', num: 'BUS', name: 'Trạm xe buýt 49 - 50 - 97', shortLabel: '49 - 50 - 97', campus: 'hn', type: 'bus', faculties: ['ALL'], activeStudents: 410, desc: 'Điểm dừng xe buýt tuyến 49, 50, 97 ngay mặt Phố Phan Tây Nhạc kết nối Mỹ Đình, Cầu Giấy & Nhổn.', rooms: 'Cổng chính Phố Phan Tây Nhạc', mapPos: { x: 0.7, y: 4.3 }, footprint: { w: 1.6, d: 0.6, h: 0.7 }, pinColor: '#15803d', icon: '🚌' }
        ],
        subjects: [
          { id: 'sub_hn_1', name: 'Lập trình Web & AI', shortName: 'Web & AI', buildingId: 'hn_b8', buildingName: '8 Tòa EAUT', faculty: 'CNTT', studyBuddies: 28, schedule: 'Thứ 2, 4, 6 • Ca 2 (09:30 – 12:00)', desc: 'Nhóm học React/Node & đồ án AI tại Lab tầng 4 Tòa EAUT.' },
          { id: 'sub_hn_2', name: 'Kỹ thuật Ô tô thực hành', shortName: 'Ô tô thực hành', buildingId: 'hn_b3', buildingName: '3 Gara ô tô', faculty: 'CK', studyBuddies: 19, schedule: 'Thứ 3, 5 • Ca 3 (13:00 – 16:30)', desc: 'Thực hành chẩn đoán động cơ và điện thân xe tại Gara ô tô.' },
          { id: 'sub_hn_3', name: 'Công nghệ lên men & Bia', shortName: 'CN Lên men', buildingId: 'hn_b4', buildingName: '4 Nhà máy bia', faculty: 'CNTP', studyBuddies: 15, schedule: 'Thứ 4 • Ca 3 (13:30 – 17:00)', desc: 'Thực tập quy trình sản xuất & kiểm nghiệm đồ uống tại Nhà máy bia / Xưởng Pilot.' },
          { id: 'sub_hn_4', name: 'Marketing số & Kế toán ACCA', shortName: 'Marketing & ACCA', buildingId: 'hn_b10', buildingName: '10 Tòa Việt Nam', faculty: 'QTKD', studyBuddies: 34, schedule: 'Thứ 2, 5 • Ca 1 (07:00 – 09:30)', desc: 'Thảo luận case study Digital Marketing & ôn luyện ACCA.' },
          { id: 'sub_hn_5', name: 'Tiếng Hàn / Nhật giao tiếp', shortName: 'Tiếng Hàn / Nhật', buildingId: 'hn_b9', buildingName: '9 Thuận Thành', faculty: 'NN', studyBuddies: 26, schedule: 'Thứ 3, 6 • Ca 2 (09:30 – 12:00)', desc: 'Luyện nói TOPIK / JLPT cùng câu lạc bộ Ngoại ngữ tại Tòa Thuận Thành.' },
          { id: 'sub_hn_6', name: 'Dược lý & Thực hành Điều dưỡng', shortName: 'Dược & Điều dưỡng', buildingId: 'hn_b1', buildingName: '1 Đinh Trọng Dật', faculty: 'DUOC', studyBuddies: 22, schedule: 'Thứ 4, 6 • Ca 1 (07:15 – 10:30)', desc: 'Thực hành bào chế & chăm sóc lâm sàng tại phòng Lab Đinh Trọng Dật.' },
          { id: 'sub_hn_7', name: 'Giáo dục thể chất & GYM', shortName: 'Thể chất & GYM', buildingId: 'hn_b7', buildingName: '7 Sân thể thao', faculty: 'ALL', studyBuddies: 31, schedule: 'Thứ 2 – Thứ 7 • 16:30 – 18:30', desc: 'Lớp bóng rổ, bóng chuyền & giao lưu tập GYM cuối giờ chiều.' }
        ]
      },
      bn: {
        id: 'bn',
        name: 'Cơ sở Bắc Ninh',
        shortName: 'Cơ sở Bắc Ninh (Võ Cường)',
        subtitle: 'Làng Đại học, Phường Võ Cường, TP. Bắc Ninh (~8 ha)',
        busLines: 'BN01 - BN02 - 203',
        gateLabel: 'Cổng Làng Đại học Bắc Ninh',
        buildings: [
          { id: 'bn_b1', num: '1', name: 'Nhà Điều hành EAUT', shortLabel: '1 Nhà Điều hành', campus: 'bn', type: 'admin', faculties: ['ALL'], activeStudents: 240, desc: 'Tòa nhà trung tâm điều hành, phòng công tác sinh viên & sảnh hội nghị cơ sở Bắc Ninh.', rooms: 'Sảnh chính • P.Công tác SV', mapPos: { x: 0.0, y: 2.6 }, footprint: { w: 2.8, d: 1.6, h: 3.1 }, pinColor: '#1d5bd6', icon: '🏛' },
          { id: 'bn_b2', num: '2', name: 'Giảng đường A', shortLabel: '2 Giảng đường A', campus: 'bn', type: 'academic', faculties: ['CNTT', 'DDT', 'XD'], activeStudents: 480, desc: 'Khối giảng đường lý thuyết & phòng lab máy tính lớn nhất cơ sở Bắc Ninh.', rooms: 'A101 – A508 • Lab CNTT', mapPos: { x: -2.6, y: 0.4 }, footprint: { w: 2.6, d: 1.6, h: 3.0 }, pinColor: '#1d5bd6', icon: '💻' },
          { id: 'bn_b3', num: '3', name: 'Giảng đường B', shortLabel: '3 Giảng đường B', campus: 'bn', type: 'academic', faculties: ['QTKD', 'DLKS', 'LUAT'], activeStudents: 410, desc: 'Khu giảng đường khối Kinh tế, Quản trị Khách sạn – Du lịch và phòng thực hành nghiệp vụ.', rooms: 'B101 – B406 • Lab Khách sạn', mapPos: { x: -2.6, y: -1.8 }, footprint: { w: 2.5, d: 1.5, h: 2.7 }, pinColor: '#1d5bd6', icon: '🏫' },
          { id: 'bn_b4', num: '4', name: 'Giảng đường C', shortLabel: '4 Giảng đường C', campus: 'bn', type: 'academic', faculties: ['NN', 'CNTP'], activeStudents: 350, desc: 'Khu giảng đường khoa Ngoại ngữ (Anh – Trung – Hàn) và các phòng thảo luận nhóm.', rooms: 'C101 – C404 • Lab Ngoại ngữ', mapPos: { x: 0.2, y: -3.4 }, footprint: { w: 2.5, d: 1.5, h: 2.6 }, pinColor: '#1d5bd6', icon: '🌐' },
          { id: 'bn_b5', num: '5', name: 'Xưởng Cơ khí – Điện', shortLabel: '5 Xưởng Cơ khí–Điện', campus: 'bn', type: 'lab', faculties: ['CK', 'DDT', 'CNNL'], activeStudents: 295, desc: 'Khu xưởng thực hành rộng rãi với máy CNC, tủ điện PLC, ô tô và mô hình năng lượng.', rooms: 'Xưởng CNC • Lab Cơ điện tử', mapPos: { x: 2.9, y: -2.6 }, footprint: { w: 2.7, d: 1.8, h: 2.0 }, pinColor: '#475569', icon: '⚙️' },
          { id: 'bn_b6', num: '6', name: 'Trung tâm Thực hành Dược', shortLabel: '6 TT Thực hành Dược', campus: 'bn', type: 'health', faculties: ['DUOC', 'DD'], activeStudents: 310, desc: 'Tổ hợp phòng thí nghiệm Dược lý, Hóa dược và mô phỏng tiền lâm sàng Điều dưỡng.', rooms: 'Lab Bào chế • Tiền lâm sàng', mapPos: { x: 2.8, y: -0.4 }, footprint: { w: 2.4, d: 1.6, h: 2.4 }, pinColor: '#0ea5e9', icon: '🩺' },
          { id: 'bn_b7', num: '7', name: 'Thư viện Đông Á', shortLabel: '7 Thư viện Đông Á', campus: 'bn', type: 'academic', faculties: ['ALL'], activeStudents: 390, desc: 'Thư viện điện tử hiện đại với khu tự học nhóm, điều hòa mát lạnh cả mùa thi.', rooms: 'Tầng 1–3 • Khu học nhóm', mapPos: { x: 0.2, y: -1.2 }, footprint: { w: 2.3, d: 1.6, h: 2.5 }, pinColor: '#1d5bd6', icon: '📚' },
          { id: 'bn_b8', num: '8', name: 'Ký túc xá EAUT', shortLabel: '8 Ký túc xá EAUT', campus: 'bn', type: 'dorm', faculties: ['ALL'], activeStudents: 620, desc: 'Khu ký túc xá sinh viên xanh sạch ngay trong khuôn viên 8 ha Làng Đại học Võ Cường.', rooms: 'Tòa KTX Nam & Nữ • Sân sinh hoạt', mapPos: { x: -3.4, y: -3.8 }, footprint: { w: 2.8, d: 1.7, h: 3.3 }, pinColor: '#2563eb', icon: '🏠' },
          { id: 'bn_b9', num: '9', name: 'Sân vận động', shortLabel: '9 Sân vận động', campus: 'bn', type: 'sport', faculties: ['ALL'], activeStudents: 280, desc: 'Sân bóng đá cỏ nhân tạo & đường chạy điền kinh ngoài trời sôi động mỗi buổi chiều.', rooms: 'Sân cỏ 7 người • Khán đài', mapPos: { x: -3.2, y: 2.5 }, footprint: { w: 2.7, d: 1.8, h: 0.3 }, pinColor: '#16a34a', icon: '⚽' },
          { id: 'bn_b10', num: '10', name: 'Nhà thi đấu & GYM', shortLabel: '10 Nhà thi đấu–GYM', campus: 'bn', type: 'sport', faculties: ['ALL'], activeStudents: 210, desc: 'Nhà thi đấu đa năng cầu lông, bóng bàn, bóng chuyền trong nhà và phòng GYM sinh viên.', rooms: 'Sân đa năng • Khu GYM', mapPos: { x: -0.6, y: 0.8 }, footprint: { w: 2.2, d: 1.4, h: 1.9 }, pinColor: '#16a34a', icon: '🏸' },
          { id: 'bn_b11', num: '11', name: 'Căng tin & Cafe', shortLabel: '11 Căng tin & Cafe', campus: 'bn', type: 'admin', faculties: ['ALL'], activeStudents: 330, desc: 'Không gian ăn uống & cà phê sinh viên thoáng đãng ngay sát bờ Hồ cảnh quan.', rooms: 'Khu Ẩm thực • Cafe sân vườn', mapPos: { x: 2.2, y: 2.5 }, footprint: { w: 2.0, d: 1.4, h: 1.5 }, pinColor: '#0284c7', icon: '☕' },
          { id: 'bn_b12', num: '12', name: 'Hồ cảnh quan', shortLabel: '12 Hồ cảnh quan', campus: 'bn', type: 'sport', faculties: ['ALL'], activeStudents: 195, desc: 'Hồ điều hòa xanh mát với lối dạo bộ và ghế đá cực chill giữa khuôn viên Bắc Ninh.', rooms: 'Công viên ven hồ • Đường dạo', mapPos: { x: 3.4, y: 1.2 }, footprint: { w: 2.4, d: 1.8, h: 0.2 }, pinColor: '#0ea5e9', icon: '🌊' },
          { id: 'bn_p', num: 'P', name: 'Bãi gửi xe', shortLabel: 'P Bãi gửi xe', campus: 'bn', type: 'parking', faculties: ['ALL'], activeStudents: 290, desc: 'Bãi gửi xe có mái che rộng rãi ngay cạnh Cổng Làng Đại học Bắc Ninh.', rooms: 'Cổng chính Võ Cường', mapPos: { x: -1.4, y: 3.6 }, footprint: { w: 1.5, d: 1.0, h: 0.4 }, pinColor: '#2563eb', icon: '🅿️' },
          { id: 'bn_bus', num: 'BUS', name: 'Trạm buýt BN01 - 203', shortLabel: 'BN01 - 203', campus: 'bn', type: 'bus', faculties: ['ALL'], activeStudents: 260, desc: 'Điểm đón tuyến buýt BN01, BN02 và tuyến 203 kết nối trung tâm TP. Bắc Ninh – Hà Nội.', rooms: 'Đường Làng Đại học, Võ Cường', mapPos: { x: 0.6, y: 4.3 }, footprint: { w: 1.6, d: 0.6, h: 0.7 }, pinColor: '#15803d', icon: '🚌' }
        ],
        subjects: [
          { id: 'sub_bn_1', name: 'Cấu trúc dữ liệu & Giải thuật', shortName: 'CTDL & Giải thuật', buildingId: 'bn_b2', buildingName: '2 Giảng đường A', faculty: 'CNTT', studyBuddies: 24, schedule: 'Thứ 2, 4 • Ca 1 (07:30 – 10:00)', desc: 'Luyện thuật toán C++/Python & chuẩn bị Olympic Tin học tại Giảng đường A.' },
          { id: 'sub_bn_2', name: 'Cơ điện tử & PLC', shortName: 'Cơ điện tử & PLC', buildingId: 'bn_b5', buildingName: '5 Xưởng Cơ khí–Điện', faculty: 'DDT', studyBuddies: 18, schedule: 'Thứ 3, 5 • Ca 3 (13:30 – 16:30)', desc: 'Lập trình PLC Siemens & lắp mạch tự động hóa tại Xưởng Cơ khí – Điện.' },
          { id: 'sub_bn_3', name: 'Thực hành Dược & Điều dưỡng', shortName: 'Dược & Điều dưỡng', buildingId: 'bn_b6', buildingName: '6 TT Thực hành Dược', faculty: 'DUOC', studyBuddies: 25, schedule: 'Thứ 2, 5 • Ca 2 (09:30 – 12:00)', desc: 'Thực hành kiểm nghiệm thuốc & kỹ năng điều dưỡng tại TT Thực hành Dược.' },
          { id: 'sub_bn_4', name: 'Quản trị Khách sạn & Du lịch', shortName: 'Khách sạn & Du lịch', buildingId: 'bn_b3', buildingName: '3 Giảng đường B', faculty: 'DLKS', studyBuddies: 21, schedule: 'Thứ 4, 6 • Ca 2 (09:30 – 12:00)', desc: 'Thực hành nghiệp vụ lễ tân, F&B và điều hành tour tại Giảng đường B.' },
          { id: 'sub_bn_5', name: 'Ngoại ngữ Anh – Trung', shortName: 'Anh – Trung', buildingId: 'bn_b4', buildingName: '4 Giảng đường C', faculty: 'NN', studyBuddies: 19, schedule: 'Thứ 3, 6 • Ca 1 (07:30 – 10:00)', desc: 'Giao tiếp IELTS / HSK nhóm nhỏ cùng bạn bè khoa Ngoại ngữ.' },
          { id: 'sub_bn_6', name: 'Ôn thi nhóm & ITPEC', shortName: 'Ôn thi & ITPEC', buildingId: 'bn_b7', buildingName: '7 Thư viện Đông Á', faculty: 'CNTT', studyBuddies: 27, schedule: 'Thứ 2 – CN • 18:30 – 21:00', desc: 'Học nhóm chuẩn bị kỳ thi chứng chỉ ITPEC & kết thúc học phần.' }
        ]
      }
    },
    dateSpots: dateSpots
  };

  /* ========================================================================
     3. 9 SYNTHETIC EAUT STUDENT PROFILES (HN & BN — ZERO real PII)
     ======================================================================== */
  var profiles = [
    {
      id: 'p1',
      name: 'Minh Anh',
      age: 20,
      gender: 'Nữ',
      schoolCode: 'NN',
      schoolName: 'Khoa Ngoại ngữ — ĐH Công nghệ Đông Á (EAUT)',
      major: 'Ngôn ngữ Hàn Quốc',
      year: 'Năm 2',
      campus: 'Cơ sở Hà Nội (Phan Tây Nhạc)',
      hometown: 'Hà Nội',
      height: 163,
      weight: 49,
      intent: 'Hẹn hò và tìm hiểu',
      bio: 'Hay học ca sáng ở Tòa Thuận Thành rồi ghé Blue Wave Coffee trên Phố Phan Tây Nhạc làm ly latte. Tìm một người cùng nghe nhạc Indie và đi bộ quanh Xuân Phương.',
      hobbies: ['Cà phê học nhóm', 'Đọc sách', 'Nghe nhạc Indie', 'Chụp ảnh film', 'Trà sữa & ăn vặt', 'Xem phim rạp'],
      verified: true,
      likesUser: true,
      isSecretCrushMutual: false,
      fbHandle: 'fb.com/minhanh.eaut.demo',
      igHandle: '@minhanh.eaut',
      photos: [
        {
          id: 'p1_1',
          label: 'Ảnh 1',
          caption: 'Nắng sáng ở Tòa Thuận Thành',
          svgDataUri: makeAvatarSvg({ id: 'p1', bg1: '#dbeafe', bg2: '#e0f2fe', accent: '#1d5bd6', skin: '#f7d3b2', hair: '#1e2433', shirt: '#ffffff', jacket: '#3b82f6', hairStyle: 'longWave', prop: 'sparkles', badge: 'NN • EAUT HN' })
        },
        {
          id: 'p1_2',
          label: 'Ảnh 2',
          caption: 'Góc cà phê quen Phố Phan Tây Nhạc',
          svgDataUri: makeSceneSvg('coffee', { title: 'Blue Wave Coffee', sub: '26 Phố Phan Tây Nhạc' })
        },
        {
          id: 'p1_3',
          label: 'Ảnh 3',
          caption: 'Ôn thi TOPIK cuối tuần',
          svgDataUri: makeSceneSvg('bookstore', { title: 'Góc sách Ngoại ngữ', sub: 'Luyện giao tiếp Hàn – Anh' })
        },
        {
          id: 'p1_4',
          label: 'Ảnh 4',
          caption: 'Đêm phố lên đèn gần Mỹ Đình',
          svgDataUri: makeSceneSvg('cityNight', { title: 'Chiều tối Mỹ Đình', sub: 'Đi dạo nhẹ sau giờ học' })
        }
      ]
    },
    {
      id: 'p2',
      name: 'Quốc Bảo',
      age: 21,
      gender: 'Nam',
      schoolCode: 'CK',
      schoolName: 'Khoa Cơ khí — ĐH Công nghệ Đông Á (EAUT)',
      major: 'Công nghệ Kỹ thuật Ô tô',
      year: 'Năm 3',
      campus: 'Cơ sở Hà Nội (Phan Tây Nhạc)',
      hometown: 'Nam Định',
      height: 178,
      weight: 69,
      intent: 'Mối quan hệ lâu dài',
      bio: 'Ban ngày thực hành ở Gara ô tô khu 3, chiều ra Sân thể thao đánh bóng chuyền rồi tập GYM. Tính thoải mái, đúng giờ và thích những chuyến phượt cuối tuần.',
      hobbies: ['Ô tô & Công nghệ', 'Bóng chuyền & GYM', 'Chơi guitar', 'Phượt cuối tuần', 'Cầu lông', 'Cà phê học nhóm'],
      verified: true,
      likesUser: false,
      isSecretCrushMutual: false,
      fbHandle: 'fb.com/quocbao.ck.eaut',
      igHandle: '@qbao.auto',
      photos: [
        {
          id: 'p2_1',
          label: 'Ảnh 1',
          caption: 'Giờ thực hành tại Gara ô tô EAUT',
          svgDataUri: makeAvatarSvg({ id: 'p2', bg1: '#cfe8ff', bg2: '#e0f7fa', accent: '#0284c7', skin: '#efc39b', hair: '#1d2330', shirt: '#ffffff', jacket: '#1e40af', hairStyle: 'shortCurtain', glasses: true, prop: 'headphones', badge: 'CK • EAUT HN' })
        },
        {
          id: 'p2_2',
          label: 'Ảnh 2',
          caption: 'Xưởng thực hành Ô tô khu 3',
          svgDataUri: makeSceneSvg('autoGarage', { title: 'Gara Ô tô EAUT', sub: 'Thực hành chẩn đoán động cơ' })
        },
        {
          id: 'p2_3',
          label: 'Ảnh 3',
          caption: 'Kèo cầu lông cuối buổi chiều',
          svgDataUri: makeSceneSvg('badminton', { title: 'Sân thể thao khu 7', sub: 'Tìm đồng đội đánh đôi' })
        },
        {
          id: 'p2_4',
          label: 'Ảnh 4',
          caption: 'Guitar acoustic tối thứ 6',
          svgDataUri: makeSceneSvg('guitar', { title: 'CLB Guitar Đông Á', sub: 'Vài bản nhạc nhẹ sau giờ học' })
        }
      ]
    },
    {
      id: 'p3',
      name: 'Thảo Vy',
      age: 20,
      gender: 'Nữ',
      schoolCode: 'QTKD',
      schoolName: 'Khoa Quản trị Kinh doanh — ĐH Công nghệ Đông Á (EAUT)',
      major: 'Marketing Số',
      year: 'Năm 2',
      campus: 'Trịnh Văn Bô, Xuân Phương',
      hometown: 'Hải Dương',
      height: 161,
      weight: 48,
      intent: 'Hẹn hò và tìm hiểu',
      bio: 'Team Tòa Việt Nam thích chụp ảnh film 35mm, làm nội dung sáng tạo và đi săn quán nướng ngon rẻ dọc đường Trịnh Văn Bô.',
      hobbies: ['Chụp ảnh film', 'Trà sữa & ăn vặt', 'Thiết kế & UI/UX', 'Xem phim rạp', 'Cà phê học nhóm', 'Phượt cuối tuần'],
      verified: true,
      likesUser: true,
      isSecretCrushMutual: false,
      fbHandle: 'fb.com/thaovy.qtkd.eaut',
      igHandle: '@vy.eautfilm',
      photos: [
        {
          id: 'p3_1',
          label: 'Ảnh 1',
          caption: 'Tan ca ở Tòa Việt Nam',
          svgDataUri: makeAvatarSvg({ id: 'p3', bg1: '#e0f2fe', bg2: '#f0f9ff', accent: '#0ea5e9', skin: '#f6cca5', hair: '#2c222a', shirt: '#ffffff', jacket: '#0284c7', hairStyle: 'bob', prop: 'camera', badge: 'QTKD • EAUT HN' })
        },
        {
          id: 'p3_2',
          label: 'Ảnh 2',
          caption: 'Cuộn film mới chụp quanh trường',
          svgDataUri: makeSceneSvg('camera', { title: 'Cuộn film 35mm', sub: 'Góc nắng Phố Phan Tây Nhạc' })
        },
        {
          id: 'p3_3',
          label: 'Ảnh 3',
          caption: 'Food tour tối cùng hội bạn',
          svgDataUri: makeSceneSvg('streetFood', { title: 'Ẩm thực Xuân Phương', sub: 'Bếp nướng & trà chanh vỉa hè' })
        },
        {
          id: 'p3_4',
          label: 'Ảnh 4',
          caption: 'Góc học nhóm chuẩn bị thuyết trình',
          svgDataUri: makeSceneSvg('studyDesk', { title: 'EastAsia Study Space', sub: 'Ngõ 124 Phố Hòe Thị' })
        }
      ]
    },
    {
      id: 'p4',
      name: 'Gia Huy',
      age: 22,
      gender: 'Nam',
      schoolCode: 'XD',
      schoolName: 'Khoa Xây dựng & Kiến trúc — ĐH Công nghệ Đông Á (EAUT)',
      major: 'Kỹ thuật Xây dựng',
      year: 'Năm 4',
      campus: 'Nhổn / Cầu Diễn, Hà Nội',
      hometown: 'Nghệ An',
      height: 176,
      weight: 68,
      intent: 'Kết bạn mới',
      bio: 'Sinh viên năm cuối mê vẽ phối cảnh, chơi board game và đi uống cà phê tối khu Mỹ Đình – Trịnh Văn Bô.',
      hobbies: ['Board game', 'Thiết kế & UI/UX', 'Bóng chuyền & GYM', 'Thể thao điện tử', 'Xem phim rạp', 'Cà phê học nhóm'],
      verified: true,
      likesUser: false,
      isSecretCrushMutual: false,
      fbHandle: 'fb.com/giahuy.xd.eaut',
      igHandle: '@giahuy.arch',
      photos: [
        {
          id: 'p4_1',
          label: 'Ảnh 1',
          caption: 'Chiều nắng trước sảnh Polyco',
          svgDataUri: makeAvatarSvg({ id: 'p4', bg1: '#dbeafe', bg2: '#e2e8f0', accent: '#1d4ed8', skin: '#e8bc93', hair: '#1c202a', shirt: '#f8fafc', jacket: '#334155', hairStyle: 'sidePart', prop: 'sparkles', badge: 'XD • EAUT HN' })
        },
        {
          id: 'p4_2',
          label: 'Ảnh 2',
          caption: 'Đêm Hà Nội nhìn từ khu Mỹ Đình',
          svgDataUri: makeSceneSvg('cityNight', { title: 'Phố đêm Mỹ Đình', sub: 'Gió mát sau buổi bảo vệ đồ án' })
        },
        {
          id: 'p4_3',
          label: 'Ảnh 3',
          caption: 'Góc máy tính render đồ án tốt nghiệp',
          svgDataUri: makeSceneSvg('studyDesk', { title: 'Đồ án năm cuối', sub: 'Cà phê đá + bản vẽ CAD' })
        }
      ]
    },
    {
      id: 'p5',
      name: 'Khánh Linh',
      age: 20,
      gender: 'Nữ',
      schoolCode: 'CNTP',
      schoolName: 'Khoa Công nghệ Thực phẩm — ĐH Công nghệ Đông Á (EAUT)',
      major: 'Công nghệ Thực phẩm',
      year: 'Năm 2',
      campus: 'Cơ sở Hà Nội (Phan Tây Nhạc)',
      hometown: 'Quảng Ninh',
      height: 165,
      weight: 50,
      intent: 'Mối quan hệ lâu dài',
      bio: 'Mê nấu ăn, học thực hành ở Xưởng Pilot & Nhà máy bia EAUT siêu thú vị. Rảnh hay ngồi cà phê học nhóm hoặc tập guitar nhẹ nhàng.',
      hobbies: ['Nấu ăn', 'Cà phê học nhóm', 'Chơi guitar', 'Nghe nhạc Indie', 'Cầu lông', 'Đọc sách'],
      verified: true,
      likesUser: true,
      isSecretCrushMutual: false,
      fbHandle: 'fb.com/khanhlinh.cntp.eaut',
      igHandle: '@klinh.foodtech',
      photos: [
        {
          id: 'p5_1',
          label: 'Ảnh 1',
          caption: 'Sau buổi thực hành tại Xưởng Pilot',
          svgDataUri: makeAvatarSvg({ id: 'p5', bg1: '#e0f2fe', bg2: '#dcfce7', accent: '#0284c7', skin: '#f6d1b1', hair: '#25212d', shirt: '#ffffff', jacket: '#0ea5e9', hairStyle: 'ponytail', prop: 'labcoat', badge: 'CNTP • EAUT HN' })
        },
        {
          id: 'p5_2',
          label: 'Ảnh 2',
          caption: 'Thí nghiệm vi sinh & lên men',
          svgDataUri: makeSceneSvg('labTech', { title: 'Xưởng Pilot & Lab', sub: 'Thực hành Công nghệ Thực phẩm' })
        },
        {
          id: 'p5_3',
          label: 'Ảnh 3',
          caption: 'Đệm hát ở CLB Guitar EAUT',
          svgDataUri: makeSceneSvg('guitar', { title: 'Acoustic tối thứ 6', sub: 'Sân trường mát rượi' })
        },
        {
          id: 'p5_4',
          label: 'Ảnh 4',
          caption: 'Cold brew buổi sáng trước giờ học',
          svgDataUri: makeSceneSvg('coffee', { title: 'Cà phê trước ca 1', sub: 'Gần cổng Phố Phan Tây Nhạc' })
        }
      ]
    },
    {
      id: 'p6',
      name: 'Nhật Minh',
      age: 21,
      gender: 'Nam',
      schoolCode: 'CNTT',
      schoolName: 'Khoa Công nghệ Thông tin — ĐH Công nghệ Đông Á (EAUT)',
      major: 'Công nghệ Thông tin',
      year: 'Năm 3',
      campus: 'Cơ sở Bắc Ninh (Võ Cường)',
      hometown: 'Bắc Ninh',
      height: 174,
      weight: 64,
      intent: 'Hẹn hò và tìm hiểu',
      bio: 'Hay ngồi Thư viện Đông Á bên Cơ sở Bắc Ninh ôn thi ITPEC và làm sản phẩm UI/UX. Cuối tuần thỉnh thoảng bắt tuyến 203 sang Hà Nội cà phê.',
      hobbies: ['Lập trình & AI', 'Thiết kế & UI/UX', 'Chụp ảnh film', 'Nghe nhạc Indie', 'Cà phê học nhóm', 'Xem phim rạp'],
      verified: true,
      likesUser: true,
      isSecretCrushMutual: true,
      fbHandle: 'fb.com/nhatminh.cntt.eaut',
      igHandle: '@nhatminh.ui',
      photos: [
        {
          id: 'p6_1',
          label: 'Ảnh 1',
          caption: 'Chiều nắng bên Hồ cảnh quan Bắc Ninh',
          svgDataUri: makeAvatarSvg({ id: 'p6', bg1: '#dbeafe', bg2: '#e0f7fa', accent: '#2563eb', skin: '#f1c7a1', hair: '#1e2433', shirt: '#f8fafc', jacket: '#1d5bd6', hairStyle: 'curlyShort', glasses: true, prop: 'sparkles', badge: 'CNTT • EAUT BN' })
        },
        {
          id: 'p6_2',
          label: 'Ảnh 2',
          caption: 'Góc code & thiết kế tại Thư viện Đông Á',
          svgDataUri: makeSceneSvg('studyDesk', { title: 'Thư viện Đông Á', sub: 'Làng Đại học Võ Cường' })
        },
        {
          id: 'p6_3',
          label: 'Ảnh 3',
          caption: 'Hoàng hôn bên Hồ cảnh quan EAUT',
          svgDataUri: makeSceneSvg('sunsetLake', { title: 'Hồ cảnh quan khu 12', sub: 'Đi dạo 5h chiều cực chill' })
        },
        {
          id: 'p6_4',
          label: 'Ảnh 4',
          caption: 'Chụp ảnh film dạo phố Võ Cường',
          svgDataUri: makeSceneSvg('camera', { title: 'Phố Bắc Ninh qua ống kính', sub: 'Lưu lại kỷ niệm năm 3' })
        }
      ]
    },
    {
      id: 'p7',
      name: 'Bảo Ngọc',
      age: 20,
      gender: 'Nữ',
      schoolCode: 'DUOC',
      schoolName: 'Khoa Dược — ĐH Công nghệ Đông Á (EAUT)',
      major: 'Dược học',
      year: 'Năm 2',
      campus: 'Cơ sở Bắc Ninh (Võ Cường)',
      hometown: 'Bắc Giang',
      height: 162,
      weight: 48,
      intent: 'Mối quan hệ lâu dài',
      bio: 'Nữ sinh Khoa Dược thích đọc sách, pha trà hoa quả và đi dạo quanh Hồ cảnh quan Bắc Ninh mỗi chiều tan phòng thí nghiệm.',
      hobbies: ['Đọc sách', 'Cà phê học nhóm', 'Nấu ăn', 'Xem phim rạp', 'Trà sữa & ăn vặt', 'Nghe nhạc Indie'],
      verified: true,
      likesUser: true,
      isSecretCrushMutual: false,
      fbHandle: 'fb.com/baongoc.duoc.eaut',
      igHandle: '@bngoc.pharm',
      photos: [
        {
          id: 'p7_1',
          label: 'Ảnh 1',
          caption: 'Sau ca thực hành Dược lý',
          svgDataUri: makeAvatarSvg({ id: 'p7', bg1: '#ccfbf1', bg2: '#e0f2fe', accent: '#0d9488', skin: '#f6d2b4', hair: '#20222d', shirt: '#ffffff', jacket: '#0ea5e9', hairStyle: 'bun', glasses: true, prop: 'labcoat', badge: 'DUOC • EAUT BN' })
        },
        {
          id: 'p7_2',
          label: 'Ảnh 2',
          caption: 'Trung tâm Thực hành Dược khu 6',
          svgDataUri: makeSceneSvg('labTech', { title: 'Lab Dược EAUT', sub: 'Thực hành bào chế & kiểm nghiệm' })
        },
        {
          id: 'p7_3',
          label: 'Ảnh 3',
          caption: 'Hoàng hôn xanh trong bên bờ hồ',
          svgDataUri: makeSceneSvg('sunsetLake', { title: 'Chiều bên Hồ cảnh quan', sub: 'Khuôn viên 8 ha Võ Cường' })
        },
        {
          id: 'p7_4',
          label: 'Ảnh 4',
          caption: 'Kệ sách yêu thích tại thư viện',
          svgDataUri: makeSceneSvg('bookstore', { title: 'Thư viện Đông Á', sub: 'Mỗi tháng một cuốn sách hay' })
        }
      ]
    },
    {
      id: 'p8',
      name: 'Tuấn Kiệt',
      age: 21,
      gender: 'Nam',
      schoolCode: 'DLKS',
      schoolName: 'Khoa Du lịch – Khách sạn — ĐH Công nghệ Đông Á (EAUT)',
      major: 'Quản trị Khách sạn',
      year: 'Năm 3',
      campus: 'Làng Đại học, TP. Bắc Ninh',
      hometown: 'Thái Nguyên',
      height: 175,
      weight: 67,
      intent: 'Hẹn hò và tìm hiểu',
      bio: 'Team KTX Bắc Ninh năng động, chiều hay đánh cầu lông ở Nhà thi đấu rồi rủ cả hội đi ăn lẩu nướng Võ Cường. Dễ bắt chuyện và luôn lắng nghe.',
      hobbies: ['Cầu lông', 'Trà sữa & ăn vặt', 'Board game', 'Phượt cuối tuần', 'Cà phê học nhóm', 'Bóng chuyền & GYM'],
      verified: true,
      likesUser: false,
      isSecretCrushMutual: false,
      fbHandle: 'fb.com/tuankiet.dlks.eaut',
      igHandle: '@tkiet.eaut',
      photos: [
        {
          id: 'p8_1',
          label: 'Ảnh 1',
          caption: 'Sáng sớm ở Giảng đường B',
          svgDataUri: makeAvatarSvg({ id: 'p8', bg1: '#e0f2fe', bg2: '#dbeafe', accent: '#0891b2', skin: '#ecc098', hair: '#1d2432', shirt: '#ffffff', jacket: '#0369a1', hairStyle: 'shortCurtain', prop: 'headphones', badge: 'DLKS • EAUT BN' })
        },
        {
          id: 'p8_2',
          label: 'Ảnh 2',
          caption: 'Cầu lông ở Nhà thi đấu khu 10',
          svgDataUri: makeSceneSvg('badminton', { title: 'Nhà thi đấu EAUT BN', sub: 'Vận động khỏe mỗi chiều' })
        },
        {
          id: 'p8_3',
          label: 'Ảnh 3',
          caption: 'Ẩm thực đêm khu Võ Cường',
          svgDataUri: makeSceneSvg('streetFood', { title: 'Phố ẩm thực Võ Cường', sub: 'Lẩu nướng sinh viên cực đã' })
        }
      ]
    },
    {
      id: 'p9',
      name: 'Phương Thảo',
      age: 22,
      gender: 'Nữ',
      schoolCode: 'DD',
      schoolName: 'Khoa Điều dưỡng — ĐH Công nghệ Đông Á (EAUT)',
      major: 'Điều dưỡng',
      year: 'Năm 4',
      campus: 'Mỹ Đình, Hà Nội',
      hometown: 'Thanh Hóa',
      height: 166,
      weight: 52,
      intent: 'Mối quan hệ lâu dài',
      bio: 'Sinh viên năm 4 Điều dưỡng dịu dàng, hay học ở khu Đinh Trọng Dật. Thích nấu ăn ngon, đọc sách và tìm người trưởng thành, chân thành.',
      hobbies: ['Đọc sách', 'Nấu ăn', 'Cà phê học nhóm', 'Xem phim rạp', 'Phượt cuối tuần', 'Nghe nhạc Indie'],
      verified: true,
      likesUser: true,
      isSecretCrushMutual: false,
      fbHandle: 'fb.com/phuongthao.dd.eaut',
      igHandle: '@pthao.care',
      photos: [
        {
          id: 'p9_1',
          label: 'Ảnh 1',
          caption: 'Sau buổi thực hành tại Đinh Trọng Dật',
          svgDataUri: makeAvatarSvg({ id: 'p9', bg1: '#e0f7fa', bg2: '#dbeafe', accent: '#14b8a6', skin: '#f5cda8', hair: '#222634', shirt: '#ffffff', jacket: '#0284c7', hairStyle: 'longWave', prop: 'scarf', badge: 'DD • EAUT HN' })
        },
        {
          id: 'p9_2',
          label: 'Ảnh 2',
          caption: 'Ly cà phê sáng trước khi vào viện thực tập',
          svgDataUri: makeSceneSvg('coffee', { title: 'Cà phê sáng Xuân Phương', sub: 'Nạp năng lượng ngày mới' })
        },
        {
          id: 'p9_3',
          label: 'Ảnh 3',
          caption: 'Phố Mỹ Đình lên đèn buổi tối',
          svgDataUri: makeSceneSvg('cityNight', { title: 'Tối cuối tuần Mỹ Đình', sub: 'Thư giãn sau tuần trực bận rộn' })
        },
        {
          id: 'p9_4',
          label: 'Ảnh 4',
          caption: 'Sách tản văn yêu thích',
          svgDataUri: makeSceneSvg('bookstore', { title: 'Góc đọc sách bình yên', sub: 'Cuối tuần chậm lại một chút' })
        }
      ]
    }
  ];

  /* ========================================================================
     4. INITIAL LIKES, SECRET CRUSH POOL (15 EAUT avatars), MATCHES & USER
     ======================================================================== */
  var initialLikesMe = ['p1', 'p3', 'p7', 'p9'];

  var initialSecretCrushPool = [
    { id: 'sc1', name: 'Lan Chi', schoolCode: 'QTKD', avatarSvg: makeAvatarSvg({ id: 'sc1', bg1: '#dbeafe', bg2: '#e0f2fe', accent: '#1d5bd6', hair: '#222634', jacket: '#2563eb', hairStyle: 'bob' }), matched: false, mutualSecret: false, selected: true },
    { id: 'sc2', name: 'Đức Anh', schoolCode: 'DDT', avatarSvg: makeAvatarSvg({ id: 'sc2', bg1: '#e0f2fe', bg2: '#ccfbf1', accent: '#0284c7', hair: '#1e2430', jacket: '#0ea5e9', hairStyle: 'sidePart', glasses: true }), matched: false, mutualSecret: false, selected: true },
    { id: 'sc3', profileId: 'p6', name: 'Nhật Minh', schoolCode: 'CNTT', avatarSvg: profiles[5].photos[0].svgDataUri, matched: false, mutualSecret: true, selected: false },
    { id: 'sc4', profileId: 'p5', name: 'Khánh Linh', schoolCode: 'CNTP', avatarSvg: profiles[4].photos[0].svgDataUri, matched: true, mutualSecret: false, selected: false },
    { id: 'sc5', profileId: 'p8', name: 'Tuấn Kiệt', schoolCode: 'DLKS', avatarSvg: profiles[7].photos[0].svgDataUri, matched: true, mutualSecret: false, selected: false },
    { id: 'sc6', name: 'Hà My', schoolCode: 'NN', avatarSvg: makeAvatarSvg({ id: 'sc6', bg1: '#e0f7fa', bg2: '#dbeafe', accent: '#0284c7', hair: '#2b242c', jacket: '#38bdf8', hairStyle: 'ponytail' }), matched: false, mutualSecret: false, selected: false },
    { id: 'sc7', name: 'Trung Hiếu', schoolCode: 'CNTT', avatarSvg: makeAvatarSvg({ id: 'sc7', bg1: '#dbeafe', bg2: '#e2e8f0', accent: '#1d5bd6', hair: '#1d222c', jacket: '#1e40af', hairStyle: 'shortCurtain' }), matched: false, mutualSecret: false, selected: false },
    { id: 'sc8', name: 'Ngọc Diệp', schoolCode: 'DUOC', avatarSvg: makeAvatarSvg({ id: 'sc8', bg1: '#ccfbf1', bg2: '#dbeafe', accent: '#0d9488', hair: '#232634', jacket: '#14b8a6', hairStyle: 'longWave' }), matched: false, mutualSecret: false, selected: false },
    { id: 'sc9', name: 'Minh Khôi', schoolCode: 'LUAT', avatarSvg: makeAvatarSvg({ id: 'sc9', bg1: '#e2e8f0', bg2: '#dbeafe', accent: '#334155', hair: '#1f232c', jacket: '#334155', hairStyle: 'sidePart' }), matched: false, mutualSecret: false, selected: false },
    { id: 'sc10', name: 'Thanh Trúc', schoolCode: 'DD', avatarSvg: makeAvatarSvg({ id: 'sc10', bg1: '#cffafe', bg2: '#e0f2fe', accent: '#0891b2', hair: '#232430', jacket: '#0891b2', hairStyle: 'bun' }), matched: false, mutualSecret: false, selected: false },
    { id: 'sc11', name: 'Quang Huy', schoolCode: 'CK', avatarSvg: makeAvatarSvg({ id: 'sc11', bg1: '#dbeafe', bg2: '#bfdbfe', accent: '#2563eb', hair: '#1e2029', jacket: '#1d4ed8', hairStyle: 'curlyShort' }), matched: false, mutualSecret: false, selected: false },
    { id: 'sc12', name: 'Yến Nhi', schoolCode: 'DLKS', avatarSvg: makeAvatarSvg({ id: 'sc12', bg1: '#e0f2fe', bg2: '#f0f9ff', accent: '#0ea5e9', hair: '#242634', jacket: '#3b82f6', hairStyle: 'bob', glasses: true }), matched: false, mutualSecret: false, selected: false },
    { id: 'sc13', name: 'Hoàng Phúc', schoolCode: 'CNNL', avatarSvg: makeAvatarSvg({ id: 'sc13', bg1: '#cffafe', bg2: '#dbeafe', accent: '#0284c7', hair: '#1a202c', jacket: '#0369a1', hairStyle: 'shortCurtain' }), matched: false, mutualSecret: false, selected: false },
    { id: 'sc14', name: 'Mai Phương', schoolCode: 'QTKD', avatarSvg: makeAvatarSvg({ id: 'sc14', bg1: '#eff6ff', bg2: '#bae6fd', accent: '#1d5bd6', hair: '#25212d', jacket: '#2563eb', hairStyle: 'longWave' }), matched: false, mutualSecret: false, selected: false },
    { id: 'sc15', name: 'Anh Quân', schoolCode: 'XD', avatarSvg: makeAvatarSvg({ id: 'sc15', bg1: '#dbeafe', bg2: '#dcfce7', accent: '#1d4ed8', hair: '#1f232c', jacket: '#334155', hairStyle: 'sidePart' }), matched: false, mutualSecret: false, selected: false }
  ];

  var initialMatches = [
    {
      id: 'm1',
      profileId: 'p5',
      status: 'active',
      hoursLeft: 0,
      closeness: 44,
      messages: [
        {
          id: 'msg_1',
          from: 'me',
          text: 'Ảnh sau buổi thực hành ở Xưởng Pilot dễ thương quá! Tan ca ở tòa EAUT/Polyco bạn hay ngồi quán nào quanh Phan Tây Nhạc vậy?',
          time: '19:40',
          quotedPhoto: {
            label: 'Ảnh 1',
            svgDataUri: profiles[4].photos[0].svgDataUri
          }
        },
        {
          id: 'msg_2',
          from: 'them',
          text: 'Cảm ơn Hoàng Nam nha 😊 Mình hay ngồi Blue Wave Coffee ngay số 26 Phan Tây Nhạc, không gian xanh trắng mát lắm luôn!',
          time: '19:43'
        },
        {
          id: 'msg_3',
          from: 'them',
          text: 'Chiều thứ 6 này học xong ca ở Tòa EAUT bạn có rảnh ghé qua uống cold brew cùng mình không?',
          time: '19:44'
        }
      ]
    },
    {
      id: 'm2',
      profileId: 'p8',
      status: 'new',
      hoursLeft: 18,
      closeness: 12,
      messages: []
    },
    {
      id: 'm3',
      profileId: 'p4',
      status: 'expired',
      hoursLeft: 0,
      closeness: 0,
      messages: []
    }
  ];

  var currentUser = {
    name: 'Hoàng Nam',
    age: 21,
    gender: 'Nam',
    schoolCode: 'CNTT',
    schoolName: 'Khoa Công nghệ Thông tin — ĐH Công nghệ Đông Á (EAUT)',
    major: 'Công nghệ Thông tin',
    year: 'Năm 3',
    campus: 'Cơ sở Hà Nội (Phan Tây Nhạc)',
    hometown: 'Hải Phòng',
    height: 175,
    weight: 66,
    intent: 'Hẹn hò và tìm hiểu',
    bio: 'Sinh viên CNTT học ở Tòa EAUT, thích cà phê học nhóm quanh Phố Phan Tây Nhạc, chụp ảnh film cuối tuần và giao lưu cầu lông sau giờ học.',
    hobbies: [
      'Lập trình & AI',
      'Cà phê học nhóm',
      'Chụp ảnh film',
      'Nghe nhạc Indie',
      'Cầu lông',
      'Bóng chuyền & GYM'
    ],
    photos: [
      {
        id: 'me_1',
        label: 'Ảnh 1',
        svgDataUri: makeAvatarSvg({ id: 'me1', bg1: '#dbeafe', bg2: '#e0f2fe', accent: '#1d5bd6', skin: '#f0c59e', hair: '#1d222e', shirt: '#ffffff', jacket: '#1e3a8a', hairStyle: 'shortCurtain', prop: 'camera', badge: 'CNTT • EAUT HN' })
      },
      {
        id: 'me_2',
        label: 'Ảnh 2',
        svgDataUri: makeSceneSvg('coffee', { title: 'Cà phê cuối tuần', sub: 'Phố Phan Tây Nhạc' })
      },
      {
        id: 'me_3',
        label: 'Ảnh 3',
        svgDataUri: makeSceneSvg('studyDesk', { title: 'Lab Web & AI', sub: 'Tòa 8 EAUT — Cơ sở Hà Nội' })
      },
      {
        id: 'me_4',
        label: 'Ảnh 4',
        svgDataUri: makeSceneSvg('camera', { title: 'Ảnh film sinh viên', sub: 'Dạo quanh Xuân Phương' })
      },
      {
        id: 'me_5',
        label: 'Ảnh 5',
        svgDataUri: makeSceneSvg('badminton', { title: 'Cầu lông giao lưu', sub: 'Sân thể thao khu 7' })
      },
      {
        id: 'me_6',
        label: 'Ảnh 6',
        svgDataUri: makeSceneSvg('sunsetLake', { title: 'Chuyến sang Bắc Ninh', sub: 'Hồ cảnh quan Võ Cường' })
      }
    ],
    fbHandle: 'fb.com/hoangnam.cntt.eaut',
    igHandle: '@hoangnam.eaut',
    isPro: false
  };

  window.makeAvatarSvg = makeAvatarSvg;
  window.makeSceneSvg = makeSceneSvg;

  window.APP_DATA = {
    brand: {
      name: 'CrushEAUT',
      tagline: 'Cùng trường EAUT, cùng nhịp',
      university: 'Trường Đại học Công nghệ Đông Á (EAUT)',
      emailDomain: '@eaut.edu.vn',
      disclaimer: 'Dự án sinh viên độc lập, không phải kênh chính thức của Trường Đại học Công nghệ Đông Á (EAUT).'
    },
    schoolGroups: schoolGroups,
    campuses: campuses,
    intents: intents,
    hobbies: hobbies,
    icebreakers: icebreakers,
    eautMap: eautMap,
    profiles: profiles,
    dateSpots: dateSpots,
    initialLikesMe: initialLikesMe,
    initialSecretCrushPool: initialSecretCrushPool,
    initialSelectedCrushes: ['sc1', 'sc2'],
    initialMatches: initialMatches,
    currentUser: currentUser,
    helpers: {
      makeAvatarSvg: makeAvatarSvg,
      makeSceneSvg: makeSceneSvg
    }
  };
})();
