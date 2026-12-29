#!/usr/bin/env node
/**
 * Generates Swiss-Minimalist Dark & Light SVG visual suite for @hilalhibrizii:
 *   - assets/hero-{dark,light}.svg
 *   - assets/bento-{dark,light}.svg
 *   - assets/capabilities-{dark,light}.svg
 *   - assets/footer-{dark,light}.svg
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const assetsDir = path.resolve(__dirname, '..', 'assets');
fs.mkdirSync(assetsDir, { recursive: true });

const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

function tokens(mode) {
  return mode === 'dark'
    ? {
        bg: '#171512',
        bg2: '#1d1a16',
        surface: '#201d19',
        ink: '#f2faf5',
        ink2: '#b8c4bb',
        ink3: '#8f978f',
        accent: '#c28a94',
        accent2: '#c9d6ea',
        ok: '#7fc9a0',
        warn: '#FFB300',
        line: '#e8f7ee',
        lineOp: '0.12',
      }
    : {
        bg: '#f6faf7',
        bg2: '#eef7f1',
        surface: '#fbfdfb',
        ink: '#2c271f',
        ink2: '#5e594d',
        ink3: '#6f695c',
        accent: '#663f46',
        accent2: '#4f6480',
        ok: '#2f6b4f',
        warn: '#8a5a1f',
        line: '#3c362a',
        lineOp: '0.15',
      };
}

function buildHero(mode) {
  const isDark = mode === 'dark';
  const t = tokens(mode);

  const pills = [
    { label: 'CTO · Ayalna Inovasi Group', w: 186, accent: true },
    { label: 'Founder · DigitraDev', w: 146 },
    { label: 'Rust · Python · NestJS', w: 158 },
    { label: 'AI & Computer Vision', w: 146 },
  ];
  let px = 56;
  const pillsXml = pills
    .map((p) => {
      const x = px;
      px += p.w + 8;
      const fill = p.accent ? t.accent : t.surface;
      const fillOp = p.accent ? (isDark ? '0.18' : '0.11') : '0.9';
      const stroke = p.accent ? t.accent : t.line;
      const strokeOp = p.accent ? '0.45' : t.lineOp;
      const textFill = p.accent ? t.accent : t.ink2;
      return `<rect x="${x}" y="346" width="${p.w}" height="28" rx="14" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-opacity="${strokeOp}" />
      <text x="${x + p.w / 2}" y="364" text-anchor="middle" fill="${textFill}" font-family="'SFMono-Regular', Consolas, monospace" font-size="10.5" font-weight="600">${esc(p.label)}</text>`;
    })
    .join('\n      ');

  const focusRows = [
    { num: '01', name: 'System Architecture', tag: 'SCALABLE BACKEND', dot: t.accent2, delay: '0s' },
    { num: '02', name: 'Applied AI & Vision', tag: 'AGENTS & CV', dot: '#FFB300', delay: '0.7s' },
    { num: '03', name: 'Local-First & Native', tag: 'RUST · TAURI 2', dot: t.accent, delay: '1.4s' },
  ];
  const focusXml = focusRows
    .map((f, i) => {
      const y = 320 + i * 34;
      return `<line x1="766" y1="${y - 22}" x2="1150" y2="${y - 22}" stroke="${t.line}" stroke-opacity="${t.lineOp}" />
      <text x="770" y="${y}" fill="${t.ink3}" font-family="'SFMono-Regular', Consolas, monospace" font-size="10.5">${f.num}</text>
      <circle cx="804" cy="${y - 3.5}" r="3.4" fill="${f.dot}">
        <animate attributeName="opacity" values="0.4;1;0.4" dur="3s" begin="${f.delay}" repeatCount="indefinite" />
      </circle>
      <text x="820" y="${y}" fill="${t.ink}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="13" font-weight="600">${esc(f.name)}</text>
      <text x="1148" y="${y}" text-anchor="end" fill="${t.ink3}" font-family="'SFMono-Regular', Consolas, monospace" font-size="9.8" letter-spacing="1.1">${esc(f.tag)}</text>`;
    })
    .join('\n      ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="440" viewBox="0 0 1200 440" role="img" aria-label="Hilal Hibrizi — Fullstack Developer, AI Engineer &amp; CTO at PT. Ayalna Inovasi Group">
  <defs>
    <linearGradient id="p-bg-${mode}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${t.bg}" />
      <stop offset="100%" stop-color="${t.bg2}" />
    </linearGradient>
    <linearGradient id="p-bar-${mode}" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${t.accent}" />
      <stop offset="50%" stop-color="${t.accent2}" />
      <stop offset="100%" stop-color="${t.ok}" />
    </linearGradient>
    <radialGradient id="p-glow-${mode}" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${t.accent2}" stop-opacity="${isDark ? '0.20' : '0.14'}" />
      <stop offset="100%" stop-color="${t.accent2}" stop-opacity="0" />
    </radialGradient>
    <pattern id="p-grid-${mode}" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M 48 0 L 0 0 0 48" fill="none" stroke="${t.line}" stroke-opacity="${isDark ? '0.03' : '0.04'}" stroke-width="1" />
    </pattern>
    <clipPath id="p-clip-${mode}">
      <rect x="0.5" y="0.5" width="1199" height="439" rx="16" />
    </clipPath>
  </defs>

  <g clip-path="url(#p-clip-${mode})">
    <rect width="1200" height="440" fill="url(#p-bg-${mode})" />
    <rect width="1200" height="440" fill="url(#p-grid-${mode})" />
    <rect x="0" y="0" width="1200" height="2.5" fill="url(#p-bar-${mode})" />

    <!-- Hairline grid -->
    <line x1="0" y1="68" x2="1200" y2="68" stroke="${t.line}" stroke-opacity="${t.lineOp}" />
    <line x1="728" y1="68" x2="728" y2="440" stroke="${t.line}" stroke-opacity="${t.lineOp}" />
    <path d="M 722 68 H 734 M 728 62 V 74" stroke="${t.accent}" stroke-opacity="0.65" stroke-width="1" />

    <!-- Top bar -->
    <rect x="56" y="18" width="34" height="34" rx="8" fill="${t.accent2}" fill-opacity="${isDark ? '0.18' : '0.14'}" stroke="${t.accent2}" stroke-opacity="0.45" />
    <text x="73" y="39.5" text-anchor="middle" fill="${t.accent2}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="13" font-weight="700">HH</text>
    <text x="104" y="34" fill="${t.ink}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="13.5" font-weight="700">Hilal Hibrizi</text>
    <text x="104" y="48" fill="${t.ink3}" font-family="'SFMono-Regular', Consolas, monospace" font-size="9.5" letter-spacing="1.4">@HILALHIBRIZII</text>

    <rect x="896" y="19" width="254" height="30" rx="15" fill="${t.surface}" fill-opacity="0.7" stroke="${t.line}" stroke-opacity="${isDark ? '0.22' : '0.24'}" />
    <circle cx="915" cy="34" r="3.6" fill="${t.ok}">
      <animate attributeName="opacity" values="0.35;1;0.35" dur="2.2s" repeatCount="indefinite" />
    </circle>
    <text x="928" y="37.5" fill="${t.ink}" font-family="'SFMono-Regular', Consolas, monospace" font-size="9.8" font-weight="600" letter-spacing="1.2">CTO @ AYALNA INOVASI GROUP</text>

    <!-- Left column -->
    <line x1="56" y1="108" x2="82" y2="108" stroke="${t.accent}" stroke-width="1.4" />
    <text x="92" y="112" fill="${t.ink3}" font-family="'SFMono-Regular', Consolas, monospace" font-size="10.5" font-weight="600" letter-spacing="1.6">COMPUTER ENGINEERING · BACKEND &amp; AI ENGINEER</text>

    <text x="56" y="176" fill="${t.ink}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="52" font-weight="700" letter-spacing="-1.5">Hilal <tspan fill="${t.accent}" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">Hibrizi.</tspan></text>
    <text x="56" y="232" fill="${t.ink}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="40" font-weight="700" letter-spacing="-1.1">Architecting <tspan fill="${t.accent2}" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">scalable systems.</tspan></text>

    <text x="56" y="278" fill="${t.ink2}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="14.5">Fullstack Developer &amp; AI Engineer specializing in high-reliability backend</text>
    <text x="56" y="300" fill="${t.ink2}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="14.5">systems (<tspan fill="${t.ink}" font-weight="600">Rust, Python, NestJS, Fastify</tspan>), local-first apps, and <tspan fill="${t.ink}" font-weight="600">computer vision</tspan>.</text>

    <g>
      ${pillsXml}
    </g>

    <text x="56" y="410" fill="${t.ink3}" font-family="'SFMono-Regular', Consolas, monospace" font-size="10" letter-spacing="1.3">KENDARI, INDONESIA  ·  AYALNA.ID  ·  OPEN TO COLLABORATION</text>

    <!-- Right column: Animated Orbiting Geometric Emblem -->
    <g transform="translate(960, 174)">
      <circle cx="0" cy="0" r="88" fill="url(#p-glow-${mode})" />
      <circle cx="0" cy="0" r="84" fill="none" stroke="${t.line}" stroke-opacity="0.16" stroke-dasharray="4 6">
        <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="55s" repeatCount="indefinite" />
      </circle>
      <circle cx="0" cy="0" r="62" fill="none" stroke="${t.accent}" stroke-opacity="0.34" stroke-dasharray="18 10">
        <animateTransform attributeName="transform" type="rotate" from="360 0 0" to="0 0 0" dur="38s" repeatCount="indefinite" />
      </circle>
      <circle cx="0" cy="0" r="40" fill="${t.surface}" stroke="${t.accent2}" stroke-opacity="0.45" stroke-width="1.2" />
      <text x="0" y="7" text-anchor="middle" fill="${t.ink}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="22" font-weight="700" letter-spacing="1">HH</text>

      <!-- Orbiting accent satellites -->
      <g>
        <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="18s" repeatCount="indefinite" />
        <circle cx="84" cy="0" r="4" fill="${t.accent2}" />
        <circle cx="-84" cy="0" r="3" fill="${t.ok}" />
      </g>
      <g>
        <animateTransform attributeName="transform" type="rotate" from="360 0 0" to="0 0 0" dur="13s" repeatCount="indefinite" />
        <circle cx="0" cy="-62" r="3.5" fill="#FFB300" />
      </g>
    </g>

    <text x="770" y="286" fill="${t.ink3}" font-family="'SFMono-Regular', Consolas, monospace" font-size="10" font-weight="600" letter-spacing="1.5">PRIMARY FOCUS AREAS</text>
    ${focusXml}
  </g>

  <rect x="0.5" y="0.5" width="1199" height="439" rx="16" fill="none" stroke="${t.line}" stroke-opacity="${isDark ? '0.16' : '0.18'}" />
</svg>
`;
}

function buildBento(mode) {
  const isDark = mode === 'dark';
  const t = tokens(mode);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="206" viewBox="0 0 1200 206" role="img" aria-label="Hilal Hibrizi Roles, Focus, and Ecosystem">
  <!-- Card 1 -->
  <g transform="translate(0, 0)">
    <rect x="0.5" y="0.5" width="383" height="205" rx="14" fill="${t.surface}" stroke="${t.line}" stroke-opacity="${t.lineOp}" />
    <text x="24" y="30" fill="${t.accent}" font-family="'SFMono-Regular', Consolas, monospace" font-size="10" font-weight="600" letter-spacing="1.4">01 / LEADERSHIP &amp; ROLES</text>
    <line x1="24" y1="48" x2="360" y2="48" stroke="${t.line}" stroke-opacity="0.09" />

    <text x="24" y="76" fill="${t.ink}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="14" font-weight="700">Chief Technology Officer</text>
    <text x="360" y="76" text-anchor="end" fill="${t.accent}" font-family="'SFMono-Regular', Consolas, monospace" font-size="10.5">PT. Ayalna Inovasi Group</text>

    <line x1="24" y1="96" x2="360" y2="96" stroke="${t.line}" stroke-opacity="0.09" />
    <text x="24" y="124" fill="${t.ink}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="14" font-weight="700">Founder</text>
    <text x="360" y="124" text-anchor="end" fill="${t.accent2}" font-family="'SFMono-Regular', Consolas, monospace" font-size="10.5">DigitraDev Studio</text>

    <line x1="24" y1="144" x2="360" y2="144" stroke="${t.line}" stroke-opacity="0.09" />
    <text x="24" y="172" fill="${t.ink}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="14" font-weight="700">Machine Learning Alumnus</text>
    <text x="360" y="172" text-anchor="end" fill="${t.ok}" font-family="'SFMono-Regular', Consolas, monospace" font-size="10.5">Bangkit Academy</text>
  </g>

  <!-- Card 2 -->
  <g transform="translate(404, 0)">
    <rect x="0.5" y="0.5" width="391" height="205" rx="14" fill="${t.surface}" stroke="${t.line}" stroke-opacity="${t.lineOp}" />
    <text x="24" y="30" fill="${t.accent2}" font-family="'SFMono-Regular', Consolas, monospace" font-size="10" font-weight="600" letter-spacing="1.4">02 / ENGINEERING SPECIALTY</text>
    <line x1="24" y1="48" x2="368" y2="48" stroke="${t.line}" stroke-opacity="0.09" />

    <text x="24" y="76" fill="${t.ink}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="13.5" font-weight="700">Scalable Backend Systems</text>
    <text x="368" y="76" text-anchor="end" fill="${t.ink3}" font-family="'SFMono-Regular', Consolas, monospace" font-size="10">Rust · Python · NestJS</text>

    <line x1="24" y1="96" x2="368" y2="96" stroke="${t.line}" stroke-opacity="0.09" />
    <text x="24" y="124" fill="${t.ink}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="13.5" font-weight="700">AI &amp; Computer Vision</text>
    <text x="368" y="124" text-anchor="end" fill="${t.ink3}" font-family="'SFMono-Regular', Consolas, monospace" font-size="10">LLM Agents · Vision</text>

    <line x1="24" y1="144" x2="368" y2="144" stroke="${t.line}" stroke-opacity="0.09" />
    <text x="24" y="172" fill="${t.ink}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="13.5" font-weight="700">Native &amp; Local-First Apps</text>
    <text x="368" y="172" text-anchor="end" fill="${t.ink3}" font-family="'SFMono-Regular', Consolas, monospace" font-size="10">Tauri 2 · SQLite · E2EE</text>
  </g>

  <!-- Card 3 -->
  <g transform="translate(816, 0)">
    <rect x="0.5" y="0.5" width="383" height="205" rx="14" fill="${t.surface}" stroke="${t.line}" stroke-opacity="${t.lineOp}" />
    <text x="24" y="30" fill="${t.ok}" font-family="'SFMono-Regular', Consolas, monospace" font-size="10" font-weight="600" letter-spacing="1.4">03 / ECOSYSTEM &amp; BASE</text>
    <line x1="24" y1="48" x2="360" y2="48" stroke="${t.line}" stroke-opacity="0.09" />

    <circle cx="30" cy="71" r="3.5" fill="${t.ok}">
      <animate attributeName="opacity" values="0.35;1;0.35" dur="2.2s" repeatCount="indefinite" />
    </circle>
    <text x="44" y="76" fill="${t.ink}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="14" font-weight="700">Building @Ayalna-Inovasi-Group</text>

    <line x1="24" y1="96" x2="360" y2="96" stroke="${t.line}" stroke-opacity="0.09" />
    <text x="24" y="124" fill="${t.ink3}" font-family="'SFMono-Regular', Consolas, monospace" font-size="10.5">LOCATION</text>
    <text x="360" y="124" text-anchor="end" fill="${t.ink}" font-family="'SFMono-Regular', Consolas, monospace" font-size="11">Kendari, Indonesia</text>

    <line x1="24" y1="144" x2="360" y2="144" stroke="${t.line}" stroke-opacity="0.09" />
    <text x="24" y="172" fill="${t.ink3}" font-family="'SFMono-Regular', Consolas, monospace" font-size="10.5">ECOSYSTEM HUB</text>
    <text x="360" y="172" text-anchor="end" fill="${t.accent2}" font-family="'SFMono-Regular', Consolas, monospace" font-size="11" font-weight="600">https://ayalna.id</text>
  </g>
</svg>
`;
}

function buildCapabilities(mode) {
  const t = tokens(mode);
  const items = [
    {
      x: 0,
      y: 0,
      tag: '01 · BACKEND & DISTRIBUTED SYSTEMS',
      color: t.accent2,
      title: 'High-Throughput APIs & Architecture',
      l1: 'Designing resilient microservices, role-based access control, real-time sockets,',
      l2: 'and clean database schemas built for reliability under production load.',
      stack: 'Rust  ·  Python  ·  NestJS  ·  Fastify  ·  Node.js  ·  MySQL  ·  PostgreSQL',
    },
    {
      x: 610,
      y: 0,
      tag: '02 · AI ENGINEERING & COMPUTER VISION',
      color: t.warn,
      title: 'Measured AI Agents & Vision Models',
      l1: 'Integrating structured LLM workflows, deterministic document agents,',
      l2: 'and fine-tuned computer vision models into real-world applications.',
      stack: 'LLM Pipelines  ·  Computer Vision  ·  TensorFlow  ·  TFLite  ·  Python',
    },
    {
      x: 0,
      y: 128,
      tag: '03 · FULLSTACK & DESIGN ENGINEERING',
      color: t.accent,
      title: 'Editorial Web Interfaces & Platforms',
      l1: 'Crafting crisp, accessible, high-performance web applications and',
      l2: 'internal operational dashboards with modern TypeScript & React.',
      stack: 'React 19  ·  TypeScript  ·  Vite  ·  Tailwind CSS  ·  REST & WebSockets',
    },
    {
      x: 610,
      y: 128,
      tag: '04 · NATIVE, MOBILE & LOCAL-FIRST',
      color: t.ok,
      title: 'Offline-First Desktop & Android Apps',
      l1: 'Building fast native shells with embedded SQLite, end-to-end encryption,',
      l2: 'and seamless cross-device cloud synchronization.',
      stack: 'Tauri 2  ·  Electron  ·  Kotlin  ·  SQLite  ·  Supabase RLS  ·  Docker',
    },
  ];

  const cards = items
    .map(
      (d) => `
  <g transform="translate(${d.x}, ${d.y})">
    <rect x="0.5" y="0.5" width="589" height="113" rx="14" fill="${t.surface}" stroke="${t.line}" stroke-opacity="${t.lineOp}" />
    <text x="22" y="26" fill="${d.color}" font-family="'SFMono-Regular', Consolas, monospace" font-size="9.8" font-weight="600" letter-spacing="1.3">${esc(d.tag)}</text>
    <text x="22" y="49" fill="${t.ink}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="15.5" font-weight="700">${esc(d.title)}</text>
    <text x="22" y="70" fill="${t.ink2}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="11.8">${esc(d.l1)}</text>
    <text x="22" y="86" fill="${t.ink2}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="11.8">${esc(d.l2)}</text>
    <text x="22" y="103" fill="${t.ink3}" font-family="'SFMono-Regular', Consolas, monospace" font-size="10">${esc(d.stack)}</text>
  </g>`,
    )
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="242" viewBox="0 0 1200 242" role="img" aria-label="Hilal Hibrizi Core Engineering Capabilities">
  ${cards}
</svg>
`;
}

function buildFooter(mode) {
  const isDark = mode === 'dark';
  const t = tokens(mode);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="122" viewBox="0 0 1200 122" role="img" aria-label="Hilal Hibrizi — Engineering precision systems">
  <defs>
    <linearGradient id="pf-grad-${mode}" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${t.accent}" />
      <stop offset="50%" stop-color="${t.accent2}" />
      <stop offset="100%" stop-color="${t.ok}" />
    </linearGradient>
    <clipPath id="pf-clip-${mode}">
      <rect x="0.5" y="0.5" width="1199" height="121" rx="16" />
    </clipPath>
  </defs>
  <g clip-path="url(#pf-clip-${mode})">
    <rect width="1200" height="122" fill="${t.bg}" />
    <rect x="0" y="0" width="1200" height="2.5" fill="url(#pf-grad-${mode})" />
    <rect x="34" y="34" width="54" height="54" rx="12" fill="${t.accent2}" fill-opacity="${isDark ? '0.18' : '0.14'}" stroke="${t.accent2}" stroke-opacity="0.45" />
    <text x="61" y="67.5" text-anchor="middle" fill="${t.accent2}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="19" font-weight="700">HH</text>
    <text x="110" y="57" fill="${t.ink}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="22" font-weight="700" letter-spacing="-0.4">Engineering <tspan fill="${t.accent}" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-weight="400">precision systems</tspan>, built to global standards.</text>
    <text x="110" y="82" fill="${t.ink3}" font-family="'SFMono-Regular', Consolas, monospace" font-size="10.5" letter-spacing="1.1">HILAL HIBRIZI  ·  CTO @ AYALNA INOVASI GROUP  ·  FOUNDER @ DIGITRADEV</text>
    <text x="1162" y="66" text-anchor="end" fill="${t.accent2}" font-family="'SFMono-Regular', Consolas, monospace" font-size="11.5" font-weight="600">ayalna.id</text>
  </g>
  <rect x="0.5" y="0.5" width="1199" height="121" rx="16" fill="none" stroke="${t.line}" stroke-opacity="${isDark ? '0.15' : '0.18'}" />
</svg>
`;
}

for (const mode of ['dark', 'light']) {
  fs.writeFileSync(path.join(assetsDir, `hero-${mode}.svg`), buildHero(mode));
  fs.writeFileSync(path.join(assetsDir, `bento-${mode}.svg`), buildBento(mode));
  fs.writeFileSync(path.join(assetsDir, `capabilities-${mode}.svg`), buildCapabilities(mode));
  fs.writeFileSync(path.join(assetsDir, `footer-${mode}.svg`), buildFooter(mode));
}
console.log('Generated 8 personal profile SVGs for @hilalhibrizii.');
