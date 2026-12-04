// ============================================================================
// SEAMLESS LANDSCAPE WORKSPACE MOTION ENGINE (Remotion / Linear / Cursor Style)
// Zero Emojis · 100% Crisp Vector SVG Icons · Fused Directly Into Page Canvas
// ============================================================================

const SVG = {
  sidebar: '<svg class="svg-ic" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="9" y1="4" x2="9" y2="20"/></svg>',
  folder: '<svg class="svg-ic" viewBox="0 0 24 24"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z"/></svg>',
  terminal: '<svg class="svg-ic" viewBox="0 0 24 24"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
  plus: '<svg class="svg-ic" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
  arrowUp: '<svg class="svg-ic" viewBox="0 0 24 24"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>',
  chevDown: '<svg class="svg-ic" style="width:12px;height:12px;" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>',
  shield: '<svg class="svg-ic" style="width:13px;height:13px;" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
  mic: '<svg class="svg-ic" style="width:13px;height:13px;" viewBox="0 0 24 24"><rect x="9" y="2" width="6" height="11" rx="3"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>',
  cpu: '<svg class="svg-ic" style="width:13px;height:13px;" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>',
  spark: '<svg class="svg-ic" style="width:13px;height:13px;" viewBox="0 0 24 24"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z"/></svg>',
  plug: '<svg class="svg-ic" style="width:13px;height:13px;" viewBox="0 0 24 24"><path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/></svg>',
  agyArch: '<svg viewBox="0 0 120 110" width="44" height="44"><defs><linearGradient id="agG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#4b5262"/><stop offset="100%" stop-color="#171920"/></linearGradient></defs><path d="M60 12 C42 12 31 46 16 92 C28 92 36 82 43 66 C48 54 53 48 60 48 C67 48 72 54 77 66 C84 82 92 92 104 92 C89 46 78 12 60 12 Z" fill="url(#agG)"/></svg>',
  zWatermark: '<svg width="260" height="200" viewBox="0 0 300 240"><path d="M40 30 H165 L140 66 H25 Z M195 30 H275 L135 210 H55 Z" fill="none" stroke="currentColor" stroke-width="3"/></svg>'
};

export const WORKSPACES = {
  antigravity: {
    key: 'antigravity',
    name: 'Antigravity',
    glow: '#4c8dff',
    themeClass: '',
    logoRel: 'antigravity-android/assets/logo.png',
    pkg: 'com.agy · 127.0.0.1:45157',
    sessions: ['libengine.so audit', 'Rust agy-box build', 'Blender 5.0 scene'],
    plugins: ['craft-anything · 335', 'ghidra-12.1.4', 'agy-video-3d'],
    greetingTitle: "Good to see you, Yhoanes. What's next?",
    greetingSub: 'Google Antigravity IDE · Native ARM64 Bionic · Zero PRoot',
    placeholder: 'Ask anything, @ to mention, / for actions',
    modelPill: 'Gemini 4 Carbon High',
    modePill: 'Request Review',
    prompt: 'Decompile libengine.so with Craft Anything and Ghidra 12.1.4 on ARM64',
    thought: 'Inspected ELF64 symbols and sleigh decompiler in 64 ms',
    toolCall: 'craft-anything · native_functions_decompile(libengine.so)',
    toolTime: '64 ms · 0 PRoot',
    summary: 'Recovered <strong>42 AArch64 functions</strong> directly in Android userspace via <code>agy-box</code> (1,222 MB/s UFS throughput) with zero syscall virtualization.'
  },
  opencode: {
    key: 'opencode',
    name: 'OpenCode',
    glow: '#38bdf8',
    themeClass: '',
    logoRel: 'opencode-android/assets/logo.png',
    pkg: 'com.oc.ide · 127.0.0.1:45167',
    sessions: ['Pure Bionic linker64', 'opencode-pty v8', '75+ Providers'],
    plugins: ['craft-anything · 335', 'game-studio · 2.0', 'github-mcp · 91'],
    greetingTitle: 'OpenCode v2.4 · Pure Android Bionic',
    greetingSub: 'Linked directly to /system/bin/linker64 · Zero Glibc Shim',
    placeholder: 'Pregunta lo que quieras, / para comandos, @ para contexto...',
    modelPill: 'GLM-5.3-Flash · Max',
    modePill: 'Build',
    prompt: 'Verify /system/bin/linker64 linkage and hot-reload ARM64 MCP extensions',
    thought: 'Verified 10-byte prefix parity (com.oc.ide == com.termux)',
    toolCall: 'opencode-pty v8 · POST /api/location/reload',
    toolTime: '42 ms · 2 MiB ring',
    summary: 'Running <strong>100% Pure Android Bionic PIE</strong> inside <code>com.oc.ide</code> with 142 ms session pairing and 15 hot-reloaded Rust MCP servers.'
  },
  claude: {
    key: 'claude',
    name: 'Claude Code',
    glow: '#e07a5f',
    themeClass: 'lw-theme-claude',
    logoRel: 'claude-android/assets/logo.png',
    pkg: 'com.cc.ide · 127.0.0.1:45177',
    sessions: ['Binary reverse eng', 'Keystore vault', 'Docked xterm PTY'],
    plugins: ['craft-anything · 335', 'artex-audit', '7 Official Skills'],
    greetingTitle: 'Claude Code Full-Editor',
    greetingSub: 'Anthropic v2.1.331 · Hardware AndroidKeyStore AES-256-GCM',
    placeholder: 'ctrl esc to focus or unfocus Claude',
    modelPill: 'Opus 5.5 Medium',
    modePill: 'Manual',
    prompt: 'Check Craft Anything binaries and hardware Keystore secret confinement',
    thought: 'Thought for 1s · Unsealed AES-256-GCM key in memory only',
    toolCall: 'Bash · which craft-plus craft-anything-cli craft-ghidra-setup',
    toolTime: '0 bytes on disk',
    summary: '<strong>Craft Anything v0.5.0</strong> is connected over stdio JSON-RPC inside <code>com.cc.ide</code> with docked Bionic <code>bash</code> PTY and 256-bit host CSRF guard.'
  },
  codex: {
    key: 'codex',
    name: 'Codex',
    glow: '#2dd4bf',
    themeClass: '',
    logoRel: 'codex-android/assets/logo.png',
    pkg: 'com.ce.ide · 127.0.0.1:45197',
    sessions: ['GPT-6 Code Mode', 'webview-bundle.pak', 'HMAC loopback'],
    plugins: ['craft-anything · 335', 'unity-android', 'adb-bridge'],
    greetingTitle: 'Trabajar localmente en Android ARM64',
    greetingSub: 'OpenAI Codex UI · O(1) webview-bundle.pak (15,350 modules in 1.4 ms)',
    placeholder: 'Dime qué quieres hacer',
    modelPill: 'GPT-6 Astra Alto',
    modePill: 'Acceso completo',
    prompt: 'Run GPT-6 Code Mode cell against Craft Anything and Unity 6 Studio',
    thought: 'Worked for 2s · Executed JS cell over grpc+stdio://',
    toolCall: 'codex-code-mode-host · mcp.craft.target_open()',
    toolTime: '28 ms RPC',
    summary: 'Static ARM64 <code>codex.elf</code> invoked <strong>335 Rust reverse-engineering tools</strong> in 28 ms while serving UI assets in <code>1.4 ms</code> from <code>webview-bundle.pak</code>.'
  },
  deepseek: {
    key: 'deepseek',
    name: 'DeepSeek',
    glow: '#4d6bfe',
    themeClass: '',
    logoRel: 'deepseek-android/assets/logo.png',
    pkg: 'com.ds.ide · 127.0.0.1:45187',
    sessions: ['Cordis HMR Studio', 'Rust Zstd bootstrap', 'SenseVoice STT'],
    plugins: ['blender-5.0-3d', 'peakcut-live', 'artex-defense'],
    greetingTitle: 'Hacia lo desconocido',
    greetingSub: 'DeepSeek Harness Desktop (@deepseek-ai/dsh) · ~2.5s Rust Zstd Boot',
    placeholder: 'Describe lo que quieres construir, / comandos, @ archivos o sesiones',
    modelPill: 'DeepSeek-V4.1-Flash High',
    modePill: 'Acceso completo',
    prompt: 'Verify mmap Zstandard cold bootstrap and hot-mount 15 plugins in Cordis',
    thought: 'DeepThink verified 31-byte ELF RPATH fixup in RAM',
    toolCall: 'dsh-hmr · ~/.dsh/cordis.patch.yml (15 ARM64 MCP)',
    toolTime: '2.46s cold · 0.6ms warm',
    summary: 'Authentic <strong>@deepseek-ai/dsh</strong> desktop workspace running locally on <code>:45187</code> with zero cloud relay and offline <code>sherpa-onnx</code> SenseVoice.'
  },
  zcode: {
    key: 'zcode',
    name: 'ZCode',
    glow: '#a855f7',
    themeClass: 'lw-theme-zcode',
    logoRel: 'zcode-android/assets/logo.png',
    pkg: 'com.zc.ide · 127.0.0.1:45207',
    sessions: ['GLM-5.4 binary audit', 'Keystore SecretStore', 'Pure Black OLED'],
    plugins: ['remotion-4.0', 'cli-anything · 103', 'craft-anything'],
    greetingTitle: 'Morning, ready when you are',
    greetingSub: 'ZCode v4.0 (React 19 + Hono) · Hardware Keystore Vault · Pure Black OLED',
    placeholder: 'Ask ZCode anything, @ to add context, / for commands or capabilities',
    modelPill: 'GLM-5.4 High',
    modePill: 'Ask before changes',
    prompt: 'Sync live GitHub ARM64 Plugin Marketplace and verify SHA-256 digests',
    thought: 'Thought 2 seconds · Unsealed ZCODE_CREDENTIAL_SECRET in TEE',
    toolCall: 'mcp__craft-anything__core_session_show · Approved',
    toolTime: '84 MB APK · OLED',
    summary: 'Synced all <strong>17 native ARM64 plugins</strong> live from GitHub with verified SHA-256 digests into <code>~/.zcode/cli/config.json</code> and <code>~/.zcode/skills/</code>.'
  },
  openclaw: {
    key: 'openclaw',
    name: 'OpenClaw',
    glow: '#ef4444',
    themeClass: 'lw-theme-openclaw',
    logoRel: 'openclaw-android/assets/logo.png',
    pkg: 'com.ow.app · 127.0.0.1:18789',
    sessions: ['Multi-Channel Gateway', 'Control UI & Agents', 'sqlite-vec Memory'],
    plugins: ['agy-device-hub · 14', 'agy-office · 12', 'craft-anything'],
    greetingTitle: 'OpenClaw v2026.11 · Local ARM64 Gateway',
    greetingSub: 'On-Device Control UI · WhatsApp, Telegram, Discord & Slack · Node v24 LTS',
    placeholder: 'Message OpenClaw Gateway, /skills, @agents or channel workflows...',
    modelPill: 'Multi-Provider Router',
    modePill: 'Gateway Active',
    prompt: 'Check local Gateway channels, sqlite-vec memory, and ARM64 MCP tools',
    thought: 'Verified Keystore OPENCLAW_GATEWAY_TOKEN and 10-byte ow-box prefix',
    toolCall: 'openclaw-gateway · 127.0.0.1:18789/api/mcp/status',
    toolTime: '<5 ms warm · 0 VPS',
    summary: 'Running complete <strong>OpenClaw v2026.11.13 Gateway</strong> directly on Android via <code>libow_bootstrap.so</code> with multi-channel adapters and 17 ARM64 MCP servers.'
  },
  hermes: {
    key: 'hermes',
    name: 'Hermes',
    glow: '#cbd5e1',
    themeClass: 'lw-theme-hermes',
    logoRel: 'hermes-android/assets/logo.png',
    pkg: 'com.hm.ide · 127.0.0.1:45237',
    sessions: ['Nous GatewayRunner', 'CPython 3.14 + 118 whl', 'Cron & 20+ Adapters'],
    plugins: ['craft-anything · 335', 'agy-office · docx', 'adb-bridge'],
    greetingTitle: 'Nous Research Hermes Agent',
    greetingSub: 'Isolated glibc 2.44 + CPython 3.14.9 · 118 ARM64 Wheels · ~79 MB RSS',
    placeholder: 'Direct Hermes Agent, schedule Cron jobs, or launch Terminal deck...',
    modelPill: 'Hermes 4 · Nous Portal',
    modePill: 'Terminal Deck',
    prompt: 'Verify isolated CPython 3.14 runtime and hot-reload ARM64 Hub MCP servers',
    thought: 'Checked 43-char session token and uvloop GatewayRunner on :45237',
    toolCall: 'GatewayRunner · POST /api/android/mcp/sync (reload.mcp)',
    toolTime: '79 MB RSS · 3.3s boot',
    summary: '<strong>Hermes v2026.9.24</strong> running natively inside <code>com.hm.ide</code> with <code>uv 0.13.5</code>, 118 prebuilt <code>aarch64</code> wheels, and hands-free Android voice.'
  },
  qwen: {
    key: 'qwen',
    name: 'Qwen Code',
    glow: '#3b82f6',
    themeClass: 'lw-theme-qwen',
    logoRel: 'qwen-android/assets/logo.png',
    pkg: 'com.qw.ide · 127.0.0.1:45217',
    sessions: ['qwen serve Web Shell', 'Classifier Approval', 'Hot-Reload MCP'],
    plugins: ['craft-anything · 335', 'agy-device-hub', 'github-mcp · 91'],
    greetingTitle: 'Qwen Code v0.29 · Native ARM64 IDE',
    greetingSub: 'Official QwenLM React Web Shell · ~1.8s Rust Zstd Boot · Keystore Vault',
    placeholder: 'Ask Qwen Code to inspect, refactor, or run native ARM64 tools...',
    modelPill: 'Qwen3-Coder-Plus',
    modePill: 'Classifier Approval',
    prompt: 'Audit binary symbols with Craft Anything and hot-reload ~/.qwen/settings.json',
    thought: 'Classifier verified read-only binary inspection · 132 tok/s',
    toolCall: 'qwen-serve · POST /workspace/mcp/reload (202 Accepted)',
    toolTime: '0 restart · qw-box',
    summary: 'Official <strong>QwenLM/qwen-code</strong> daemon active on <code>127.0.0.1:45217</code> with hardware-sealed <code>QWEN_CREDENTIAL_SECRET</code> and zero-restart MCP reload.'
  },
  kimi: {
    key: 'kimi',
    name: 'Kimi Code',
    glow: '#0ea5e9',
    themeClass: 'lw-theme-kimi',
    logoRel: 'kimi-android/assets/logo.png',
    pkg: 'com.km.ide · 127.0.0.1:45227',
    sessions: ['kap-server Vue 3 UI', 'WebSocket xterm PTY', 'Git Worktrees'],
    plugins: ['craft-anything · 335', 'agy-video-3d', 'agy-office'],
    greetingTitle: 'Kimi Code v2.8 · Moonshot Workbench',
    greetingSub: 'Official Vue 3 Desktop UI + Docked xterm.js PTY · ~1.3s Rust Zstd Boot',
    placeholder: 'Ask Kimi Code, open TerminalPanel, or @ mention workspace files...',
    modelPill: 'Kimi K2.5 Coding',
    modePill: 'Always Ask',
    prompt: 'Open Bionic node-pty terminal and run km-box toolchain check in 75 MB APK',
    thought: 'Connected /api/android/pty over authenticated 256-bit bridge token',
    toolCall: 'kap-server · agent-core-v2 + tree-sitter-bash (:45227)',
    toolTime: '1.3s cold · <1ms warm',
    summary: 'Authentic <strong>Moonshot AI Kimi Code</strong> workbench running locally inside <code>com.km.ide</code> with interactive <code>xterm.js</code> PTY and OLED Moon dark mode.'
  },
  minimax: {
    key: 'minimax',
    name: 'MiniMax Code',
    glow: '#00b8ff',
    themeClass: 'lw-theme-minimax',
    logoRel: 'minimax-android/assets/logo.png',
    pkg: 'com.mm.ide · 127.0.0.1:45247',
    sessions: ['/archon 3D Workbench', 'Mavis Local Runtime', '17 ARM64 MCP Plugins'],
    plugins: ['craft-anything · 335', 'agy-video-3d', 'peakcut-live'],
    greetingTitle: "I'm here and ready to jump in.",
    greetingSub: 'MiniMax Code v3.1.23 (@mavis/local-runtime-v2) · Direct Kernel execve()',
    placeholder: 'Type / for search modes or skills',
    modelPill: 'M4 · M3.1-Flash',
    modePill: 'Smart authorization',
    prompt: 'Decompile libdota_gdext.so to ARM64 pseudo-C with Craft Anything v0.5.0 Plus',
    thought: 'TTFT 8.1s · Cache hit 96% · Verified android-aarch64 ELF64 symbols',
    toolCall: 'craft-plus-mcp · native_functions_decompile(libdota_gdext.so)',
    toolTime: '335 tools · 0 PRoot',
    summary: 'Recovered <strong>1,000 AArch64 functions</strong> and pseudo-C control flow inside <code>com.mm.ide</code> via native Rust MCP and <code>mm-box</code> userspace.'
  },
  kilo: {
    key: 'kilo',
    name: 'Kilo',
    glow: '#eab308',
    themeClass: 'lw-theme-kilo',
    logoRel: 'kilo-android/assets/logo.png',
    pkg: 'com.kl.ide · 127.0.0.1:45257',
    sessions: ['13-Plugin Workbench', 'Ghostty WASM PTY', 'Local GGUF Models'],
    plugins: ['craft-anything · 335', 'agy-video-3d', 'agy-office · 12'],
    greetingTitle: 'What should we work on?',
    greetingSub: 'Kilo Desktop Kernel · @kilocode/cli-linux-arm64 v7.8.40 · Local GGUF',
    placeholder: 'Send a message, @ to mention files, or / for commands...',
    modelPill: 'Auto Frontier · 500+',
    modePill: 'Code · Manual',
    prompt: 'Audit libengine.so with Craft Anything and open Ghostty WASM terminal',
    thought: 'Verified 16 KB mmap Zstd boot and hot-reloaded ~/.config/kilo/kilo.json',
    toolCall: 'kilo.elf v7.8.40 · craft-anything (335 Rust tools)',
    toolTime: '0 PRoot · kl-box',
    summary: 'Running all <strong>13 Kilo Desktop plugins</strong> and <code>@kilocode/cli-linux-arm64</code> natively on <code>127.0.0.1:45257</code> with Ghostty WASM PTY and private GGUF inference.'
  }
};

function resolveAsset(relPath) {
  const isSubpage = Boolean(document.body.getAttribute('data-github-repo'));
  return isSubpage ? `../${relPath}` : relPath;
}

function mountSeamlessWorkspace(container, initialKey, autoCycle) {
  if (!container) return null;
  let currentKey = WORKSPACES[initialKey] ? initialKey : 'antigravity';
  let ws = WORKSPACES[currentKey];
  let startTs = performance.now();
  const CYCLE_MS = 9200;

  function render() {
    ws = WORKSPACES[currentKey];
    document.documentElement.style.setProperty('--glow', ws.glow);
    const logoSrc = resolveAsset(ws.logoRel);
    const watermark = currentKey === 'zcode' ? `<div class="lw-watermark">${SVG.zWatermark}</div>` : '';
    const emblem = currentKey === 'antigravity'
      ? SVG.agyArch
      : `<img src="${logoSrc}" alt="${ws.name}" width="44" height="44" />`;

    container.className = `landscape-canvas ${ws.themeClass}`;
    container.innerHTML = `
      <div class="lw-frame">
        <aside class="lw-sidebar" aria-hidden="true">
          <div class="lw-side-head">
            <span>${ws.name}</span>
            ${SVG.sidebar}
          </div>
          <div class="lw-side-group">
            <div class="lw-side-label">Workspace</div>
            ${ws.sessions.map((s, i) => `
              <div class="lw-side-item ${i === 0 ? 'is-active' : ''}">${SVG.folder}<span>${s}</span></div>
            `).join('')}
          </div>
          <div class="lw-side-group">
            <div class="lw-side-label">Native ARM64 MCP</div>
            ${ws.plugins.map((p) => `
              <div class="lw-side-item">${SVG.plug}<span>${p}</span></div>
            `).join('')}
          </div>
        </aside>

        <div class="lw-main">
          ${watermark}
          <div class="lw-top-meta">
            <span class="lw-status-pill"><i></i> ${ws.pkg}</span>
            <span class="lw-status-pill">${SVG.cpu} Direct Kernel execve()</span>
          </div>

          <div class="lw-stage-area">
            <div class="lw-greeting-view" id="lw-greeting">
              <div class="lw-emblem">${emblem}</div>
              <div class="lw-greeting-title">${ws.greetingTitle}</div>
              <div class="lw-greeting-sub">${ws.greetingSub}</div>
            </div>

            <div class="lw-live-flow" id="lw-flow">
              <div class="lw-user-turn">${ws.prompt}</div>
              <div class="lw-agent-turn">
                <div class="lw-thought-row">${SVG.spark} <span>${ws.thought}</span></div>
                <div class="lw-tool-call">
                  <span>${SVG.terminal} &nbsp;${ws.toolCall}</span>
                  <span>${ws.toolTime}</span>
                </div>
                <div class="lw-agent-summary">${ws.summary}</div>
              </div>
            </div>
          </div>

          <div class="lw-composer">
            <div class="lw-input-text" id="lw-input">${ws.placeholder}</div>
            <div class="lw-composer-foot">
              <div class="lw-pills-left">
                ${SVG.plus}
                <span class="lw-chip">${SVG.shield} ${ws.modePill} ${SVG.chevDown}</span>
              </div>
              <div class="lw-pills-right">
                <span class="lw-chip">${ws.modelPill} ${SVG.chevDown}</span>
                ${SVG.mic}
                <span class="lw-send-circle" id="lw-send">${SVG.arrowUp}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  render();

  const keys = Object.keys(WORKSPACES);
  let userPinned = !autoCycle;

  const dockBtns = Array.from(document.querySelectorAll('[data-ws-select]'));
  function syncDock() {
    dockBtns.forEach((b) => {
      b.setAttribute('aria-selected', String(b.getAttribute('data-ws-select') === currentKey));
    });
  }
  dockBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      userPinned = true;
      currentKey = btn.getAttribute('data-ws-select');
      startTs = performance.now();
      syncDock();
      render();
    });
  });

  let visible = true;
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { visible = e.isIntersecting; });
    }, { threshold: 0.05 });
    io.observe(container);
  }

  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function animate(now) {
    if (visible && !document.hidden && !reduced) {
      const elapsed = now - startTs;
      if (!userPinned && elapsed >= CYCLE_MS) {
        const nextIdx = (keys.indexOf(currentKey) + 1) % keys.length;
        currentKey = keys[nextIdx];
        startTs = now;
        syncDock();
        render();
      } else {
        const t = (elapsed % CYCLE_MS) / CYCLE_MS;
        const greetEl = container.querySelector('#lw-greeting');
        const flowEl = container.querySelector('#lw-flow');
        const inputEl = container.querySelector('#lw-input');
        const sendEl = container.querySelector('#lw-send');

        if (greetEl && flowEl && inputEl && sendEl) {
          if (t < 0.16) {
            // Calm clean home greeting
            greetEl.classList.remove('is-out');
            flowEl.classList.remove('is-in');
            inputEl.classList.remove('is-active');
            inputEl.textContent = ws.placeholder;
            sendEl.classList.remove('is-pressed');
          } else if (t < 0.48) {
            // Smooth natural typing into composer
            greetEl.classList.remove('is-out');
            flowEl.classList.remove('is-in');
            const p = (t - 0.16) / 0.32;
            const n = Math.max(1, Math.floor(ws.prompt.length * Math.min(1, p * 1.12)));
            inputEl.classList.add('is-active');
            inputEl.innerHTML = '';
            inputEl.appendChild(document.createTextNode(ws.prompt.slice(0, n)));
            const caret = document.createElement('span');
            caret.className = 'lw-caret';
            inputEl.appendChild(caret);
            sendEl.classList.toggle('is-pressed', p > 0.92);
          } else {
            // Seamless cross-dissolve into live agent execution
            greetEl.classList.add('is-out');
            flowEl.classList.add('is-in');
            inputEl.classList.remove('is-active');
            inputEl.textContent = ws.placeholder;
            sendEl.classList.remove('is-pressed');
          }
        }
      }
    }
    requestAnimationFrame(animate);
  }
  requestAnimationFrame(animate);
}

function initGitHubReleases() {
  document.querySelectorAll('[data-release-badge]').forEach((badge) => {
    const repo = badge.getAttribute('data-release-badge');
    fetch(`https://api.github.com/repos/${repo}/releases/latest`)
      .then((r) => (r.ok ? r.json() : null))
      .then((rel) => {
        if (!rel) return;
        if (rel.tag_name) badge.textContent = rel.tag_name;
        const apk = (rel.assets || []).find((a) => a.name && /\.apk$/i.test(a.name));
        if (apk && apk.browser_download_url) {
          const dl = document.querySelector(`[data-release-dl="${repo}"]`);
          if (dl) dl.href = apk.browser_download_url;
        }
      })
      .catch(() => {});
  });

  const singleRepo = document.body.getAttribute('data-github-repo');
  if (singleRepo) {
    let sha = '';
    const dlBtn = document.getElementById('download-apk-btn');
    const shaBox = document.getElementById('checksum-box');
    const shaCode = document.getElementById('apk-sha');
    const copyBtn = document.getElementById('copy-sha-btn');
    const verEl = document.getElementById('live-release-badge');

    fetch(`https://api.github.com/repos/${singleRepo}/releases/latest`)
      .then((r) => (r.ok ? r.json() : null))
      .then((rel) => {
        if (!rel) return;
        if (verEl && rel.tag_name) verEl.textContent = `${rel.tag_name} · Native ARM64 APK`;
        const apk = (rel.assets || []).find((a) => a.name && /\.apk$/i.test(a.name));
        if (apk && apk.browser_download_url && dlBtn) dlBtn.href = apk.browser_download_url;
        if (apk && apk.digest && shaBox && shaCode) {
          sha = String(apk.digest).replace(/^sha256:/i, '');
          shaCode.textContent = `sha256:${sha.slice(0, 24)}…`;
          shaBox.removeAttribute('hidden');
        }
      })
      .catch(() => {});

    if (copyBtn && navigator.clipboard) {
      copyBtn.addEventListener('click', () => {
        if (!sha) return;
        navigator.clipboard.writeText(sha).then(() => {
          copyBtn.textContent = 'Copied';
          setTimeout(() => { copyBtn.textContent = 'Copy SHA-256'; }, 1600);
        });
      });
    }
  }
}

function copyTextSafe(val) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(val);
  }
  return new Promise((resolve) => {
    const ta = document.createElement('textarea');
    ta.value = val;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (_) {}
    document.body.removeChild(ta);
    resolve();
  });
}

function initSupportWidget() {
  const backdrop = document.getElementById('support-backdrop');
  if (!backdrop) return;

  const closeBtn = document.getElementById('support-close-btn');
  const tabs = Array.from(backdrop.querySelectorAll('[data-support-tab]'));
  const qrPanels = Array.from(backdrop.querySelectorAll('[data-qr-panel]'));
  const badgeEl = document.getElementById('support-net-badge');
  const codeEl = document.getElementById('support-active-code');
  const copyBtn = document.getElementById('support-copy-btn');

  const METHODS = {
    trc20: {
      badge: 'Tron Network (TRC20) · Universal & low fee',
      display: 'TPvYveBT3WxUiY4MphELkuvFrC2KLhLPEJ',
      raw: 'TPvYveBT3WxUiY4MphELkuvFrC2KLhLPEJ',
      cta: 'Copy Address'
    },
    bep20: {
      badge: 'BNB Smart Chain (BEP20 · ERC20 · Arbitrum · Polygon)',
      display: '0x58e5810bfb07bf2bb2c7f4ef22766743082a6354',
      raw: '0x58e5810bfb07bf2bb2c7f4ef22766743082a6354',
      cta: 'Copy Address'
    },
    bpay: {
      badge: 'Binance Pay UID · 0% fee instant transfer',
      display: 'UID: 391355570',
      raw: '391355570',
      cta: 'Copy UID'
    }
  };

  const copyIcon = '<svg class="svg-ic" style="width:13px;height:13px;" viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
  const checkIcon = '<svg class="svg-ic" style="width:13px;height:13px;" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>';

  let activeKey = 'trc20';
  let copyTimer = null;

  function selectTab(key) {
    if (!METHODS[key]) return;
    activeKey = key;
    const m = METHODS[key];
    tabs.forEach((t) => t.setAttribute('aria-selected', String(t.getAttribute('data-support-tab') === key)));
    qrPanels.forEach((p) => {
      if (p.getAttribute('data-qr-panel') === key) p.removeAttribute('hidden');
      else p.setAttribute('hidden', '');
    });
    if (badgeEl) badgeEl.textContent = m.badge;
    if (codeEl) codeEl.textContent = m.display;
    if (copyBtn) {
      if (copyTimer) clearTimeout(copyTimer);
      copyBtn.classList.remove('is-copied');
      copyBtn.innerHTML = `${copyIcon} <span>${m.cta}</span>`;
    }
  }

  function openModal(e) {
    if (e) e.preventDefault();
    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (window.location.hash === '#support' && window.history && window.history.replaceState) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }

  document.querySelectorAll('[data-open-support], a[href="#support"]').forEach((el) => {
    el.addEventListener('click', openModal);
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop.classList.contains('is-open')) closeModal();
  });

  tabs.forEach((btn) => {
    btn.addEventListener('click', () => selectTab(btn.getAttribute('data-support-tab')));
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const m = METHODS[activeKey];
      copyTextSafe(m.raw).then(() => {
        copyBtn.classList.add('is-copied');
        copyBtn.innerHTML = `${checkIcon} <span>Copied</span>`;
        if (copyTimer) clearTimeout(copyTimer);
        copyTimer = setTimeout(() => {
          copyBtn.classList.remove('is-copied');
          copyBtn.innerHTML = `${copyIcon} <span>${m.cta}</span>`;
        }, 1700);
      });
    });
  }

  if (window.location.hash === '#support') {
    openModal();
  }
  window.addEventListener('hashchange', () => {
    if (window.location.hash === '#support') openModal();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const stage = document.getElementById('seamless-workspace');
  const ideKey = document.body.getAttribute('data-ide-key') || 'antigravity';
  const isHub = !document.body.getAttribute('data-github-repo');
  mountSeamlessWorkspace(stage, ideKey, isHub);
  initGitHubReleases();
  initSupportWidget();
});
