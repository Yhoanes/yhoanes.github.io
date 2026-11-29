import { mountArm64Stage, IDE_THEMES } from './arm64-stage.js?v=4';

// Rich Interactive Simulation Scenarios for all 6 Subpages (0% JPG screenshots, 100% live vector code & telemetry)
const SUBPAGE_SCENARIOS = {
  antigravity: [
    {
      title: 'Ghidra 12.1.4 + Craft Anything',
      subtitle: 'Decompiling PE/ELF binaries natively on ARM64 in <50 MB RAM',
      cmd: 'craft-anything-cli --deep mcp && analyzeHeadless $PREFIX/tmp/ghidra Warcraft3.exe -process',
      badge: '335 MCP TOOLS · 0 DOWNLOADS',
      metrics: [
        { label: 'Tier-1 Rust Disassembler RAM', val: '38.4 MB', pct: 92 },
        { label: 'ARM64 Sleigh Decompile Throughput', val: '1,420 fn/s', pct: 88 }
      ],
      logs: [
        '[agy-box] Direct kernel execve() -> craft-plus-mcp (16KB page aligned)',
        '[craft] Loaded 335 native ARM64 MCP tools (ELF, PE, Mach-O, DEX, IL2CPP, UF2)',
        '[ghidra] OpenJDK 21 Bionic + native ARM64 sleigh/decompile attached',
        '[decompile] Recovered pseudo-C call graph for sub_0041A8C0 in 64 ms',
        '[voice-webrtc] Narrating recovered struct layout over Live Voice (18 ms RTT)'
      ]
    },
    {
      title: 'Rust agy-box Engine & UFS I/O',
      subtitle: '398 zero-shell bridges & 4-thread parallel Bionic pkg installer',
      cmd: 'pkg update && pkg install clang rust python nodejs && agy-fix-paths',
      badge: '1,222.17 MB/s SEQ READ',
      metrics: [
        { label: 'Sequential UFS 4.0 Read', val: '1,222.17 MB/s', pct: 100 },
        { label: 'Random 4K Write (fsync)', val: '84,395 IOPS', pct: 86 }
      ],
      logs: [
        '[agy-box v0.2] Linked solely against Bionic libc.so & libdl.so (3.52 MiB)',
        '[pkg] 4-thread rustls parallel stream + in-RAM shebang rewrite complete',
        '[agy-fix-paths] NEON SIMD memchr fixed 1,840 scripts in 103 ms (112x faster)',
        '[agy-daemon] Event-driven Linux inotify watcher active in 900 KB heap'
      ]
    },
    {
      title: 'Gemini 4 & Multi-Agent Swarm',
      subtitle: 'Parallel subagents, touch reasoning controls & <1s HTTP/2 stream resume',
      cmd: 'antigravity --model gemini-4-carbon --effort high --subagents parallel',
      badge: '<1s STREAM RESUME',
      metrics: [
        { label: 'Background gRPC-Web Re-sync', val: '310 ms', pct: 95 },
        { label: 'Parallel Subagent Threads', val: '4 Active', pct: 84 }
      ],
      logs: [
        '[workbench] Model selected: Gemini 4 Carbon (High Reasoning Effort)',
        '[orchestrator] Spawned parallel research + code verification subagents',
        '[ws-resume] MainActivity.onResume -> recycled stale HTTP/2 envelope cleanly',
        '[ota] RSA-4096 GitHub Release verified -> Shizuku 1-tap upgrade ready'
      ]
    },
    {
      title: 'Blender 5.0 3D & GPU Media Studio',
      subtitle: 'Bare-metal Cycles rendering & hardware h264_mediacodec 60 FPS video',
      cmd: 'blender-headless -b scene.blend -E CYCLES -o //frame_#### -f 1..180',
      badge: 'BLENDER 5.0 + MEDIACODEC GPU',
      metrics: [
        { label: 'Hardware h264_mediacodec Encode', val: '60 FPS 1080p', pct: 94 },
        { label: 'Live Built-for-Android Plugins', val: '15 Native', pct: 100 }
      ],
      logs: [
        '[blender-5.0] Headless ARM64 Cycles + OpenImageDenoise initialized (0 X11)',
        '[director] Visual keyframe self-correction passed (Z=0 grounded, 0 clipping)',
        '[dsp] Synthesized 48 kHz stereo ambient stems + neural TTS voiceover',
        '[mediacodec] Hardware GPU muxed 60 FPS MP4 & indexed in Android Gallery'
      ]
    }
  ],
  opencode: [
    {
      title: 'Pure Bionic /system/bin/linker64',
      subtitle: '100% native Android PIE ELF execution with zero Glibc translation',
      cmd: 'readelf -l $PREFIX/bin/opencode | grep interpreter',
      badge: 'ZERO GLIBC SHIM · ZERO PROOT',
      metrics: [
        { label: 'Splash-to-Ready Cookie Handshake', val: '142 ms', pct: 96 },
        { label: 'Syscall Translation Overhead', val: '0.0%', pct: 100 }
      ],
      logs: [
        '[elf] Requesting program interpreter: /system/bin/linker64 (Pure Bionic)',
        '[prefix] 10-byte parity verified: /data/user/0/com.oc.ide == com.termux',
        '[supervisor] POST /api/pair -> injected 30-day CookieManager session',
        '[execve] clang, rustc, ripgrep & git running at raw kernel speed'
      ]
    },
    {
      title: 'opencode-pty v8 & Rust oc-box',
      subtitle: 'Zero-loss 2 MiB terminal ring replay & 4-thread parallel pkg manager',
      cmd: 'oc-box status && opencode-pty --protocol v8 --ring-size 2097152',
      badge: '2 MiB RING REPLAY',
      metrics: [
        { label: 'Persistent PTY Reconnect Loss', val: '0 Bytes', pct: 100 },
        { label: 'Parallel pkg TLS Workers', val: '4 Threads', pct: 90 }
      ],
      logs: [
        '[opencode-pty] Protocol v8 daemon attached to /system/bin/sh & bash',
        '[resume] oc:host-resume rehydrated active SSE + PTY scrollback instantly',
        '[oc-box v0.3] oc-daemon, SIMD oc-fix-paths & native oc-notify online',
        '[saf] Intent.ACTION_OPEN_DOCUMENT_TREE bridged to /storage/emulated/0'
      ]
    },
    {
      title: 'Hot-Reload Extensions & 75+ Providers',
      subtitle: 'Zero-restart ARM64 MCP mounting inside native Settings -> Extensions',
      cmd: 'curl -X POST http://127.0.0.1:45167/api/location/reload',
      badge: '75+ AI PROVIDERS',
      metrics: [
        { label: 'MCP Hot-Reload Latency', val: '45 ms', pct: 95 },
        { label: 'Supported Cloud & Local LLMs', val: '75+ Providers', pct: 98 }
      ],
      logs: [
        '[extensions] Installed Craft Anything v0.5.0 + Game Studio v2.0.0',
        '[sync] Updated opencode.json (mcp + skills.paths) with 0 foreign overlays',
        '[reload] Hot-reloaded 335 binary tools + Godot 4 Vulkan compiler live',
        '[providers] Connected Anthropic, OpenAI, Gemini, Copilot, OpenRouter & Ollama'
      ]
    }
  ],
  claude: [
    {
      title: 'Official Full-Editor UI & Thinking',
      subtitle: 'Unmodified Anthropic v2.1.331 Full-Editor webview & native claude.elf',
      cmd: 'claude.elf --output-format stream-json --full-editor-host 127.0.0.1:45177',
      badge: 'IS_FULL_EDITOR = TRUE',
      metrics: [
        { label: 'Extension Host IPC Latency', val: '1.8 ms', pct: 96 },
        { label: 'Bundled Official & ARM64 Plugins', val: '7 Skills + 15 MCP', pct: 94 }
      ],
      logs: [
        '[claude-serve] Loaded official anthropic.claude-code v2.1.331 Full-Editor',
        '[theme] Warm Claude Dark (#141413 / #D97757) & thinking blocks active',
        '[diff] Multi-file interactive diff review, plan/auto modes & bookmarks ready',
        '[saf] Multi-project sidebar tracking modified session files in real time'
      ]
    },
    {
      title: 'AndroidKeyStore AES-256-GCM Vault',
      subtitle: 'Hardware-sealed API credentials & 256-bit loopback CSRF protection',
      cmd: 'SecretStore.unseal("ANTHROPIC_API_KEY") -> Memory-Only Env Injection',
      badge: 'HARDWARE AES-256-GCM',
      metrics: [
        { label: 'Plaintext Secrets Written to Disk', val: '0 Bytes', pct: 100 },
        { label: 'Per-Boot Host Capability Token', val: '256-Bit', pct: 100 }
      ],
      logs: [
        '[keystore] Hardware-backed AndroidKeyStore AES-256-GCM key verified',
        '[security] HttpOnly; SameSite=Strict CC_HOST_TOKEN + Origin guard active',
        '[oauth] Claude.ai Pro/Max/Team OAuth Chrome Custom Tab session ready',
        '[mic] On-demand MicBridge + cc-arecord PCM voice dictation armed'
      ]
    },
    {
      title: 'Docked Bionic PTY & Skills Hub',
      subtitle: 'Persistent xterm.js terminal with touch modifiers & 1-tap .skill import',
      cmd: 'pkg install clang rust git ripgrep && craft-ghidra-setup',
      badge: '10-BYTE BIONIC PARITY',
      metrics: [
        { label: 'Native Bionic Prefix Alignment', val: 'com.cc.ide', pct: 100 },
        { label: 'RSA-4096 Pinned OTA Verification', val: 'SHA-256 OK', pct: 100 }
      ],
      logs: [
        '[pty] Docked xterm.js attached to /data/user/0/com.cc.ide/files/usr/bin/bash',
        '[keys] Mobile modifier bar active: Esc · Tab · Ctrl+C · Arrows · Paste',
        '[skills] Synced ~/.claude/.claude.json with 15 native ARM64 Rust MCP servers',
        '[build] Deterministic 11-phase Gradle-free ./build.sh verified'
      ]
    }
  ],
  codex: [
    {
      title: 'O(1) webview-bundle.pak (<2 ms)',
      subtitle: 'Byte-indexed 15,350-module archive eliminating mobile UFS inode lag',
      cmd: 'codex-serve --pak core/webview-bundle.pak --port 45197',
      badge: '15,350 MODULES IN 1.4 MS',
      metrics: [
        { label: 'O(1) Pak Asset Lookup Latency', val: '1.4 ms', pct: 98 },
        { label: 'Filesystem Inode Syscalls Saved', val: '15,350', pct: 100 }
      ],
      logs: [
        '[pak] Mounted byte-indexed webview-bundle.pak (zero 15k-file extraction)',
        '[auth] Verified 256-bit CE_AUTH_TOKEN + HMAC-SHA256 /__ce_health nonce',
        '[ui] Official OpenAI Codex v26.51120 UI + inline SAF workspace pill live',
        '[confinement] 403 strict path guard protecting auth.json & .netrc'
      ]
    },
    {
      title: 'GPT-6 Code Mode (~30 ms MCP)',
      subtitle: 'Static ARM64 codex.elf + codex-code-mode-host over grpc+stdio://',
      cmd: 'codex-code-mode-host --transport grpc+stdio --mcp ~/.codex/config.toml',
      badge: 'GPT-6.1 SOL & ASTRA',
      metrics: [
        { label: 'Code Mode JS -> Rust MCP Roundtrip', val: '28 ms', pct: 95 },
        { label: 'Live MCP Hot-Reload Downtime', val: '0 ms', pct: 100 }
      ],
      logs: [
        '[engine] Static aarch64 codex.elf + codex-code-mode-host initialized',
        '[model] Active reasoning model: GPT-6 Astra (Full Access workspace)',
        '[code-mode] Executed JS orchestration cell invoking Craft Anything 335 tools',
        '[mcp] config/mcpServer/reload hot-mounted ADB Bridge & Unity 6 Studio'
      ]
    },
    {
      title: '40-Second On-Device APK Build',
      subtitle: 'Self-contained 11-phase Gradle-free build pipeline on ARM64 or Linux',
      cmd: './build.sh && ./build.sh --dev # com.ce.ide (:45197) + com.ce.dev (:45198)',
      badge: 'ZERO GRADLE DAEMON',
      metrics: [
        { label: 'Full Deterministic APK Compile', val: '~40 sec', pct: 92 },
        { label: 'RSA-4096 Release Signature', val: 'v2 / v3 Verified', pct: 100 }
      ],
      logs: [
        '[stage-01] Reassembled & SHA-256 verified codex-core.tar.gz chunks',
        '[stage-05] Compiled Java 8 Android host via javac + d8 (r8.jar)',
        '[stage-09] zipalign 16KB page boundary + apksigner RSA-4096 complete',
        '[ota] AppUpdateManager ready for seamless Shizuku / PackageInstaller updates'
      ]
    }
  ],
  deepseek: [
    {
      title: '~2.5s Rust Zstd mmap Bootstrap',
      subtitle: 'Zero-copy APK streaming decompression & 31-byte in-RAM ELF rewriting',
      cmd: 'libds_bootstrap.so -> mmap(APK, ZIP_STORED) + zstd_stream + elf_fixup',
      badge: '2.46s COLD · <1ms DAILY',
      metrics: [
        { label: 'Cold Install Zstd Extraction', val: '2.46 sec', pct: 96 },
        { label: 'Daily VERSION_CODE Fast-Path', val: '0.6 ms', pct: 100 }
      ],
      logs: [
        '[rust-jni] mmap + MADV_SEQUENTIAL mapped deepseek-core.tar.zst from APK',
        '[sha256] In-memory cryptographic archive verification passed',
        '[elf-fixup] Rewrote 31-byte PT_INTERP & $ORIGIN RPATH across ARM64 binaries',
        '[node] Node.js v24.22.3 LTS + persistent V8 NODE_COMPILE_CACHE booted'
      ]
    },
    {
      title: 'Authentic @deepseek-ai/dsh & Cordis',
      subtitle: 'Desktop-identical Standard & Creator modes, Goal Mode & HMR plugins',
      cmd: 'dsh serve --port 45187 --hmr ~/.dsh/cordis.patch.yml',
      badge: 'CORDIS HMR · ZERO RESTART',
      metrics: [
        { label: 'Idle FileObserver IPC CPU Usage', val: '0.0%', pct: 100 },
        { label: 'Hot-Mounted Native ARM64 Plugins', val: '15 Plugins', pct: 100 }
      ],
      logs: [
        '[dsh] Authentic DeepSeek Harness Desktop UI active on 127.0.0.1:45187',
        '[oauth] 1-click DeepSeek PKCE OAuth trampoline (deepseek://oauth-success)',
        '[stt] Offline sherpa-onnx SenseVoice speech recognition initialized',
        '[hmr] Hot-mounted Blender 5.0 3D, ARTEX Security & Craft Anything via Cordis'
      ]
    },
    {
      title: 'Capability Security & ds-box v0.3.1',
      subtitle: 'Constant-time 256-bit bridge auth & MIUI-safe 2.5s rish watchdog',
      cmd: 'ds-box selftest && agy-adb status',
      badge: 'MIUI/HYPEROS WATCHDOG',
      metrics: [
        { label: 'Constant-Time Token Verification', val: '256-Bit', pct: 100 },
        { label: 'Wireless ADB Local Loopback', val: '127.0.0.1:5555', pct: 95 }
      ],
      logs: [
        '[bridge] Randomized @JavascriptInterface binding + canonical path guard',
        '[ds-box] 4-thread parallel pkg, ds-daemon & native ds-notify ready',
        '[adb] AGY ADB Bridge uid=2000(shell) active offline without external Shizuku',
        '[ota] Production RSA-4096 certificate pinned in AppUpdateManager'
      ]
    }
  ],
  zcode: [
    {
      title: 'glm-5.4 Max & React 19 ZCode v4.0',
      subtitle: 'Authentic @zcode/web + Hono @zcode/server + @zcode/cli on ARM64',
      cmd: 'node zcode.cjs serve --port 45207 --model glm-5.4-max',
      badge: 'ZCODE V4.0 · 84 MB APK',
      metrics: [
        { label: 'Cold Rust Zstd JNI Bootstrap', val: '2.38 sec', pct: 97 },
        { label: 'Daily Manifest-Stamp Boot', val: '< 1 ms', pct: 100 }
      ],
      logs: [
        '[libzc_bootstrap] mmap ZIP_STORED zcode-core.tar.zst -> SHA-256 verified',
        '[server] @zcode/server (Hono + WS RPC) + node:sqlite + node-pty online',
        '[agent] glm-5.4 Max analyzing ARM64 ELF symbols with interactive tool approval',
        '[ui] Pure Black OLED (#000000) synced to Android system status & nav bars'
      ]
    },
    {
      title: 'Hardware Keystore SecretStore Vault',
      subtitle: 'Replaces desktop Linux D-Bus/libsecret with AndroidKeyStore AES-256-GCM',
      cmd: 'SecretStore.java -> ZCODE_CREDENTIAL_SECRET (32-byte RAM master key)',
      badge: 'ZERO PLAINTEXT ON DISK',
      metrics: [
        { label: 'Hardware Master Key Strength', val: '256-Bit GCM', pct: 100 },
        { label: 'Desktop libsecret Crashes', val: '0 (Eliminated)', pct: 100 }
      ],
      logs: [
        '[keystore] Unsealed 32-byte AES-256-GCM master key in Android hardware TEE',
        '[env] Passed ZCODE_CREDENTIAL_SECRET strictly in process memory',
        '[oauth] Chrome Custom Tabs OAuth ready (Z.ai, BigModel, Google, GitHub)',
        '[ux] Native OTA in Settings -> General (zero floating debug overlays)'
      ]
    },
    {
      title: 'Live GitHub 15-Plugin Marketplace',
      subtitle: 'Dynamic SHA-256 catalog.json sync into ~/.zcode/cli & ~/.zcode/skills',
      cmd: 'GET raw.githubusercontent.com/Yhoanes/antigravity-android-plugins/main/catalog.json',
      badge: '15 LIVE ARM64 PLUGINS',
      metrics: [
        { label: 'Live Catalog Sync + SHA-256 Check', val: '180 ms', pct: 95 },
        { label: 'Registered Native Rust MCP Tools', val: '500+ Total', pct: 100 }
      ],
      logs: [
        '[marketplace] Fetched 15 native ARM64 plugins (offline fallback cached)',
        '[install] Auto-wired Blender 5.0 3D, PeakCut, Remotion 4.0 & ARTEX Suite',
        '[skills] Synced SKILL.md bundles into ~/.zcode/skills/ & Subagents manager',
        '[zc-box] 10-byte com.zc.ide Bionic pkg, clang, rust & Ghidra 12.1.4 ready'
      ]
    }
  ]
};

function initSpotlightCards() {
  const cards = document.querySelectorAll('.ide-card, .spec-block, .stat-chip, .community-card, .sim-console');
  cards.forEach((card) => {
    card.classList.add('spotlight-surface');
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    }, { passive: true });
  });
}

function initScrollReveals() {
  const targets = document.querySelectorAll('.ide-card, .spec-block, .bench-row, .faq-item, .community-card, .table-wrap');
  if (!('IntersectionObserver' in window)) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add('is-revealed');
        obs.unobserve(en.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

  targets.forEach((el, i) => {
    el.classList.add('reveal-on-scroll');
    el.style.transitionDelay = `${Math.min(i % 4, 3) * 55}ms`;
    obs.observe(el);
  });
}

function mountInteractiveSimulator(container, ideKey, stageApi) {
  const scenarios = SUBPAGE_SCENARIOS[ideKey] || SUBPAGE_SCENARIOS.antigravity;
  const theme = IDE_THEMES[ideKey] || IDE_THEMES.antigravity;
  let activeIdx = 0;
  let streamTimer = null;

  container.innerHTML = `
    <div class="walkthrough-layout">
      <div class="tab-list" role="tablist" aria-label="Live native architecture simulator">
        ${scenarios.map((s, idx) => `
          <button class="tab-btn" role="tab" aria-selected="${idx === 0 ? 'true' : 'false'}" data-sim-idx="${idx}" type="button">
            <strong>${s.title}</strong>
            <span>${s.subtitle}</span>
          </button>
        `).join('')}
      </div>
      <div class="sim-console spotlight-surface" role="region" aria-live="polite">
        <div class="sim-header">
          <div class="sim-dots" aria-hidden="true"><span></span><span></span><span></span></div>
          <code class="sim-port">${theme.pkg} &middot; ${theme.port}</code>
          <span class="sim-badge" id="sim-live-badge"></span>
        </div>
        <div class="sim-cmd-bar">
          <span class="sim-prompt">$</span>
          <code id="sim-cmd-text"></code>
          <button type="button" class="copy-btn" id="sim-replay-btn">Replay</button>
        </div>
        <div class="sim-log-stream" id="sim-log-stream"></div>
        <div class="sim-metrics" id="sim-metrics"></div>
      </div>
    </div>
  `;

  const btns = Array.from(container.querySelectorAll('[data-sim-idx]'));
  const badgeEl = container.querySelector('#sim-live-badge');
  const cmdEl = container.querySelector('#sim-cmd-text');
  const logEl = container.querySelector('#sim-log-stream');
  const metricsEl = container.querySelector('#sim-metrics');
  const replayBtn = container.querySelector('#sim-replay-btn');

  function runScenario(idx) {
    activeIdx = idx;
    const sc = scenarios[idx];
    if (streamTimer) clearInterval(streamTimer);

    btns.forEach((b, i) => b.setAttribute('aria-selected', String(i === idx)));
    badgeEl.textContent = sc.badge;
    cmdEl.textContent = sc.cmd;
    logEl.innerHTML = '';

    metricsEl.innerHTML = sc.metrics.map((m) => `
      <div class="sim-metric-item">
        <div class="sim-metric-top">
          <span>${m.label}</span>
          <strong>${m.val}</strong>
        </div>
        <div class="bench-track"><div class="bench-fill" style="width: 0%;" data-target-w="${m.pct}%"></div></div>
      </div>
    `).join('');

    requestAnimationFrame(() => {
      metricsEl.querySelectorAll('[data-target-w]').forEach((bar) => {
        bar.style.width = bar.getAttribute('data-target-w');
      });
    });

    let step = 0;
    const pushLine = () => {
      if (step >= sc.logs.length) {
        clearInterval(streamTimer);
        return;
      }
      const row = document.createElement('div');
      row.className = 'sim-log-line';
      const txt = sc.logs[step++];
      const tagMatch = txt.match(/^(\[[^\]]+\])\s*(.*)$/);
      if (tagMatch) {
        const tagSpan = document.createElement('span');
        tagSpan.className = 'sim-log-tag';
        tagSpan.textContent = tagMatch[1];
        row.appendChild(tagSpan);
        row.appendChild(document.createTextNode(' ' + tagMatch[2]));
      } else {
        row.textContent = txt;
      }
      logEl.appendChild(row);
    };

    pushLine();
    streamTimer = setInterval(pushLine, 210);

    if (stageApi) {
      if (idx === 1) stageApi.setViewMode('exploded');
      else if (idx === 2) stageApi.setViewMode('orbit');
      else stageApi.setViewMode('workspace');
    }
  }

  btns.forEach((b) => {
    b.addEventListener('click', () => runScenario(Number(b.getAttribute('data-sim-idx'))));
  });
  if (replayBtn) {
    replayBtn.addEventListener('click', () => runScenario(activeIdx));
  }

  runScenario(0);
}

function initGitHubReleaseSync() {
  // 1. Hub multi-repo sync
  const hubBadges = document.querySelectorAll('[data-release-badge]');
  if (hubBadges.length > 0) {
    const repos = [
      'Yhoanes/antigravity-android',
      'Yhoanes/opencode-android',
      'Yhoanes/claude-android',
      'Yhoanes/codex-android',
      'Yhoanes/deepseek-android',
      'Yhoanes/zcode-android'
    ];
    repos.forEach((repo) => {
      fetch(`https://api.github.com/repos/${repo}/releases/latest`)
        .then((r) => (r.ok ? r.json() : null))
        .then((rel) => {
          if (!rel) return;
          const badge = document.querySelector(`[data-release-badge="${repo}"]`);
          if (badge && rel.tag_name) badge.textContent = rel.tag_name;
          const assets = Array.isArray(rel.assets) ? rel.assets : [];
          const apk = assets.find((a) => a.name && /\.apk$/i.test(a.name));
          if (apk && apk.browser_download_url) {
            const dl = document.querySelector(`[data-release-dl="${repo}"]`);
            if (dl) dl.href = apk.browser_download_url;
          }
        })
        .catch(() => {});
    });
  }

  // 2. Single subpage APK + SHA-256 sync
  const singleRepo = document.body.getAttribute('data-github-repo');
  if (singleRepo) {
    let currentSha = '';
    const dlBtn = document.getElementById('download-apk-btn');
    const shaBox = document.getElementById('checksum-box');
    const shaCode = document.getElementById('apk-sha');
    const copyBtn = document.getElementById('copy-sha-btn');
    const badge = document.getElementById('live-release-badge');
    const tagline = document.body.getAttribute('data-badge-suffix') || 'Native ARM64 · Engineered by Yhoanes';

    fetch(`https://api.github.com/repos/${singleRepo}/releases/latest`)
      .then((r) => (r.ok ? r.json() : null))
      .then((release) => {
        if (!release) return;
        if (badge && release.tag_name) {
          badge.textContent = `Latest Release (${release.tag_name}) · ${tagline}`;
        }
        const assets = Array.isArray(release.assets) ? release.assets : [];
        const apk = assets.find((a) => a.name && /\.apk$/i.test(a.name));
        if (apk && apk.browser_download_url && dlBtn) {
          dlBtn.href = apk.browser_download_url;
        }
        if (apk && apk.digest && shaBox && shaCode) {
          currentSha = String(apk.digest).replace(/^sha256:/i, '');
          shaCode.textContent = `SHA-256: ${currentSha}`;
          shaBox.removeAttribute('hidden');
        }
      })
      .catch(() => {});

    if (copyBtn && navigator.clipboard) {
      copyBtn.addEventListener('click', () => {
        if (!currentSha) return;
        navigator.clipboard.writeText(currentSha).then(() => {
          copyBtn.textContent = 'Copied';
          setTimeout(() => { copyBtn.textContent = 'Copy hash'; }, 1800);
        });
      });
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const stageEl = document.getElementById('arm64-3d-stage');
  const initialIde = document.body.getAttribute('data-ide-key') || 'antigravity';
  const stageApi = mountArm64Stage(stageEl, { initialIde });

  // Bind 3D View Mode Switcher Buttons ([Workspace] · [Exploded Silicon] · [360° Orbit])
  const modeBtns = Array.from(document.querySelectorAll('[data-stage-mode]'));
  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const m = btn.getAttribute('data-stage-mode');
      modeBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      if (stageApi) stageApi.setViewMode(m);
    });
  });

  // Bind Hub 6-IDE Switcher Pills
  const ideSwitchBtns = Array.from(document.querySelectorAll('[data-select-ide]'));
  const captionTitle = document.getElementById('stage-ide-title');
  const captionMeta = document.getElementById('stage-ide-meta');
  const captionLink = document.getElementById('stage-ide-link');

  ideSwitchBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-select-ide');
      ideSwitchBtns.forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
      if (stageApi) stageApi.setIde(key);
      const t = IDE_THEMES[key];
      if (t) {
        if (captionTitle) captionTitle.textContent = t.fullName;
        if (captionMeta) captionMeta.textContent = `${t.pkg} · ${t.port} · ${t.engine}`;
        if (captionLink) captionLink.href = t.url;
      }
    });
  });

  // Mount Interactive Live Code Walkthrough Simulator on subpages
  const simContainer = document.getElementById('live-walkthrough-sim');
  if (simContainer) {
    mountInteractiveSimulator(simContainer, initialIde, stageApi);
  }

  initSpotlightCards();
  initScrollReveals();
  initGitHubReleaseSync();
});
