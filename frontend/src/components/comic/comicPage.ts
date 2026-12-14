import { meMarkup } from "./art";

/*
 * The scroll comic: one page of panels in a 1200 x 2900 box.
 * Classes are hooks for <ComicStage>, which flies a camera across the page and
 * plays each chapter as 3-4 frames. `cap-l` lines are revealed frame by frame.
 * Text uses classes (t, cap, sfx, slab) so it picks up the next/font families.
 */

const INK = "#17130f";

const box = (x: number, y: number, w: number, h: number, fill = "#fff") =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${INK}" stroke-width="4"/>`;

const line = (cls: string, x: number, y: number, size: number, text: string, fill = INK) =>
  `<text class="cap cap-l ${cls}" x="${x}" y="${y}" font-size="${size}" fill="${fill}">${text}</text>`;

const sfx = (cls: string, x: number, y: number, size: number, text: string, fill: string, rotate = -6) =>
  `<text class="sfx ${cls}" x="${x}" y="${y}" text-anchor="middle" font-size="${size}" fill="${fill}" stroke="${INK}" stroke-width="3" paint-order="stroke" transform="rotate(${rotate} ${x} ${y})">${text}</text>`;

const border = (x: number, y: number, w: number, h: number, sw = 8) =>
  `<rect class="ink" x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${INK}" stroke-width="${sw}"/>`;

const dots = (x: number, y: number, w: number, h: number, bg: string, pattern: string, opacity = 0.6) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${bg}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${pattern})" opacity="${opacity}"/>`;

const mortarboard = (x: number, y: number, tassel = "#f6c445") =>
  `<g class="mb" transform="translate(${x} ${y})"><path d="M0 12L34 0L68 12L34 24Z" fill="${INK}"/><rect x="20" y="16" width="28" height="13" fill="${INK}"/><path d="M60 13v20" stroke="${tassel}" stroke-width="3"/></g>`;

const phone = (cls: string, x: number, y: number, inner: string, rotate = 0) =>
  `<g class="${cls}" transform="translate(${x} ${y}) rotate(${rotate})"><rect width="120" height="230" rx="16" fill="${INK}"/><rect x="10" y="28" width="100" height="178" rx="6" fill="#fff"/>${inner}</g>`;

const DEFS = `<defs>
  <pattern id="dY" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r="3" fill="#e0a92e"/></pattern>
  <pattern id="dR" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r="3.2" fill="#a81a2c"/></pattern>
  <pattern id="dC" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r="2.6" fill="#1b7393"/></pattern>
  <pattern id="dK" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="4.5" cy="4.5" r="1.7" fill="${INK}"/></pattern>
  <radialGradient id="glow"><stop offset="0" stop-color="#8fe8ff" stop-opacity=".9"/><stop offset="1" stop-color="#8fe8ff" stop-opacity="0"/></radialGradient>
  <clipPath id="c1"><rect x="20" y="20" width="700" height="520"/></clipPath>
  <clipPath id="c2"><rect x="740" y="20" width="440" height="520"/></clipPath>
  <clipPath id="c3a"><path d="M20 560H640L560 1000H20Z"/></clipPath>
  <clipPath id="c3b"><path d="M660 560H1180V1000H580Z"/></clipPath>
  <clipPath id="c4h"><rect x="40" y="1040" width="1120" height="130"/></clipPath>
  <clipPath id="c4a"><rect x="40" y="1190" width="360" height="300"/></clipPath>
  <clipPath id="c4b"><rect x="420" y="1190" width="360" height="300"/></clipPath>
  <clipPath id="c4c"><rect x="800" y="1190" width="360" height="300"/></clipPath>
  <clipPath id="c4d"><rect x="40" y="1510" width="550" height="290"/></clipPath>
  <clipPath id="c4e"><rect x="610" y="1510" width="550" height="290"/></clipPath>
  <clipPath id="c5"><rect x="20" y="1840" width="740" height="600"/></clipPath>
  <clipPath id="c6"><rect x="780" y="1840" width="400" height="600"/></clipPath>
  <clipPath id="c7"><rect x="20" y="2460" width="1160" height="420"/></clipPath>
  <clipPath id="cbadge"><rect x="938" y="1058" width="86" height="94"/></clipPath>
  <clipPath id="cbrowser"><rect x="757" y="318" width="142" height="78"/></clipPath>
  <clipPath id="cq"><rect width="320" height="102"/></clipPath>
  <path id="cloud" d="M0 50a28 28 0 0 1 28-34a36 36 0 0 1 66 6a26 26 0 0 1 8 50H10a20 20 0 0 1-10-22z"/>
</defs>`;

/* 1 · 2022: college, top 100, 9.16 */
const P1 = `<g class="p1"><g clip-path="url(#c1)">
  ${dots(20, 20, 700, 520, "#f6c445", "dY", 0.55)}
  <circle cx="240" cy="240" r="160" fill="#fff3c4"/>
  <rect x="20" y="472" width="700" height="70" fill="#c9b98a"/>
  <g stroke="${INK}" stroke-width="5" stroke-linejoin="round">
    <rect x="60" y="460" width="360" height="22" fill="#cfc8b6"/><rect x="72" y="440" width="336" height="22" fill="#e2dccb"/>
    <rect x="85" y="236" width="310" height="206" fill="#efe6cf"/>
    <path d="M65 238L240 150L415 238Z" fill="#d7263d"/>
    <g fill="#fff" stroke-width="3.5"><rect x="104" y="262" width="22" height="178"/><rect x="160" y="262" width="22" height="178"/><rect x="216" y="262" width="22" height="178"/><rect x="272" y="262" width="22" height="178"/><rect x="328" y="262" width="22" height="178"/></g>
    <rect x="88" y="238" width="304" height="24" fill="${INK}"/>
  </g>
  <text class="t" x="240" y="224" text-anchor="middle" font-size="30" fill="#fff" letter-spacing="1">DON BOSCO</text>
  <text class="t" x="240" y="256" text-anchor="middle" font-size="15" fill="#f6c445" letter-spacing="1.5">INSTITUTE OF TECHNOLOGY</text>
  <g stroke="${INK}" stroke-width="4"><circle cx="40" cy="430" r="34" fill="#3f9b62"/><circle cx="446" cy="446" r="26" fill="#3f9b62"/></g>
  ${mortarboard(60, 170)}${mortarboard(352, 138)}${mortarboard(440, 205, "#d7263d")}
  ${meMarkup(432, 230, 290, "me-p1")}
  <g class="medal" transform="translate(575 150)">
    <path d="M-28 -80L-10 -28H4L-14 -80Z" fill="#d7263d" stroke="${INK}" stroke-width="3"/><path d="M28 -80L10 -28H-4L14 -80Z" fill="#2a9fc4" stroke="${INK}" stroke-width="3"/>
    <circle r="36" fill="#f6c445" stroke="${INK}" stroke-width="4"/><circle r="27" fill="none" stroke="${INK}" stroke-width="2"/>
    <text class="t" y="-6" text-anchor="middle" font-size="15">TOP</text><text class="t" y="17" text-anchor="middle" font-size="27">100</text>
  </g>
  ${sfx("s1b", 668, 200, 34, "DING!", "#fff", 10)}
  <g class="sheet" transform="translate(296 316) rotate(-8)">
    <rect width="150" height="184" fill="#fff" stroke="${INK}" stroke-width="4"/>
    <text class="t" x="75" y="30" text-anchor="middle" font-size="19">MARKSHEET · BCA</text>
    <path d="M18 52h114M18 72h96M18 92h114M18 112h80M18 132h104" stroke="#b9b2a4" stroke-width="3"/>
    <text class="t" x="18" y="166" font-size="21">FINAL CGPA:</text>
  </g>
  <g class="stamp" transform="translate(405 468) rotate(-14)">
    <circle r="52" fill="rgba(255,255,255,.75)" stroke="#d7263d" stroke-width="7"/><circle r="42" fill="none" stroke="#d7263d" stroke-width="2"/>
    <text class="t" y="-20" text-anchor="middle" font-size="13" fill="#d7263d" letter-spacing="1">CGPA</text>
    <text class="t" y="14" text-anchor="middle" font-size="40" fill="#d7263d">9.16</text>
    <text class="t" y="33" text-anchor="middle" font-size="13" fill="#d7263d" letter-spacing="1">PASSED</text>
  </g>
  ${box(40, 40, 440, 74)}
  ${line("p1a", 56, 72, 25, "2022. A NEW BCA STUDENT...")}
  ${line("p1b", 56, 100, 25, "TOP 100 IN THE WHOLE UNIVERSITY.")}
  ${sfx("s1", 630, 100, 50, "THWACK!", "#d7263d", -8)}
  <g class="p1c-box">${box(40, 490, 360, 40, "#f6c445")}</g>
  ${line("p1c", 54, 518, 22, "...AND GRADUATED WITH A 9.16 CGPA.")}
</g>${border(20, 20, 700, 520)}</g>`;

/* 2 · second year: a perfume site, and he never logged off */
const P2 = `<g class="p2"><g clip-path="url(#c2)">
  ${dots(740, 20, 440, 520, "#1f2b4f", "dC", 0.45)}
  <g stroke="${INK}" stroke-width="5"><rect class="sky" x="1046" y="160" width="118" height="110" fill="#2f4a7c"/></g>
  <circle class="moon" cx="1128" cy="192" r="16" fill="#f6c445"/>
  <circle class="sun" cx="1128" cy="262" r="20" fill="#ffb43a" stroke="${INK}" stroke-width="3"/>
  <path d="M1105 160v110M1046 215h118" stroke="${INK}" stroke-width="5"/><rect x="1046" y="160" width="118" height="110" fill="none" stroke="${INK}" stroke-width="5"/>
  <g class="glyphs" fill="#8fe8ff">
    <text class="t glyph" x="770" y="330" font-size="34">{ }</text><text class="t glyph" x="1120" y="330" font-size="30">&lt;/&gt;</text>
    <text class="t glyph" x="782" y="430" font-size="28">=&gt;</text><text class="t glyph" x="1150" y="420" font-size="40">;</text>
    <text class="t glyph" x="955" y="150" font-size="24">fn()</text>
  </g>
  <g class="thought">
    <g fill="#fff" stroke="${INK}" stroke-width="4">
      <path d="M776 236c-22-6-22-40 2-44c-4-26 30-36 44-18c10-20 44-18 50 4c24-4 36 26 18 40c16 16-2 40-22 32c-10 18-40 16-48 2c-18 12-44 0-44-16z"/>
      <circle cx="906" cy="282" r="9"/><circle cx="924" cy="302" r="6"/>
    </g>
    <rect x="828" y="196" width="16" height="12" fill="#d7263d" stroke="${INK}" stroke-width="3"/>
    <rect x="832" y="206" width="8" height="8" fill="#fff" stroke="${INK}" stroke-width="2"/>
    <rect x="816" y="213" width="40" height="40" rx="9" fill="#f6c445" stroke="${INK}" stroke-width="3"/>
    <text class="t" x="836" y="238" text-anchor="middle" font-size="9">PARFUM</text>
    <text class="t" x="798" y="216" font-size="16" fill="#d7263d">✦</text><text class="t" x="868" y="226" font-size="13" fill="#2a9fc4">✦</text><text class="t" x="864" y="198" font-size="10" fill="#d7263d">✦</text>
  </g>
  <g class="browser">
    <rect x="752" y="300" width="152" height="100" fill="${INK}" stroke="${INK}" stroke-width="4"/>
    <circle cx="762" cy="309" r="3" fill="#d7263d"/><circle cx="772" cy="309" r="3" fill="#f6c445"/><circle cx="782" cy="309" r="3" fill="#3f9b62"/>
    <image href="/projects/gaberina/cover.png" x="757" y="318" width="142" height="78" preserveAspectRatio="xMidYMid slice" clip-path="url(#cbrowser)"/>
  </g>
  ${meMarkup(810, 234, 300, "me-p2")}
  <rect x="740" y="234" width="440" height="306" fill="#1b3a7a" opacity=".3" style="mix-blend-mode:multiply"/>
  <ellipse class="glow" cx="960" cy="560" rx="230" ry="200" fill="url(#glow)" style="mix-blend-mode:screen"/>
  <path d="M826 545L852 470H1068L1094 545Z" fill="#3a3f4a" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
  <circle cx="960" cy="506" r="9" fill="#8fe8ff"/>
  <g class="mugs" stroke="${INK}" stroke-width="3">
    <g class="mug"><rect x="752" y="482" width="26" height="30" fill="#fff"/><path d="M778 488h6v14h-6" fill="none"/></g>
    <g class="mug"><rect x="786" y="482" width="26" height="30" fill="#d7263d"/><path d="M812 488h6v14h-6" fill="none"/></g>
    <g class="mug"><rect x="768" y="452" width="26" height="30" fill="#f6c445"/><path d="M794 458h6v14h-6" fill="none"/></g>
  </g>
  ${box(760, 40, 400, 104)}
  ${line("p2a", 776, 72, 24, "SECOND YEAR.")}
  ${line("p2b", 776, 100, 24, "HE WANTED TO BUILD A PERFUME SITE...")}
  ${line("p2c", 776, 128, 24, "...AND NEVER LOGGED OFF AGAIN.", "#d7263d")}
  ${sfx("s2", 1112, 452, 52, "CLICK!", "#f6c445", 10)}
</g>${border(740, 20, 440, 520)}</g>`;

/* 3 · first gigs: Tech Access (2023), Unite Creatives (2025) */
const P3 = `<g class="p3">
<g clip-path="url(#c3a)">
  ${dots(20, 560, 640, 440, "#2a9fc4", "dC")}
  ${meMarkup(24, 708, 276, "me-p3")}
  ${phone("phone1", 318, 664, `<text class="t" x="60" y="50" text-anchor="middle" font-size="13">NOW PLAYING</text>
    <circle cx="60" cy="98" r="26" fill="#d7263d" stroke="${INK}" stroke-width="4"/><path d="M52 85L72 98L52 111Z" fill="#fff"/>
    <g fill="#2a9fc4"><rect class="bar" x="22" y="138" width="7" height="30"/><rect class="bar" x="34" y="138" width="7" height="30"/><rect class="bar" x="46" y="138" width="7" height="30"/><rect class="bar" x="58" y="138" width="7" height="30"/><rect class="bar" x="70" y="138" width="7" height="30"/><rect class="bar" x="82" y="138" width="7" height="30"/><rect class="bar" x="94" y="138" width="7" height="30"/></g>
    <text class="t" x="60" y="194" text-anchor="middle" font-size="14">MP3 PLAYER · KOTLIN</text>`, -7)}
  ${phone("phone2", 452, 704, `<text class="t" x="60" y="50" text-anchor="middle" font-size="13">WATCHLIST</text>
    <g stroke="${INK}" stroke-width="2.5"><rect x="20" y="60" width="36" height="50" fill="#f6c445"/><rect x="64" y="60" width="36" height="50" fill="#d7263d"/><rect x="20" y="118" width="36" height="50" fill="#2a9fc4"/><rect x="64" y="118" width="36" height="50" fill="#3f9b62"/></g>
    <text class="t" x="60" y="194" text-anchor="middle" font-size="14">REACT NATIVE</text>`, 8)}
  ${box(38, 578, 500, 74)}
  ${line("p3a", 54, 610, 24, "2023: FIRST GIG. TECH ACCESS LEARNING.")}
  ${line("p3b", 54, 638, 23, "ANDROID IN KOTLIN. CROSS-PLATFORM IN REACT NATIVE.")}
  ${sfx("s3", 498, 986, 54, "BZZT!", "#f6c445")}
</g>
<g clip-path="url(#c3b)">
  ${dots(560, 560, 620, 440, "#d7263d", "dR", 1)}
  <g class="trophy" stroke="${INK}" stroke-width="5" stroke-linejoin="round">
    <path d="M975 760h-34a30 30 0 0 0 0 60h20M1105 760h34a30 30 0 0 1 0 60h-20" fill="none"/>
    <path d="M975 742h130v56a65 65 0 0 1-130 0z" fill="#f6c445"/>
    <rect x="1028" y="860" width="24" height="44" fill="#f6c445"/><rect x="996" y="900" width="88" height="26" fill="#f6c445"/>
    <path d="M1040 772l8 16 18 3-13 12 3 18-16-9-16 9 3-18-13-12 18-3z" fill="#fff" stroke-width="3"/>
  </g>
  <g fill="${INK}">
    <circle cx="640" cy="1000" r="34"/><circle cx="706" cy="990" r="30"/><circle cx="770" cy="1002" r="34"/><circle cx="840" cy="988" r="30"/><circle cx="906" cy="1000" r="34"/>
    <circle cx="972" cy="992" r="30"/><circle cx="1040" cy="1002" r="34"/><circle cx="1108" cy="990" r="30"/><circle cx="1172" cy="1000" r="34"/>
  </g>
  <g stroke="${INK}" stroke-width="12" stroke-linecap="round">
    <path class="arm" d="M700 962l-6-28"/><path class="arm" d="M846 960l6-28"/><path class="arm" d="M980 964l-4-28"/><path class="arm" d="M1116 962l8-28"/>
  </g>
  <g class="bubble3">
    <ellipse cx="840" cy="742" rx="132" ry="44" fill="#fff" stroke="${INK}" stroke-width="4"/>
    <path d="M880 782l40 46l-8-50z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M876 780l38 0" stroke="#fff" stroke-width="6"/>
    <text class="t" x="840" y="752" text-anchor="middle" font-size="26">CHALLENGE ACCEPTED!</text>
  </g>
  ${box(716, 578, 446, 74)}
  ${line("p3c", 732, 610, 24, "2025: UNITE CREATIVES. PROGRAMMING")}
  ${line("p3d", 732, 638, 24, "CHALLENGE HEAD FOR A WHOLE COMMUNITY.")}
</g>
<path class="ink" d="M20 560H640L560 1000H20Z" fill="none" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>
<path class="ink" d="M660 560H1180V1000H580Z" fill="none" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>
</g>`;

/* 4 · Newral: intern to engineer, then five pieces of work */
const P4 = `<g class="p4">
<g clip-path="url(#c4h)">
  ${dots(40, 1040, 1120, 130, "#f6c445", "dY")}
  <text class="slab" x="62" y="1128" font-size="58" fill="#d7263d" stroke="${INK}" stroke-width="4" paint-order="stroke">NEWRAL.</text>
  ${line("p4a", 392, 1088, 24, "SEPT 2025. AN EDTECH PLATFORM FULL OF STUDENTS.")}
  ${line("p4b", 392, 1120, 24, "HE WALKED IN AS AN INTERN...")}
  ${line("p4c", 392, 1154, 24, "...AND WAS AN ENGINEER FOUR MONTHS LATER.", "#d7263d")}
  <rect x="930" y="1050" width="214" height="110" rx="10" fill="#fff" stroke="${INK}" stroke-width="4"/>
  <rect x="938" y="1058" width="86" height="94" fill="#f08a3b"/>
  <g clip-path="url(#cbadge)">${meMarkup(930, 1056, 100, "me-badge")}</g>
  <rect x="938" y="1058" width="86" height="94" fill="none" stroke="${INK}" stroke-width="3"/>
  <text class="t" x="1084" y="1080" text-anchor="middle" font-size="15">NEWRAL · ID</text>
  <text class="t role-old" x="1084" y="1120" text-anchor="middle" font-size="28">INTERN</text>
  <g class="promo-stamp" transform="translate(1086 1126) rotate(-12)">
    <rect x="-62" y="-20" width="124" height="40" fill="rgba(255,255,255,.85)" stroke="#d7263d" stroke-width="4"/>
    <text class="t" y="9" text-anchor="middle" font-size="25" fill="#d7263d" letter-spacing="1">ENGINEER</text>
  </g>
</g>${border(40, 1040, 1120, 130, 7)}

<g clip-path="url(#c4a)">
  ${dots(40, 1190, 360, 300, "#3a3530", "dK", 0.3)}
  <g class="flames">
    <path class="flame" d="M74 1262c-10-40 16-50 12-78 26 18 22 40 30 40 4-18 14-30 8-56 34 26 42 62 32 94z" fill="#f6c445" stroke="${INK}" stroke-width="3.5"/>
    <path class="flame" d="M128 1262c-6-26 10-34 8-52 18 12 14 26 20 26 2-12 10-20 6-38 22 18 28 42 20 64z" fill="#d7263d" stroke="${INK}" stroke-width="3"/>
  </g>
  <g class="smoke" fill="#cfc8bd" stroke="${INK}" stroke-width="3"><circle cx="170" cy="1226" r="18"/><circle cx="196" cy="1210" r="14"/></g>
  <rect x="60" y="1262" width="130" height="212" fill="#26221e" stroke="${INK}" stroke-width="5"/>
  <g fill="#55504a" stroke="${INK}" stroke-width="3"><rect x="72" y="1276" width="106" height="30"/><rect x="72" y="1316" width="106" height="30"/><rect x="72" y="1356" width="106" height="30"/><rect x="72" y="1396" width="106" height="30"/></g>
  <circle class="led" cx="86" cy="1291" r="6" fill="#ff5a5a"/><circle class="led" cx="86" cy="1331" r="6" fill="#ff5a5a"/><circle class="led" cx="86" cy="1371" r="6" fill="#ff5a5a"/><circle class="led" cx="86" cy="1411" r="6" fill="#ff5a5a"/>
  <path d="M240 1440a60 60 0 0 1 120 0z" fill="#fff" stroke="${INK}" stroke-width="5"/>
  <path d="M250 1440a50 50 0 0 1 22-41" fill="none" stroke="#3f9b62" stroke-width="10"/>
  <path d="M328 1399a50 50 0 0 1 22 41" fill="none" stroke="#d7263d" stroke-width="10"/>
  <line class="needle" x1="300" y1="1440" x2="346" y2="1422" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
  <circle cx="300" cy="1440" r="7" fill="${INK}"/>
  ${box(198, 1204, 190, 60)}
  ${line("p4d", 210, 1229, 20, "COMPETISHUN WAS")}
  ${line("p4d2", 210, 1253, 20, "MELTING DOWN.")}
  <g class="p4e-box">${box(198, 1270, 190, 34, "#f6c445")}</g>
  ${line("p4e", 208, 1294, 19, "FIXED. FAST + CHEAP.")}
  ${sfx("sa", 215, 1352, 40, "FAAAAHHH!!!", "#f6c445", -7)}
</g>${border(40, 1190, 360, 300, 7)}

<g clip-path="url(#c4b)">
  ${dots(420, 1190, 360, 300, "#f6c445", "dY")}
  <path d="M530 1410L720 1490H530Z" fill="${INK}"/>
  <g class="reel" transform="translate(530 1360)">
    <circle r="70" fill="${INK}"/><circle r="18" fill="#f6c445"/>
    <g fill="#f6c445"><circle cx="0" cy="-43" r="14"/><circle cx="41" cy="-13" r="14"/><circle cx="25" cy="35" r="14"/><circle cx="-25" cy="35" r="14"/><circle cx="-41" cy="-13" r="14"/></g>
  </g>
  <g class="speed" stroke="${INK}" stroke-width="6" stroke-linecap="round"><path d="M436 1320h18M432 1360h22M436 1400h18"/></g>
  <circle cx="690" cy="1408" r="46" fill="#fff" stroke="${INK}" stroke-width="5"/>
  <path d="M690 1368v7M690 1441v7M650 1408h7M723 1408h7" stroke="${INK}" stroke-width="4"/>
  <line class="hand-h" x1="690" y1="1408" x2="690" y2="1384" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
  <line class="hand-m" x1="690" y1="1408" x2="718" y2="1408" stroke="#d7263d" stroke-width="4" stroke-linecap="round"/>
  <circle cx="690" cy="1408" r="5" fill="${INK}"/>
  ${box(436, 1204, 328, 60)}
  ${line("p4v", 448, 1229, 19, "THE VIDEO PIPELINE TOOK ALL NIGHT.")}
  ${line("p4v2", 448, 1253, 19, "HE REBUILT IT. NOW IT TAKES MINUTES.")}
  ${sfx("sb", 560, 1480, 40, "WHOOSH!", "#d7263d", -4)}
</g>${border(420, 1190, 360, 300, 7)}

<g clip-path="url(#c4c)">
  ${dots(800, 1190, 360, 300, "#2a9fc4", "dC")}
  <use href="#cloud" transform="translate(820 1300) scale(1.25)" fill="#cfc8bd" stroke="${INK}" stroke-width="3"/>
  <use href="#cloud" transform="translate(1000 1376) scale(1.3)" fill="#fff" stroke="${INK}" stroke-width="3"/>
  <text class="t" x="884" y="1368" text-anchor="middle" font-size="24">GCP</text>
  <text class="t" x="1067" y="1448" text-anchor="middle" font-size="24">AWS</text>
  <path class="arc" d="M900 1302Q990 1240 1065 1384" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="10 9"/>
  <g fill="#f6c445" stroke="${INK}" stroke-width="3"><rect class="box" x="850" y="1302" width="20" height="20"/><rect class="box" x="874" y="1296" width="20" height="20"/><rect class="box" x="898" y="1304" width="20" height="20"/><rect class="box" x="862" y="1278" width="20" height="20"/><rect class="box" x="886" y="1274" width="20" height="20"/></g>
  ${box(816, 1204, 328, 60)}
  ${line("p4m", 828, 1229, 20, "A WHOLE FLEET OF SERVICES,")}
  ${line("p4m2", 828, 1253, 20, "MOVED FROM GCP TO AWS.")}
  ${sfx("sc", 900, 1480, 40, "FWOOSH!", "#fff", -5)}
</g>${border(800, 1190, 360, 300, 7)}

<g clip-path="url(#c4d)">
  ${dots(40, 1510, 550, 290, "#d7263d", "dR", 1)}
  <g stroke="${INK}" stroke-width="4">
    <rect x="66" y="1600" width="90" height="150" rx="10" fill="#fff"/><rect x="200" y="1600" width="90" height="150" rx="10" fill="#fff"/><rect x="334" y="1600" width="90" height="150" rx="10" fill="#fff"/>
  </g>
  <g stroke="#b9b2a4" stroke-width="4"><path d="M80 1626h62M80 1644h44M214 1626h62M214 1644h50M348 1626h62M348 1644h40"/></g>
  <g stroke="${INK}" stroke-width="3"><rect x="80" y="1668" width="62" height="40" fill="#f6c445"/><rect x="214" y="1668" width="62" height="40" fill="#2a9fc4"/><rect x="348" y="1668" width="62" height="40" fill="#3f9b62"/></g>
  <g class="oldflow"><path d="M112 1760C40 1690 260 1600 180 1710S340 1570 300 1715S440 1760 384 1640" fill="none" stroke="${INK}" stroke-width="3" stroke-dasharray="6 5"/>
    <text class="t" x="250" y="1592" font-size="26" fill="#fff" stroke="${INK}" stroke-width="2" paint-order="stroke">?!</text></g>
  <g class="newflow" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none"><path class="nf" d="M160 1688H196"/><path class="nf" d="M294 1688H330"/>
    <path d="M186 1678l10 10l-10 10M320 1678l10 10l-10 10"/></g>
  <path class="loop" d="M379 1756C379 1792 111 1792 111 1756" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
  <path class="loop-head" d="M101 1766l10-12l10 12" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
  <g fill="#f6c445" stroke="${INK}" stroke-width="3"><circle class="kid" cx="170" cy="1782" r="8"/><circle class="kid" cx="220" cy="1784" r="8"/><circle class="kid" cx="270" cy="1784" r="8"/><circle class="kid" cx="320" cy="1782" r="8"/></g>
  <path d="M446 1610V1772H582" fill="none" stroke="${INK}" stroke-width="4"/>
  <g fill="#f6c445" stroke="${INK}" stroke-width="3"><rect class="bar4" x="460" y="1732" width="22" height="40"/><rect class="bar4" x="490" y="1712" width="22" height="60"/><rect class="bar4" x="520" y="1682" width="22" height="90"/><rect class="bar4" x="550" y="1647" width="22" height="125"/></g>
  ${box(56, 1524, 372, 60)}
  ${line("p4f", 68, 1549, 20, "HE REWROTE THE WHOLE STUDENT FLOW.")}
  ${line("p4g", 68, 1573, 20, "STUDENTS KEPT COMING BACK.")}
  ${sfx("sdd", 508, 1594, 40, "YESSS!", "#f6c445", 6)}
</g>${border(40, 1510, 550, 290, 7)}

<g clip-path="url(#c4e)">
  ${dots(610, 1510, 550, 290, "#2b2a55", "dC", 0.4)}
  <g stroke="#8fe8ff" stroke-width="4" stroke-linecap="round">
    <path class="net" d="M900 1690L720 1650"/><path class="net" d="M900 1690L760 1750"/><path class="net" d="M900 1690L1000 1620"/>
    <path class="net" d="M900 1690L1100 1684"/><path class="net" d="M900 1690L1050 1756"/><path class="net" d="M900 1690L870 1765"/>
    <path class="net" d="M720 1650L760 1750"/><path class="net" d="M1000 1620L1100 1684"/><path class="net" d="M1100 1684L1050 1756"/>
  </g>
  <g stroke="${INK}" stroke-width="4">
    <circle class="node" cx="720" cy="1650" r="18" fill="#d7263d"/><circle class="node" cx="760" cy="1750" r="16" fill="#fff"/><circle class="node" cx="1000" cy="1620" r="18" fill="#2a9fc4"/>
    <circle class="node" cx="1100" cy="1684" r="16" fill="#3f9b62"/><circle class="node" cx="1050" cy="1756" r="18" fill="#fff"/><circle class="node" cx="870" cy="1765" r="14" fill="#d7263d"/>
    <circle class="node" cx="900" cy="1690" r="34" fill="#f6c445"/>
  </g>
  <text class="t" x="900" y="1703" text-anchor="middle" font-size="36">S</text>
  ${box(626, 1524, 390, 60)}
  ${line("p4s", 638, 1549, 20, "AND AT LAST: SYNAPPSES.")}
  ${line("p4s2", 638, 1573, 19, "A PLATFORM FOR CREATORS. BUILT FROM SCRATCH.")}
  ${sfx("sd", 1110, 1606, 50, "ZAP!", "#f6c445", 8)}
</g>${border(610, 1510, 550, 290, 7)}
</g>`;

const chat = (cls: string, x: number, y: number, w: number, text: string, fill: string) =>
  `<g class="chat ${cls}" transform="translate(${x} ${y})"><rect width="${w}" height="38" rx="12" fill="${fill}" stroke="${INK}" stroke-width="3"/><path d="M8 38l-6 12l18-12" fill="${fill}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><text class="t" x="${w / 2}" y="26" text-anchor="middle" font-size="18">${text}</text></g>`;

/* 5 · now: EyeSetu */
const P5 = `<g class="p5"><g clip-path="url(#c5)">
  ${dots(20, 1840, 740, 600, "#2a9fc4", "dC", 0.7)}
  ${meMarkup(16, 2112, 314, "me-p5")}
  ${phone("ph", 346, 1966, `<text class="t" x="60" y="46" text-anchor="middle" font-size="13">PATIENT</text>
    <path d="M30 90q30-28 60 0q-30 28-60 0z" fill="none" stroke="#20567d" stroke-width="5"/><circle cx="60" cy="90" r="9" fill="none" stroke="#20567d" stroke-width="5"/>
    <g class="bookbtn"><rect x="24" y="150" width="72" height="28" rx="7" fill="#3f9b62" stroke="${INK}" stroke-width="3"/><text class="t" x="60" y="170" text-anchor="middle" font-size="17" fill="#fff">BOOK</text></g>
    <g class="booked"><rect x="18" y="146" width="84" height="36" rx="8" fill="#f6c445" stroke="${INK}" stroke-width="3"/><text class="t" x="60" y="170" text-anchor="middle" font-size="16">BOOKED ✓</text></g>`)}
  ${phone("ph", 480, 1936, `<text class="t" x="60" y="46" text-anchor="middle" font-size="13">OPTOMETRIST</text>
    <g stroke="${INK}" stroke-width="3"><rect x="22" y="64" width="16" height="16" fill="#3f9b62"/><rect x="22" y="94" width="16" height="16" fill="#3f9b62"/><rect x="22" y="124" width="16" height="16" fill="#fff"/></g>
    <path d="M46 72h44M46 102h40M46 132h44" stroke="#b9b2a4" stroke-width="4"/><path d="M28 76l4 4l8-10M28 106l4 4l8-10" stroke="#fff" stroke-width="3" fill="none"/>
    <text class="t" x="60" y="186" text-anchor="middle" font-size="15">HOME EYE TEST</text>`)}
  ${phone("ph", 614, 1966, `<text class="t" x="60" y="46" text-anchor="middle" font-size="13">DOCTOR</text>
    <path d="M24 66h72M24 84h60M24 102h72M24 120h50" stroke="#b9b2a4" stroke-width="4"/><path d="M28 156q12-18 22 0t22 0t20-6" fill="none" stroke="#20567d" stroke-width="3"/>
    <text class="t" x="60" y="190" text-anchor="middle" font-size="15">TELECONSULT</text>`)}
  ${chat("c1", 352, 2218, 196, "BOOKED FOR 11 AM ✓", "#dcf8c6")}
  ${chat("c2", 400, 2272, 190, "PATIENT REPLIED!", "#fff")}
  ${chat("c3", 356, 2326, 214, "NEW PARTNER REFERRAL", "#dcf8c6")}
  <g class="crm" transform="translate(604 2220)"><rect width="140" height="34" fill="#fff" stroke="${INK}" stroke-width="3"/><text class="t" x="70" y="23" text-anchor="middle" font-size="16">LEAD</text></g>
  <g class="crm" transform="translate(604 2262)"><rect width="140" height="34" fill="#f6c445" stroke="${INK}" stroke-width="3"/><text class="t" x="70" y="23" text-anchor="middle" font-size="16">BOOKED</text></g>
  <g class="crm" transform="translate(604 2304)"><rect width="140" height="34" fill="#3f9b62" stroke="${INK}" stroke-width="3"/><text class="t" x="70" y="23" text-anchor="middle" font-size="16" fill="#fff">FOLLOWED UP ✓</text></g>
  ${box(40, 1860, 560, 74, "#f6c445")}
  ${line("p5a", 56, 1892, 26, "SEPT 2026 → NOW: EYESETU.")}
  ${line("p5b", 56, 1922, 26, "SOLE ENGINEER. THE WHOLE PRODUCT, END TO END.")}
  ${sfx("s5", 590, 2424, 62, "SHIP IT!", "#f6c445", -5)}
</g>${border(20, 1840, 740, 600)}</g>`;

const card = (cls: string, y: number, img: string, label: string, labelW: number) =>
  `<g class="qcard ${cls}" transform="translate(820 ${y})"><g clip-path="url(#cq)"><image href="${img}" width="320" height="102" preserveAspectRatio="xMidYMid slice"/><rect width="320" height="102" fill="url(#dK)" opacity=".14"/></g><rect width="320" height="102" fill="none" stroke="${INK}" stroke-width="5"/><rect x="10" y="67" width="${labelW}" height="28" fill="#f6c445" stroke="${INK}" stroke-width="3"/><text class="t" x="18" y="88" font-size="20">${label}</text></g>`;

/* 6 · side quests */
const P6 = `<g class="p6"><g clip-path="url(#c6)">
  ${dots(780, 1840, 400, 600, "#d7263d", "dR", 1)}
  ${box(800, 1860, 360, 74)}
  ${line("p6a", 816, 1892, 27, "AFTER HOURS:")}
  ${line("p6b", 816, 1922, 27, "FOUR SIDE QUESTS.")}
  ${card("q1", 1952, "/projects/makevideosmall/cover.png", "MAKE VIDEO SMALL", 196)}
  ${card("q2", 2070, "/projects/ciphersprint/cover.png", "CIPHERSPRINT", 150)}
  ${card("q3", 2188, "/projects/gaberina/cover.png", "GABERINA", 118)}
  ${card("q4", 2306, "/projects/seomaxxing/cover.png", "SEOMAXXING", 140)}
  <g class="sticker" transform="translate(1086 2188) rotate(10)">
    <polygon points="0,-52 13,-30 38,-38 32,-13 54,0 32,13 38,38 13,30 0,52 -13,30 -38,38 -32,13 -54,0 -32,-13 -38,-38 -13,-30" fill="#fff" stroke="${INK}" stroke-width="3"/>
    <text class="t" y="-4" text-anchor="middle" font-size="13" fill="#d7263d">YES, THE</text><text class="t" y="12" text-anchor="middle" font-size="13" fill="#d7263d">PERFUME SITE!</text>
  </g>
</g>${border(780, 1840, 400, 600)}</g>`;

/* 7 · to be continued */
const P7 = `<g class="p7"><g clip-path="url(#c7)">
  ${dots(20, 2460, 1160, 420, "#2b2a55", "dC", 0.5)}
  <circle cx="1110" cy="2540" r="46" fill="#f6c445"/><circle cx="1110" cy="2540" r="46" fill="url(#dY)"/>
  <path fill="${INK}" d="M20 2880V2740h60v-40h50v70h60V2680h80v100h40v-50h60v150zM560 2880V2730h70v-40h50v190zm560 0V2720h60v160z"/>
  <g fill="#f6c445"><rect x="96" y="2756" width="9" height="13"/><rect x="214" y="2704" width="9" height="13"/><rect x="590" y="2750" width="9" height="13"/></g>
  ${meMarkup(720, 2540, 330, "me-p7")}
  <use class="dog7" href="#dog" x="1010" y="2756" width="130" height="122"/>
  <g class="tbc">
    <text class="t" x="60" y="2600" font-size="112" fill="#f6c445" stroke="${INK}" stroke-width="5" paint-order="stroke">TO BE</text>
    <text class="t" x="60" y="2710" font-size="112" fill="#f6c445" stroke="${INK}" stroke-width="5" paint-order="stroke">CONTINUED...</text>
  </g>
  ${line("p7a", 64, 2776, 30, "THE FULL FILE IS ON THE NEXT PAGE ↓", "#fff")}
</g>${border(20, 2460, 1160, 420)}</g>`;

export const COMIC_PAGE = `${DEFS}<rect width="1200" height="2900" fill="#f2e6c9"/>${P1}${P2}${P3}${P4}${P5}${P6}${P7}`;

/** Camera targets: [x, y, width, height] in page units. */
export const SHOTS = {
  p1a: [20, 20, 470, 520],
  p1b: [300, 20, 420, 520],
  p1c: [200, 250, 520, 290],
  p1: [20, 20, 700, 520],
  p2: [740, 20, 440, 520],
  p3l: [20, 560, 640, 440],
  p3r: [560, 560, 620, 440],
  p4h: [20, 1020, 1160, 170],
  a: [40, 1190, 360, 300],
  b: [420, 1190, 360, 300],
  c: [800, 1190, 360, 300],
  d: [40, 1510, 550, 290],
  e: [610, 1510, 550, 290],
  p5: [20, 1840, 740, 600],
  p6: [780, 1840, 400, 600],
  p7: [20, 2460, 1160, 420],
} as const;
