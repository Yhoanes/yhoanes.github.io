import * as THREE from './vendor/three.module.min.js';

export const IDE_THEMES = {
  antigravity: {
    id: 'antigravity',
    name: 'Antigravity',
    fullName: 'Antigravity for Android',
    pkg: 'com.agy',
    port: '127.0.0.1:45157',
    engine: 'Rust agy-box · Live Voice WebRTC',
    accent: '#4c8dff',
    accent2: '#f59e0b',
    chassisColor: 0x242e40, // Space Cobalt Titanium
    chassisRough: 0.22,
    chipLabel: 'AGY-BOX // GHIDRA 12.1',
    url: 'antigravity-android/',
    logoUrl: new URL('../antigravity-android/assets/logo.png', import.meta.url).href,
    auraMode: 'levitate'
  },
  opencode: {
    id: 'opencode',
    name: 'OpenCode',
    fullName: 'OpenCode for Android',
    pkg: 'com.oc.ide',
    port: '127.0.0.1:45167',
    engine: 'Pure Bionic /system/bin/linker64',
    accent: '#38bdf8',
    accent2: '#34d399',
    chassisColor: 0x333c48, // Brushed Natural Silver-Slate Titanium
    chassisRough: 0.20,
    chipLabel: 'PURE BIONIC // OC-BOX',
    url: 'opencode-android/',
    logoUrl: new URL('../opencode-android/assets/logo.png', import.meta.url).href,
    auraMode: 'grid'
  },
  claude: {
    id: 'claude',
    name: 'Claude Code',
    fullName: 'Claude Code for Android',
    pkg: 'com.cc.ide',
    port: '127.0.0.1:45177',
    engine: 'Official Full-Editor + Keystore GCM',
    accent: '#e07a5f',
    accent2: '#f4a261',
    chassisColor: 0x382a24, // Warm Desert-Bronze Titanium
    chassisRough: 0.25,
    chipLabel: 'KEYSTORE GCM // CC-BOX',
    url: 'claude-android/',
    logoUrl: new URL('../claude-android/assets/logo.png', import.meta.url).href,
    auraMode: 'embers'
  },
  codex: {
    id: 'codex',
    name: 'Codex',
    fullName: 'Codex for Android',
    pkg: 'com.ce.ide',
    port: '127.0.0.1:45197',
    engine: 'GPT-6 Code Mode + O(1) Pak',
    accent: '#10b981',
    accent2: '#2dd4bf',
    chassisColor: 0x1e2524, // Anodized Graphite-Emerald Titanium
    chassisRough: 0.23,
    chipLabel: 'CODE MODE // PAK 1.4MS',
    url: 'codex-android/',
    logoUrl: new URL('../codex-android/assets/logo.png', import.meta.url).href,
    auraMode: 'pulse'
  },
  deepseek: {
    id: 'deepseek',
    name: 'DeepSeek',
    fullName: 'DeepSeek for Android',
    pkg: 'com.ds.ide',
    port: '127.0.0.1:45187',
    engine: 'DeepSeek Desktop + Rust Zstd JNI',
    accent: '#4d6bfe',
    accent2: '#38bdf8',
    chassisColor: 0x1b2642, // Deep Ocean Sapphire Titanium
    chassisRough: 0.21,
    chipLabel: 'MMAP ZSTD // CORDIS HMR',
    url: 'deepseek-android/',
    logoUrl: new URL('../deepseek-android/assets/logo.png', import.meta.url).href,
    auraMode: 'ocean'
  },
  zcode: {
    id: 'zcode',
    name: 'ZCode',
    fullName: 'ZCode for Android',
    pkg: 'com.zc.ide',
    port: '127.0.0.1:45207',
    engine: 'ZCode v4 React 19 + Pure Black OLED',
    accent: '#a855f7',
    accent2: '#ec4899',
    chassisColor: 0x121118, // Stealth Matte-Black PVD Titanium
    chassisRough: 0.28,
    chipLabel: 'GLM-5.4 // SECRETSTORE',
    url: 'zcode-android/',
    logoUrl: new URL('../zcode-android/assets/logo.png', import.meta.url).href,
    auraMode: 'plasma'
  }
};

// Preload all 6 official app icons so they render crisp inside the 3D OLED screen
const LOGO_CACHE = {};
function preloadLogos() {
  Object.values(IDE_THEMES).forEach((t) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => { LOGO_CACHE[t.id] = img; };
    img.src = t.logoUrl;
  });
}
preloadLogos();

function makeRoundedRectShape(w, h, r) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function fitText(ctx, text, maxW) {
  if (ctx.measureText(text).width <= maxW) return text;
  let s = text;
  while (s.length > 4 && ctx.measureText(s + '…').width > maxW) {
    s = s.slice(0, -1);
  }
  return s + '…';
}

function drawClippedLogo(ctx, id, x, y, size, radius, fallbackAccent, fallbackLetters) {
  const img = LOGO_CACHE[id];
  ctx.save();
  roundRect(ctx, x, y, size, size, radius);
  ctx.clip();
  if (img && img.complete && img.naturalWidth > 0) {
    ctx.drawImage(img, x, y, size, size);
  } else {
    ctx.fillStyle = fallbackAccent + '33';
    ctx.fillRect(x, y, size, size);
    ctx.fillStyle = '#ffffff';
    ctx.font = `700 ${Math.round(size * 0.42)}px "Plus Jakarta Sans", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(fallbackLetters, x + size / 2, y + size / 2);
  }
  ctx.restore();
}

function buildStudioEnvironment(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x06090f);

  const mkPanel = (color, intensity, w, h, pos, look) => {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(intensity),
      side: THREE.DoubleSide
    });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    m.position.set(pos[0], pos[1], pos[2]);
    m.lookAt(look[0], look[1], look[2]);
    envScene.add(m);
  };

  mkPanel(0xe2e8f0, 2.5, 11, 4, [0, 6.5, 4], [0, 0, 0]);
  mkPanel(0x60a5fa, 2.6, 3.2, 10, [-6.5, 1.5, 3], [0, 0, 0]);
  mkPanel(0xfbbf24, 1.8, 3.2, 9, [6.5, -1, 3], [0, 0, 0]);
  mkPanel(0x94a3b8, 1.2, 9, 6, [0, -5.5, -4], [0, 0, 0]);

  const rt = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  return rt.texture;
}

function drawSiliconDieTexture(canvas, theme) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  ctx.fillStyle = '#080c14';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = theme.accent + '30';
  ctx.lineWidth = 1;
  for (let i = 24; i < w; i += 24) {
    ctx.beginPath(); ctx.moveTo(i, 20); ctx.lineTo(i, h - 20); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(20, i); ctx.lineTo(w - 20, i); ctx.stroke();
  }

  const pad = 42;
  const cw = (w - pad * 2 - 24) / 2;
  const ch = (h - 210) / 2;
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 2; c++) {
      const bx = pad + c * (cw + 24);
      const by = 40 + r * (ch + 16);
      ctx.fillStyle = 'rgba(18, 26, 42, 0.94)';
      ctx.fillRect(bx, by, cw, ch);
      ctx.strokeStyle = theme.accent;
      ctx.lineWidth = 2;
      ctx.strokeRect(bx, by, cw, ch);
      ctx.fillStyle = theme.accent + '24';
      for (let k = 10; k < ch - 12; k += 14) {
        ctx.fillRect(bx + 8, by + k, cw - 16, 6);
      }
    }
  }

  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#f1f5f9';
  ctx.font = '700 32px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('ARM64 BIONIC', w / 2, h - 92);

  ctx.fillStyle = theme.accent;
  ctx.font = '600 19px "JetBrains Mono", monospace';
  ctx.fillText(theme.chipLabel, w / 2, h - 56);

  ctx.fillStyle = '#8492a6';
  ctx.font = '500 15px "JetBrains Mono", monospace';
  ctx.fillText('DIRECT KERNEL EXECVE() · 0 PROOT', w / 2, h - 26);
}

// ============================================================================
// 6 AUTHENTIC, DISTINCT NATIVE APP HOME / CHAT INTERFACES FOR THE 3D OLED
// ============================================================================
function drawAuthenticAppScreen(ctx, w, h, theme, elapsed) {
  ctx.save();
  ctx.textBaseline = 'alphabetic';

  const id = theme.id;
  const typingDots = '.'.repeat((Math.floor(elapsed * 2.5) % 3) + 1);

  if (id === 'antigravity') {
    // 1. ANTIGRAVITY FOR ANDROID: Deep Obsidian + Spectral Blue/Gold Welcome, Agent Steps & Live Voice Orb
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#0a0e17');
    bg.addColorStop(0.45, '#0d1320');
    bg.addColorStop(1, '#080b12');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Spectral top aura
    const rg = ctx.createRadialGradient(w / 2, 220, 10, w / 2, 220, 320);
    rg.addColorStop(0, 'rgba(76, 141, 255, 0.24)');
    rg.addColorStop(0.55, 'rgba(245, 158, 11, 0.08)');
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, w, 540);

    // Top Android + App Bar
    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 18px "JetBrains Mono", monospace';
    ctx.textAlign = 'left'; ctx.fillText('9:41 · ARM64', 38, 46);
    ctx.textAlign = 'right'; ctx.fillStyle = '#4c8dff'; ctx.fillText('● Gemini 4 Carbon', w - 38, 46);

    // Top Workspace Selector Pill
    roundRect(ctx, 36, 72, w - 72, 56, 16);
    ctx.fillStyle = 'rgba(22, 29, 44, 0.88)'; ctx.fill();
    ctx.strokeStyle = 'rgba(76, 141, 255, 0.32)'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = '#e2e8f0'; ctx.font = '600 20px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'left'; ctx.fillText('☰  antigravity-android', 58, 107);
    ctx.fillStyle = '#60a5fa'; ctx.font = '600 16px "JetBrains Mono", monospace';
    ctx.textAlign = 'right'; ctx.fillText('High Effort ▾', w - 56, 106);

    // Centered Hero App Icon + Greeting (Home / Chat Start)
    drawClippedLogo(ctx, 'antigravity', w / 2 - 48, 160, 96, 24, '#4c8dff', 'AG');
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f8fafc'; ctx.font = '700 32px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Antigravity IDE', w / 2, 294);
    ctx.fillStyle = '#94a3b8'; ctx.font = '500 19px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Autonomous Agent · Ghidra 12.1.4 · agy-box', w / 2, 326);

    // User Chat Bubble
    roundRect(ctx, 130, 362, w - 166, 76, 20);
    ctx.fillStyle = '#1e3a8a'; ctx.fill();
    ctx.fillStyle = '#f1f5f9'; ctx.font = '500 19px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('Decompile libengine.so & optimize', 154, 395);
    ctx.fillText('ARM64 LSE atomics on-device', 154, 421);

    // Live Agent Steps Checklist Card
    roundRect(ctx, 36, 458, w - 72, 246, 20);
    ctx.fillStyle = 'rgba(17, 23, 36, 0.95)'; ctx.fill();
    ctx.strokeStyle = 'rgba(76, 141, 255, 0.42)'; ctx.stroke();

    ctx.fillStyle = '#60a5fa'; ctx.font = '700 17px "JetBrains Mono", monospace';
    ctx.fillText('⚡ ORCHESTRATOR · 4/4 STEPS', 58, 494);

    const steps = [
      ['✓', '#34d399', 'Triage ELF64 via Craft Anything (335 MCP)'],
      ['✓', '#34d399', 'Ghidra 12.1.4 sleigh decompile (48 ms)'],
      ['✓', '#34d399', 'Compile -march=armv8.1-a via agy-box'],
      ['●', '#f59e0b', `Streaming voice walkthrough${typingDots}`]
    ];
    ctx.font = '500 18px "Plus Jakarta Sans", sans-serif';
    steps.forEach(([ic, col, txt], idx) => {
      const sy = 534 + idx * 40;
      ctx.fillStyle = col; ctx.fillText(ic, 58, sy);
      ctx.fillStyle = idx === 3 ? '#ffffff' : '#cbd5e1';
      ctx.fillText(fitText(ctx, txt, w - 150), 86, sy);
    });

    // Live WebRTC Voice Floating Pill
    roundRect(ctx, 36, 724, w - 72, 86, 22);
    ctx.fillStyle = 'rgba(28, 39, 62, 0.92)'; ctx.fill();
    ctx.strokeStyle = '#4c8dff'; ctx.stroke();
    ctx.fillStyle = '#e2e8f0'; ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('🎙️ Live Voice Active', 60, 774);
    for (let b = 0; b < 14; b++) {
      const bh = 12 + 34 * Math.abs(Math.sin(elapsed * 5 + b * 0.55));
      roundRect(ctx, w - 250 + b * 14, 767 - bh / 2, 8, bh, 4);
      ctx.fillStyle = b % 2 === 0 ? '#60a5fa' : '#f59e0b';
      ctx.fill();
    }

    // Bottom Chat Composer
    roundRect(ctx, 36, 832, w - 72, 92, 26);
    ctx.fillStyle = '#131a29'; ctx.fill();
    ctx.strokeStyle = 'rgba(100, 130, 180, 0.4)'; ctx.stroke();
    ctx.fillStyle = '#64748b'; ctx.font = '500 20px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Ask Antigravity or use /boost…', 64, 885);
    ctx.beginPath(); ctx.arc(w - 82, 878, 24, 0, Math.PI * 2);
    ctx.fillStyle = '#4c8dff'; ctx.fill();
    ctx.fillStyle = '#061024'; ctx.font = '700 22px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('↑', w - 82, 886);

  } else if (id === 'opencode') {
    // 2. OPENCODE FOR ANDROID: Crisp Terminal-Modernist Slate + Tabs + Live Green/Red Diff + 75+ Providers Chat
    ctx.fillStyle = '#0c1015';
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#94a3b8'; ctx.font = '600 18px "JetBrains Mono", monospace';
    ctx.textAlign = 'left'; ctx.fillText('9:41 · com.oc.ide', 38, 46);
    ctx.textAlign = 'right'; ctx.fillStyle = '#38bdf8'; ctx.fillText('PURE BIONIC :45167', w - 38, 46);

    // Top OpenCode Header + Session Tabs
    roundRect(ctx, 32, 68, w - 64, 62, 14);
    ctx.fillStyle = '#141b24'; ctx.fill();
    drawClippedLogo(ctx, 'opencode', 46, 80, 38, 8, '#38bdf8', 'OC');
    ctx.fillStyle = '#f1f5f9'; ctx.font = '700 21px "JetBrains Mono", monospace';
    ctx.textAlign = 'left'; ctx.fillText('opencode v2.4', 98, 106);
    roundRect(ctx, w - 210, 82, 162, 34, 8);
    ctx.fillStyle = 'rgba(56, 189, 248, 0.16)'; ctx.fill();
    ctx.fillStyle = '#38bdf8'; ctx.font = '600 15px "JetBrains Mono", monospace';
    ctx.textAlign = 'center'; ctx.fillText('75+ Providers', w - 129, 104);

    // Live Code Diff Viewer Card (Signature OpenCode look!)
    roundRect(ctx, 32, 148, w - 64, 290, 16);
    ctx.fillStyle = '#090d12'; ctx.fill();
    ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 2; ctx.stroke();
    ctx.textAlign = 'left';
    ctx.fillStyle = '#94a3b8'; ctx.font = '600 16px "JetBrains Mono", monospace';
    ctx.fillText('DIFF  src/runtime/bionic_exec.rs   +18  -4', 52, 182);

    const diffLines = [
      ['rgba(239,68,68,0.16)', '#f87171', '- let sh = Command::new("proot-distro");'],
      ['rgba(16,185,129,0.18)', '#34d399', '+ // Direct /system/bin/linker64 execve'],
      ['rgba(16,185,129,0.18)', '#34d399', '+ let bin = execve("/usr/bin/clang", args);'],
      ['rgba(56,189,248,0.12)', '#7dd3fc', '  pty_ring.replay_session(2 * 1024 * 1024);'],
      ['rgba(16,185,129,0.18)', '#34d399', '+ mcp_hub.hot_reload_all()?; // 0ms restart']
    ];
    ctx.font = '500 17px "JetBrains Mono", monospace';
    diffLines.forEach(([bgCol, fgCol, code], i) => {
      const ly = 204 + i * 44;
      roundRect(ctx, 44, ly, w - 88, 36, 6);
      ctx.fillStyle = bgCol; ctx.fill();
      ctx.fillStyle = fgCol;
      ctx.fillText(fitText(ctx, code, w - 112), 56, ly + 24);
    });

    // Agent Chat Response Card
    roundRect(ctx, 32, 458, w - 64, 250, 16);
    ctx.fillStyle = '#121922'; ctx.fill();
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)'; ctx.stroke();
    ctx.fillStyle = '#38bdf8'; ctx.font = '700 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('● OpenCode Agent · Claude / GPT / DeepSeek', 52, 494);
    ctx.fillStyle = '#e2e8f0'; ctx.font = '500 19px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Patched linker64 build & hot-reloaded', 52, 534);
    ctx.fillText('15 native ARM64 MCP servers in 42 ms.', 52, 562);

    // Extension Pills inside chat
    ['Craft Anything', 'Godot 4', 'Blender 5', 'ADB'].forEach((p, idx) => {
      const px = 52 + idx * 124;
      roundRect(ctx, px, 592, 114, 36, 8);
      ctx.fillStyle = '#0b1017'; ctx.fill();
      ctx.strokeStyle = '#334155'; ctx.stroke();
      ctx.fillStyle = '#34d399'; ctx.font = '600 14px "JetBrains Mono", monospace';
      ctx.textAlign = 'center'; ctx.fillText(p, px + 57, 615);
    });
    ctx.textAlign = 'left';
    ctx.fillStyle = '#94a3b8'; ctx.font = '500 16px "JetBrains Mono", monospace';
    ctx.fillText(`opencode-pty v8: ready${typingDots}`, 52, 676);

    // Bottom OpenCode Prompt Bar
    roundRect(ctx, 32, 734, w - 64, 186, 20);
    ctx.fillStyle = '#141c26'; ctx.fill();
    ctx.strokeStyle = '#38bdf8'; ctx.stroke();
    ctx.fillStyle = '#cbd5e1'; ctx.font = '500 20px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Type a prompt or /command…', 56, 782);
    ctx.fillStyle = '#38bdf8'; ctx.font = '600 16px "JetBrains Mono", monospace';
    ctx.fillText('[Tab: Plan/Build]   [@file]   [MCP: 15 ON]', 56, 892);

  } else if (id === 'claude') {
    // 3. CLAUDE CODE FOR ANDROID: Unmistakable Warm Anthropic #141413 Charcoal + Terracotta #D97757 + Cream Typography!
    ctx.fillStyle = '#141413';
    ctx.fillRect(0, 0, w, h);

    // Warm subtle ambient glow
    const wg = ctx.createRadialGradient(w / 2, 200, 20, w / 2, 200, 340);
    wg.addColorStop(0, 'rgba(217, 119, 87, 0.22)');
    wg.addColorStop(1, 'rgba(20, 20, 19, 0)');
    ctx.fillStyle = wg;
    ctx.fillRect(0, 0, w, 500);

    ctx.fillStyle = '#a8a29e'; ctx.font = '600 18px "JetBrains Mono", monospace';
    ctx.textAlign = 'left'; ctx.fillText('9:41 · com.cc.ide', 38, 46);
    ctx.textAlign = 'right'; ctx.fillStyle = '#e07a5f'; ctx.fillText('🔒 Keystore GCM', w - 38, 46);

    // Official Claude Starburst Welcome Header
    drawClippedLogo(ctx, 'claude', w / 2 - 42, 82, 84, 20, '#d97757', 'CC');
    ctx.textAlign = 'center';
    ctx.fillStyle = '#faf9f5'; ctx.font = '700 33px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('How can I help, Yhoanes?', w / 2, 208);
    ctx.fillStyle = '#a8a29e'; ctx.font = '500 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Claude Code v2.1.331 · Full-Editor ARM64', w / 2, 240);

    // Warm Collapsible Thinking Block (Iconic Claude UI!)
    roundRect(ctx, 36, 272, w - 72, 134, 18);
    ctx.fillStyle = '#1e1d1b'; ctx.fill();
    ctx.strokeStyle = 'rgba(217, 119, 87, 0.45)'; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.textAlign = 'left';
    ctx.fillStyle = '#e07a5f'; ctx.font = '700 19px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`✻ Thinking deeply${typingDots}`, 58, 308);
    ctx.fillStyle = '#d6d3d1'; ctx.font = '500 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Verifying AES-256-GCM SecretStore vault &', 58, 344);
    ctx.fillText('running cargo test on aarch64-linux-android.', 58, 374);

    // Claude Tool Execution Approval Card
    roundRect(ctx, 36, 424, w - 72, 156, 18);
    ctx.fillStyle = '#1c1b19'; ctx.fill();
    ctx.strokeStyle = '#3f3d39'; ctx.stroke();
    ctx.fillStyle = '#faf9f5'; ctx.font = '600 18px "JetBrains Mono", monospace';
    ctx.fillText('● Bash(cargo build --release -j8)', 58, 462);
    ctx.fillStyle = '#86efac'; ctx.font = '500 17px "JetBrains Mono", monospace';
    ctx.fillText('  Finished release [optimized] in 3.14s', 58, 498);
    ctx.fillStyle = '#a8a29e';
    ctx.fillText('  15 ARM64 MCP servers + 7 Skills active', 58, 532);

    // Docked Native xterm.js PTY Strip (Signature feature of Claude Code Android!)
    roundRect(ctx, 36, 600, w - 72, 146, 16);
    ctx.fillStyle = '#0d0d0c'; ctx.fill();
    ctx.strokeStyle = '#2e2d2a'; ctx.stroke();
    ctx.fillStyle = '#e07a5f'; ctx.font = '600 15px "JetBrains Mono", monospace';
    ctx.fillText('TERMINAL · bash (cc-box)     Esc | Tab | Ctrl+C', 54, 632);
    ctx.fillStyle = '#e7e5e4'; ctx.font = '500 17px "JetBrains Mono", monospace';
    ctx.fillText('~/project $ rish -c "pm install -r app.apk"', 54, 672);
    ctx.fillStyle = '#34d399';
    ctx.fillText('Success · Installed on Android ARM64', 54, 706);

    // Warm Cream-Bordered Claude Composer Box
    roundRect(ctx, 36, 768, w - 72, 152, 24);
    ctx.fillStyle = '#1f1e1c'; ctx.fill();
    ctx.strokeStyle = '#d97757'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#a8a29e'; ctx.font = '500 20px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Reply to Claude or tap 🎙️ dictate…', 60, 816);
    ctx.fillStyle = '#faf9f5'; ctx.font = '600 17px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Claude Opus 5.5 ▾     Plan Mode', 60, 892);
    roundRect(ctx, w - 102, 862, 46, 42, 12);
    ctx.fillStyle = '#d97757'; ctx.fill();
    ctx.fillStyle = '#141413'; ctx.font = '700 22px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('↑', w - 79, 891);

  } else if (id === 'codex') {
    // 4. CODEX FOR ANDROID: Crisp OpenAI Pure Graphite #0B0B0C + Mint/Emerald Code Mode + Inline SAF Composer Pill
    ctx.fillStyle = '#0a0b0d';
    ctx.fillRect(0, 0, w, h);

    const cg = ctx.createRadialGradient(w / 2, 190, 15, w / 2, 190, 310);
    cg.addColorStop(0, 'rgba(16, 185, 129, 0.20)');
    cg.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = cg;
    ctx.fillRect(0, 0, w, 460);

    ctx.fillStyle = '#9ca3af'; ctx.font = '600 18px "JetBrains Mono", monospace';
    ctx.textAlign = 'left'; ctx.fillText('9:41 · com.ce.ide', 38, 46);
    ctx.textAlign = 'right'; ctx.fillStyle = '#34d399'; ctx.fillText('⚡ pak: 1.4 ms', w - 38, 46);

    // OpenAI Codex Centered Emblem + Model Header
    drawClippedLogo(ctx, 'codex', w / 2 - 42, 78, 84, 22, '#10b981', 'CX');
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffffff'; ctx.font = '700 32px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('What should we build?', w / 2, 204);
    ctx.fillStyle = '#34d399'; ctx.font = '600 18px "JetBrains Mono", monospace';
    ctx.fillText('GPT-6 Astra · Static ARM64 Code Mode', w / 2, 236);

    // GPT-6 Code Mode JS -> MCP Execution Cell
    roundRect(ctx, 36, 268, w - 72, 230, 18);
    ctx.fillStyle = '#121417'; ctx.fill();
    ctx.strokeStyle = 'rgba(45, 212, 191, 0.42)'; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.textAlign = 'left';
    ctx.fillStyle = '#2dd4bf'; ctx.font = '700 17px "JetBrains Mono", monospace';
    ctx.fillText('⚡ CODE MODE CELL · grpc+stdio:// (28 ms)', 56, 304);
    ctx.fillStyle = '#e5e7eb'; ctx.font = '500 17px "JetBrains Mono", monospace';
    ctx.fillText('const elf = await mcp.craft.target_open({', 56, 344);
    ctx.fillText('  path: "libgame_arm64.so", deep: true', 56, 374);
    ctx.fillText('}); // 335 native Rust tools online', 56, 404);
    ctx.fillStyle = '#34d399';
    ctx.fillText(`✓ Exported clean C++ headers & patch${typingDots}`, 56, 456);

    // Diff & Verification Summary Pill
    roundRect(ctx, 36, 518, w - 72, 152, 18);
    ctx.fillStyle = '#121519'; ctx.fill();
    ctx.strokeStyle = '#27272a'; ctx.stroke();
    ctx.fillStyle = '#f3f4f6'; ctx.font = '600 19px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Updated 4 files  ', 56, 558);
    ctx.fillStyle = '#34d399'; ctx.fillText('+214', 225, 558);
    ctx.fillStyle = '#f87171'; ctx.fillText('-19', 290, 558);
    ctx.fillStyle = '#9ca3af'; ctx.font = '500 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('• webview-bundle.pak: 15,350 modules ready', 56, 598);
    ctx.fillText('• HMAC-SHA256 loopback guard verified', 56, 632);

    // Signature Codex Inline Mobile Composer with SAF Workspace Pill!
    roundRect(ctx, 36, 700, w - 72, 218, 26);
    ctx.fillStyle = '#16181d'; ctx.fill();
    ctx.strokeStyle = '#10b981'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#9ca3af'; ctx.font = '500 20px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Ask Codex to edit, test, or run MCP…', 60, 752);

    // Inline pills: [ + ] [ ! Full access ] [ 📁 codex-android ▾ ]
    roundRect(ctx, 56, 846, 154, 44, 22);
    ctx.fillStyle = 'rgba(245, 158, 11, 0.16)'; ctx.fill();
    ctx.fillStyle = '#fbbf24'; ctx.font = '600 16px "JetBrains Mono", monospace';
    ctx.textAlign = 'center'; ctx.fillText('! Full access', 133, 874);

    roundRect(ctx, 222, 846, 220, 44, 22);
    ctx.fillStyle = 'rgba(45, 212, 191, 0.14)'; ctx.fill();
    ctx.fillStyle = '#2dd4bf';
    ctx.fillText('📁 codex-app ▾', 332, 874);

    ctx.beginPath(); ctx.arc(w - 80, 868, 23, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff'; ctx.fill();
    ctx.fillStyle = '#0a0b0d'; ctx.font = '700 22px sans-serif';
    ctx.fillText('↑', w - 80, 876);

  } else if (id === 'deepseek') {
    // 5. DEEPSEEK FOR ANDROID: Deep Ocean Navy + Official Whale Logo + Standard/Creator Cordis + DeepThink/SenseVoice Chat
    const dbg = ctx.createLinearGradient(0, 0, 0, h);
    dbg.addColorStop(0, '#090f1e');
    dbg.addColorStop(1, '#060a14');
    ctx.fillStyle = dbg;
    ctx.fillRect(0, 0, w, h);

    const dg = ctx.createRadialGradient(w / 2, 200, 15, w / 2, 200, 340);
    dg.addColorStop(0, 'rgba(77, 107, 254, 0.28)');
    dg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = dg;
    ctx.fillRect(0, 0, w, 500);

    ctx.fillStyle = '#93a8c9'; ctx.font = '600 18px "JetBrains Mono", monospace';
    ctx.textAlign = 'left'; ctx.fillText('9:41 · com.ds.ide', 38, 46);
    ctx.textAlign = 'right'; ctx.fillStyle = '#6ea8fe'; ctx.fillText('⚡ Zstd Boot 2.46s', w - 38, 46);

    // Standard / Creator (Cordis) Mode Switcher at Top
    roundRect(ctx, w / 2 - 190, 72, 380, 48, 24);
    ctx.fillStyle = '#111a2e'; ctx.fill();
    ctx.strokeStyle = 'rgba(110, 168, 254, 0.35)'; ctx.lineWidth = 1.5; ctx.stroke();
    roundRect(ctx, w / 2 - 184, 77, 182, 38, 20);
    ctx.fillStyle = '#4d6bfe'; ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.font = '700 16px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center'; ctx.fillText('Creator · Cordis', w / 2 - 93, 102);
    ctx.fillStyle = '#94a3b8'; ctx.fillText('Standard IDE', w / 2 + 95, 102);

    // Official DeepSeek Whale Hero Welcome
    drawClippedLogo(ctx, 'deepseek', w / 2 - 46, 146, 92, 24, '#4d6bfe', 'DS');
    ctx.fillStyle = '#f8fafc'; ctx.font = '700 31px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('DeepSeek Harness Desktop', w / 2, 274);
    ctx.fillStyle = '#93c5fd'; ctx.font = '500 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Local @deepseek-ai/dsh · Zero Cloud Relay', w / 2, 306);

    // DeepThink Reasoning & Cordis HMR Card
    roundRect(ctx, 36, 338, w - 72, 298, 20);
    ctx.fillStyle = 'rgba(16, 25, 46, 0.94)'; ctx.fill();
    ctx.strokeStyle = 'rgba(77, 107, 254, 0.45)'; ctx.stroke();
    ctx.textAlign = 'left';
    ctx.fillStyle = '#6ea8fe'; ctx.font = '700 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`🧠 DeepThink Reasoning · Goal Mode${typingDots}`, 58, 378);
    ctx.fillStyle = '#cbd5e1'; ctx.font = '500 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('• libds_bootstrap.so rewrote 31-byte ELF RPATH', 58, 418);
    ctx.fillText('• dsh-hmr hot-mounted 15 ARM64 Rust plugins', 58, 452);
    ctx.fillText('• Blender 5.0 3D + ARTEX Audit ready on :45187', 58, 486);

    roundRect(ctx, 56, 518, w - 112, 92, 14);
    ctx.fillStyle = '#0a1020'; ctx.fill();
    ctx.fillStyle = '#38bdf8'; ctx.font = '600 16px "JetBrains Mono", monospace';
    ctx.fillText('CORDIS HMR  ~/.dsh/cordis.patch.yml', 74, 552);
    ctx.fillStyle = '#34d399';
    ctx.fillText('✓ 15 MCP servers active · 0% idle CPU', 74, 586);

    // DeepSeek Desktop Chat Composer with DeepThink + SenseVoice Pills
    roundRect(ctx, 36, 666, w - 72, 250, 26);
    ctx.fillStyle = '#111a2e'; ctx.fill();
    ctx.strokeStyle = '#4d6bfe'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#94a3b8'; ctx.font = '500 20px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Message DeepSeek Harness Agent…', 60, 718);

    roundRect(ctx, 58, 842, 166, 46, 23);
    ctx.fillStyle = 'rgba(77, 107, 254, 0.24)'; ctx.fill();
    ctx.strokeStyle = '#6ea8fe'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = '#dbeafe'; ctx.font = '600 16px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center'; ctx.fillText('⚛ DeepThink', 141, 871);

    roundRect(ctx, 238, 842, 190, 46, 23);
    ctx.fillStyle = 'rgba(56, 189, 248, 0.16)'; ctx.fill();
    ctx.fillStyle = '#7dd3fc';
    ctx.fillText('🎙️ SenseVoice STT', 333, 871);

    ctx.beginPath(); ctx.arc(w - 80, 865, 23, 0, Math.PI * 2);
    ctx.fillStyle = '#4d6bfe'; ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.font = '700 22px sans-serif';
    ctx.fillText('↑', w - 80, 873);

  } else {
    // 6. ZCODE FOR ANDROID: True #000000 Pure Black AMOLED + Official ZCode Logo + glm-5.4 Max + Interactive MCP Approval Card!
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, w, h);

    const zg = ctx.createRadialGradient(w / 2, 190, 10, w / 2, 190, 320);
    zg.addColorStop(0, 'rgba(168, 85, 247, 0.25)');
    zg.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = zg;
    ctx.fillRect(0, 0, w, 460);

    ctx.fillStyle = '#a1a1aa'; ctx.font = '600 18px "JetBrains Mono", monospace';
    ctx.textAlign = 'left'; ctx.fillText('9:41 · OLED #000000', 38, 46);
    ctx.textAlign = 'right'; ctx.fillStyle = '#c084fc'; ctx.fillText('🔒 SecretStore GCM', w - 38, 46);

    // Official ZCode Header + glm-5.4 Max Selector
    drawClippedLogo(ctx, 'zcode', w / 2 - 44, 76, 88, 22, '#a855f7', 'ZC');
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffffff'; ctx.font = '700 32px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('ZCode v4.0 Workspace', w / 2, 200);
    ctx.fillStyle = '#c084fc'; ctx.font = '600 18px "JetBrains Mono", monospace';
    ctx.fillText('glm-5.4 Max · React 19 + Hono :45207', w / 2, 232);

    // Signature ZCode Interactive MCP Permission Approval Card!
    roundRect(ctx, 36, 264, w - 72, 256, 20);
    ctx.fillStyle = '#09090d'; ctx.fill();
    ctx.strokeStyle = '#a855f7'; ctx.lineWidth = 2; ctx.stroke();
    ctx.textAlign = 'left';
    ctx.fillStyle = '#e879f9'; ctx.font = '700 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('🛡️ Permission Required · Native ARM64 MCP', 58, 302);
    ctx.fillStyle = '#f4f4f5'; ctx.font = '600 18px "JetBrains Mono", monospace';
    ctx.fillText('Tool: artex_audit + craft_target_triage', 58, 340);
    ctx.fillStyle = '#a1a1aa'; ctx.font = '500 17px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Inspect APK/ELF symbols & sync Dual-Graph DB', 58, 374);

    // [ Always Allow ]  [ Allow Once ] buttons inside ZCode card
    roundRect(ctx, 58, 444, 210, 48, 12);
    ctx.fillStyle = '#a855f7'; ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.font = '700 17px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center'; ctx.fillText('✓ Allow & Execute', 163, 474);

    roundRect(ctx, 284, 444, 210, 48, 12);
    ctx.fillStyle = '#18181b'; ctx.fill();
    ctx.strokeStyle = '#3f3f46'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = '#e4e4e7'; ctx.fillText('Always Allow Session', 389, 474);

    // Live GitHub Marketplace Sync Card
    roundRect(ctx, 36, 542, w - 72, 152, 18);
    ctx.fillStyle = '#0a0a0f'; ctx.fill();
    ctx.strokeStyle = '#27272a'; ctx.stroke();
    ctx.textAlign = 'left';
    ctx.fillStyle = '#34d399'; ctx.font = '600 17px "JetBrains Mono", monospace';
    ctx.fillText('✓ Live GitHub catalog.json Synced (SHA-256)', 58, 580);
    ctx.fillStyle = '#d4d4d8'; ctx.font = '500 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('15 ARM64 Plugins · Skills · Subagents active', 58, 616);
    ctx.fillStyle = '#c084fc'; ctx.font = '500 17px "JetBrains Mono", monospace';
    ctx.fillText(`glm-5.4 Max streaming analysis${typingDots}`, 58, 656);

    // Pure Black ZCode Bottom Chat Composer
    roundRect(ctx, 36, 718, w - 72, 198, 26);
    ctx.fillStyle = '#09090c'; ctx.fill();
    ctx.strokeStyle = 'rgba(168, 85, 247, 0.65)'; ctx.stroke();
    ctx.fillStyle = '#71717a'; ctx.font = '500 20px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Ask ZCode agent or invoke @skill…', 60, 768);
    ctx.fillStyle = '#e4e4e7'; ctx.font = '600 16px "JetBrains Mono", monospace';
    ctx.fillText('🟣 glm-5.4 Max ▾     ⚡ Autonomous', 60, 882);
    ctx.beginPath(); ctx.arc(w - 80, 874, 23, 0, Math.PI * 2);
    ctx.fillStyle = '#a855f7'; ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.font = '700 22px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('↑', w - 80, 882);
  }

  // Universal Android Gesture Bar at bottom
  roundRect(ctx, w / 2 - 80, h - 22, 160, 6, 3);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
  ctx.fill();

  ctx.restore();
}

// ============================================================================
// CUSTOM SOFT VOLUMETRIC BOKEH PARTICLE SHADER (ZERO BLOCKY CUBES!)
// ============================================================================
function createSoftBokehParticles(initialColor1, initialColor2) {
  const count = 90;
  const positions = new Float32Array(count * 3);
  const scales = new Float32Array(count);
  const phases = new Float32Array(count);
  const mixFactors = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const r = 1.85 + Math.random() * 1.95;
    const theta = Math.random() * Math.PI * 2;
    const y = (Math.random() - 0.5) * 4.2;
    positions[i * 3] = Math.cos(theta) * r;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = (Math.sin(theta) * r) * 0.65 - 0.3;
    scales[i] = 14.0 + Math.random() * 28.0;
    phases[i] = Math.random() * Math.PI * 2;
    mixFactors[i] = Math.random();
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
  geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
  geo.setAttribute('aMix', new THREE.BufferAttribute(mixFactors, 1));

  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      uColor1: { value: new THREE.Color(initialColor1) },
      uColor2: { value: new THREE.Color(initialColor2) },
      uMode: { value: 0.0 }
    },
    vertexShader: `
      attribute float aScale;
      attribute float aPhase;
      attribute float aMix;
      uniform float uTime;
      uniform float uPixelRatio;
      uniform float uMode;
      varying float vAlpha;
      varying float vMix;

      void main() {
        vec3 p = position;
        // Organic silk motion tailored by uMode (each IDE drifts differently!)
        float t = uTime * 0.55 + aPhase;
        if (uMode < 0.5) {
          // Antigravity: gentle upward zero-gravity levitation
          p.y = mod(p.y + uTime * 0.28 + 2.2, 4.4) - 2.2;
          p.x += sin(t) * 0.14;
        } else if (uMode < 1.5) {
          // OpenCode: horizontal data-stream glide
          p.x += sin(t * 1.3) * 0.28;
          p.y += cos(t * 0.8) * 0.10;
        } else if (uMode < 2.5) {
          // Claude: warm floating embers
          p.y = mod(p.y + uTime * 0.18 + 2.2, 4.4) - 2.2;
          p.x += cos(t * 0.9) * 0.22;
        } else if (uMode < 3.5) {
          // Codex: radial orbital breath
          float ang = uTime * 0.25;
          float cx = p.x * cos(ang) - p.z * sin(ang);
          float cz = p.x * sin(ang) + p.z * cos(ang);
          p.x = cx; p.z = cz;
        } else if (uMode < 4.5) {
          // DeepSeek: smooth ocean wave undulation
          p.y += sin(p.x * 1.4 + uTime * 0.9) * 0.26;
        } else {
          // ZCode: crisp plasma spiral
          float ang = uTime * 0.32 + p.y * 0.25;
          float cx = p.x * cos(ang) - p.z * sin(ang);
          float cz = p.x * sin(ang) + p.z * cos(ang);
          p.x = cx; p.z = cz;
        }

        vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        gl_PointSize = aScale * uPixelRatio * (5.5 / max(1.5, -mvPosition.z));
        vAlpha = 0.32 + 0.48 * (0.5 + 0.5 * sin(uTime * 1.8 + aPhase));
        vMix = aMix;
      }
    `,
    fragmentShader: `
      uniform vec3 uColor1;
      uniform vec3 uColor2;
      varying float vAlpha;
      varying float vMix;

      void main() {
        vec2 uv = gl_PointCoord - vec2(0.5);
        float d = length(uv) * 2.0;
        if (d > 1.0) discard;
        // Silky Gaussian-like soft bokeh falloff (0 hard edges, 0 squares!)
        float glow = pow(1.0 - smoothstep(0.0, 1.0, d), 2.4);
        float core = pow(1.0 - smoothstep(0.0, 0.38, d), 2.0) * 0.65;
        vec3 col = mix(uColor1, uColor2, vMix) + vec3(core);
        gl_FragColor = vec4(col, (glow + core) * vAlpha);
      }
    `
  });

  return new THREE.Points(geo, mat);
}

const AURA_MODE_INDEX = {
  levitate: 0.0,
  grid: 1.0,
  embers: 2.0,
  pulse: 3.0,
  ocean: 4.0,
  plasma: 5.0
};

export function mountArm64Stage(container, options = {}) {
  if (!container) return null;
  const initialIde = options.initialIde || 'antigravity';
  let currentTheme = IDE_THEMES[initialIde] || IDE_THEMES.antigravity;
  let viewMode = options.initialView || 'workspace';
  let pulseBoost = 0;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
  } catch (err) {
    container.classList.add('stage-webgl-fallback');
    return null;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  container.innerHTML = '';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.environment = buildStudioEnvironment(renderer);

  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 0.05, 7.35);

  const keyLight = new THREE.DirectionalLight(0xffffff, 2.1);
  keyLight.position.set(4, 6, 6);
  scene.add(keyLight);

  const rimLight = new THREE.PointLight(new THREE.Color(currentTheme.accent), 9.0, 16, 1.6);
  rimLight.position.set(-3.4, 1.5, 2.8);
  scene.add(rimLight);

  const secondaryLight = new THREE.PointLight(new THREE.Color(currentTheme.accent2), 6.0, 15, 1.6);
  secondaryLight.position.set(3.4, -1.8, -2.2);
  scene.add(secondaryLight);

  const root = new THREE.Group();
  scene.add(root);

  const deviceGroup = new THREE.Group();
  root.add(deviceGroup);

  const W = 2.52;
  const H = 4.04;
  const D = 0.15;
  const R = 0.28;

  // 1. Brushed Titanium Chassis (morphs finish per IDE!)
  const bodyShape = makeRoundedRectShape(W, H, R);
  const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, {
    depth: D,
    bevelEnabled: true,
    bevelSegments: 8,
    steps: 1,
    bevelSize: 0.036,
    bevelThickness: 0.036
  });
  bodyGeo.center();

  const titaniumMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(currentTheme.chassisColor),
    metalness: 0.91,
    roughness: currentTheme.chassisRough
  });
  const chassisMesh = new THREE.Mesh(bodyGeo, titaniumMat);
  deviceGroup.add(chassisMesh);

  // Precision Glowing Inner Bezel Rim
  const rimShape = makeRoundedRectShape(W + 0.018, H + 0.018, R + 0.01);
  const holeShape = makeRoundedRectShape(W - 0.068, H - 0.068, R - 0.025);
  rimShape.holes.push(holeShape);
  const rimGeo = new THREE.ExtrudeGeometry(rimShape, { depth: 0.016, bevelEnabled: false });
  rimGeo.center();
  const rimMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(currentTheme.accent),
    emissive: new THREE.Color(currentTheme.accent),
    emissiveIntensity: 0.78,
    metalness: 0.65,
    roughness: 0.18
  });
  const rimMesh = new THREE.Mesh(rimGeo, rimMat);
  rimMesh.position.z = D * 0.5 + 0.028;
  deviceGroup.add(rimMesh);

  // Side Buttons
  const powerBtn = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.34, 0.055), rimMat);
  powerBtn.position.set(W / 2 + 0.038, 0.65, 0);
  deviceGroup.add(powerBtn);

  const volBtn = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.62, 0.055), titaniumMat);
  volBtn.position.set(W / 2 + 0.038, -0.06, 0);
  deviceGroup.add(volBtn);

  // 2. High-DPI Live Authentic App Screen (600x960 crisp canvas)
  const oledLayer = new THREE.Group();
  oledLayer.position.z = D * 0.5 + 0.038;
  deviceGroup.add(oledLayer);

  const screenCanvas = document.createElement('canvas');
  screenCanvas.width = 600;
  screenCanvas.height = 960;
  const screenCtx = screenCanvas.getContext('2d');
  drawAuthenticAppScreen(screenCtx, 600, 960, currentTheme, 0);

  const screenTex = new THREE.CanvasTexture(screenCanvas);
  screenTex.colorSpace = THREE.SRGBColorSpace;
  screenTex.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());

  const screenMat = new THREE.MeshPhysicalMaterial({
    map: screenTex,
    emissiveMap: screenTex,
    emissive: new THREE.Color(0xffffff),
    emissiveIntensity: 0.78,
    roughness: 0.07,
    metalness: 0.04,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05
  });
  const screenMesh = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.11, H - 0.11), screenMat);
  oledLayer.add(screenMesh);

  const camLens = new THREE.Mesh(
    new THREE.CircleGeometry(0.038, 24),
    new THREE.MeshBasicMaterial({ color: 0x04060a })
  );
  camLens.position.set(0, H / 2 - 0.145, 0.003);
  oledLayer.add(camLens);

  // 3. Explodable Rear / Internal ARM64 Bionic Silicon Die
  const siliconLayer = new THREE.Group();
  siliconLayer.position.z = -D * 0.5 - 0.045;
  deviceGroup.add(siliconLayer);

  const pcbMesh = new THREE.Mesh(
    new THREE.BoxGeometry(1.56, 1.56, 0.055),
    new THREE.MeshStandardMaterial({ color: 0x0d1526, metalness: 0.58, roughness: 0.4 })
  );
  siliconLayer.add(pcbMesh);

  const goldMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.96, roughness: 0.16 });
  const pinGeo = new THREE.BoxGeometry(0.042, 0.042, 0.07);
  for (let i = -6; i <= 6; i++) {
    const off = i * 0.105;
    const p1 = new THREE.Mesh(pinGeo, goldMat); p1.position.set(off, 0.81, 0); siliconLayer.add(p1);
    const p2 = new THREE.Mesh(pinGeo, goldMat); p2.position.set(off, -0.81, 0); siliconLayer.add(p2);
    const p3 = new THREE.Mesh(pinGeo, goldMat); p3.position.set(-0.81, off, 0); siliconLayer.add(p3);
    const p4 = new THREE.Mesh(pinGeo, goldMat); p4.position.set(0.81, off, 0); siliconLayer.add(p4);
  }

  const dieCanvas = document.createElement('canvas');
  dieCanvas.width = 512;
  dieCanvas.height = 512;
  drawSiliconDieTexture(dieCanvas, currentTheme);
  const dieTex = new THREE.CanvasTexture(dieCanvas);
  dieTex.colorSpace = THREE.SRGBColorSpace;

  const dieMat = new THREE.MeshPhysicalMaterial({
    map: dieTex,
    emissiveMap: dieTex,
    emissive: new THREE.Color(0xffffff),
    emissiveIntensity: 0.44,
    metalness: 0.78,
    roughness: 0.14,
    clearcoat: 1.0
  });
  siliconLayer.add(new THREE.Mesh(new THREE.BoxGeometry(1.18, 1.18, 0.085), dieMat));

  const beamMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(currentTheme.accent),
    transparent: true,
    opacity: 0.0,
    blending: THREE.AdditiveBlending
  });
  [[-0.55, 0.55], [0.55, 0.55], [-0.55, -0.55], [0.55, -0.55]].forEach(([bx, by]) => {
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 1.8, 12), beamMat);
    b.rotation.x = Math.PI / 2;
    b.position.set(bx, by, 0);
    deviceGroup.add(b);
  });

  // 4. Silky Volumetric Bokeh Particle Field + Smooth Luminous Halo Pedestal (ZERO blocky cubes!)
  const bokehPoints = createSoftBokehParticles(currentTheme.accent, currentTheme.accent2);
  bokehPoints.material.uniforms.uMode.value = AURA_MODE_INDEX[currentTheme.auraMode] || 0.0;
  root.add(bokehPoints);

  // Smooth glowing light-halo ring whose orientation morphs per IDE!
  const haloMat1 = new THREE.MeshBasicMaterial({
    color: new THREE.Color(currentTheme.accent),
    transparent: true,
    opacity: 0.22,
    blending: THREE.AdditiveBlending
  });
  const haloRing1 = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.012, 20, 160), haloMat1);
  root.add(haloRing1);

  const haloMat2 = new THREE.MeshBasicMaterial({
    color: new THREE.Color(currentTheme.accent2),
    transparent: true,
    opacity: 0.14,
    blending: THREE.AdditiveBlending
  });
  const haloRing2 = new THREE.Mesh(new THREE.TorusGeometry(2.72, 0.008, 20, 160), haloMat2);
  root.add(haloRing2);

  function resize() {
    const rect = container.getBoundingClientRect();
    const w = Math.max(260, rect.width);
    const h = Math.max(320, rect.height);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.z = w < 500 ? 7.75 : 7.15;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  let isDragging = false;
  let prevX = 0;
  let prevY = 0;
  let userYaw = -0.22;
  let userPitch = 0.05;
  let targetYaw = -0.22;
  let targetPitch = 0.05;
  let pointerParallaxX = 0;
  let pointerParallaxY = 0;
  let scrollProgress = 0;

  const dom = renderer.domElement;
  dom.style.touchAction = 'pan-y';
  dom.style.cursor = 'grab';

  dom.addEventListener('pointerdown', (e) => {
    isDragging = true;
    prevX = e.clientX;
    prevY = e.clientY;
    dom.style.cursor = 'grabbing';
  });

  window.addEventListener('pointermove', (e) => {
    if (isDragging) {
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      targetYaw += dx * 0.009;
      targetPitch = Math.max(-0.72, Math.min(0.72, targetPitch + dy * 0.007));
    } else {
      const vw = window.innerWidth || 1;
      const vh = window.innerHeight || 1;
      pointerParallaxX = ((e.clientX / vw) - 0.5) * 0.20;
      pointerParallaxY = ((e.clientY / vh) - 0.5) * 0.14;
    }
  }, { passive: true });

  window.addEventListener('pointerup', () => {
    isDragging = false;
    dom.style.cursor = 'grab';
  }, { passive: true });

  window.addEventListener('scroll', () => {
    scrollProgress = Math.max(0, Math.min(1, (window.scrollY || 0) / 720));
  }, { passive: true });

  let isVisible = true;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { isVisible = en.isIntersecting; });
  }, { threshold: 0.02 });
  io.observe(container);

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const targetAccent1 = new THREE.Color(currentTheme.accent);
  const targetAccent2 = new THREE.Color(currentTheme.accent2);
  const targetChassisCol = new THREE.Color(currentTheme.chassisColor);
  let lastScreenRedraw = 0;
  let lastTime = performance.now() * 0.001;
  let elapsed = 0;

  renderer.setAnimationLoop(() => {
    if (!isVisible || document.hidden) {
      lastTime = performance.now() * 0.001;
      return;
    }
    const now = performance.now() * 0.001;
    const dt = Math.min(0.05, Math.max(0.001, now - lastTime));
    lastTime = now;
    if (!reducedMotion) elapsed += dt;

    pulseBoost = Math.max(0, pulseBoost - dt * 2.0);

    // Smooth material & shader color transitions
    const lerpSpeed = Math.min(1, dt * 6);
    titaniumMat.color.lerp(targetChassisCol, lerpSpeed);
    titaniumMat.roughness += (currentTheme.chassisRough - titaniumMat.roughness) * lerpSpeed;

    rimMat.color.lerp(targetAccent1, lerpSpeed);
    rimMat.emissive.lerp(targetAccent1, lerpSpeed);
    rimLight.color.lerp(targetAccent1, lerpSpeed);
    secondaryLight.color.lerp(targetAccent2, lerpSpeed);
    haloMat1.color.lerp(targetAccent1, lerpSpeed);
    haloMat2.color.lerp(targetAccent2, lerpSpeed);
    beamMat.color.lerp(targetAccent1, lerpSpeed);

    bokehPoints.material.uniforms.uTime.value = elapsed;
    bokehPoints.material.uniforms.uColor1.value.lerp(targetAccent1, lerpSpeed);
    bokehPoints.material.uniforms.uColor2.value.lerp(targetAccent2, lerpSpeed);

    // Distinct Halo Sculptures per IDE!
    const modeIdx = AURA_MODE_INDEX[currentTheme.auraMode] || 0;
    let h1x = 1.15, h1y = -0.25, h2x = -1.05, h2y = 0.35, h1PosY = 0, h2PosY = 0;
    if (modeIdx === 0) {
      // Antigravity: Horizontal Zero-G Levitation Rings below & above
      h1x = Math.PI * 0.47; h1y = Math.sin(elapsed * 0.6) * 0.12; h1PosY = -1.65;
      h2x = Math.PI * 0.47; h2y = -Math.sin(elapsed * 0.6) * 0.12; h2PosY = -1.95;
    } else if (modeIdx === 1) {
      // OpenCode: Crisp Orthogonal Gyro Planes
      h1x = Math.PI * 0.5; h1y = 0; h1PosY = 0;
      h2x = 0.18; h2y = elapsed * 0.22; h2PosY = 0;
    } else if (modeIdx === 2) {
      // Claude: Warm Gentle Diagonal Halo Embrace
      h1x = 0.95; h1y = 0.45; h2x = 1.25; h2y = -0.45;
    } else if (modeIdx === 3) {
      // Codex: Front-facing Concentric Radar Pulse Rings
      h1x = 0.12; h1y = 0.15; h2x = -0.12; h2y = -0.15;
    } else if (modeIdx === 4) {
      // DeepSeek: Flowing Ocean Wave Inclination
      h1x = 1.1 + Math.sin(elapsed * 0.8) * 0.18; h1y = 0.3;
      h2x = 1.1 + Math.cos(elapsed * 0.8) * 0.18; h2y = -0.3;
    } else {
      // ZCode: Steep X-Crossed Plasma Rings
      h1x = 0.72; h1y = 0.68; h2x = -0.72; h2y = 0.68;
    }
    haloRing1.rotation.x += (h1x - haloRing1.rotation.x) * lerpSpeed;
    haloRing1.rotation.y += (h1y - haloRing1.rotation.y) * lerpSpeed;
    haloRing1.position.y += (h1PosY - haloRing1.position.y) * lerpSpeed;
    haloRing2.rotation.x += (h2x - haloRing2.rotation.x) * lerpSpeed;
    haloRing2.rotation.y += (h2y - haloRing2.rotation.y) * lerpSpeed;
    haloRing2.position.y += (h2PosY - haloRing2.position.y) * lerpSpeed;

    // Exploded Hardware Choreography
    const explodeFactor = viewMode === 'exploded' ? 1.0 : Math.min(0.5, scrollProgress * 0.55);
    const targetOledZ = D * 0.5 + 0.038 + explodeFactor * 0.68;
    const targetSiliconZ = -D * 0.5 - 0.045 - explodeFactor * 0.82;
    oledLayer.position.z += (targetOledZ - oledLayer.position.z) * Math.min(1, dt * 7);
    siliconLayer.position.z += (targetSiliconZ - siliconLayer.position.z) * Math.min(1, dt * 7);
    beamMat.opacity += ((explodeFactor > 0.15 ? 0.38 * explodeFactor : 0.0) - beamMat.opacity) * Math.min(1, dt * 7);

    if (!isDragging && !reducedMotion) {
      if (viewMode === 'orbit') {
        targetYaw += dt * 0.68;
      } else if (viewMode === 'exploded') {
        targetYaw += (-0.78 - targetYaw) * Math.min(1, dt * 3.2);
        targetPitch += (0.16 - targetPitch) * Math.min(1, dt * 3.2);
      } else {
        const restYaw = -0.18 + Math.sin(elapsed * 0.6) * 0.07;
        const restPitch = 0.04 + Math.cos(elapsed * 0.48) * 0.035;
        targetYaw += (restYaw - targetYaw) * Math.min(1, dt * 1.6);
        targetPitch += (restPitch - targetPitch) * Math.min(1, dt * 1.6);
      }
    }

    userYaw += (targetYaw + pointerParallaxX - userYaw) * Math.min(1, dt * 8);
    userPitch += (targetPitch + pointerParallaxY - userPitch) * Math.min(1, dt * 8);

    deviceGroup.rotation.y = userYaw;
    deviceGroup.rotation.x = userPitch;
    deviceGroup.position.y = reducedMotion ? 0 : Math.sin(elapsed * 1.25) * 0.065;

    if (now - lastScreenRedraw > 0.045) {
      lastScreenRedraw = now;
      drawAuthenticAppScreen(screenCtx, 600, 960, currentTheme, elapsed);
      screenTex.needsUpdate = true;
    }

    renderer.render(scene, camera);
  });

  return {
    setIde(ideKey) {
      const next = IDE_THEMES[ideKey];
      if (!next) return;
      currentTheme = next;
      targetAccent1.set(next.accent);
      targetAccent2.set(next.accent2);
      targetChassisCol.set(next.chassisColor);
      bokehPoints.material.uniforms.uMode.value = AURA_MODE_INDEX[next.auraMode] || 0.0;
      pulseBoost = 1.4;
      targetYaw += 0.34;
      drawSiliconDieTexture(dieCanvas, currentTheme);
      dieTex.needsUpdate = true;
      drawAuthenticAppScreen(screenCtx, 600, 960, currentTheme, elapsed);
      screenTex.needsUpdate = true;
      document.documentElement.style.setProperty('--active-ide-glow', next.accent);
    },
    setViewMode(mode) {
      viewMode = mode;
      pulseBoost = 0.8;
    },
    getTheme() {
      return currentTheme;
    }
  };
}
