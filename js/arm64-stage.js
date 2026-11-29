import * as THREE from './vendor/three.module.min.js';

export const IDE_THEMES = {
  antigravity: {
    id: 'antigravity',
    name: 'Antigravity',
    fullName: 'Antigravity for Android',
    pkg: 'com.agy',
    port: '127.0.0.1:45157',
    engine: 'Rust agy-box · 398 Bridges',
    accent: '#4c8dff',
    accent2: '#e5a93c',
    chipLabel: 'AGY-BOX // GHIDRA 12.1',
    url: 'antigravity-android/',
    metrics: ['1,222 MB/s UFS', '84.3K IOPS', 'WebRTC Voice'],
    lines: [
      '$ agy-box execve -> language_server (go1.28)',
      '✓ seccomp/CLONE_NEWUSER binary bypass active',
      '⚡ Gemini 4 Carbon + Orchestrator streaming',
      '🔬 craft-anything: 335 Rust MCP tools online',
      '🎙️ WebRTC Live Voice relay: 18 ms full-duplex',
      '✓ UFS 4.0 Seq Read: 1,222.17 MB/s (0 PRoot)'
    ]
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
    chipLabel: 'PURE BIONIC // OC-BOX',
    url: 'opencode-android/',
    metrics: ['<200ms Pair', '75+ Providers', 'PTY v8 2MiB'],
    lines: [
      '$ /system/bin/linker64 -> opencode serve v2.4',
      '✓ Zero Glibc shim · 10-byte com.oc.ide parity',
      '🔑 CookieManager session paired in 142 ms',
      '🦀 opencode-pty v8 ring replay (2 MiB active)',
      '🔌 Hot-reloaded 15 ARM64 MCP plugins (0 restart)',
      '✓ 75+ AI providers & LSP diagnostics ready'
    ]
  },
  claude: {
    id: 'claude',
    name: 'Claude Code',
    fullName: 'Claude Code for Android',
    pkg: 'com.cc.ide',
    port: '127.0.0.1:45177',
    engine: 'Anthropic Full-Editor + Keystore',
    accent: '#e07a5f',
    accent2: '#f4a261',
    chipLabel: 'KEYSTORE AES-256 // CC-BOX',
    url: 'claude-android/',
    metrics: ['AES-256-GCM', 'Full-Editor UI', 'Docked PTY'],
    lines: [
      '$ claude.elf v2.1.331 -> IS_FULL_EDITOR=true',
      '🔒 AndroidKeyStore AES-256-GCM vault unsealed',
      '🛡️ 256-bit HttpOnly CC_HOST_TOKEN verified',
      '🧠 Claude Sonnet/Opus thinking block active',
      '⌨️ Docked xterm.js Bionic bash PTY attached',
      '✓ 7 Anthropic skills + 15 ARM64 MCP tools synced'
    ]
  },
  codex: {
    id: 'codex',
    name: 'Codex',
    fullName: 'Codex for Android',
    pkg: 'com.ce.ide',
    port: '127.0.0.1:45197',
    engine: 'Static ARM64 CLI + O(1) Pak',
    accent: '#2dd4bf',
    accent2: '#4c8dff',
    chipLabel: 'CODE MODE // PAK <2MS',
    url: 'codex-android/',
    metrics: ['1.4ms Pak I/O', '~30ms MCP RPC', 'GPT-6 Astra'],
    lines: [
      '$ codex.elf + codex-code-mode-host (aarch64)',
      '⚡ webview-bundle.pak: 15,350 modules in 1.4 ms',
      '🔐 HMAC-SHA256 loopback nonce authenticated',
      '🚀 GPT-6 Astra Code Mode -> grpc+stdio:// MCP',
      '📁 Inline SAF composer workspace mounted',
      '✓ config/mcpServer/reload completed in 28 ms'
    ]
  },
  deepseek: {
    id: 'deepseek',
    name: 'DeepSeek',
    fullName: 'DeepSeek for Android',
    pkg: 'com.ds.ide',
    port: '127.0.0.1:45187',
    engine: 'Rust Zstd JNI + @deepseek-ai/dsh',
    accent: '#6ea8fe',
    accent2: '#38bdf8',
    chipLabel: 'MMAP ZSTD // CORDIS HMR',
    url: 'deepseek-android/',
    metrics: ['~2.5s Cold Boot', '<1ms Warm Boot', 'SenseVoice STT'],
    lines: [
      '$ libds_bootstrap.so: mmap .tar.zst -> 2.46s',
      '✓ 31-byte ELF PT_INTERP & RPATH rewritten in RAM',
      '🌐 @deepseek-ai/dsh + Cordis HMR live on :45187',
      '🎙️ sherpa-onnx SenseVoice offline STT ready',
      '🔥 dsh-hmr mounted 15 native ARM64 MCP plugins',
      '✓ 0% idle CPU FileObserver inotify IPC active'
    ]
  },
  zcode: {
    id: 'zcode',
    name: 'ZCode',
    fullName: 'ZCode for Android',
    pkg: 'com.zc.ide',
    port: '127.0.0.1:45207',
    engine: 'ZCode v4 React 19 + Keystore',
    accent: '#a855f7',
    accent2: '#ec4899',
    chipLabel: 'GLM-5.4 // SECRETSTORE',
    url: 'zcode-android/',
    metrics: ['84 MB APK', 'Pure Black OLED', 'GLM-5.4 Max'],
    lines: [
      '$ libzc_bootstrap.so -> @zcode/server (Hono)',
      '🔒 SecretStore.java: Keystore AES-256-GCM RAM key',
      '🖤 Pure Black OLED mode synced to system bars',
      '🧠 glm-5.4 Max binary analysis & tool approval',
      '🔄 Live GitHub catalog.json SHA-256 sync active',
      '✓ 15 ARM64 MCP servers wired to ~/.zcode/skills'
    ]
  }
};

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

function buildStudioEnvironment(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x070a10);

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

  mkPanel(0xdbeafe, 2.4, 10, 4, [0, 6, 4], [0, 0, 0]);
  mkPanel(0x4c8dff, 2.8, 3, 10, [-6, 1, 3], [0, 0, 0]);
  mkPanel(0xe5a93c, 1.9, 3, 9, [6, -1, 3], [0, 0, 0]);
  mkPanel(0x94a3b8, 1.3, 8, 6, [0, -5, -4], [0, 0, 0]);

  const rt = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  return rt.texture;
}

function drawSiliconDieTexture(canvas, theme) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  ctx.fillStyle = '#090d16';
  ctx.fillRect(0, 0, w, h);

  // Micro-circuit wafer grid
  ctx.strokeStyle = 'rgba(100, 145, 255, 0.16)';
  ctx.lineWidth = 1;
  for (let i = 24; i < w; i += 24) {
    ctx.beginPath(); ctx.moveTo(i, 20); ctx.lineTo(i, h - 20); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(20, i); ctx.lineTo(w - 20, i); ctx.stroke();
  }

  // Compute cores blocks
  const pad = 42;
  const cw = (w - pad * 2 - 24) / 2;
  const ch = (h - 210) / 2;
  ctx.fillStyle = 'rgba(22, 32, 50, 0.9)';
  ctx.strokeStyle = theme.accent;
  ctx.lineWidth = 2;
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 2; c++) {
      const bx = pad + c * (cw + 24);
      const by = 42 + r * (ch + 16);
      ctx.fillRect(bx, by, cw, ch);
      ctx.strokeRect(bx, by, cw, ch);
      // Sub-lanes
      ctx.fillStyle = 'rgba(76, 141, 255, 0.14)';
      for (let k = 8; k < ch - 12; k += 14) {
        ctx.fillRect(bx + 8, by + k, cw - 16, 6);
      }
      ctx.fillStyle = 'rgba(22, 32, 50, 0.9)';
    }
  }

  // Laser-etched silicon typography
  ctx.fillStyle = '#ecf0f6';
  ctx.font = '700 34px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('ARM64 BIONIC', w / 2, h - 92);

  ctx.fillStyle = theme.accent;
  ctx.font = '600 20px "JetBrains Mono", monospace';
  ctx.fillText(theme.chipLabel, w / 2, h - 56);

  ctx.fillStyle = '#8492a6';
  ctx.font = '500 16px "JetBrains Mono", monospace';
  ctx.fillText('DIRECT KERNEL EXECVE() · 0 PROOT', w / 2, h - 26);
}

function roundRectPath(ctx, x, y, w, h, r) {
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

function drawLiveOledScreen(ctx, w, h, theme, elapsed, pulse) {
  // Pure OLED deep glass canvas
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, '#070a11');
  grad.addColorStop(0.5, '#0b101b');
  grad.addColorStop(1, '#06080e');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Subtle top ambient glow matching IDE accent
  const glow = ctx.createRadialGradient(w * 0.5, 90, 10, w * 0.5, 110, 340);
  glow.addColorStop(0, theme.accent + '44');
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, 420);

  // Status bar
  ctx.fillStyle = '#9fb0c9';
  ctx.font = '600 18px "JetBrains Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText('144Hz · ARM64', 34, 42);
  ctx.textAlign = 'right';
  ctx.fillStyle = theme.accent;
  ctx.fillText('BIONIC ● LIVE', w - 34, 42);

  // Header App Card
  roundRectPath(ctx, 28, 66, w - 56, 118, 20);
  ctx.fillStyle = 'rgba(20, 27, 40, 0.88)';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = theme.accent + '88';
  ctx.stroke();

  // Glowing Core Badge inside header
  roundRectPath(ctx, 48, 88, 74, 74, 18);
  ctx.fillStyle = theme.accent + '28';
  ctx.fill();
  ctx.strokeStyle = theme.accent;
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = '700 28px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(theme.name.slice(0, 2).toUpperCase(), 85, 135);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#f1f5f9';
  ctx.font = '700 29px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(theme.name, 140, 118);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '500 18px "JetBrains Mono", monospace';
  ctx.fillText(theme.pkg + ' · ' + theme.port, 140, 150);

  // Metric chips row
  const chipW = (w - 76) / 3;
  theme.metrics.forEach((m, idx) => {
    const cx = 28 + idx * (chipW + 10);
    roundRectPath(ctx, cx, 202, chipW, 52, 12);
    ctx.fillStyle = 'rgba(17, 23, 35, 0.92)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(76, 141, 255, 0.25)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = idx === 0 ? theme.accent : '#dbe5f5';
    ctx.font = '600 16px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(m, cx + chipW / 2, 234);
  });

  // Live Autonomous Terminal & Agent Stream Window
  roundRectPath(ctx, 28, 274, w - 56, 446, 20);
  ctx.fillStyle = 'rgba(9, 13, 20, 0.95)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(51, 64, 85, 0.9)';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // Window bar
  ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(54, 302, 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.arc(74, 302, 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#10b981'; ctx.beginPath(); ctx.arc(94, 302, 6, 0, Math.PI * 2); ctx.fill();

  ctx.textAlign = 'right';
  ctx.fillStyle = '#64748b';
  ctx.font = '500 16px "JetBrains Mono", monospace';
  ctx.fillText(theme.engine, w - 48, 307);

  ctx.strokeStyle = 'rgba(35, 43, 56, 0.9)';
  ctx.beginPath(); ctx.moveTo(28, 326); ctx.lineTo(w - 28, 326); ctx.stroke();

  // Animated terminal lines
  ctx.textAlign = 'left';
  ctx.font = '500 18px "JetBrains Mono", monospace';
  const cycle = (elapsed * 1.35) % (theme.lines.length + 1.5);
  const visibleCount = Math.min(theme.lines.length, Math.floor(cycle) + 2);

  for (let i = 0; i < visibleCount; i++) {
    const line = theme.lines[i];
    const y = 366 + i * 56;
    const isLast = i === visibleCount - 1;
    const chars = isLast ? Math.min(line.length, Math.floor(((elapsed * 38) % 52) + 8)) : line.length;
    const slice = line.slice(0, chars);

    if (line.startsWith('$')) ctx.fillStyle = '#f8fafc';
    else if (line.startsWith('✓')) ctx.fillStyle = '#34d399';
    else ctx.fillStyle = '#cbd5e1';

    ctx.fillText(slice.length > 41 ? slice.slice(0, 41) : slice, 46, y);

    if (isLast && Math.floor(elapsed * 3) % 2 === 0) {
      const tw = ctx.measureText(slice.length > 41 ? slice.slice(0, 41) : slice).width;
      ctx.fillStyle = theme.accent;
      ctx.fillRect(50 + tw, y - 18, 10, 22);
    }
  }

  // Live Neural / Signal Waveform Panel at bottom
  roundRectPath(ctx, 28, 740, w - 56, 174, 20);
  ctx.fillStyle = 'rgba(16, 22, 33, 0.92)';
  ctx.fill();
  ctx.strokeStyle = theme.accent + '55';
  ctx.stroke();

  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 16px "JetBrains Mono", monospace';
  ctx.fillText('KERNEL EXECVE() TELEMETRY · 15 RUST MCP SERVERS', 48, 774);

  // Animated sine wave bars
  const bars = 28;
  const barAreaW = w - 96;
  const bw = (barAreaW / bars) - 5;
  for (let b = 0; b < bars; b++) {
    const phase = elapsed * 4.2 + b * 0.42;
    const amp = 0.35 + 0.65 * Math.abs(Math.sin(phase) * Math.cos(phase * 0.55 + pulse));
    const bh = 16 + amp * 68;
    const bx = 48 + b * (bw + 5);
    const by = 892 - bh;
    ctx.fillStyle = b % 3 === 0 ? theme.accent : (theme.accent + '88');
    roundRectPath(ctx, bx, by, bw, bh, 4);
    ctx.fill();
  }

  // Home gesture pill
  roundRectPath(ctx, w / 2 - 75, h - 26, 150, 7, 4);
  ctx.fillStyle = 'rgba(226, 232, 240, 0.45)';
  ctx.fill();
}

export function mountArm64Stage(container, options = {}) {
  if (!container) return null;
  const initialIde = options.initialIde || 'antigravity';
  let currentTheme = IDE_THEMES[initialIde] || IDE_THEMES.antigravity;
  let viewMode = options.initialView || 'workspace'; // 'workspace' | 'exploded' | 'orbit'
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
  renderer.toneMappingExposure = 1.18;
  container.innerHTML = '';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.environment = buildStudioEnvironment(renderer);

  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
  camera.position.set(0, 0.15, 7.3);

  // Dramatic studio key + rim lights
  const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
  keyLight.position.set(4, 6, 6);
  scene.add(keyLight);

  const rimLight = new THREE.PointLight(new THREE.Color(currentTheme.accent), 8.5, 16, 1.6);
  rimLight.position.set(-3.4, 1.6, 2.6);
  scene.add(rimLight);

  const backRim = new THREE.PointLight(0xe5a93c, 5.5, 14, 1.6);
  backRim.position.set(3.2, -2.0, -2.5);
  scene.add(backRim);

  const root = new THREE.Group();
  scene.add(root);

  const deviceGroup = new THREE.Group();
  root.add(deviceGroup);

  // Dimensions of the Titanium Android Tablet/Phone Hybrid Slab
  const W = 2.48;
  const H = 3.98;
  const D = 0.16;
  const R = 0.28;

  // 1. Brushed Grade-5 Titanium Midframe Chassis
  const bodyShape = makeRoundedRectShape(W, H, R);
  const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, {
    depth: D,
    bevelEnabled: true,
    bevelSegments: 6,
    steps: 1,
    bevelSize: 0.035,
    bevelThickness: 0.035
  });
  bodyGeo.center();

  const titaniumMat = new THREE.MeshStandardMaterial({
    color: 0x2a3342,
    metalness: 0.92,
    roughness: 0.23
  });
  const chassisMesh = new THREE.Mesh(bodyGeo, titaniumMat);
  deviceGroup.add(chassisMesh);

  // Glowing Anodized Accent Rim Ring around bezel
  const rimShape = makeRoundedRectShape(W + 0.02, H + 0.02, R + 0.01);
  const holeShape = makeRoundedRectShape(W - 0.07, H - 0.07, R - 0.03);
  rimShape.holes.push(holeShape);
  const rimGeo = new THREE.ExtrudeGeometry(rimShape, { depth: 0.018, bevelEnabled: false });
  rimGeo.center();
  const rimMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(currentTheme.accent),
    emissive: new THREE.Color(currentTheme.accent),
    emissiveIntensity: 0.85,
    metalness: 0.6,
    roughness: 0.2
  });
  const rimMesh = new THREE.Mesh(rimGeo, rimMat);
  rimMesh.position.z = D * 0.5 + 0.028;
  deviceGroup.add(rimMesh);

  // Side Titanium Hardware Buttons (Power + Volume)
  const btnGeo = new THREE.BoxGeometry(0.035, 0.34, 0.06);
  const powerBtn = new THREE.Mesh(btnGeo, rimMat);
  powerBtn.position.set(W / 2 + 0.04, 0.65, 0);
  deviceGroup.add(powerBtn);

  const volBtn = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.62, 0.06), titaniumMat);
  volBtn.position.set(W / 2 + 0.04, -0.05, 0);
  deviceGroup.add(volBtn);

  // 2. Live OLED Screen Assembly (Explodes Forward in Exploded Mode!)
  const oledLayer = new THREE.Group();
  oledLayer.position.z = D * 0.5 + 0.038;
  deviceGroup.add(oledLayer);

  const screenCanvas = document.createElement('canvas');
  screenCanvas.width = 600;
  screenCanvas.height = 960;
  const screenCtx = screenCanvas.getContext('2d');
  drawLiveOledScreen(screenCtx, 600, 960, currentTheme, 0, 0);

  const screenTex = new THREE.CanvasTexture(screenCanvas);
  screenTex.colorSpace = THREE.SRGBColorSpace;
  screenTex.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());

  const screenGeo = new THREE.PlaneGeometry(W - 0.12, H - 0.12);
  const screenMat = new THREE.MeshPhysicalMaterial({
    map: screenTex,
    emissiveMap: screenTex,
    emissive: new THREE.Color(0xffffff),
    emissiveIntensity: 0.72,
    roughness: 0.08,
    metalness: 0.05,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06
  });
  const screenMesh = new THREE.Mesh(screenGeo, screenMat);
  oledLayer.add(screenMesh);

  // Front punch-hole camera lens
  const camLens = new THREE.Mesh(
    new THREE.CircleGeometry(0.042, 24),
    new THREE.MeshBasicMaterial({ color: 0x05070b })
  );
  camLens.position.set(0, H / 2 - 0.16, 0.003);
  oledLayer.add(camLens);

  // 3. Internal / Rear Explodable ARM64 Bionic Silicon SoC Module
  const siliconLayer = new THREE.Group();
  siliconLayer.position.z = -D * 0.5 - 0.045;
  deviceGroup.add(siliconLayer);

  // Matte dark PCB carrier substrate
  const pcbMesh = new THREE.Mesh(
    new THREE.BoxGeometry(1.56, 1.56, 0.06),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.55, roughness: 0.42 })
  );
  siliconLayer.add(pcbMesh);

  // Gold LGA/BGA contact pins around all 4 sides of the ARM64 SoC
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    metalness: 0.96,
    roughness: 0.16
  });
  const pinGeo = new THREE.BoxGeometry(0.045, 0.045, 0.075);
  for (let i = -6; i <= 6; i++) {
    const off = i * 0.105;
    const pTop = new THREE.Mesh(pinGeo, goldMat); pTop.position.set(off, 0.81, 0); siliconLayer.add(pTop);
    const pBot = new THREE.Mesh(pinGeo, goldMat); pBot.position.set(off, -0.81, 0); siliconLayer.add(pBot);
    const pLeft = new THREE.Mesh(pinGeo, goldMat); pLeft.position.set(-0.81, off, 0); siliconLayer.add(pLeft);
    const pRight = new THREE.Mesh(pinGeo, goldMat); pRight.position.set(0.81, off, 0); siliconLayer.add(pRight);
  }

  // Laser-etched ARM64 Silicon Die (visible on both front & back when exploded!)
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
    emissiveIntensity: 0.42,
    metalness: 0.78,
    roughness: 0.14,
    clearcoat: 1.0
  });
  const dieMesh = new THREE.Mesh(new THREE.BoxGeometry(1.18, 1.18, 0.09), dieMat);
  siliconLayer.add(dieMesh);

  // Energy Bus Beams connecting Silicon -> Chassis -> OLED when exploded
  const beamMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(currentTheme.accent),
    transparent: true,
    opacity: 0.0
  });
  const beams = [];
  [[-0.55, 0.55], [0.55, 0.55], [-0.55, -0.55], [0.55, -0.55]].forEach(([bx, by]) => {
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.8, 8), beamMat);
    b.rotation.x = Math.PI / 2;
    b.position.set(bx, by, 0);
    deviceGroup.add(b);
    beams.push(b);
  });

  // 4. Orbital ARM64 MCP Precision Rings & 15 Rust Plugin Nodes
  const orbitalGroup = new THREE.Group();
  root.add(orbitalGroup);

  const ringMat1 = new THREE.MeshBasicMaterial({
    color: new THREE.Color(currentTheme.accent),
    transparent: true,
    opacity: 0.28
  });
  const orbitRing1 = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.009, 12, 120), ringMat1);
  orbitRing1.rotation.x = Math.PI * 0.38;
  orbitRing1.rotation.y = -0.25;
  orbitalGroup.add(orbitRing1);

  const ringMat2 = new THREE.MeshBasicMaterial({
    color: 0xe5a93c,
    transparent: true,
    opacity: 0.18
  });
  const orbitRing2 = new THREE.Mesh(new THREE.TorusGeometry(2.92, 0.007, 12, 120), ringMat2);
  orbitRing2.rotation.x = -Math.PI * 0.34;
  orbitRing2.rotation.y = 0.32;
  orbitalGroup.add(orbitRing2);

  // 15 Native ARM64 MCP Plugin Satellites
  const nodesGroup = new THREE.Group();
  orbitalGroup.add(nodesGroup);
  const nodeGeo = new THREE.OctahedronGeometry(0.058, 0);
  const nodeMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(currentTheme.accent),
    emissive: new THREE.Color(currentTheme.accent),
    emissiveIntensity: 1.1,
    metalness: 0.5,
    roughness: 0.2
  });
  const pluginNodes = [];
  for (let i = 0; i < 15; i++) {
    const nm = new THREE.Mesh(nodeGeo, i % 3 === 0 ? goldMat : nodeMat);
    const angle = (i / 15) * Math.PI * 2;
    const rad = i % 2 === 0 ? 2.55 : 2.92;
    pluginNodes.push({ mesh: nm, angle, rad, speed: 0.24 + (i % 4) * 0.05, tilt: (i % 2 === 0 ? 1 : -1) * 0.42 });
    nodesGroup.add(nm);
  }

  // Sizing
  function resize() {
    const rect = container.getBoundingClientRect();
    const w = Math.max(260, rect.width);
    const h = Math.max(320, rect.height);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.z = w < 480 ? 8.1 : 7.2;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  // Interactive Pointer / Touch Drag + Hover Parallax + Scroll Choreography
  let isDragging = false;
  let prevX = 0;
  let prevY = 0;
  let userYaw = -0.24;
  let userPitch = 0.08;
  let targetYaw = -0.24;
  let targetPitch = 0.08;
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
      targetPitch = Math.max(-0.75, Math.min(0.75, targetPitch + dy * 0.007));
    } else {
      const vw = window.innerWidth || 1;
      const vh = window.innerHeight || 1;
      pointerParallaxX = ((e.clientX / vw) - 0.5) * 0.22;
      pointerParallaxY = ((e.clientY / vh) - 0.5) * 0.16;
    }
  }, { passive: true });

  window.addEventListener('pointerup', () => {
    isDragging = false;
    dom.style.cursor = 'grab';
  }, { passive: true });

  window.addEventListener('scroll', () => {
    const sy = window.scrollY || 0;
    scrollProgress = Math.max(0, Math.min(1, sy / 700));
  }, { passive: true });

  // Visibility / Intersection Observer for 0% offscreen battery drain
  let isVisible = true;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { isVisible = en.isIntersecting; });
  }, { threshold: 0.02 });
  io.observe(container);

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Color transition targets
  const targetAccentColor = new THREE.Color(currentTheme.accent);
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

    pulseBoost = Math.max(0, pulseBoost - dt * 2.2);

    // Smooth accent color interpolation
    rimMat.color.lerp(targetAccentColor, dt * 6);
    rimMat.emissive.lerp(targetAccentColor, dt * 6);
    rimLight.color.lerp(targetAccentColor, dt * 6);
    ringMat1.color.lerp(targetAccentColor, dt * 6);
    nodeMat.color.lerp(targetAccentColor, dt * 6);
    nodeMat.emissive.lerp(targetAccentColor, dt * 6);
    beamMat.color.lerp(targetAccentColor, dt * 6);

    // View mode choreography
    const explodeFactor = viewMode === 'exploded' ? 1.0 : Math.min(0.55, scrollProgress * 0.65);
    const targetOledZ = D * 0.5 + 0.038 + explodeFactor * 0.68;
    const targetSiliconZ = -D * 0.5 - 0.045 - explodeFactor * 0.82;

    oledLayer.position.z += (targetOledZ - oledLayer.position.z) * Math.min(1, dt * 7);
    siliconLayer.position.z += (targetSiliconZ - siliconLayer.position.z) * Math.min(1, dt * 7);
    siliconLayer.rotation.z += ((explodeFactor * 0.08) - siliconLayer.rotation.z) * Math.min(1, dt * 6);

    const targetBeamOpacity = explodeFactor > 0.15 ? 0.42 * explodeFactor : 0.0;
    beamMat.opacity += (targetBeamOpacity - beamMat.opacity) * Math.min(1, dt * 7);

    if (!isDragging && !reducedMotion) {
      if (viewMode === 'orbit') {
        targetYaw += dt * 0.72;
      } else if (viewMode === 'exploded') {
        // Angle side-on so all 3 hardware layers (OLED + Titanium + ARM64 Silicon) are clearly visible!
        targetYaw += (-0.78 - targetYaw) * Math.min(1, dt * 3.2);
        targetPitch += (0.18 - targetPitch) * Math.min(1, dt * 3.2);
      } else {
        // Gentle floating breath around studio hero angle
        const restYaw = -0.24 + Math.sin(elapsed * 0.65) * 0.08;
        const restPitch = 0.06 + Math.cos(elapsed * 0.5) * 0.04;
        targetYaw += (restYaw - targetYaw) * Math.min(1, dt * 1.6);
        targetPitch += (restPitch - targetPitch) * Math.min(1, dt * 1.6);
      }
    }

    userYaw += (targetYaw + pointerParallaxX - userYaw) * Math.min(1, dt * 8);
    userPitch += (targetPitch + pointerParallaxY - userPitch) * Math.min(1, dt * 8);

    deviceGroup.rotation.y = userYaw;
    deviceGroup.rotation.x = userPitch;
    deviceGroup.position.y = reducedMotion ? 0 : Math.sin(elapsed * 1.35) * 0.075;

    // Update orbital MCP rings & 15 Rust plugin satellites
    orbitRing1.rotation.z = elapsed * 0.18;
    orbitRing2.rotation.z = -elapsed * 0.14;
    pluginNodes.forEach((n, idx) => {
      const a = n.angle + elapsed * n.speed * (1 + pulseBoost);
      n.mesh.position.set(
        Math.cos(a) * n.rad,
        Math.sin(a) * n.rad * Math.sin(n.tilt) + Math.sin(elapsed * 1.5 + idx) * 0.08,
        Math.sin(a) * n.rad * Math.cos(n.tilt)
      );
      n.mesh.rotation.x = elapsed * 1.4;
      n.mesh.rotation.y = elapsed * 1.1;
    });

    // Redraw dynamic OLED screen texture at ~24 FPS for crisp live terminal streaming with minimal GPU upload
    if (now - lastScreenRedraw > 0.042) {
      lastScreenRedraw = now;
      drawLiveOledScreen(screenCtx, 600, 960, currentTheme, elapsed, pulseBoost);
      screenTex.needsUpdate = true;
    }

    renderer.render(scene, camera);
  });

  return {
    setIde(ideKey) {
      const next = IDE_THEMES[ideKey];
      if (!next) return;
      currentTheme = next;
      targetAccentColor.set(next.accent);
      pulseBoost = 1.6;
      targetYaw += 0.36; // Kinetic spring impulse on switch
      drawSiliconDieTexture(dieCanvas, currentTheme);
      dieTex.needsUpdate = true;
      drawLiveOledScreen(screenCtx, 600, 960, currentTheme, elapsed, pulseBoost);
      screenTex.needsUpdate = true;
      document.documentElement.style.setProperty('--active-ide-glow', next.accent);
    },
    setViewMode(mode) {
      viewMode = mode;
      pulseBoost = 0.9;
    },
    getTheme() {
      return currentTheme;
    }
  };
}
