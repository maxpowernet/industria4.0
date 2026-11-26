/**
 * Geradores de cenas vetoriais (SVG) em estilo motion graphics
 * Cada peça possui IDs alinhados com window.INDUSTRIA_DATA
 */

window.INDUSTRIA_SCENES = (function () {
  function gearPath(cx, cy, rOuter, rInner, teeth) {
    let d = '';
    const step = (Math.PI * 2) / teeth;
    for (let i = 0; i < teeth; i++) {
      const a0 = i * step;
      const a1 = a0 + step * 0.22;
      const a2 = a0 + step * 0.48;
      const a3 = a0 + step * 0.72;
      const p0 = [cx + Math.cos(a0) * rInner, cy + Math.sin(a0) * rInner];
      const p1 = [cx + Math.cos(a1) * rOuter, cy + Math.sin(a1) * rOuter];
      const p2 = [cx + Math.cos(a2) * rOuter, cy + Math.sin(a2) * rOuter];
      const p3 = [cx + Math.cos(a3) * rInner, cy + Math.sin(a3) * rInner];
      d += (i === 0 ? `M ${p0[0].toFixed(1)} ${p0[1].toFixed(1)}` : ` L ${p0[0].toFixed(1)} ${p0[1].toFixed(1)}`)
        + ` L ${p1[0].toFixed(1)} ${p1[1].toFixed(1)}`
        + ` L ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`
        + ` L ${p3[0].toFixed(1)} ${p3[1].toFixed(1)}`;
    }
    return d + ' Z';
  }

  function buildIntroScene() {
    const gears = [
      { cx: 240, cy: 220, ro: 165, ri: 132, teeth: 14, color: '#F2B84B', cls: 'spin-slow' },
      { cx: 470, cy: 360, ro: 110, ri: 86, teeth: 10, color: '#38BDF8', cls: 'spin-reverse' },
      { cx: 1640, cy: 260, ro: 190, ri: 152, teeth: 16, color: '#22D3EE', cls: 'spin-slow' },
      { cx: 1420, cy: 510, ro: 115, ri: 90, teeth: 12, color: '#A855F7', cls: 'spin-reverse' },
      { cx: 280, cy: 860, ro: 140, ri: 112, teeth: 12, color: '#E07A3F', cls: 'spin-reverse' },
      { cx: 1680, cy: 840, ro: 145, ri: 118, teeth: 14, color: '#34D399', cls: 'spin-slow' }
    ];

    const gearMarkup = gears
      .map(
        (g) => `
      <g class="${g.cls}" opacity="0.32">
        <path d="${gearPath(g.cx, g.cy, g.ro, g.ri, g.teeth)}" fill="none" stroke="${g.color}" stroke-width="5"/>
        <circle cx="${g.cx}" cy="${g.cy}" r="${g.ri * 0.45}" fill="none" stroke="${g.color}" stroke-width="4"/>
      </g>`
      )
      .join('');

    let particles = '';
    for (let i = 0; i < 24; i++) {
      const x = ((i * 173) % 1840) + 40;
      const y = ((i * 97) % 980) + 50;
      const r = 3 + (i % 4) * 2;
      const col = i % 3 === 0 ? '#F2B84B' : i % 3 === 1 ? '#22D3EE' : '#34D399';
      particles += `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}" opacity="0.55">
        <animate attributeName="cy" values="${y};${y - 35};${y}" dur="${3 + (i % 4)}s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.2;0.85;0.2" dur="${2.5 + (i % 3)}s" repeatCount="indefinite"/>
      </circle>`;
    }

    return `
      <svg class="intro-bg-svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
        <g stroke="rgba(255,255,255,0.05)" stroke-width="2">
          <line x1="0" y1="540" x2="1920" y2="540"/>
          <line x1="960" y1="0" x2="960" y2="1080"/>
        </g>
        ${gearMarkup}
        ${particles}
      </svg>
    `;
  }

  function buildMiniFactory(eraId) {
    if (eraId === 'era1') {
      return `<svg viewBox="0 0 320 150" width="100%" height="100%">
        <rect width="320" height="150" fill="#1d2438"/>
        <rect y="122" width="320" height="28" fill="#5c4033"/>
        <rect x="215" y="25" width="22" height="97" fill="#9a442d" stroke="#22130e" stroke-width="2"/>
        <circle cx="228" cy="18" r="8" fill="#cbd5e1" class="smoke-puff"/>
        <circle cx="236" cy="14" r="10" fill="#94a3b8" class="smoke-puff smoke-puff-d1"/>
        <rect x="65" y="58" width="140" height="64" fill="#b84e34" stroke="#22130e" stroke-width="3"/>
        <polygon points="56,58 135,28 214,58" fill="#475569" stroke="#1e293b" stroke-width="3"/>
        <rect x="85" y="72" width="18" height="22" rx="3" fill="#fde68a"/>
        <rect x="115" y="72" width="18" height="22" rx="3" fill="#fde68a"/>
        <rect x="145" y="72" width="18" height="22" rx="3" fill="#fde68a"/>
        <g class="spin-slow">
          <circle cx="255" cy="96" r="22" fill="none" stroke="#f2b84b" stroke-width="5"/>
          <line x1="233" y1="96" x2="277" y2="96" stroke="#f2b84b" stroke-width="3"/>
          <line x1="255" y1="74" x2="255" y2="118" stroke="#f2b84b" stroke-width="3"/>
        </g>
      </svg>`;
    }
    if (eraId === 'era2') {
      return `<svg viewBox="0 0 320 150" width="100%" height="100%">
        <rect width="320" height="150" fill="#13264a"/>
        <rect y="122" width="320" height="28" fill="#334155"/>
        <polygon points="45,60 85,32 85,60 125,32 125,60 165,32 165,60 205,32 205,60" fill="#3b82f6" stroke="#93c5fd" stroke-width="2"/>
        <rect x="45" y="60" width="160" height="62" fill="#1e3a8a" stroke="#60a5fa" stroke-width="3"/>
        <circle cx="90" cy="76" r="8" fill="#fde047" class="lamp-halo"/>
        <circle cx="130" cy="76" r="8" fill="#fde047" class="lamp-halo"/>
        <circle cx="170" cy="76" r="8" fill="#fde047" class="lamp-halo"/>
        <line x1="58" y1="108" x2="195" y2="108" stroke="#fbbf24" stroke-width="5" class="belt-flow"/>
        <rect x="85" y="92" width="30" height="14" rx="4" fill="#111827" stroke="#fbbf24" stroke-width="2"/>
        <path d="M 225 122 L 225 45 L 285 45" fill="none" stroke="#94a3b8" stroke-width="3"/>
        <path d="M 205 60 Q 250 38 285 45" fill="none" stroke="#fde047" stroke-width="3" class="electric-flow"/>
        <text x="255" y="96" font-size="34" text-anchor="middle">⚡</text>
      </svg>`;
    }
    if (eraId === 'era3') {
      return `<svg viewBox="0 0 320 150" width="100%" height="100%">
        <rect width="320" height="150" fill="#0f292e"/>
        <rect y="122" width="320" height="28" fill="#334155"/>
        <rect x="45" y="42" width="230" height="80" rx="8" fill="#1e293b" stroke="#34d399" stroke-width="3"/>
        <rect x="65" y="96" width="130" height="12" rx="4" fill="#64748b"/>
        <line x1="72" y1="102" x2="188" y2="102" stroke="#34d399" stroke-width="4" class="belt-flow"/>
        <rect x="92" y="78" width="22" height="18" rx="3" fill="#fbbf24"/>
        <g class="robot-arm-swing">
          <rect x="198" y="64" width="14" height="45" rx="5" fill="#f97316"/>
          <rect x="160" y="58" width="46" height="12" rx="5" fill="#fb923c"/>
        </g>
        <rect x="226" y="56" width="36" height="28" rx="4" fill="#064e3b" stroke="#34d399" stroke-width="2"/>
        <polyline points="232,74 239,66 245,76 254,62" fill="none" stroke="#34d399" stroke-width="2.5"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 320 150" width="100%" height="100%">
      <rect width="320" height="150" fill="#09132b"/>
      <rect y="122" width="320" height="28" fill="#1e293b"/>
      <path d="M 110 42 Q 125 22 152 28 Q 175 18 195 34 Q 214 38 208 55 L 112 55 Z" fill="#22d3ee" opacity="0.88"/>
      <line x1="100" y1="95" x2="145" y2="55" stroke="#22d3ee" stroke-width="2.5" class="electric-flow"/>
      <line x1="215" y1="95" x2="175" y2="55" stroke="#a855f7" stroke-width="2.5" class="electric-flow"/>
      <rect x="65" y="84" width="60" height="38" rx="6" fill="#172554" stroke="#22d3ee" stroke-width="2.5"/>
      <rect x="188" y="84" width="66" height="38" rx="6" fill="#172554" stroke="#a855f7" stroke-width="2.5"/>
      <circle cx="160" cy="96" r="14" fill="#0ea5e9" stroke="#fff" stroke-width="2"/>
      <text x="160" y="102" font-size="14" text-anchor="middle" fill="#fff" font-weight="bold">IA</text>
    </svg>`;
  }

  /* =========================================================================
     ERA 1.0 — VAPOR E MECANIZAÇÃO (1760–1840)
     ========================================================================= */
  function buildEra1Scene() {
    const svg = `
    <svg class="factory-svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="e1Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#17223b"/>
          <stop offset="52%" stop-color="#5a3d46"/>
          <stop offset="100%" stop-color="#d97b43"/>
        </linearGradient>
        <pattern id="e1Bricks" width="44" height="22" patternUnits="userSpaceOnUse">
          <rect width="44" height="22" fill="#8c3b2b"/>
          <path d="M0 11 H44 M22 0 V11 M0 11 V22 M44 11 V22" stroke="#592218" stroke-width="2"/>
        </pattern>
        <radialGradient id="e1SunGlow">
          <stop offset="0%" stop-color="#fde68a" stop-opacity="0.95"/>
          <stop offset="65%" stop-color="#f59e0b" stop-opacity="0.35"/>
          <stop offset="100%" stop-color="#f59e0b" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="e1WallShade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#000" stop-opacity="0.42"/><stop offset="0.16" stop-color="#000" stop-opacity="0"/>
          <stop offset="0.82" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.5"/>
        </linearGradient>
        <linearGradient id="e1WallFloor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#ffd9a0" stop-opacity="0.12"/><stop offset="1" stop-color="#000" stop-opacity="0.32"/>
        </linearGradient>
        <linearGradient id="e1Roof" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#6b7b92"/><stop offset="1" stop-color="#2f3b4f"/>
        </linearGradient>
        <linearGradient id="e1ChimShade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#000" stop-opacity="0.35"/><stop offset="0.3" stop-color="#fff" stop-opacity="0.08"/>
          <stop offset="1" stop-color="#000" stop-opacity="0.55"/>
        </linearGradient>
        <linearGradient id="e1Metal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#8393ab"/><stop offset="0.45" stop-color="#4b5a70"/><stop offset="1" stop-color="#1f2a3c"/>
        </linearGradient>
        <linearGradient id="e1Inner" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#4a3328"/><stop offset="1" stop-color="#241812"/>
        </linearGradient>
        <linearGradient id="e1Beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#fde68a" stop-opacity="0.38"/><stop offset="1" stop-color="#fde68a" stop-opacity="0"/>
        </linearGradient>
        <radialGradient id="e1FireGlow">
          <stop offset="0" stop-color="#fb923c" stop-opacity="0.75"/><stop offset="1" stop-color="#fb923c" stop-opacity="0"/>
        </radialGradient>
        <pattern id="e1Sleepers" width="44" height="16" patternUnits="userSpaceOnUse">
          <rect x="8" width="28" height="16" rx="2" fill="#3a2819"/>
        </pattern>
      </defs>

      <!-- Estrelas do início da noite (ficam por cima do céu, atrás de tudo) -->

      <!-- Cenário Base -->
      <rect width="1920" height="1080" fill="url(#e1Sky)"/>
      <g fill="#fef3c7" class="star-twinkle">
        <circle cx="180" cy="90" r="2.5"/><circle cx="520" cy="60" r="2"/><circle cx="900" cy="110" r="2.5"/>
        <circle cx="1380" cy="70" r="2"/><circle cx="1700" cy="130" r="2.5"/><circle cx="1010" cy="40" r="2"/>
      </g>
      <circle cx="340" cy="490" r="180" fill="url(#e1SunGlow)"/>
      <g class="sun-rays" stroke="#fde68a" stroke-width="10" stroke-linecap="round" opacity="0.2"><line x1="435" y1="490" x2="600" y2="490"/><line x1="425" y1="531" x2="574" y2="602"/><line x1="399" y1="564" x2="502" y2="693"/><line x1="361" y1="582" x2="397" y2="743"/><line x1="318" y1="582" x2="282" y2="743"/><line x1="280" y1="564" x2="177" y2="693"/><line x1="254" y1="531" x2="105" y2="602"/><line x1="245" y1="490" x2="80" y2="490"/><line x1="254" y1="448" x2="105" y2="377"/><line x1="280" y1="415" x2="177" y2="286"/><line x1="318" y1="397" x2="282" y2="236"/><line x1="361" y1="397" x2="397" y2="236"/><line x1="399" y1="415" x2="502" y2="286"/><line x1="425" y1="448" x2="574" y2="377"/></g>
      <circle cx="340" cy="490" r="68" fill="#fcd34d" class="sun-pulse"/>

      <!-- Nuvens em movimento contínuo -->
      <g class="cloud-drift" opacity="0.45">
        <path d="M 100 180 Q 130 140 180 155 Q 225 130 265 162 Q 305 165 295 198 L 95 198 Z" fill="#fed7aa"/>
      </g>
      <g class="cloud-drift-slow" opacity="0.35">
        <path d="M 420 250 Q 460 205 520 220 Q 570 195 620 230 Q 665 235 655 268 L 415 268 Z" fill="#fdba74"/>
      </g>

      <!-- Pássaros -->
      <g class="bird-fly" fill="none" stroke="#2a1f24" stroke-width="3.5" stroke-linecap="round">
        <g class="bird-flap"><path d="M0 0 q10 -12 20 0 q10 -12 20 0"/></g>
        <g transform="translate(58 -22)"><g class="bird-flap bird-flap-d1"><path d="M0 0 q8 -10 16 0 q8 -10 16 0"/></g></g>
        <g transform="translate(96 10)"><g class="bird-flap bird-flap-d2"><path d="M0 0 q8 -10 16 0 q8 -10 16 0"/></g></g>
      </g>

      <!-- Colinas ao fundo -->
      <path d="M 0 740 Q 260 560 580 680 Q 940 540 1320 690 Q 1650 580 1920 670 L 1920 840 L 0 840 Z" fill="#3a2c2b"/>
      <g fill="#2b2230" opacity="0.7">
        <rect x="1470" y="650" width="96" height="90"/><polygon points="1470,650 1518,620 1566,650"/><rect x="1546" y="585" width="15" height="70"/>
        <rect x="1700" y="672" width="70" height="70"/><polygon points="1700,672 1735,648 1770,672"/><rect x="1752" y="620" width="13" height="56"/>
        <rect x="60" y="700" width="70" height="50"/><polygon points="60,700 95,676 130,700"/>
        <rect x="150" y="712" width="54" height="40"/><polygon points="150,712 177,692 204,712"/>
      </g>
      <g fill="#8a7a86">
        <circle cx="1553" cy="580" r="9" class="smoke-puff-sm"/><circle cx="1553" cy="580" r="8" class="smoke-puff-sm smoke-puff-d2"/>
        <circle cx="1758" cy="615" r="8" class="smoke-puff-sm smoke-puff-d1"/>
      </g>
      <path d="M 0 780 Q 380 650 760 755 Q 1180 640 1580 760 Q 1780 700 1920 750 L 1920 840 L 0 840 Z" fill="#4f3b31"/>

      <!-- Chão de terra + faixa de grama + trilho -->
      <rect y="820" width="1920" height="260" fill="#4b3526"/>
      <rect y="810" width="1920" height="22" fill="#4d7c3f"/>
      <rect y="850" width="1920" height="16" fill="url(#e1Sleepers)"/>
      <line x1="0" y1="846" x2="1920" y2="846" stroke="#9a948e" stroke-width="6"/>
      <line x1="0" y1="860" x2="1920" y2="860" stroke="#57534e" stroke-width="5"/>
      <g fill="#5f9a4b"><path d="M30 812 l-4 -15 l6 9 l2 -13 l4 13 l6 -9 l-4 15z"/><path d="M116 812 l-4 -15 l6 9 l2 -13 l4 13 l6 -9 l-4 15z"/><path d="M202 812 l-4 -15 l6 9 l2 -13 l4 13 l6 -9 l-4 15z"/><path d="M288 812 l-4 -15 l6 9 l2 -13 l4 13 l6 -9 l-4 15z"/><path d="M374 812 l-4 -15 l6 9 l2 -13 l4 13 l6 -9 l-4 15z"/><path d="M460 812 l-4 -15 l6 9 l2 -13 l4 13 l6 -9 l-4 15z"/><path d="M546 812 l-4 -15 l6 9 l2 -13 l4 13 l6 -9 l-4 15z"/><path d="M632 812 l-4 -15 l6 9 l2 -13 l4 13 l6 -9 l-4 15z"/><path d="M718 812 l-4 -15 l6 9 l2 -13 l4 13 l6 -9 l-4 15z"/><path d="M804 812 l-4 -15 l6 9 l2 -13 l4 13 l6 -9 l-4 15z"/><path d="M890 812 l-4 -15 l6 9 l2 -13 l4 13 l6 -9 l-4 15z"/><path d="M976 812 l-4 -15 l6 9 l2 -13 l4 13 l6 -9 l-4 15z"/><path d="M1062 812 l-4 -15 l6 9 l2 -13 l4 13 l6 -9 l-4 15z"/><path d="M1148 812 l-4 -15 l6 9 l2 -13 l4 13 l6 -9 l-4 15z"/><path d="M1234 812 l-4 -15 l6 9 l2 -13 l4 13 l6 -9 l-4 15z"/><path d="M1320 812 l-4 -15 l6 9 l2 -13 l4 13 l6 -9 l-4 15z"/><path d="M1406 812 l-4 -15 l6 9 l2 -13 l4 13 l6 -9 l-4 15z"/><path d="M1492 812 l-4 -15 l6 9 l2 -13 l4 13 l6 -9 l-4 15z"/><path d="M1578 812 l-4 -15 l6 9 l2 -13 l4 13 l6 -9 l-4 15z"/><path d="M1664 812 l-4 -15 l6 9 l2 -13 l4 13 l6 -9 l-4 15z"/><path d="M1750 812 l-4 -15 l6 9 l2 -13 l4 13 l6 -9 l-4 15z"/><path d="M1836 812 l-4 -15 l6 9 l2 -13 l4 13 l6 -9 l-4 15z"/></g>
      <g fill="#35261a" opacity="0.7"><circle cx="210" cy="930" r="9"/><circle cx="640" cy="960" r="12"/><circle cx="1110" cy="935" r="8"/><circle cx="1500" cy="975" r="11"/><circle cx="1790" cy="940" r="9"/></g>

      <!-- PASSO 5: LOCOMOTIVA A VAPOR NO TRILHO AO FUNDO -->
      <g id="e1-train" class="step-piece slide-left clickable-machine" data-popup="e1-lbl-train">
        <g class="train-drive"><g class="train-bob">
          <!-- Vagões de carvão e algodão -->
          <rect x="40" y="772" width="130" height="58" rx="6" fill="#57392a" stroke="#1c1917" stroke-width="4"/>
          <polygon points="48,772 80,748 135,748 162,772" fill="#1e293b"/>
          <circle cx="72" cy="836" r="14" fill="#334155" stroke="#0f172a" stroke-width="4"/>
          <circle cx="138" cy="836" r="14" fill="#334155" stroke="#0f172a" stroke-width="4"/>
          <line x1="170" y1="812" x2="195" y2="812" stroke="#1c1917" stroke-width="6"/>

          <!-- Locomotiva -->
          <rect x="195" y="756" width="175" height="72" rx="10" fill="#1e293b" stroke="#0f172a" stroke-width="4"/>
          <rect x="195" y="718" width="66" height="44" rx="6" fill="#7c2d12" stroke="#0f172a" stroke-width="4"/>
          <rect x="208" y="728" width="26" height="22" rx="3" fill="#fde68a"/>
          <rect x="330" y="712" width="24" height="44" fill="#334155" stroke="#0f172a" stroke-width="3"/>
          <polygon points="370,792 396,828 370,828" fill="#b45309" stroke="#0f172a" stroke-width="3"/>
          <!-- Fumaça da locomotiva -->
          <circle cx="338" cy="698" r="12" fill="#cbd5e1" class="smoke-puff"/>
          <circle cx="326" cy="686" r="15" fill="#94a3b8" class="smoke-puff smoke-puff-d1"/>
          <circle cx="334" cy="692" r="13" fill="#e2e8f0" class="smoke-puff smoke-puff-d2"/>
          <circle cx="322" cy="684" r="16" fill="#94a3b8" class="smoke-puff smoke-puff-d3"/>
          <circle cx="378" cy="778" r="7" fill="#fef3c7" class="lamp-halo"/>
          <rect x="195" y="750" width="175" height="8" fill="#ffffff" opacity="0.12"/>
          <!-- Rodas girando -->
          <g class="spin-fast">
            <circle cx="235" cy="834" r="20" fill="#b45309" stroke="#0f172a" stroke-width="4"/>
            <line x1="215" y1="834" x2="255" y2="834" stroke="#0f172a" stroke-width="3"/>
          </g>
          <g class="spin-fast">
            <circle cx="295" cy="834" r="20" fill="#b45309" stroke="#0f172a" stroke-width="4"/>
            <line x1="275" y1="834" x2="315" y2="834" stroke="#0f172a" stroke-width="3"/>
          </g>
          <g class="spin-fast">
            <circle cx="348" cy="838" r="15" fill="#94a3b8" stroke="#0f172a" stroke-width="4"/>
            <line x1="333" y1="838" x2="363" y2="838" stroke="#0f172a" stroke-width="3"/>
          </g>
        </g></g>
      </g>

      <!-- PASSO 2: CHAMINÉ ALTA + FUMAÇA -->
      <g id="e1-chimney" class="step-piece rise clickable-machine" data-popup="e1-lbl-chimney">
        <polygon points="1180,820 1205,195 1275,195 1300,820" fill="url(#e1Bricks)" stroke="#2c120d" stroke-width="5"/>
        <polygon points="1180,820 1205,195 1275,195 1300,820" fill="url(#e1ChimShade)"/>
        <polygon points="1205,195 1275,195 1272,236 1208,236" fill="#1a0f0c" opacity="0.55"/>
        <rect x="1196" y="180" width="88" height="24" rx="4" fill="#475569" stroke="#1e293b" stroke-width="4"/>
        <rect x="1192" y="340" width="96" height="12" fill="#334155"/>
        <rect x="1186" y="540" width="108" height="12" fill="#334155"/>
      </g>
      <g id="e1-smoke" class="step-piece pop">
        <circle cx="1240" cy="168" r="22" fill="#e2e8f0" class="smoke-puff smoke-puff-d4"/>
        <circle cx="1252" cy="165" r="26" fill="#94a3b8" class="smoke-puff smoke-puff-d5"/>
        <circle cx="1245" cy="155" r="28" fill="#cbd5e1" class="smoke-puff"/>
        <circle cx="1265" cy="145" r="36" fill="#94a3b8" class="smoke-puff smoke-puff-d1"/>
        <circle cx="1285" cy="140" r="42" fill="#cbd5e1" class="smoke-puff smoke-puff-d2"/>
        <circle cx="1255" cy="150" r="32" fill="#64748b" class="smoke-puff smoke-puff-d3"/>
      </g>

      <!-- PASSO 1: GALPÃO DA FÁBRICA (INTERIOR + PAREDE CUTAWAY + TELHADO) -->
      <g id="e1-factory-shell" class="step-piece rise">
        <!-- Fundo interno iluminado (revelado no cutaway) -->
        <ellipse cx="720" cy="826" rx="520" ry="16" fill="#000" opacity="0.3"/>
        <rect x="290" y="370" width="860" height="450" fill="url(#e1Inner)" stroke="#1c110d" stroke-width="6"/>
        <g class="light-beams">
          <polygon points="350,372 440,372 560,820 330,820" fill="url(#e1Beam)"/>
          <polygon points="640,372 730,372 860,820 600,820" fill="url(#e1Beam)"/>
          <polygon points="930,372 1020,372 1130,820 900,820" fill="url(#e1Beam)"/>
        </g>
        <g fill="#fde68a">
          <circle cx="430" cy="520" r="3" class="dust dust-d1"/><circle cx="560" cy="600" r="2.5" class="dust dust-d2"/>
          <circle cx="700" cy="500" r="3" class="dust dust-d3"/><circle cx="820" cy="580" r="2.5" class="dust dust-d1"/>
          <circle cx="980" cy="520" r="3" class="dust dust-d2"/><circle cx="1070" cy="610" r="2.5" class="dust dust-d3"/>
        </g>
        <!-- Vigas de madeira internas -->
        <rect x="300" y="585" width="840" height="16" fill="#5c3a21"/>
        <rect x="570" y="375" width="18" height="445" fill="#4a2e1a"/>
        <rect x="860" y="375" width="18" height="445" fill="#4a2e1a"/>
        <!-- Luminárias internas quentes -->
        <ellipse cx="440" cy="480" rx="130" ry="90" fill="#fbbf24" opacity="0.16"/>
        <ellipse cx="720" cy="480" rx="130" ry="90" fill="#fbbf24" opacity="0.16"/>
        <ellipse cx="1000" cy="480" rx="130" ry="90" fill="#fbbf24" opacity="0.16"/>

        <!-- PASSO 4: EIXO DE TRANSMISSÃO, CORREIAS E 3 TEARES MECÂNICOS -->
        <g id="e1-interior-machines" class="step-piece pop">
          <!-- Eixo principal no teto -->
          <g class="clickable-machine" data-popup="e1-lbl-shaft">
            <rect x="315" y="408" width="990" height="14" rx="5" fill="#94a3b8" stroke="#1e293b" stroke-width="3"/>
            <!-- Polias no eixo -->
            <g class="spin-med"><circle cx="435" cy="415" r="24" fill="#475569" stroke="#f2b84b" stroke-width="4"/><line x1="411" y1="415" x2="459" y2="415" stroke="#e2e8f0" stroke-width="3"/></g>
            <g class="spin-med"><circle cx="715" cy="415" r="24" fill="#475569" stroke="#f2b84b" stroke-width="4"/><line x1="691" y1="415" x2="739" y2="415" stroke="#e2e8f0" stroke-width="3"/></g>
            <g class="spin-med"><circle cx="995" cy="415" r="24" fill="#475569" stroke="#f2b84b" stroke-width="4"/><line x1="971" y1="415" x2="1019" y2="415" stroke="#e2e8f0" stroke-width="3"/></g>
            <!-- Correia ligando ao volante da máquina a vapor -->
            <line x1="1290" y1="415" x2="1615" y2="685" stroke="#d97706" stroke-width="7" class="belt-flow"/>
            <line x1="1290" y1="425" x2="1605" y2="705" stroke="#92400e" stroke-width="5" class="belt-flow"/>
          </g>

          <!-- Correias descendo para os 3 teares -->
          <line x1="426" y1="425" x2="426" y2="660" stroke="#d97706" stroke-width="6" class="belt-flow"/>
          <line x1="444" y1="425" x2="444" y2="660" stroke="#92400e" stroke-width="5" class="belt-flow"/>
          <line x1="706" y1="425" x2="706" y2="660" stroke="#d97706" stroke-width="6" class="belt-flow"/>
          <line x1="724" y1="425" x2="724" y2="660" stroke="#92400e" stroke-width="5" class="belt-flow"/>
          <line x1="986" y1="425" x2="986" y2="660" stroke="#d97706" stroke-width="6" class="belt-flow"/>
          <line x1="1004" y1="425" x2="1004" y2="660" stroke="#92400e" stroke-width="5" class="belt-flow"/>

          <!-- 3 Teares Mecânicos -->
          <g class="clickable-machine" data-popup="e1-lbl-looms">
            <!-- Tear 1 -->
            <g transform="translate(345, 635)">
              <rect width="175" height="175" rx="8" fill="#78350f" stroke="#1c1917" stroke-width="4"/>
              <rect x="20" y="20" width="135" height="75" fill="#fef3c7" opacity="0.25"/>
              <line x1="35" y1="22" x2="35" y2="95" stroke="#fef3c7" stroke-width="3"/>
              <line x1="60" y1="22" x2="60" y2="95" stroke="#fef3c7" stroke-width="3"/>
              <line x1="85" y1="22" x2="85" y2="95" stroke="#fef3c7" stroke-width="3"/>
              <line x1="110" y1="22" x2="110" y2="95" stroke="#fef3c7" stroke-width="3"/>
              <line x1="135" y1="22" x2="135" y2="95" stroke="#fef3c7" stroke-width="3"/>
              <rect x="72" y="55" width="32" height="14" rx="7" fill="#f2b84b" stroke="#0f172a" stroke-width="2" class="shuttle-move"/>
              <rect x="22" y="108" width="130" height="32" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="3"/>
              <g class="spin-fast"><circle cx="152" cy="62" r="11" fill="#fef3c7" stroke="#0f172a" stroke-width="3"/><line x1="143" y1="62" x2="161" y2="62" stroke="#b45309" stroke-width="3"/></g>
            </g>
            <!-- Tear 2 -->
            <g transform="translate(625, 635)">
              <rect width="175" height="175" rx="8" fill="#78350f" stroke="#1c1917" stroke-width="4"/>
              <rect x="20" y="20" width="135" height="75" fill="#fef3c7" opacity="0.25"/>
              <line x1="35" y1="22" x2="35" y2="95" stroke="#fef3c7" stroke-width="3"/>
              <line x1="65" y1="22" x2="65" y2="95" stroke="#fef3c7" stroke-width="3"/>
              <line x1="95" y1="22" x2="95" y2="95" stroke="#fef3c7" stroke-width="3"/>
              <line x1="125" y1="22" x2="125" y2="95" stroke="#fef3c7" stroke-width="3"/>
              <rect x="72" y="55" width="32" height="14" rx="7" fill="#f2b84b" stroke="#0f172a" stroke-width="2" class="shuttle-move-d1"/>
              <rect x="22" y="108" width="130" height="32" rx="10" fill="#fef3c7" stroke="#94a3b8" stroke-width="3"/>
              <g class="spin-fast"><circle cx="152" cy="62" r="11" fill="#fef3c7" stroke="#0f172a" stroke-width="3"/><line x1="143" y1="62" x2="161" y2="62" stroke="#b45309" stroke-width="3"/></g>
            </g>
            <!-- Tear 3 -->
            <g transform="translate(905, 635)">
              <rect width="175" height="175" rx="8" fill="#78350f" stroke="#1c1917" stroke-width="4"/>
              <rect x="20" y="20" width="135" height="75" fill="#fef3c7" opacity="0.25"/>
              <line x1="40" y1="22" x2="40" y2="95" stroke="#fef3c7" stroke-width="3"/>
              <line x1="75" y1="22" x2="75" y2="95" stroke="#fef3c7" stroke-width="3"/>
              <line x1="110" y1="22" x2="110" y2="95" stroke="#fef3c7" stroke-width="3"/>
              <line x1="140" y1="22" x2="140" y2="95" stroke="#fef3c7" stroke-width="3"/>
              <rect x="72" y="55" width="32" height="14" rx="7" fill="#f2b84b" stroke="#0f172a" stroke-width="2" class="shuttle-move"/>
              <rect x="22" y="108" width="130" height="32" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="3"/>
              <g class="spin-fast"><circle cx="152" cy="62" r="11" fill="#fef3c7" stroke="#0f172a" stroke-width="3"/><line x1="143" y1="62" x2="161" y2="62" stroke="#b45309" stroke-width="3"/></g>
            </g>
          </g>
        </g>

        <!-- Parede frontal de tijolos (fica transparente no passo 4!) -->
        <g id="e1-front-wall" class="cutaway-wall clickable-machine" data-popup="e1-lbl-factory">
          <rect x="290" y="370" width="860" height="450" fill="url(#e1Bricks)" stroke="#2c120d" stroke-width="6"/>
          <rect x="290" y="370" width="860" height="450" fill="url(#e1WallShade)"/>
          <rect x="290" y="370" width="860" height="450" fill="url(#e1WallFloor)"/>
          <rect x="280" y="366" width="880" height="22" fill="#7b4a3b" stroke="#2c120d" stroke-width="4"/>
          <rect x="284" y="786" width="872" height="36" fill="#6b5b53" stroke="#2c120d" stroke-width="4"/>
          <rect x="280" y="560" width="880" height="12" fill="#7b4a3b" opacity="0.9"/>
          <g stroke="#2c120d" stroke-width="4"><g class="win-glow "><rect x="355" y="425" width="90" height="110" rx="45 45 4 4" fill="#fde68a"/><path d="M400 425 V535 M355 485 H445" fill="none"/></g><g class="win-glow win-glow-d1"><rect x="520" y="425" width="90" height="110" rx="45 45 4 4" fill="#fde68a"/><path d="M565 425 V535 M520 485 H610" fill="none"/></g><g class="win-glow win-glow-d2"><rect x="685" y="425" width="90" height="110" rx="45 45 4 4" fill="#fde68a"/><path d="M730 425 V535 M685 485 H775" fill="none"/></g><g class="win-glow win-glow-d1"><rect x="850" y="425" width="90" height="110" rx="45 45 4 4" fill="#fde68a"/><path d="M895 425 V535 M850 485 H940" fill="none"/></g><g class="win-glow "><rect x="1010" y="425" width="90" height="110" rx="45 45 4 4" fill="#fde68a"/><path d="M1055 425 V535 M1010 485 H1100" fill="none"/></g><g class="win-glow win-glow-d2"><rect x="355" y="610" width="90" height="110" rx="45 45 4 4" fill="#fbbf24"/><path d="M400 610 V720 M355 670 H445" fill="none"/></g><g class="win-glow "><rect x="520" y="610" width="90" height="110" rx="45 45 4 4" fill="#fbbf24"/><path d="M565 610 V720 M520 670 H610" fill="none"/></g><g class="win-glow win-glow-d1"><rect x="850" y="610" width="90" height="110" rx="45 45 4 4" fill="#fbbf24"/><path d="M895 610 V720 M850 670 H940" fill="none"/></g><g class="win-glow win-glow-d2"><rect x="1010" y="610" width="90" height="110" rx="45 45 4 4" fill="#fbbf24"/><path d="M1055 610 V720 M1010 670 H1100" fill="none"/></g></g>
          <g fill="#8b7d74" stroke="#2c120d" stroke-width="3"><rect x="348" y="534" width="104" height="9"/><rect x="513" y="534" width="104" height="9"/><rect x="678" y="534" width="104" height="9"/><rect x="843" y="534" width="104" height="9"/><rect x="1003" y="534" width="104" height="9"/><rect x="348" y="719" width="104" height="9"/><rect x="513" y="719" width="104" height="9"/><rect x="843" y="719" width="104" height="9"/><rect x="1003" y="719" width="104" height="9"/></g>
          <rect x="675" y="635" width="110" height="185" rx="55 55 0 0" fill="#5c3317" stroke="#2c120d" stroke-width="5"/>
          <path d="M690 700 H770 M690 760 H770" stroke="#3b200d" stroke-width="3" fill="none"/>
          <line x1="730" y1="635" x2="730" y2="820" stroke="#2c120d" stroke-width="4"/>
          <circle cx="716" cy="735" r="5" fill="#f2b84b"/><circle cx="744" cy="735" r="5" fill="#f2b84b"/>
        </g>
      </g>

      <!-- Telhado cinza-ardósia desce do alto -->
      <g id="e1-roof" class="step-piece drop clickable-machine" data-popup="e1-lbl-factory">
        <polygon points="250,375 720,220 1190,375" fill="url(#e1Roof)" stroke="#1e293b" stroke-width="6"/>
        <polygon points="315,365 720,242 1125,365" fill="#334155" opacity="0.8"/>
        <g stroke="#1e293b" stroke-width="3" opacity="0.5"><line x1="328" y1="349" x2="1111" y2="349"/><line x1="407" y1="323" x2="1032" y2="323"/><line x1="486" y1="297" x2="953" y2="297"/><line x1="565" y1="271" x2="874" y2="271"/><line x1="644" y1="245" x2="795" y2="245"/></g>
        <polygon points="250,375 720,220 740,226 280,375" fill="#fff" opacity="0.07"/>
        <rect x="300" y="372" width="840" height="10" fill="#111827" opacity="0.35"/>
        <rect x="650" y="280" width="140" height="44" rx="8" fill="#1e293b" stroke="#f2b84b" stroke-width="3"/>
        <text x="720" y="309" font-size="18" font-weight="900" text-anchor="middle" fill="#f2b84b">TEXTIL · 1785</text>
      </g>

      <!-- PASSO 3: MÁQUINA A VAPOR À DIREITA -->
      <g id="e1-steam-engine" class="step-piece slide-right clickable-machine" data-popup="e1-lbl-steam">
        <!-- Base de pedra/ferro -->
        <rect x="1310" y="768" width="420" height="52" rx="8" fill="#334155" stroke="#0f172a" stroke-width="5"/>
        <!-- Caldeira horizontal rebitada -->
        <rect x="1335" y="615" width="215" height="155" rx="42" fill="url(#e1Metal)" stroke="#0f172a" stroke-width="5"/>
        <g fill="#cbd5e1" opacity="0.7"><circle cx="1385" cy="632" r="3.5"/><circle cx="1385" cy="754" r="3.5"/><circle cx="1495" cy="632" r="3.5"/><circle cx="1495" cy="754" r="3.5"/><circle cx="1440" cy="632" r="3.5"/><circle cx="1440" cy="754" r="3.5"/></g>
        <circle cx="1440" cy="598" r="20" fill="#f8fafc" stroke="#0f172a" stroke-width="4"/>
        <g class="gauge-needle"><line x1="1440" y1="598" x2="1440" y2="582" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/></g>
        <circle cx="1440" cy="598" r="3" fill="#0f172a"/>
        <line x1="1385" y1="615" x2="1385" y2="770" stroke="#1e293b" stroke-width="4"/>
        <line x1="1495" y1="615" x2="1495" y2="770" stroke="#1e293b" stroke-width="4"/>
        <!-- Fornalha com fogo pulsando -->
        <rect x="1352" y="690" width="66" height="65" rx="10" fill="#1c1917" stroke="#0f172a" stroke-width="4"/>
        <ellipse cx="1385" cy="735" rx="95" ry="70" fill="url(#e1FireGlow)" class="fire-glow"/>
        <path d="M 1364 750 Q 1372 705 1385 732 Q 1396 696 1408 750 Z" fill="#f97316" class="fire-flicker"/>
        <path d="M 1372 750 Q 1385 718 1398 750 Z" fill="#fde047" class="fire-flicker"/>

        <g fill="#fbbf24"><circle cx="1385" cy="700" r="3" class="spark"/><circle cx="1392" cy="700" r="2.5" class="spark spark-d1"/><circle cx="1378" cy="700" r="2.5" class="spark spark-d2"/></g>
        <g fill="#f1f5f9"><circle cx="1450" cy="552" r="7" class="steam-vent"/><circle cx="1450" cy="552" r="6" class="steam-vent steam-vent-d1"/><circle cx="1450" cy="552" r="7" class="steam-vent steam-vent-d2"/></g>
        <!-- Tubo de vapor + cilindro + pistão em movimento -->
        <path d="M 1450 615 L 1450 560 L 1565 560 L 1565 620" fill="none" stroke="#94a3b8" stroke-width="14" stroke-linejoin="round"/>
        <rect x="1520" y="620" width="110" height="58" rx="8" fill="#64748b" stroke="#0f172a" stroke-width="4"/>
        <g class="piston-move">
          <rect x="1555" y="635" width="95" height="24" rx="4" fill="#e2e8f0" stroke="#0f172a" stroke-width="3"/>
          <circle cx="1648" cy="647" r="10" fill="#f2b84b" stroke="#0f172a" stroke-width="3"/>
        </g>

        <!-- Grande volante de ferro girando (uma volta = um vai-e-vem do pistão) -->
        <g class="spin-fast">
          <circle cx="1655" cy="705" r="98" fill="none" stroke="#0f172a" stroke-width="4"/>
          <circle cx="1655" cy="705" r="88" fill="none" stroke="#1e293b" stroke-width="20"/>
          <circle cx="1655" cy="705" r="88" fill="none" stroke="#f2b84b" stroke-width="5"/>
          <line x1="1567" y1="705" x2="1743" y2="705" stroke="#94a3b8" stroke-width="8"/>
          <line x1="1655" y1="617" x2="1655" y2="793" stroke="#94a3b8" stroke-width="8"/>
          <line x1="1593" y1="643" x2="1717" y2="767" stroke="#94a3b8" stroke-width="7"/>
          <line x1="1717" y1="643" x2="1593" y2="767" stroke="#94a3b8" stroke-width="7"/>
          <circle cx="1715" cy="705" r="8" fill="#e2e8f0" stroke="#0f172a" stroke-width="3"/>
          <circle cx="1655" cy="705" r="20" fill="#f2b84b" stroke="#0f172a" stroke-width="4"/>
        </g>
      </g>

      <!-- PASSO 5: PILHA DE CARVÃO + MULTIDÃO DE OPERÁRIOS ANIMADOS -->
      <g id="e1-coal" class="step-piece pop">
        <path d="M 1225 820 Q 1270 755 1320 778 Q 1355 758 1390 820 Z" fill="#1e293b" stroke="#020617" stroke-width="4"/>
        <circle cx="1270" cy="805" r="10" fill="#334155"/>
        <circle cx="1310" cy="792" r="12" fill="#0f172a"/>
        <circle cx="1340" cy="808" r="9" fill="#334155"/>
      </g>

      <g id="e1-workers" class="step-piece pop clickable-machine" data-popup="e1-lbl-workers">
        <!-- Operário 1 (Tear 1) -->
        <g transform="translate(525, 720)"><g class="worker-bob">
          <circle cx="20" cy="14" r="13" fill="#fed7aa" stroke="#1c1917" stroke-width="3"/>
          <path d="M 8 10 Q 20 0 34 10 Z" fill="#334155"/>
          <rect x="8" y="28" width="24" height="44" rx="7" fill="#3b82f6" stroke="#1c1917" stroke-width="3"/>
          <rect x="2" y="34" width="12" height="28" rx="5" fill="#93c5fd" class="worker-arm"/>
          <rect x="10" y="72" width="9" height="26" fill="#1e293b"/>
          <rect x="22" y="72" width="9" height="26" fill="#1e293b"/>
        </g></g>
        <!-- Operário 2 (Tear 2) -->
        <g transform="translate(805, 720)"><g class="worker-bob worker-bob-d1">
          <circle cx="20" cy="14" r="13" fill="#fdba74" stroke="#1c1917" stroke-width="3"/>
          <path d="M 8 10 Q 20 0 34 10 Z" fill="#1e293b"/>
          <rect x="8" y="28" width="24" height="44" rx="7" fill="#b45309" stroke="#1c1917" stroke-width="3"/>
          <rect x="2" y="34" width="12" height="28" rx="5" fill="#fbbf24" class="worker-arm worker-arm-d1"/>
          <rect x="10" y="72" width="9" height="26" fill="#1e293b"/>
          <rect x="22" y="72" width="9" height="26" fill="#1e293b"/>
        </g></g>
        <!-- Operário 3 (Tear 3) -->
        <g transform="translate(1085, 720)"><g class="worker-bob worker-bob-d2">
          <circle cx="20" cy="14" r="13" fill="#fed7aa" stroke="#1c1917" stroke-width="3"/>
          <path d="M 8 10 Q 20 0 34 10 Z" fill="#475569"/>
          <rect x="8" y="28" width="24" height="44" rx="7" fill="#0f766e" stroke="#1c1917" stroke-width="3"/>
          <rect x="2" y="34" width="12" height="28" rx="5" fill="#5eead4" class="worker-arm"/>
          <rect x="10" y="72" width="9" height="26" fill="#1e293b"/>
          <rect x="22" y="72" width="9" height="26" fill="#1e293b"/>
        </g></g>
        <!-- Foguista jogando carvão na caldeira -->
        <g transform="translate(1288, 725)"><g class="worker-bob">
          <circle cx="22" cy="14" r="14" fill="#fdba74" stroke="#1c1917" stroke-width="3"/>
          <path d="M 8 10 Q 22 0 36 10 Z" fill="#0f172a"/>
          <rect x="8" y="29" width="28" height="46" rx="7" fill="#9a3412" stroke="#1c1917" stroke-width="3"/>
          <g class="worker-arm">
            <line x1="28" y1="42" x2="72" y2="28" stroke="#cbd5e1" stroke-width="5"/>
            <polygon points="70,22 86,25 78,36" fill="#475569"/>
          </g>
          <rect x="11" y="75" width="10" height="25" fill="#1c1917"/>
          <rect x="24" y="75" width="10" height="25" fill="#1c1917"/>
        </g></g>
        <g fill="#0f172a"><circle cx="1368" cy="752" r="5" class="coal-toss"/><circle cx="1368" cy="752" r="4" class="coal-toss coal-toss-d1"/></g>
        <g class="walker "><g transform="translate(0 746)"><circle cx="12" cy="8" r="9" fill="#fed7aa" stroke="#1c1917" stroke-width="2.5"/><path d="M3 6 Q12 -3 22 6 Z" fill="#292524"/><rect x="3" y="18" width="18" height="30" rx="6" fill="#7c2d12" stroke="#1c1917" stroke-width="2.5"/><rect x="5" y="48" width="6" height="22" fill="#1c1917" class="leg-a"/><rect x="13" y="48" width="6" height="22" fill="#1c1917" class="leg-b"/></g></g>
        <g class="walker walker-d1"><g transform="translate(0 746)"><circle cx="12" cy="8" r="9" fill="#fdba74" stroke="#1c1917" stroke-width="2.5"/><path d="M3 6 Q12 -3 22 6 Z" fill="#1e293b"/><rect x="3" y="18" width="18" height="30" rx="6" fill="#0f766e" stroke="#1c1917" stroke-width="2.5"/><rect x="5" y="48" width="6" height="22" fill="#1c1917" class="leg-a"/><rect x="13" y="48" width="6" height="22" fill="#1c1917" class="leg-b"/></g></g>
        <!-- Operário fora com fardo de algodão -->
        <g transform="translate(145, 728)"><g class="worker-bob worker-bob-d1">
          <circle cx="22" cy="14" r="14" fill="#fed7aa" stroke="#1c1917" stroke-width="3"/>
          <path d="M 8 10 Q 22 0 36 10 Z" fill="#475569"/>
          <rect x="8" y="29" width="28" height="46" rx="7" fill="#475569" stroke="#1c1917" stroke-width="3"/>
          <rect x="34" y="34" width="44" height="36" rx="6" fill="#f5f5f4" stroke="#78716c" stroke-width="3"/>
          <rect x="11" y="75" width="10" height="25" fill="#1c1917"/>
          <rect x="24" y="75" width="10" height="25" fill="#1c1917"/>
        </g></g>
      </g>
    </svg>`;

    const hotspots = `
      <button class="hotspot-pill" id="e1-lbl-factory" style="left: 22%; top: 19%;">🏭 Fábrica de tijolos <span class="pill-hint">info</span></button>
      <button class="hotspot-pill" id="e1-lbl-chimney" style="left: 55%; top: 14%;">💨 Chaminé <span class="pill-hint">info</span></button>
      <button class="hotspot-pill" id="e1-lbl-steam" style="left: 84%; top: 51%;">⚙️ Máquina a vapor <span class="pill-hint">info</span></button>
      <button class="hotspot-pill" id="e1-lbl-shaft" style="left: 55%; top: 29%;">🔩 Eixo de transmissão <span class="pill-hint">info</span></button>
      <button class="hotspot-pill" id="e1-lbl-looms" style="left: 41%; top: 76%;">🧵 Teares mecânicos <span class="pill-hint">info</span></button>
      <button class="hotspot-pill" id="e1-lbl-workers" style="left: 17%; top: 68%;">👷 Operários <span class="pill-hint">info</span></button>
      <button class="hotspot-pill" id="e1-lbl-train" style="left: 18%; top: 82%;">🚂 Locomotiva <span class="pill-hint">info</span></button>
    `;
    return { svg, hotspots };
  }

  /* =========================================================================
     ERA 2.0 — ELETRICIDADE E PRODUÇÃO EM MASSA (1870–1970)
     ========================================================================= */
  function buildEra2Scene() {
    const svg = `
    <svg class="factory-svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="e2Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0a162e"/>
          <stop offset="65%" stop-color="#17305c"/>
          <stop offset="100%" stop-color="#2a4c7d"/>
        </linearGradient>
      </defs>

      <!-- Céu azul-aço entardecer/noite -->
      <rect width="1920" height="1080" fill="url(#e2Sky)"/>
      <!-- Estrelas e lua -->
      <g fill="#fef08a" opacity="0.65">
        <circle cx="180" cy="130" r="3"/><circle cx="420" cy="95" r="2.5"/><circle cx="780" cy="140" r="3"/>
        <circle cx="1150" cy="105" r="3.5"/><circle cx="1480" cy="130" r="2.5"/><circle cx="1720" cy="90" r="3"/>
        <path d="M 1640 165 A 42 42 0 1 1 1600 220 A 32 32 0 1 0 1640 165 Z" fill="#fde68a"/>
      </g>

      <!-- Chão de concreto -->
      <rect y="820" width="1920" height="260" fill="#334155"/>
      <line x1="0" y1="820" x2="1920" y2="820" stroke="#64748b" stroke-width="6"/>

      <!-- PASSO 6: LOGÍSTICA AO FUNDO (NAVIO/TREM E TELÉGRAFO) -->
      <g id="e2-logistics" class="step-piece pop">
        <!-- Fios de telefone/telégrafo ao fundo -->
        <line x1="0" y1="260" x2="1920" y2="235" stroke="#60a5fa" stroke-width="2" opacity="0.35"/>
        <line x1="0" y1="275" x2="1920" y2="250" stroke="#60a5fa" stroke-width="2" opacity="0.35"/>
        <!-- Trem/navio de carga ao fundo direito -->
        <g transform="translate(1540, 725)">
          <rect x="0" y="38" width="320" height="54" rx="8" fill="#1e3a8a" stroke="#0f172a" stroke-width="4"/>
          <rect x="18" y="8" width="90" height="32" rx="4" fill="#f59e0b" stroke="#0f172a" stroke-width="3"/>
          <rect x="125" y="8" width="90" height="32" rx="4" fill="#0284c7" stroke="#0f172a" stroke-width="3"/>
          <rect x="232" y="14" width="60" height="26" rx="4" fill="#e2e8f0" stroke="#0f172a" stroke-width="3"/>
          <text x="160" y="74" font-size="22" font-weight="800" text-anchor="middle" fill="#fde047">CARGA EM MASSA</text>
        </g>
      </g>

      <!-- PASSO 2: USINA GERADORA + POSTES E FIOS COM PULSOS -->
      <g id="e2-power-plant" class="step-piece slide-left clickable-machine" data-popup="e2-lbl-generator">
        <rect x="85" y="545" width="245" height="275" rx="10" fill="#1e293b" stroke="#60a5fa" stroke-width="5"/>
        <rect x="115" y="580" width="185" height="45" rx="6" fill="#0f172a"/>
        <text x="207" y="611" font-size="22" font-weight="900" text-anchor="middle" fill="#fbbf24">USINA GERADORA</text>
        <!-- Turbina girando -->
        <g class="spin-fast">
          <circle cx="208" cy="720" r="64" fill="#0f172a" stroke="#fbbf24" stroke-width="6"/>
          <line x1="144" y1="720" x2="272" y2="720" stroke="#38bdf8" stroke-width="8"/>
          <line x1="208" y1="656" x2="208" y2="784" stroke="#38bdf8" stroke-width="8"/>
          <circle cx="208" cy="720" r="18" fill="#fbbf24"/>
        </g>
      </g>

      <g id="e2-power-lines" class="step-piece pop">
        <!-- Postes -->
        <line x1="260" y1="545" x2="260" y2="335" stroke="#94a3b8" stroke-width="10"/>
        <line x1="225" y1="355" x2="295" y2="355" stroke="#94a3b8" stroke-width="7"/>
        <line x1="415" y1="820" x2="415" y2="335" stroke="#94a3b8" stroke-width="10"/>
        <line x1="380" y1="355" x2="450" y2="355" stroke="#94a3b8" stroke-width="7"/>
        <!-- Fios + Pulsos elétricos correndo até a fábrica -->
        <path d="M 260 355 Q 338 395 415 355 Q 480 390 540 375" fill="none" stroke="#64748b" stroke-width="4"/>
        <path d="M 260 355 Q 338 395 415 355 Q 480 390 540 375" fill="none" stroke="#fde047" stroke-width="6" class="electric-flow"/>
      </g>

      <!-- PASSO 1: GALPÃO INDUSTRIAL DENTE DE SERRA -->
      <g id="e2-factory-shell" class="step-piece rise">
        <!-- Telhado em dente de serra -->
        <polygon points="480,375 680,245 680,375 880,245 880,375 1080,245 1080,375 1280,245 1280,375 1480,245 1480,375"
          fill="#334155" stroke="#93c5fd" stroke-width="5"/>
        <!-- Vidros do dente de serra -->
        <polygon points="680,245 680,375 700,375 700,260" fill="#fde047" opacity="0.55"/>
        <polygon points="880,245 880,375 900,375 900,260" fill="#fde047" opacity="0.55"/>
        <polygon points="1080,245 1080,375 1100,375 1100,260" fill="#fde047" opacity="0.55"/>
        <polygon points="1280,245 1280,375 1300,375 1300,260" fill="#fde047" opacity="0.55"/>

        <!-- Interior do galpão -->
        <rect x="480" y="375" width="1010" height="445" fill="#172554" stroke="#60a5fa" stroke-width="6"/>

        <!-- PASSO 3: LÂMPADAS ELÉTRICAS + ILUMINAÇÃO INTERNA -->
        <g id="e2-lights-on" class="step-piece pop clickable-machine" data-popup="e2-lbl-lighting">
          <!-- Halos de luz -->
          <polygon points="615,435 510,810 720,810" fill="#fde047" opacity="0.13" class="lamp-halo"/>
          <polygon points="860,435 755,810 965,810" fill="#fde047" opacity="0.13" class="lamp-halo"/>
          <polygon points="1105,435 1000,810 1210,810" fill="#fde047" opacity="0.13" class="lamp-halo"/>
          <polygon points="1350,435 1245,810 1455,810" fill="#fde047" opacity="0.13" class="lamp-halo"/>
          <!-- Lâmpadas -->
          <g stroke="#94a3b8" stroke-width="4">
            <line x1="615" y1="375" x2="615" y2="425"/><line x1="860" y1="375" x2="860" y2="425"/>
            <line x1="1105" y1="375" x2="1105" y2="425"/><line x1="1350" y1="375" x2="1350" y2="425"/>
          </g>
          <circle cx="615" cy="435" r="18" fill="#fef08a" stroke="#f59e0b" stroke-width="4" class="lamp-halo"/>
          <circle cx="860" cy="435" r="18" fill="#fef08a" stroke="#f59e0b" stroke-width="4" class="lamp-halo"/>
          <circle cx="1105" cy="435" r="18" fill="#fef08a" stroke="#f59e0b" stroke-width="4" class="lamp-halo"/>
          <circle cx="1350" cy="435" r="18" fill="#fef08a" stroke="#f59e0b" stroke-width="4" class="lamp-halo"/>
        </g>

        <!-- PASSO 4: MOTORES ELÉTRICOS INDIVIDUAIS -->
        <g id="e2-motors" class="step-piece pop clickable-machine" data-popup="e2-lbl-motor">
          <g transform="translate(555, 520)">
            <rect width="74" height="52" rx="10" fill="#0284c7" stroke="#bae6fd" stroke-width="3"/>
            <g class="spin-fast"><circle cx="37" cy="26" r="16" fill="#0f172a" stroke="#fbbf24" stroke-width="3"/><line x1="21" y1="26" x2="53" y2="26" stroke="#fbbf24" stroke-width="3"/></g>
            <line x1="37" y1="52" x2="37" y2="115" stroke="#fbbf24" stroke-width="5" class="belt-flow"/>
          </g>
          <g transform="translate(800, 520)">
            <rect width="74" height="52" rx="10" fill="#0284c7" stroke="#bae6fd" stroke-width="3"/>
            <g class="spin-fast"><circle cx="37" cy="26" r="16" fill="#0f172a" stroke="#fbbf24" stroke-width="3"/><line x1="21" y1="26" x2="53" y2="26" stroke="#fbbf24" stroke-width="3"/></g>
            <line x1="37" y1="52" x2="37" y2="115" stroke="#fbbf24" stroke-width="5" class="belt-flow"/>
          </g>
          <g transform="translate(1045, 520)">
            <rect width="74" height="52" rx="10" fill="#0284c7" stroke="#bae6fd" stroke-width="3"/>
            <g class="spin-fast"><circle cx="37" cy="26" r="16" fill="#0f172a" stroke="#fbbf24" stroke-width="3"/><line x1="21" y1="26" x2="53" y2="26" stroke="#fbbf24" stroke-width="3"/></g>
            <line x1="37" y1="52" x2="37" y2="115" stroke="#fbbf24" stroke-width="5" class="belt-flow"/>
          </g>
          <g transform="translate(1290, 520)">
            <rect width="74" height="52" rx="10" fill="#0284c7" stroke="#bae6fd" stroke-width="3"/>
            <g class="spin-fast"><circle cx="37" cy="26" r="16" fill="#0f172a" stroke="#fbbf24" stroke-width="3"/><line x1="21" y1="26" x2="53" y2="26" stroke="#fbbf24" stroke-width="3"/></g>
            <line x1="37" y1="52" x2="37" y2="115" stroke="#fbbf24" stroke-width="5" class="belt-flow"/>
          </g>
        </g>

        <!-- PASSO 5: ESTEIRA DE LINHA DE MONTAGEM + CARROS MODELO T -->
        <g id="e2-conveyor" class="step-piece slide-left clickable-machine" data-popup="e2-lbl-assembly">
          <!-- Marcadores das 4 estações -->
          <g font-size="18" font-weight="800" text-anchor="middle" fill="#fde047">
            <text x="615" y="625">1. CHASSI</text>
            <text x="860" y="625">2. RODAS</text>
            <text x="1105" y="625">3. MOTOR</text>
            <text x="1350" y="625">4. CARROCERIA</text>
          </g>
          <!-- Esteira -->
          <rect x="505" y="732" width="960" height="30" rx="15" fill="#475569" stroke="#cbd5e1" stroke-width="4"/>
          <line x1="520" y1="747" x2="1450" y2="747" stroke="#fbbf24" stroke-width="6" class="belt-flow"/>
          <!-- Pernas da esteira -->
          <rect x="545" y="762" width="16" height="58" fill="#64748b"/>
          <rect x="860" y="762" width="16" height="58" fill="#64748b"/>
          <rect x="1175" y="762" width="16" height="58" fill="#64748b"/>
          <rect x="1420" y="762" width="16" height="58" fill="#64748b"/>

          <!-- 3 Carros Modelo T pretos avançando em loop -->
          <g class="car-ride-1">
            <g transform="translate(525, 650)">
              <rect x="10" y="42" width="135" height="22" rx="6" fill="#0f172a" stroke="#94a3b8" stroke-width="3"/>
              <path d="M 30 42 L 42 12 L 105 12 L 118 42 Z" fill="#1e293b" stroke="#cbd5e1" stroke-width="3"/>
              <rect x="48" y="18" width="22" height="18" fill="#93c5fd" opacity="0.6"/>
              <rect x="76" y="18" width="22" height="18" fill="#93c5fd" opacity="0.6"/>
              <circle cx="38" cy="68" r="16" fill="#111827" stroke="#fbbf24" stroke-width="4"/>
              <circle cx="118" cy="68" r="16" fill="#111827" stroke="#fbbf24" stroke-width="4"/>
            </g>
          </g>
          <g class="car-ride-2">
            <g transform="translate(525, 650)">
              <rect x="10" y="42" width="135" height="22" rx="6" fill="#0f172a" stroke="#94a3b8" stroke-width="3"/>
              <path d="M 30 42 L 42 12 L 105 12 L 118 42 Z" fill="#1e293b" stroke="#cbd5e1" stroke-width="3"/>
              <rect x="48" y="18" width="22" height="18" fill="#93c5fd" opacity="0.6"/>
              <circle cx="38" cy="68" r="16" fill="#111827" stroke="#fbbf24" stroke-width="4"/>
              <circle cx="118" cy="68" r="16" fill="#111827" stroke="#fbbf24" stroke-width="4"/>
            </g>
          </g>
          <g class="car-ride-3">
            <g transform="translate(525, 650)">
              <rect x="10" y="42" width="135" height="22" rx="6" fill="#0f172a" stroke="#94a3b8" stroke-width="3"/>
              <circle cx="38" cy="68" r="16" fill="#111827" stroke="#fbbf24" stroke-width="4"/>
              <circle cx="118" cy="68" r="16" fill="#111827" stroke="#fbbf24" stroke-width="4"/>
            </g>
          </g>
        </g>

        <!-- PASSO 6: OPERÁRIOS EM POSIÇÕES FIXAS + CRONÔMETRO + RELÓGIO DE PONTO -->
        <g id="e2-workers" class="step-piece pop">
          <!-- 4 Operários em fila na linha de montagem -->
          <g class="clickable-machine" data-popup="e2-lbl-workers">
            <g transform="translate(570, 718)"><g class="worker-bob">
              <circle cx="20" cy="14" r="13" fill="#fed7aa" stroke="#0f172a" stroke-width="3"/>
              <rect x="8" y="28" width="24" height="46" rx="6" fill="#f97316" stroke="#0f172a" stroke-width="3"/>
              <rect x="26" y="34" width="12" height="24" rx="5" fill="#fdba74" class="worker-arm"/>
              <rect x="10" y="74" width="9" height="26" fill="#1e293b"/>
              <rect x="22" y="74" width="9" height="26" fill="#1e293b"/>
            </g></g>
            <g transform="translate(815, 718)"><g class="worker-bob worker-bob-d1">
              <circle cx="20" cy="14" r="13" fill="#fdba74" stroke="#0f172a" stroke-width="3"/>
              <rect x="8" y="28" width="24" height="46" rx="6" fill="#0284c7" stroke="#0f172a" stroke-width="3"/>
              <rect x="26" y="34" width="12" height="24" rx="5" fill="#7dd3fc" class="worker-arm worker-arm-d1"/>
              <rect x="10" y="74" width="9" height="26" fill="#1e293b"/>
              <rect x="22" y="74" width="9" height="26" fill="#1e293b"/>
            </g></g>
            <g transform="translate(1060, 718)"><g class="worker-bob worker-bob-d2">
              <circle cx="20" cy="14" r="13" fill="#fed7aa" stroke="#0f172a" stroke-width="3"/>
              <rect x="8" y="28" width="24" height="46" rx="6" fill="#f97316" stroke="#0f172a" stroke-width="3"/>
              <rect x="26" y="34" width="12" height="24" rx="5" fill="#fdba74" class="worker-arm"/>
              <rect x="10" y="74" width="9" height="26" fill="#1e293b"/>
              <rect x="22" y="74" width="9" height="26" fill="#1e293b"/>
            </g></g>
            <g transform="translate(1305, 718)"><g class="worker-bob">
              <circle cx="20" cy="14" r="13" fill="#fdba74" stroke="#0f172a" stroke-width="3"/>
              <rect x="8" y="28" width="24" height="46" rx="6" fill="#0284c7" stroke="#0f172a" stroke-width="3"/>
              <rect x="26" y="34" width="12" height="24" rx="5" fill="#7dd3fc" class="worker-arm worker-arm-d1"/>
              <rect x="10" y="74" width="9" height="26" fill="#1e293b"/>
              <rect x="22" y="74" width="9" height="26" fill="#1e293b"/>
            </g></g>
          </g>

          <!-- Cronômetro + Relógio de Ponto -->
          <g class="clickable-machine" data-popup="e2-lbl-timing">
            <g transform="translate(1410, 445)">
              <circle cx="38" cy="42" r="36" fill="#0f172a" stroke="#fbbf24" stroke-width="5"/>
              <rect x="30" y="-2" width="16" height="10" rx="3" fill="#fbbf24"/>
              <g class="spin-fast">
                <line x1="38" y1="42" x2="38" y2="16" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>
              </g>
              <circle cx="38" cy="42" r="5" fill="#fff"/>
            </g>
            <rect x="495" y="455" width="52" height="78" rx="6" fill="#334155" stroke="#fbbf24" stroke-width="3"/>
            <circle cx="521" cy="482" r="16" fill="#f8fafc"/>
            <line x1="521" y1="482" x2="521" y2="471" stroke="#0f172a" stroke-width="3"/>
            <line x1="521" y1="482" x2="530" y2="486" stroke="#dc2626" stroke-width="2.5"/>
          </g>
        </g>

        <!-- Escuridão interna antes das lâmpadas acenderem -->
        <rect id="e2-dark-mask" x="482" y="377" width="1006" height="441" fill="#050b18" opacity="0.72" class="era2-darkness"/>

        <!-- Fachada frontal com grandes janelas (fica transparente no passo 4) -->
        <g id="e2-front-wall" class="cutaway-wall clickable-machine" data-popup="e2-lbl-factory">
          <rect x="480" y="375" width="1010" height="445" fill="#1e3a8a" opacity="0.88" stroke="#60a5fa" stroke-width="6"/>
          <g fill="#93c5fd" opacity="0.32" stroke="#dbeafe" stroke-width="3">
            <rect x="530" y="435" width="175" height="220" rx="6"/>
            <rect x="755" y="435" width="175" height="220" rx="6"/>
            <rect x="980" y="435" width="175" height="220" rx="6"/>
            <rect x="1205" y="435" width="225" height="220" rx="6"/>
          </g>
        </g>
      </g>
    </svg>`;

    const hotspots = `
      <button class="hotspot-pill" id="e2-lbl-factory" style="left: 52%; top: 24%;">🏭 Galpão industrial <span class="pill-hint">info</span></button>
      <button class="hotspot-pill" id="e2-lbl-generator" style="left: 14%; top: 47%;">⚡ Gerador e rede elétrica <span class="pill-hint">info</span></button>
      <button class="hotspot-pill" id="e2-lbl-lighting" style="left: 36%; top: 31%;">💡 Iluminação elétrica <span class="pill-hint">info</span></button>
      <button class="hotspot-pill" id="e2-lbl-motor" style="left: 60%; top: 48%;">🔌 Motor elétrico <span class="pill-hint">info</span></button>
      <button class="hotspot-pill" id="e2-lbl-assembly" style="left: 55%; top: 84%;">🚗 Linha de montagem <span class="pill-hint">info</span></button>
      <button class="hotspot-pill" id="e2-lbl-workers" style="left: 29%; top: 84%;">👷 Divisão do trabalho <span class="pill-hint">info</span></button>
      <button class="hotspot-pill" id="e2-lbl-timing" style="left: 77%; top: 42%;">⏱️ Cronometragem <span class="pill-hint">info</span></button>
    `;
    return { svg, hotspots };
  }

  /* =========================================================================
     ERA 3.0 — ELETRÔNICA E AUTOMAÇÃO (1970–2010)
     ========================================================================= */
  function buildEra3Scene() {
    const svg = `
    <svg class="factory-svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid meet">
      <rect width="1920" height="1080" fill="#0d1b24"/>
      <!-- Piso cinza com faixas amarelas de segurança -->
      <rect y="805" width="1920" height="275" fill="#334155"/>
      <rect y="805" width="1920" height="18" fill="#facc15"/>
      <line x1="0" y1="814" x2="1920" y2="814" stroke="#0f172a" stroke-width="18" stroke-dasharray="32 32"/>

      <!-- PASSO 1: GALPÃO MODERNO LIMPO -->
      <g id="e3-factory-shell" class="step-piece rise">
        <rect x="210" y="210" width="1500" height="595" rx="16" fill="#e2e8f0" stroke="#94a3b8" stroke-width="6"/>
        <rect x="210" y="210" width="1500" height="52" rx="12" fill="#1e293b"/>
        <!-- Luzes LED de teto -->
        <rect x="340" y="230" width="220" height="12" rx="6" fill="#34d399"/>
        <rect x="850" y="230" width="220" height="12" rx="6" fill="#34d399"/>
        <rect x="1360" y="230" width="220" height="12" rx="6" fill="#34d399"/>
        <!-- Painéis metálicos internos -->
        <line x1="650" y1="262" x2="650" y2="805" stroke="#cbd5e1" stroke-width="4"/>
        <line x1="1260" y1="262" x2="1260" y2="805" stroke="#cbd5e1" stroke-width="4"/>
      </g>

      <!-- PASSO 2: ESTEIRA AUTOMÁTICA + SENSORES ÓPTICOS -->
      <g id="e3-conveyor-sensors" class="step-piece slide-left">
        <g class="clickable-machine" data-popup="e3-lbl-conveyor">
          <rect x="280" y="695" width="760" height="34" rx="17" fill="#334155" stroke="#0f172a" stroke-width="5"/>
          <line x1="300" y1="712" x2="1020" y2="712" stroke="#34d399" stroke-width="8" class="belt-flow"/>
          <rect x="320" y="729" width="18" height="76" fill="#475569"/>
          <rect x="650" y="729" width="18" height="76" fill="#475569"/>
          <rect x="980" y="729" width="18" height="76" fill="#475569"/>
          <!-- Caixas passando em loop -->
          <g class="box-ride-1"><rect x="305" y="635" width="64" height="58" rx="6" fill="#d97706" stroke="#78350f" stroke-width="4"/><rect x="320" y="655" width="34" height="16" fill="#fef3c7"/></g>
          <g class="box-ride-2"><rect x="305" y="635" width="64" height="58" rx="6" fill="#b45309" stroke="#78350f" stroke-width="4"/><rect x="320" y="655" width="34" height="16" fill="#fef3c7"/></g>
          <g class="box-ride-3"><rect x="305" y="635" width="64" height="58" rx="6" fill="#d97706" stroke="#78350f" stroke-width="4"/><rect x="320" y="655" width="34" height="16" fill="#fef3c7"/></g>
        </g>

        <!-- Sensores ópticos com feixe vermelho piscando -->
        <g class="clickable-machine" data-popup="e3-lbl-sensors">
          <rect x="520" y="575" width="24" height="120" rx="4" fill="#1e293b"/>
          <circle cx="532" cy="592" r="8" fill="#ef4444" class="sensor-flash"/>
          <line x1="532" y1="600" x2="532" y2="695" stroke="#ef4444" stroke-width="4" stroke-dasharray="6 4" class="sensor-flash"/>
          <rect x="830" y="575" width="24" height="120" rx="4" fill="#1e293b"/>
          <circle cx="842" cy="592" r="8" fill="#ef4444" class="sensor-flash"/>
          <line x1="842" y1="600" x2="842" y2="695" stroke="#ef4444" stroke-width="4" stroke-dasharray="6 4" class="sensor-flash"/>
        </g>
      </g>

      <!-- PASSO 3: BRAÇO ROBÓTICO INDUSTRIAL LARANJA -->
      <g id="e3-robot" class="step-piece drop clickable-machine" data-popup="e3-lbl-robot">
        <!-- Pedestal -->
        <rect x="975" y="715" width="125" height="90" rx="10" fill="#1e293b" stroke="#0f172a" stroke-width="5"/>
        <g class="robot-arm-swing">
          <rect x="1020" y="525" width="34" height="195" rx="12" fill="#f97316" stroke="#7c2d12" stroke-width="5"/>
          <circle cx="1037" cy="705" r="24" fill="#334155" stroke="#0f172a" stroke-width="4"/>
          <g class="robot-forearm-swing">
            <rect x="865" y="510" width="180" height="28" rx="12" fill="#fb923c" stroke="#7c2d12" stroke-width="5"/>
            <circle cx="1037" cy="524" r="22" fill="#334155" stroke="#0f172a" stroke-width="4"/>
            <!-- Garra -->
            <path d="M 865 510 L 835 535 L 850 548 M 865 538 L 835 558 L 855 568" fill="none" stroke="#1e293b" stroke-width="7" stroke-linecap="round"/>
            <circle cx="842" cy="548" r="9" fill="#fde047" class="sensor-flash"/>
          </g>
        </g>
      </g>

      <!-- PASSO 4: CLP + LINHAS DE SINAL -->
      <g id="e3-plc" class="step-piece pop clickable-machine" data-popup="e3-lbl-plc">
        <!-- Linhas de sinal tracejadas ligando sensores -> CLP -> robô -->
        <path d="M 532 575 L 532 455 L 710 455" fill="none" stroke="#10b981" stroke-width="5" class="belt-flow"/>
        <path d="M 842 575 L 842 455 L 775 455" fill="none" stroke="#10b981" stroke-width="5" class="belt-flow"/>
        <path d="M 810 490 L 1037 490 L 1037 525" fill="none" stroke="#3b82f6" stroke-width="5" class="belt-flow"/>

        <!-- Gabinete CLP -->
        <rect x="705" y="380" width="115" height="145" rx="10" fill="#475569" stroke="#0f172a" stroke-width="5"/>
        <rect x="720" y="395" width="85" height="32" rx="4" fill="#064e3b"/>
        <text x="762" y="418" font-size="20" font-weight="900" text-anchor="middle" fill="#34d399">CLP</text>
        <!-- LEDs piscando -->
        <circle cx="730" cy="450" r="6" fill="#22c55e" class="led-blink-a"/>
        <circle cx="750" cy="450" r="6" fill="#22c55e" class="led-blink-b"/>
        <circle cx="770" cy="450" r="6" fill="#facc15" class="led-blink-c"/>
        <circle cx="790" cy="450" r="6" fill="#22c55e" class="led-blink-a"/>
        <circle cx="730" cy="475" r="6" fill="#ef4444" class="led-blink-c"/>
        <circle cx="750" cy="475" r="6" fill="#22c55e" class="led-blink-a"/>
        <circle cx="770" cy="475" r="6" fill="#22c55e" class="led-blink-b"/>
      </g>

      <!-- PASSO 5: SALA DE CONTROLE (SCADA + CAD/CAM) -->
      <g id="e3-control-room" class="step-piece slide-right">
        <!-- Vidro da sala de controle -->
        <rect x="1210" y="330" width="465" height="340" rx="12" fill="#0f172a" stroke="#34d399" stroke-width="5"/>
        <!-- Monitor Supervisório (SCADA) -->
        <g class="clickable-machine" data-popup="e3-lbl-scada">
          <rect x="1240" y="365" width="205" height="150" rx="8" fill="#022c22" stroke="#10b981" stroke-width="4"/>
          <polyline points="1256,470 1286,435 1315,455 1350,400 1385,442 1425,392" fill="none" stroke="#34d399" stroke-width="5"/>
          <rect x="1256" y="485" width="120" height="8" rx="4" fill="#10b981" class="led-blink-a"/>
          <rect x="1256" y="499" width="85" height="8" rx="4" fill="#34d399" class="led-blink-b"/>
          <text x="1342" y="390" font-size="16" font-weight="800" text-anchor="middle" fill="#6ee7b7">SCADA LIVE</text>
        </g>
        <!-- Monitor CAD/CAM 3D -->
        <g class="clickable-machine" data-popup="e3-lbl-cad">
          <rect x="1465" y="365" width="185" height="150" rx="8" fill="#0c192c" stroke="#38bdf8" stroke-width="4"/>
          <text x="1557" y="390" font-size="16" font-weight="800" text-anchor="middle" fill="#7dd3fc">CAD / CAM 3D</text>
          <g class="spin-slow">
            <path d="${gearPath(1557, 450, 42, 31, 8)}" fill="none" stroke="#38bdf8" stroke-width="3.5"/>
            <circle cx="1557" cy="450" r="14" fill="none" stroke="#38bdf8" stroke-width="3"/>
          </g>
        </g>
        <!-- Mesa de controle -->
        <rect x="1240" y="535" width="405" height="24" rx="5" fill="#475569"/>
      </g>

      <!-- PASSO 6: OPERADORES TÉCNICOS + LEITOR CÓDIGO DE BARRAS + INTERNET -->
      <g id="e3-workers" class="step-piece pop clickable-machine" data-popup="e3-lbl-tech">
        <!-- Técnica na sala de controle -->
        <g transform="translate(1310, 565)"><g class="worker-bob">
          <circle cx="22" cy="14" r="14" fill="#fed7aa" stroke="#0f172a" stroke-width="3"/>
          <path d="M 8 11 Q 22 -4 36 11 Z" fill="#facc15"/>
          <rect x="8" y="29" width="28" height="48" rx="6" fill="#f8fafc" stroke="#475569" stroke-width="3"/>
          <rect x="11" y="77" width="10" height="25" fill="#1e293b"/>
          <rect x="24" y="77" width="10" height="25" fill="#1e293b"/>
        </g></g>
        <!-- Técnico com prancheta & leitor de código de barras -->
        <g transform="translate(650, 565)"><g class="worker-bob worker-bob-d1">
          <circle cx="22" cy="14" r="14" fill="#fdba74" stroke="#0f172a" stroke-width="3"/>
          <path d="M 8 11 Q 22 -4 36 11 Z" fill="#f8fafc"/>
          <rect x="8" y="29" width="28" height="48" rx="6" fill="#f8fafc" stroke="#475569" stroke-width="3"/>
          <rect x="34" y="38" width="18" height="24" rx="3" fill="#38bdf8" stroke="#0f172a" stroke-width="2"/>
          <rect x="11" y="77" width="10" height="25" fill="#1e293b"/>
          <rect x="24" y="77" width="10" height="25" fill="#1e293b"/>
        </g></g>
      </g>

      <g id="e3-internet" class="step-piece pop clickable-machine" data-popup="e3-lbl-internet">
        <g transform="translate(1545, 85)">
          <circle cx="65" cy="65" r="52" fill="#0f172a" stroke="#38bdf8" stroke-width="4"/>
          <ellipse cx="65" cy="65" rx="24" ry="52" fill="none" stroke="#38bdf8" stroke-width="3"/>
          <line x1="13" y1="65" x2="117" y2="65" stroke="#38bdf8" stroke-width="3"/>
          <line x1="22" y1="40" x2="108" y2="40" stroke="#38bdf8" stroke-width="2"/>
          <line x1="22" y1="90" x2="108" y2="90" stroke="#38bdf8" stroke-width="2"/>
          <line x1="65" y1="117" x2="65" y2="245" stroke="#38bdf8" stroke-width="4" class="electric-flow"/>
        </g>
      </g>
    </svg>`;

    const hotspots = `
      <button class="hotspot-pill" id="e3-lbl-factory" style="left: 15%; top: 17%;">🏭 Fábrica automatizada <span class="pill-hint">info</span></button>
      <button class="hotspot-pill" id="e3-lbl-sensors" style="left: 24%; top: 46%;">📡 Sensores <span class="pill-hint">info</span></button>
      <button class="hotspot-pill" id="e3-lbl-conveyor" style="left: 26%; top: 75%;">➡️ Esteira automática <span class="pill-hint">info</span></button>
      <button class="hotspot-pill" id="e3-lbl-robot" style="left: 56%; top: 73%;">🦾 Robô industrial <span class="pill-hint">info</span></button>
      <button class="hotspot-pill" id="e3-lbl-plc" style="left: 36%; top: 26%;">🧠 CLP (controlador) <span class="pill-hint">info</span></button>
      <button class="hotspot-pill" id="e3-lbl-scada" style="left: 62%; top: 28%;">📊 Supervisório <span class="pill-hint">info</span></button>
      <button class="hotspot-pill" id="e3-lbl-cad" style="left: 84%; top: 28%;">🖥️ Computador e CAD/CAM <span class="pill-hint">info</span></button>
      <button class="hotspot-pill" id="e3-lbl-tech" style="left: 72%; top: 64%;">👩‍🔧 Operador técnico <span class="pill-hint">info</span></button>
      <button class="hotspot-pill" id="e3-lbl-internet" style="left: 83%; top: 15%;">🌐 Internet <span class="pill-hint">info</span></button>
    `;
    return { svg, hotspots };
  }

  /* =========================================================================
     ERA 4.0 — FÁBRICA INTELIGENTE (2011 EM DIANTE)
     ========================================================================= */
  function buildEra4Scene() {
    const svg = `
    <svg class="factory-svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="e4Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#050b18"/>
          <stop offset="100%" stop-color="#111d3a"/>
        </linearGradient>
        <pattern id="e4Grid" width="64" height="64" patternUnits="userSpaceOnUse">
          <path d="M 64 0 L 0 0 0 64" fill="none" stroke="rgba(34,211,238,0.12)" stroke-width="1.5"/>
        </pattern>
      </defs>

      <rect width="1920" height="1080" fill="url(#e4Sky)"/>
      <rect width="1920" height="1080" fill="url(#e4Grid)"/>
      <!-- Piso brilhante -->
      <rect y="810" width="1920" height="270" fill="#0b152b"/>
      <line x1="0" y1="810" x2="1920" y2="810" stroke="#22d3ee" stroke-width="4"/>

      <!-- PASSO 1: FÁBRICA FUTURISTA COM TETO DE VIDRO -->
      <g id="e4-factory-shell" class="step-piece rise clickable-machine" data-popup="e4-lbl-factory">
        <polygon points="150,350 960,245 1770,350" fill="rgba(34,211,238,0.12)" stroke="#22d3ee" stroke-width="4"/>
        <rect x="150" y="350" width="1620" height="460" rx="14" fill="rgba(15,27,54,0.78)" stroke="#3b82f6" stroke-width="4"/>
        <line x1="210" y1="365" x2="1710" y2="365" stroke="#a855f7" stroke-width="6"/>
      </g>

      <!-- PASSO 2: MÁQUINAS COM SENSORES IoT + ONDAS WIFI -->
      <g id="e4-iot" class="step-piece pop clickable-machine" data-popup="e4-lbl-iot">
        <!-- Máquina Inteligente A -->
        <rect x="215" y="615" width="195" height="195" rx="12" fill="#172554" stroke="#22d3ee" stroke-width="4"/>
        <rect x="242" y="645" width="140" height="65" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
        <circle cx="312" cy="595" r="10" fill="#22d3ee"/>
        <path d="M 288 575 Q 312 552 336 575" fill="none" stroke="#22d3ee" stroke-width="4" class="wifi-pulse-1"/>
        <path d="M 272 558 Q 312 525 352 558" fill="none" stroke="#a855f7" stroke-width="4" class="wifi-pulse-2"/>

        <!-- Máquina Inteligente B -->
        <rect x="460" y="615" width="195" height="195" rx="12" fill="#172554" stroke="#22d3ee" stroke-width="4"/>
        <rect x="488" y="645" width="140" height="65" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
        <circle cx="557" cy="595" r="10" fill="#22d3ee"/>
        <path d="M 533 575 Q 557 552 581 575" fill="none" stroke="#22d3ee" stroke-width="4" class="wifi-pulse-1"/>
        <path d="M 517 558 Q 557 525 597 558" fill="none" stroke="#a855f7" stroke-width="4" class="wifi-pulse-2"/>
      </g>

      <!-- PASSO 3: COMPUTAÇÃO EM NUVEM + PACOTES DE DADOS SUBINDO -->
      <g id="e4-cloud" class="step-piece drop clickable-machine" data-popup="e4-lbl-cloud">
        <!-- Linhas de dados subindo até a nuvem -->
        <line x1="312" y1="535" x2="770" y2="190" stroke="#22d3ee" stroke-width="3" stroke-dasharray="10 10" class="electric-flow"/>
        <line x1="557" y1="535" x2="830" y2="195" stroke="#a855f7" stroke-width="3" stroke-dasharray="10 10" class="electric-flow"/>
        <circle cx="312" cy="520" r="7" fill="#22d3ee" class="data-rise-1"/>
        <circle cx="557" cy="520" r="7" fill="#a855f7" class="data-rise-2"/>
        <circle cx="960" cy="450" r="7" fill="#38bdf8" class="data-rise-3"/>

        <!-- Nuvem no alto -->
        <path d="M 735 190 Q 705 190 705 158 Q 705 128 738 125 Q 758 82 818 88 Q 868 62 925 94 Q 985 88 1005 130 Q 1038 135 1038 164 Q 1038 190 1005 190 Z"
          fill="#0f294a" stroke="#22d3ee" stroke-width="5"/>
        <text x="872" y="154" font-size="28" font-weight="900" text-anchor="middle" fill="#e0f2fe">NUVEM</text>
      </g>

      <!-- PASSO 4: BIG DATA (PAINEL GIGANTE DE GRÁFICOS) -->
      <g id="e4-bigdata" class="step-piece pop clickable-machine" data-popup="e4-lbl-bigdata">
        <rect x="235" y="385" width="320" height="175" rx="12" fill="#09152c" stroke="#38bdf8" stroke-width="4"/>
        <text x="255" y="415" font-size="18" font-weight="800" fill="#22d3ee">BIG DATA ANALYTICS</text>
        <!-- Barras animadas -->
        <rect x="260" y="455" width="24" height="80" rx="4" fill="#22d3ee" class="bar-dance-1"/>
        <rect x="296" y="440" width="24" height="95" rx="4" fill="#a855f7" class="bar-dance-2"/>
        <rect x="332" y="465" width="24" height="70" rx="4" fill="#3b82f6" class="bar-dance-3"/>
        <rect x="368" y="435" width="24" height="100" rx="4" fill="#34d399" class="bar-dance-1"/>
        <!-- Pizza -->
        <circle cx="475" cy="485" r="42" fill="#1e293b" stroke="#22d3ee" stroke-width="8" stroke-dasharray="165 95"/>
      </g>

      <!-- PASSO 5: INTELIGÊNCIA ARTIFICIAL + ALERTA PREDITIVO -->
      <g id="e4-ai" class="step-piece pop clickable-machine" data-popup="e4-lbl-ai">
        <rect x="590" y="385" width="295" height="175" rx="12" fill="#17123a" stroke="#a855f7" stroke-width="4"/>
        <!-- Rede Neural -->
        <g stroke="#c084fc" stroke-width="2.5">
          <line x1="635" y1="435" x2="700" y2="415"/><line x1="635" y1="435" x2="700" y2="465"/>
          <line x1="635" y1="495" x2="700" y2="465"/><line x1="635" y1="495" x2="700" y2="515"/>
          <line x1="700" y1="415" x2="765" y2="465"/><line x1="700" y1="465" x2="765" y2="465"/>
          <line x1="700" y1="515" x2="765" y2="465"/>
        </g>
        <g fill="#22d3ee">
          <circle cx="635" cy="435" r="9" class="led-blink-a"/><circle cx="635" cy="495" r="9" class="led-blink-b"/>
          <circle cx="700" cy="415" r="9" class="led-blink-c"/><circle cx="700" cy="465" r="10" class="led-blink-a"/>
          <circle cx="700" cy="515" r="9" class="led-blink-b"/><circle cx="765" cy="465" r="12" fill="#facc15"/>
        </g>
        <!-- Alerta amarelo -->
        <g class="alert-blink">
          <rect x="605" y="518" width="265" height="34" rx="8" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
          <text x="738" y="541" font-size="14" font-weight="900" text-anchor="middle" fill="#713f12">⚠️ Máq. 3: falha prevista em 2 dias</text>
        </g>
      </g>

      <!-- PASSO 6: ROBÓTICA AVANÇADA (COBOT + AGV) -->
      <g id="e4-robotics" class="step-piece pop clickable-machine" data-popup="e4-lbl-robotics">
        <!-- Cobot na bancada -->
        <rect x="745" y="680" width="110" height="130" rx="10" fill="#1e293b" stroke="#22d3ee" stroke-width="3"/>
        <g class="robot-arm-swing">
          <rect x="788" y="585" width="22" height="100" rx="10" fill="#e2e8f0" stroke="#22d3ee" stroke-width="3"/>
          <g class="robot-forearm-swing">
            <rect x="705" y="582" width="95" height="18" rx="9" fill="#38bdf8"/>
          </g>
        </g>
        <!-- Faixa luminosa e AGV autônomo -->
        <line x1="710" y1="802" x2="1120" y2="802" stroke="#22d3ee" stroke-width="4" stroke-dasharray="12 8"/>
        <g class="agv-patrol">
          <rect x="735" y="758" width="96" height="38" rx="10" fill="#0ea5e9" stroke="#e0f2fe" stroke-width="3"/>
          <rect x="752" y="726" width="60" height="32" rx="5" fill="#a855f7" stroke="#fff" stroke-width="2"/>
          <circle cx="755" cy="798" r="10" fill="#0f172a" stroke="#22d3ee" stroke-width="3"/>
          <circle cx="810" cy="798" r="10" fill="#0f172a" stroke="#22d3ee" stroke-width="3"/>
        </g>
      </g>

      <!-- PASSO 7: IMPRESSORA 3D (MANUFATURA ADITIVA) -->
      <g id="e4-3dprinter" class="step-piece slide-right clickable-machine" data-popup="e4-lbl-3dprint">
        <rect x="1150" y="605" width="190" height="205" rx="12" fill="#0f172a" stroke="#34d399" stroke-width="4"/>
        <rect x="1172" y="635" width="146" height="130" rx="6" fill="#020617" stroke="#334155" stroke-width="3"/>
        <!-- Cabeçote imprimindo -->
        <g class="print-head-move">
          <rect x="1232" y="645" width="26" height="34" rx="4" fill="#38bdf8"/>
          <polygon points="1238,679 1252,679 1245,694" fill="#facc15"/>
        </g>
        <!-- Peça crescendo camada por camada -->
        <rect x="1210" y="702" width="70" height="58" rx="6" fill="#22d3ee" class="print-layer-grow"/>
      </g>

      <!-- PASSO 8: MANUFATURA DIGITAL (GÊMEO DIGITAL) -->
      <g id="e4-twin" class="step-piece slide-right clickable-machine" data-popup="e4-lbl-twin">
        <rect x="1375" y="385" width="335" height="190" rx="12" fill="#06162e" stroke="#22d3ee" stroke-width="4"/>
        <text x="1542" y="415" font-size="18" font-weight="900" text-anchor="middle" fill="#22d3ee">GÊMEO DIGITAL 3D</text>
        <!-- Réplica wireframe da fábrica -->
        <polygon points="1415,470 1542,430 1670,470" fill="none" stroke="#22d3ee" stroke-width="3"/>
        <rect x="1415" y="470" width="255" height="82" fill="rgba(34,211,238,0.12)" stroke="#38bdf8" stroke-width="2.5"/>
        <line x1="1430" y1="530" x2="1655" y2="530" stroke="#a855f7" stroke-width="4" class="belt-flow"/>
        <circle cx="1490" cy="505" r="14" fill="none" stroke="#34d399" stroke-width="3" class="spin-slow"/>
        <circle cx="1595" cy="505" r="14" fill="none" stroke="#34d399" stroke-width="3" class="spin-reverse"/>
      </g>

      <!-- PASSO 9: SEGURANÇA DIGITAL (ESCUDO + INVASOR BLOQUEADO) -->
      <g id="e4-security" class="step-piece pop clickable-machine" data-popup="e4-lbl-security">
        <g transform="translate(1075, 95)">
          <path d="M 65 10 L 120 30 V 72 C 120 105 92 128 65 138 C 38 128 10 105 10 72 V 30 Z"
            fill="rgba(16,185,129,0.2)" stroke="#34d399" stroke-width="5"/>
          <rect x="46" y="64" width="38" height="32" rx="6" fill="#34d399"/>
          <path d="M 52 64 V 52 A 13 13 0 0 1 78 52 V 64" fill="none" stroke="#34d399" stroke-width="6"/>
        </g>
        <!-- Ícone de invasor bloqueado -->
        <g class="threat-bounce">
          <circle cx="1275" cy="155" r="24" fill="#ef4444" stroke="#fecaca" stroke-width="3"/>
          <text x="1275" y="164" font-size="24" text-anchor="middle">👾</text>
        </g>
      </g>

      <!-- PASSO 10: INTEGRAÇÃO DE SISTEMAS (HUB CENTRAL) -->
      <g id="e4-integration" class="step-piece pop clickable-machine" data-popup="e4-lbl-integration">
        <line x1="555" y1="470" x2="1065" y2="470" stroke="#22d3ee" stroke-width="4" class="electric-flow"/>
        <line x1="1145" y1="470" x2="1375" y2="470" stroke="#a855f7" stroke-width="4" class="electric-flow"/>
        <circle cx="1095" cy="470" r="56" fill="#1e1b4b" stroke="#22d3ee" stroke-width="5"/>
        <circle cx="1095" cy="470" r="70" fill="none" stroke="#a855f7" stroke-width="3" stroke-dasharray="14 10" class="spin-slow"/>
        <text x="1095" y="465" font-size="16" font-weight="900" text-anchor="middle" fill="#fff">HUB</text>
        <text x="1095" y="486" font-size="14" font-weight="800" text-anchor="middle" fill="#22d3ee">4.0</text>
      </g>

      <!-- PASSO 11: NOVAS CARREIRAS & INOVAÇÃO -->
      <g id="e4-people" class="step-piece pop">
        <g class="clickable-machine" data-popup="e4-lbl-careers">
          <!-- Operário com tablet ao lado do cobot -->
          <g transform="translate(885, 705)"><g class="worker-bob">
            <circle cx="22" cy="14" r="14" fill="#fed7aa" stroke="#0f172a" stroke-width="3"/>
            <rect x="8" y="29" width="28" height="48" rx="6" fill="#0284c7" stroke="#0f172a" stroke-width="3"/>
            <rect x="34" y="38" width="22" height="16" rx="3" fill="#22d3ee" stroke="#fff" stroke-width="2"/>
            <rect x="11" y="77" width="10" height="25" fill="#1e293b"/>
            <rect x="24" y="77" width="10" height="25" fill="#1e293b"/>
          </g></g>
          <!-- Engenheira de Dados / IA -->
          <g transform="translate(1455, 705)"><g class="worker-bob worker-bob-d1">
            <circle cx="22" cy="14" r="14" fill="#fdba74" stroke="#0f172a" stroke-width="3"/>
            <rect x="8" y="29" width="28" height="48" rx="6" fill="#a855f7" stroke="#0f172a" stroke-width="3"/>
            <rect x="34" y="36" width="22" height="16" rx="3" fill="#facc15" stroke="#fff" stroke-width="2"/>
            <rect x="11" y="77" width="10" height="25" fill="#1e293b"/>
            <rect x="24" y="77" width="10" height="25" fill="#1e293b"/>
          </g></g>
        </g>
      </g>
    </svg>`;

    const hotspots = `
      <button class="hotspot-pill" id="e4-lbl-factory" style="left: 15%; top: 20%;">🏭 Fábrica inteligente <span class="pill-hint">info</span></button>
      <button class="hotspot-pill" id="e4-lbl-iot" style="left: 20%; top: 76%;">📡 IoT <span class="pill-hint">info</span></button>
      <button class="hotspot-pill" id="e4-lbl-cloud" style="left: 29%; top: 15%;">☁️ Nuvem <span class="pill-hint">info</span></button>
      <button class="hotspot-pill" id="e4-lbl-bigdata" style="left: 19%; top: 30%;">📊 Big Data <span class="pill-hint">info</span></button>
      <button class="hotspot-pill" id="e4-lbl-ai" style="left: 37%; top: 30%;">🧠 Inteligência Artificial <span class="pill-hint">info</span></button>
      <button class="hotspot-pill" id="e4-lbl-robotics" style="left: 43%; top: 76%;">🤖 Robótica avançada <span class="pill-hint">info</span></button>
      <button class="hotspot-pill" id="e4-lbl-3dprint" style="left: 65%; top: 76%;">🧊 Manufatura aditiva <span class="pill-hint">info</span></button>
      <button class="hotspot-pill" id="e4-lbl-twin" style="left: 81%; top: 30%;">🪞 Manufatura digital <span class="pill-hint">info</span></button>
      <button class="hotspot-pill" id="e4-lbl-security" style="left: 73%; top: 13%;">🔒 Segurança digital <span class="pill-hint">info</span></button>
      <button class="hotspot-pill" id="e4-lbl-integration" style="left: 52%; top: 58%;">🔗 Integração <span class="pill-hint">info</span></button>
      <button class="hotspot-pill" id="e4-lbl-careers" style="left: 88%; top: 60%;">👩‍💻 Novas carreiras <span class="pill-hint">info</span></button>
      <button class="hotspot-pill" id="e4-lbl-innovation" style="left: 89%; top: 70%;">💡 Inovação <span class="pill-hint">info</span></button>
    `;
    return { svg, hotspots };
  }

  function buildChallengeFactory(sectorId) {
    if (sectorId === 'frigorifico') {
      return `
      <svg class="challenge-svg" viewBox="0 0 1200 720" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="frigoSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#071326"/>
            <stop offset="100%" stop-color="#102a45"/>
          </linearGradient>
        </defs>
        <rect width="1200" height="720" fill="url(#frigoSky)"/>
        <rect y="560" width="1200" height="160" fill="#1e293b"/>
        <line x1="0" y1="560" x2="1200" y2="560" stroke="#38bdf8" stroke-width="4"/>

        <!-- Galpão do Frigorífico -->
        <rect x="90" y="230" width="760" height="330" rx="14" fill="#e2e8f0" stroke="#64748b" stroke-width="5"/>
        <polygon points="70,230 470,150 870,230" fill="#334155" stroke="#94a3b8" stroke-width="4"/>
        <!-- Câmara Fria à esquerda -->
        <rect x="120" y="265" width="250" height="295" rx="10" fill="#0f2942" stroke="#38bdf8" stroke-width="4"/>
        <text x="245" y="305" font-size="22" font-weight="900" text-anchor="middle" fill="#bae6fd">CÂMARA FRIA</text>
        <!-- Flocos / frio dentro -->
        <circle cx="170" cy="360" r="8" fill="#7dd3fc" opacity="0.6" class="lamp-halo"/>
        <circle cx="245" cy="400" r="10" fill="#bae6fd" opacity="0.5" class="lamp-halo"/>
        <circle cx="310" cy="350" r="7" fill="#7dd3fc" opacity="0.6" class="lamp-halo"/>
        <!-- Porta isolada -->
        <rect x="175" y="425" width="140" height="135" rx="8" fill="#475569" stroke="#94a3b8" stroke-width="4"/>

        <!-- Compressor industrial -->
        <rect x="405" y="430" width="135" height="130" rx="10" fill="#1e3a5f" stroke="#38bdf8" stroke-width="4"/>
        <g class="spin-med">
          <circle cx="472" cy="495" r="36" fill="#0f172a" stroke="#94a3b8" stroke-width="4"/>
          <line x1="436" y1="495" x2="508" y2="495" stroke="#38bdf8" stroke-width="5"/>
          <line x1="472" y1="459" x2="472" y2="531" stroke="#38bdf8" stroke-width="5"/>
        </g>

        <!-- Esteira de cortes e embalagem -->
        <rect x="570" y="485" width="255" height="24" rx="12" fill="#334155" stroke="#0f172a" stroke-width="3"/>
        <line x1="585" y1="497" x2="810" y2="497" stroke="#38bdf8" stroke-width="6" class="belt-flow"/>
        <rect x="615" y="452" width="42" height="33" rx="5" fill="#fb7185" stroke="#881337" stroke-width="3"/>
        <rect x="720" y="452" width="42" height="33" rx="5" fill="#e2e8f0" stroke="#475569" stroke-width="3"/>

        <!-- Operários base -->
        <g transform="translate(555, 465)"><g class="worker-bob">
          <circle cx="18" cy="12" r="12" fill="#fed7aa" stroke="#0f172a" stroke-width="3"/>
          <rect x="6" y="25" width="24" height="44" rx="6" fill="#f8fafc" stroke="#38bdf8" stroke-width="3"/>
          <rect x="9" y="69" width="8" height="24" fill="#1e293b"/>
          <rect x="20" y="69" width="8" height="24" fill="#1e293b"/>
        </g></g>

        <!-- Caminhão refrigerado na doca -->
        <g transform="translate(905, 410)">
          <rect x="0" y="20" width="175" height="115" rx="10" fill="#f8fafc" stroke="#38bdf8" stroke-width="4"/>
          <rect x="175" y="55" width="68" height="80" rx="10" fill="#0284c7" stroke="#0f172a" stroke-width="4"/>
          <rect x="195" y="68" width="36" height="28" rx="4" fill="#bae6fd"/>
          <circle cx="48" cy="140" r="20" fill="#0f172a" stroke="#94a3b8" stroke-width="4"/>
          <circle cx="140" cy="140" r="20" fill="#0f172a" stroke="#94a3b8" stroke-width="4"/>
          <circle cx="212" cy="140" r="20" fill="#0f172a" stroke="#94a3b8" stroke-width="4"/>
        </g>

        <!-- UPGRADE 1: SENSORES IoT NA CÂMARA FRIA -->
        <g class="sim-upgrade" data-upgrade="frigo-iot">
          <rect x="155" y="325" width="180" height="52" rx="10" fill="#064e3b" stroke="#34d399" stroke-width="3"/>
          <text x="245" y="359" font-size="22" font-weight="900" text-anchor="middle" fill="#6ee7b7">📡 -18.2°C OK</text>
          <circle cx="245" cy="245" r="10" fill="#22d3ee"/>
          <path d="M 222 225 Q 245 202 268 225" fill="none" stroke="#22d3ee" stroke-width="4" class="wifi-pulse-1"/>
          <path d="M 206 208 Q 245 176 284 208" fill="none" stroke="#34d399" stroke-width="4" class="wifi-pulse-2"/>
        </g>

        <!-- UPGRADE 2: NUVEM DE MONITORAMENTO -->
        <g class="sim-upgrade" data-upgrade="frigo-cloud">
          <line x1="245" y1="235" x2="540" y2="115" stroke="#22d3ee" stroke-width="4" class="electric-flow"/>
          <path d="M 480 120 Q 455 120 455 95 Q 455 72 482 68 Q 500 35 550 42 Q 595 22 635 50 Q 675 50 688 85 Q 710 90 705 120 Z"
            fill="#0f294a" stroke="#22d3ee" stroke-width="4"/>
          <text x="582" y="96" font-size="22" font-weight="900" text-anchor="middle" fill="#e0f2fe">☁️ NUVEM</text>
        </g>

        <!-- UPGRADE 3: IA PREDITIVA NO COMPRESSOR -->
        <g class="sim-upgrade" data-upgrade="frigo-ai">
          <rect x="392" y="280" width="170" height="115" rx="10" fill="#1e1b4b" stroke="#a855f7" stroke-width="4"/>
          <text x="477" y="310" font-size="18" font-weight="900" text-anchor="middle" fill="#e9d5ff">🧠 IA PREDITIVA</text>
          <circle cx="435" cy="345" r="8" fill="#22d3ee" class="led-blink-a"/>
          <circle cx="477" cy="335" r="8" fill="#a855f7" class="led-blink-b"/>
          <circle cx="518" cy="345" r="8" fill="#34d399" class="led-blink-c"/>
          <text x="477" y="380" font-size="16" font-weight="800" text-anchor="middle" fill="#34d399">SAÚDE: 99%</text>
        </g>

        <!-- UPGRADE 4: COBOT DE EMBALAGEM -->
        <g class="sim-upgrade" data-upgrade="frigo-cobot">
          <rect x="650" y="365" width="44" height="120" rx="8" fill="#0f172a" stroke="#22d3ee" stroke-width="3"/>
          <g class="robot-arm-swing">
            <rect x="662" y="300" width="22" height="82" rx="8" fill="#22d3ee" stroke="#0f172a" stroke-width="3"/>
            <g class="robot-forearm-swing">
              <rect x="605" y="295" width="76" height="18" rx="8" fill="#38bdf8"/>
            </g>
          </g>
        </g>

        <!-- UPGRADE 5: RASTREABILIDADE INTEGRADA -->
        <g class="sim-upgrade" data-upgrade="frigo-integ">
          <path d="M 620 115 L 990 115 L 990 410" fill="none" stroke="#34d399" stroke-width="4" class="electric-flow"/>
          <rect x="920" y="440" width="135" height="65" rx="8" fill="#064e3b" stroke="#34d399" stroke-width="3"/>
          <text x="987" y="470" font-size="16" font-weight="900" text-anchor="middle" fill="#6ee7b7">🔗 LOTE #402</text>
          <text x="987" y="492" font-size="14" font-weight="800" text-anchor="middle" fill="#fff">100% RASTREADO</text>
        </g>
      </svg>`;
    }

    if (sectorId === 'graos') {
      return `
      <svg class="challenge-svg" viewBox="0 0 1200 720" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="graosSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0a192f"/>
            <stop offset="100%" stop-color="#1e3a5f"/>
          </linearGradient>
        </defs>
        <rect width="1200" height="720" fill="url(#graosSky)"/>
        <rect y="560" width="1200" height="160" fill="#3f2e21"/>
        <rect y="548" width="1200" height="18" fill="#4d7c3f"/>

        <!-- Silos Metálicos de Soja & Milho -->
        <g>
          <polygon points="110,235 235,145 360,235" fill="#94a3b8" stroke="#1e293b" stroke-width="4"/>
          <rect x="110" y="235" width="250" height="325" fill="#cbd5e1" stroke="#1e293b" stroke-width="5"/>
          <line x1="110" y1="315" x2="360" y2="315" stroke="#64748b" stroke-width="3"/>
          <line x1="110" y1="395" x2="360" y2="395" stroke="#64748b" stroke-width="3"/>
          <line x1="110" y1="475" x2="360" y2="475" stroke="#64748b" stroke-width="3"/>
          <text x="235" y="280" font-size="22" font-weight="900" text-anchor="middle" fill="#1e293b">SILO SOJA</text>
        </g>
        <g>
          <polygon points="410,255 520,175 630,255" fill="#94a3b8" stroke="#1e293b" stroke-width="4"/>
          <rect x="410" y="255" width="220" height="305" fill="#e2e8f0" stroke="#1e293b" stroke-width="5"/>
          <line x1="410" y1="335" x2="630" y2="335" stroke="#64748b" stroke-width="3"/>
          <line x1="410" y1="415" x2="630" y2="415" stroke="#64748b" stroke-width="3"/>
          <text x="520" y="298" font-size="22" font-weight="900" text-anchor="middle" fill="#1e293b">SILO MILHO</text>
        </g>

        <!-- Secador / Esteira base -->
        <rect x="670" y="455" width="430" height="30" rx="14" fill="#334155" stroke="#0f172a" stroke-width="4"/>
        <rect x="680" y="485" width="22" height="75" fill="#475569"/>
        <rect x="1060" y="485" width="22" height="75" fill="#475569"/>

        <!-- Operário no pátio -->
        <g transform="translate(690, 465)"><g class="worker-bob">
          <circle cx="18" cy="12" r="12" fill="#fed7aa" stroke="#0f172a" stroke-width="3"/>
          <rect x="6" y="25" width="24" height="44" rx="6" fill="#ca8a04" stroke="#0f172a" stroke-width="3"/>
          <rect x="9" y="69" width="8" height="24" fill="#1e293b"/>
          <rect x="20" y="69" width="8" height="24" fill="#1e293b"/>
        </g></g>

        <!-- UPGRADE 1: SENSORES DE UMIDADE NOS SILOS -->
        <g class="sim-upgrade" data-upgrade="graos-iot">
          <rect x="145" y="340" width="180" height="46" rx="8" fill="#064e3b" stroke="#34d399" stroke-width="3"/>
          <text x="235" y="370" font-size="18" font-weight="900" text-anchor="middle" fill="#6ee7b7">📡 UMIDADE 13%</text>
          <rect x="435" y="355" width="170" height="46" rx="8" fill="#064e3b" stroke="#34d399" stroke-width="3"/>
          <text x="520" y="385" font-size="18" font-weight="900" text-anchor="middle" fill="#6ee7b7">📡 TEMP 24°C</text>
          <path d="M 210 130 Q 235 102 260 130" fill="none" stroke="#22d3ee" stroke-width="4" class="wifi-pulse-1"/>
          <path d="M 495 158 Q 520 130 545 158" fill="none" stroke="#22d3ee" stroke-width="4" class="wifi-pulse-2"/>
        </g>

        <!-- UPGRADE 2: BIG DATA CLIMÁTICO -->
        <g class="sim-upgrade" data-upgrade="graos-bigdata">
          <rect x="665" y="95" width="260" height="165" rx="12" fill="#09152c" stroke="#fbbf24" stroke-width="4"/>
          <text x="795" y="128" font-size="18" font-weight="900" text-anchor="middle" fill="#fde047">📊 BIG DATA SAFRA</text>
          <rect x="695" y="170" width="24" height="65" rx="4" fill="#fbbf24" class="bar-dance-1"/>
          <rect x="735" y="150" width="24" height="85" rx="4" fill="#22d3ee" class="bar-dance-2"/>
          <rect x="775" y="160" width="24" height="75" rx="4" fill="#34d399" class="bar-dance-3"/>
          <text x="865" y="195" font-size="38" text-anchor="middle">🌦️</text>
          <text x="865" y="232" font-size="15" font-weight="800" text-anchor="middle" fill="#bae6fd">COLHEITA IDEAL</text>
        </g>

        <!-- UPGRADE 3: IMPRESSORA 3D DE PEÇAS -->
        <g class="sim-upgrade" data-upgrade="graos-3d">
          <rect x="910" y="300" width="180" height="160" rx="12" fill="#0f172a" stroke="#22d3ee" stroke-width="4"/>
          <text x="1000" y="328" font-size="16" font-weight="900" text-anchor="middle" fill="#22d3ee">🧊 IMPRESSORA 3D</text>
          <rect x="930" y="340" width="140" height="98" rx="6" fill="#020617"/>
          <g class="print-head-move">
            <rect x="988" y="348" width="24" height="24" rx="4" fill="#38bdf8"/>
            <polygon points="994,372 1006,372 1000,384" fill="#facc15"/>
          </g>
          <rect x="968" y="388" width="64" height="40" rx="6" fill="#fbbf24" class="print-layer-grow"/>
        </g>

        <!-- UPGRADE 4: CLP E ESTEIRA AUTOMATIZADA -->
        <g class="sim-upgrade" data-upgrade="graos-auto">
          <line x1="685" y1="470" x2="1085" y2="470" stroke="#fbbf24" stroke-width="8" class="belt-flow"/>
          <rect x="765" y="310" width="110" height="130" rx="10" fill="#334155" stroke="#34d399" stroke-width="4"/>
          <text x="820" y="342" font-size="18" font-weight="900" text-anchor="middle" fill="#34d399">CLP AUTO</text>
          <circle cx="795" cy="375" r="7" fill="#22c55e" class="led-blink-a"/>
          <circle cx="820" cy="375" r="7" fill="#22c55e" class="led-blink-b"/>
          <circle cx="845" cy="375" r="7" fill="#facc15" class="led-blink-c"/>
        </g>

        <!-- UPGRADE 5: SEGURANÇA DIGITAL -->
        <g class="sim-upgrade" data-upgrade="graos-sec">
          <g transform="translate(970, 95)">
            <path d="M 65 10 L 120 30 V 72 C 120 105 92 128 65 138 C 38 128 10 105 10 72 V 30 Z"
              fill="rgba(16,185,129,0.22)" stroke="#34d399" stroke-width="5"/>
            <rect x="46" y="64" width="38" height="32" rx="6" fill="#34d399"/>
            <path d="M 52 64 V 52 A 13 13 0 0 1 78 52 V 64" fill="none" stroke="#34d399" stroke-width="6"/>
          </g>
          <g class="threat-bounce">
            <circle cx="1150" cy="150" r="20" fill="#ef4444"/>
            <text x="1150" y="158" font-size="20" text-anchor="middle">👾</text>
          </g>
        </g>
      </svg>`;
    }

    // CONSTRUÇÃO CIVIL 4.0
    return `
    <svg class="challenge-svg" viewBox="0 0 1200 720" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="constSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0b1730"/>
          <stop offset="100%" stop-color="#1e3a5f"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="720" fill="url(#constSky)"/>
      <rect y="560" width="1200" height="160" fill="#475569"/>
      <line x1="0" y1="560" x2="1200" y2="560" stroke="#facc15" stroke-width="5" stroke-dasharray="26 18"/>

      <!-- Grua de Obra -->
      <rect x="135" y="135" width="32" height="425" fill="#f59e0b" stroke="#78350f" stroke-width="4"/>
      <rect x="95" y="135" width="465" height="28" fill="#fbbf24" stroke="#78350f" stroke-width="4"/>
      <line x1="470" y1="163" x2="470" y2="275" stroke="#cbd5e1" stroke-width="4"/>
      <rect x="440" y="275" width="62" height="26" rx="4" fill="#94a3b8" stroke="#0f172a" stroke-width="3"/>

      <!-- Edifício em Construção -->
      <rect x="275" y="295" width="360" height="265" rx="8" fill="#334155" stroke="#94a3b8" stroke-width="5"/>
      <line x1="275" y1="385" x2="635" y2="385" stroke="#94a3b8" stroke-width="5"/>
      <line x1="275" y1="475" x2="635" y2="475" stroke="#94a3b8" stroke-width="5"/>
      <rect x="315" y="320" width="75" height="48" fill="#64748b"/>
      <rect x="425" y="320" width="75" height="48" fill="#64748b"/>
      <rect x="530" y="320" width="75" height="48" fill="#64748b"/>
      <rect x="315" y="410" width="75" height="48" fill="#64748b"/>
      <rect x="425" y="410" width="75" height="48" fill="#64748b"/>
      <rect x="530" y="410" width="75" height="48" fill="#64748b"/>

      <!-- Engenheiro e Mestre de Obras -->
      <g transform="translate(700, 465)"><g class="worker-bob">
        <circle cx="20" cy="12" r="13" fill="#fed7aa" stroke="#0f172a" stroke-width="3"/>
        <path d="M 7 10 Q 20 -4 33 10 Z" fill="#facc15"/>
        <rect x="7" y="26" width="26" height="44" rx="6" fill="#f97316" stroke="#0f172a" stroke-width="3"/>
        <rect x="10" y="70" width="9" height="24" fill="#1e293b"/>
        <rect x="22" y="70" width="9" height="24" fill="#1e293b"/>
      </g></g>

      <!-- UPGRADE 1: GÊMEO DIGITAL 3D (BIM) -->
      <g class="sim-upgrade" data-upgrade="const-twin">
        <rect x="780" y="95" width="320" height="190" rx="14" fill="#06162e" stroke="#22d3ee" stroke-width="4"/>
        <text x="940" y="128" font-size="19" font-weight="900" text-anchor="middle" fill="#22d3ee">🪞 GÊMEO DIGITAL BIM</text>
        <rect x="835" y="150" width="210" height="110" fill="rgba(34,211,238,0.12)" stroke="#38bdf8" stroke-width="3"/>
        <line x1="835" y1="186" x2="1045" y2="186" stroke="#22d3ee" stroke-width="2" stroke-dasharray="6 4"/>
        <line x1="835" y1="222" x2="1045" y2="222" stroke="#22d3ee" stroke-width="2" stroke-dasharray="6 4"/>
        <line x1="905" y1="150" x2="905" y2="260" stroke="#34d399" stroke-width="2"/>
        <line x1="975" y1="150" x2="975" y2="260" stroke="#34d399" stroke-width="2"/>
      </g>

      <!-- UPGRADE 2: IMPRESSÃO 3D DE BLOCOS -->
      <g class="sim-upgrade" data-upgrade="const-3d">
        <rect x="840" y="385" width="185" height="175" rx="12" fill="#0f172a" stroke="#34d399" stroke-width="4"/>
        <text x="932" y="414" font-size="16" font-weight="900" text-anchor="middle" fill="#34d399">🧊 IMPRESSÃO 3D</text>
        <rect x="860" y="426" width="145" height="110" rx="6" fill="#020617"/>
        <g class="print-head-move">
          <rect x="920" y="434" width="24" height="24" rx="4" fill="#38bdf8"/>
          <polygon points="926,458 938,458 932,470" fill="#facc15"/>
        </g>
        <rect x="892" y="476" width="80" height="52" rx="4" fill="#34d399" class="print-layer-grow"/>
      </g>

      <!-- UPGRADE 3: DRONE DE INSPEÇÃO -->
      <g class="sim-upgrade" data-upgrade="const-drone">
        <g class="agv-patrol" transform="translate(-40, 0)">
          <rect x="330" y="205" width="76" height="20" rx="8" fill="#22d3ee" stroke="#0f172a" stroke-width="3"/>
          <line x1="315" y1="198" x2="352" y2="198" stroke="#fff" stroke-width="5"/>
          <line x1="384" y1="198" x2="421" y2="198" stroke="#fff" stroke-width="5"/>
          <polygon points="368,225 335,295 401,295" fill="#22d3ee" opacity="0.26"/>
        </g>
      </g>

      <!-- UPGRADE 4: TABLETS INTEGRADOS NO CANTEIRO -->
      <g class="sim-upgrade" data-upgrade="const-tablet">
        <rect x="735" y="492" width="38" height="26" rx="4" fill="#22d3ee" stroke="#fff" stroke-width="2.5"/>
        <line x1="754" y1="490" x2="880" y2="285" stroke="#22d3ee" stroke-width="3" class="electric-flow"/>
        <rect x="665" y="405" width="135" height="44" rx="8" fill="#0c4a6e" stroke="#22d3ee" stroke-width="3"/>
        <text x="732" y="433" font-size="16" font-weight="900" text-anchor="middle" fill="#e0f2fe">📱 PROJETO AO VIVO</text>
      </g>

      <!-- UPGRADE 5: NUVEM DE MATERIAIS E ESTOQUE -->
      <g class="sim-upgrade" data-upgrade="const-cloud">
        <path d="M 555 120 Q 530 120 530 95 Q 530 72 558 68 Q 576 35 626 42 Q 670 22 708 50 Q 748 50 760 85 Q 780 90 775 120 Z"
          fill="#0f294a" stroke="#a855f7" stroke-width="4"/>
        <text x="655" y="94" font-size="19" font-weight="900" text-anchor="middle" fill="#e9d5ff">☁️ ESTOQUE OK</text>
        <line x1="655" y1="120" x2="655" y2="405" stroke="#a855f7" stroke-width="3" class="electric-flow"/>
      </g>
    </svg>`;
  }

  return {
    buildIntroScene,
    buildMiniFactory,
    buildEra1Scene,
    buildEra2Scene,
    buildEra3Scene,
    buildEra4Scene,
    buildChallengeFactory
  };
})();
