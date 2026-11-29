// ============================================================================
// CINEMATIC PRODUCT TRAILER ENGINE (Anthropic / Gemini / @robiimotion Style)
// 100% Crisp Vector DOM/SVG · Zero WebGL Edge Flicker · 1:1 Faithful App UIs
// ============================================================================

export const TRAILER_SPECS = {
  antigravity: {
    id: 'antigravity',
    fullName: 'Antigravity for Android',
    pkg: 'com.agy · 127.0.0.1:45157 · Rust agy-box',
    accent: '#4c8dff',
    url: 'antigravity-android/',
    duration: 11800,
    promptText: 'Decompile libengine.so with Craft Anything & Ghidra 12.1.4',
    renderScreen() {
      return `
        <div class="tr-app tr-agy">
          <div class="tr-sysbar"><span>10:48</span><span>162 KB/s · Wi-Fi · 100%</span></div>
          <div class="tr-agy-topbar">
            <div class="tr-agy-top-left">
              <strong>Antigravity App</strong>
              <span class="tr-ic-box">◫</span>
              <span class="tr-ic-plain">⌕</span>
            </div>
            <span class="tr-ic-plain">⋮</span>
          </div>

          <!-- Act 1 & 2: Exact Home Welcome + Model Dropdown -->
          <div class="tr-agy-center" data-part="welcome">
            <svg class="tr-agy-arch" viewBox="0 0 120 110" aria-hidden="true">
              <defs>
                <linearGradient id="agyArchGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#34373d"/>
                  <stop offset="100%" stop-color="#121316"/>
                </linearGradient>
              </defs>
              <path d="M60 12 C42 12 31 46 16 92 C28 92 36 82 43 66 C48 54 53 48 60 48 C67 48 72 54 77 66 C84 82 92 92 104 92 C89 46 78 12 60 12 Z" fill="url(#agyArchGrad)"/>
            </svg>
            <div class="tr-agy-greeting">Good to see you, Yhoanes. What's next?</div>
          </div>

          <!-- Act 3: Active Autonomous Response Stream -->
          <div class="tr-agy-chat" data-part="response">
            <div class="tr-agy-user-msg">Decompile libengine.so with Craft Anything &amp; Ghidra 12.1.4</div>
            <div class="tr-agy-agent-msg">
              <div class="tr-agy-step"><span class="ok">✓</span><span>Opened <code>libengine.so</code> (ARM64 ELF) via <strong>Craft Anything</strong> (335 Rust MCP tools)</span></div>
              <div class="tr-agy-step"><span class="ok">✓</span><span>Decompiled 42 functions with native Bionic <strong>Ghidra 12.1.4</strong> (<code>sleigh</code>) in 64 ms</span></div>
              <div class="tr-agy-step"><span class="run">●</span><span>Streaming call-graph recovery &amp; Live Voice summary…</span></div>
            </div>
          </div>

          <!-- Exact 1:1 Antigravity Model Popover + Effort Submenu (from model_selector.jpg) -->
          <div class="tr-agy-popover" data-part="dropdown">
            <div class="tr-pop-main">
              <div class="tr-pop-hdr">Model</div>
              <div class="tr-pop-item is-active"><span>Gemini 4 Carbon <em>High</em> <b class="tr-b-new">New</b></span><span>✓ &rsaquo;</span></div>
              <div class="tr-pop-item"><span>Gemini 4 Argon <em>Medium</em> <b class="tr-b-new">New</b></span><span>&rsaquo;</span></div>
              <div class="tr-pop-item"><span>Gemini 4 Hydrogen <em>Medium</em> <b class="tr-b-new">New</b></span><span>&rsaquo;</span></div>
              <div class="tr-pop-item"><span>Orchestrator (Carbon) <b class="tr-b-new">New</b></span><span></span></div>
              <div class="tr-pop-item"><span>Claude Opus 5.5 <em>Medium</em> <b class="tr-b-new">New</b></span><span>&rsaquo;</span></div>
              <div class="tr-pop-item"><span>Claude Sonnet 5.5 <em>Medium</em> <b class="tr-b-new">New</b></span><span>&rsaquo;</span></div>
            </div>
            <div class="tr-pop-sub">
              <div>Low</div>
              <div>Medium</div>
              <div class="is-active"><span>High</span><span>✓</span></div>
            </div>
          </div>

          <!-- Exact 1:1 Two-Tier Bottom Composer -->
          <div class="tr-agy-composer-outer">
            <div class="tr-agy-projbar"><span>No Project &or;</span><span>▢</span></div>
            <div class="tr-agy-composer-inner">
              <div class="tr-prompt-line" data-part="input" data-placeholder="Ask anything, @ to mention, / for actions">Ask anything, @ to mention, / for actions</div>
              <div class="tr-agy-controls">
                <div class="tr-agy-ctrl-l">
                  <span>+</span>
                  <span class="tr-click-target" data-part="model-btn">Gemini 4 Carbon <em>High</em> &and;</span>
                </div>
                <div class="tr-agy-ctrl-r">
                  <span>👁 Request Review &and;</span>
                  <span>🎙</span>
                  <span class="tr-agy-send" data-part="send-btn">ılı</span>
                </div>
              </div>
            </div>
          </div>
          <div class="tr-gesture-pill"></div>
        </div>`;
    },
    // Keyframes: [timeRatio, camTransform, cursorX%, cursorY%, action]
    timeline: [
      { at: 0.00, cam: 'rotateX(5deg) rotateY(-6deg) scale(0.96)', cx: 72, cy: 62, state: 'idle' },
      { at: 0.14, cam: 'translate3d(14%, -24%, 60px) rotateX(6deg) rotateY(3deg) scale(1.38)', cx: 24, cy: 91, state: 'click-model' },
      { at: 0.36, cam: 'translate3d(10%, -18%, 45px) rotateX(4deg) rotateY(2deg) scale(1.28)', cx: 47, cy: 67, state: 'dropdown-open' },
      { at: 0.48, cam: 'translate3d(0%, -24%, 55px) rotateX(5deg) rotateY(-2deg) scale(1.34)', cx: 34, cy: 85, state: 'typing' },
      { at: 0.72, cam: 'translate3d(-16%, -24%, 55px) rotateX(5deg) rotateY(-4deg) scale(1.34)', cx: 92, cy: 91, state: 'send' },
      { at: 0.80, cam: 'translate3d(0%, 4%, 15px) rotateX(3deg) rotateY(-3deg) scale(1.02)', cx: 84, cy: 48, state: 'response' }
    ]
  },

  opencode: {
    id: 'opencode',
    fullName: 'OpenCode for Android',
    pkg: 'com.oc.ide · 127.0.0.1:45167 · Pure Bionic linker64',
    accent: '#38bdf8',
    url: 'opencode-android/',
    duration: 11200,
    promptText: 'Hola que modelo eres y dime en qué estás ejecutandote',
    renderScreen() {
      return `
        <div class="tr-app tr-oc">
          <div class="tr-sysbar"><span>11:10</span><span>1.93 KB/s · Wi-Fi · 98%</span></div>
          <div class="tr-oc-hdr">
            <div class="tr-oc-title"><span class="tr-oc-f">F</span><strong>Saludo y pregunta sobre el modelo</strong></div>
            <span class="tr-oc-cnt">2</span>
          </div>
          <div class="tr-oc-tabs">
            <span class="is-active">Sesión</span>
            <span>Cambios</span>
            <span>More...</span>
          </div>
          <div class="tr-oc-subbar"><span class="tr-oc-f">F</span><span>files</span></div>

          <div class="tr-oc-body">
            <div class="tr-oc-empty" data-part="welcome">
              <div class="tr-oc-badge-center">OpenCode v2.4 &middot; Pure Android Bionic</div>
              <div class="tr-oc-sub-center">/system/bin/linker64 &middot; 75+ AI Providers &middot; Zero PRoot</div>
            </div>

            <div class="tr-oc-convo" data-part="response">
              <div class="tr-oc-user-pill">Hola que modelo eres y dime en qué estás ejecutandote &or;</div>
              <div class="tr-oc-thought">Se usó <strong>1 Pensamiento</strong></div>
              <div class="tr-oc-ans">
                <p><strong>¡Hola! 👋 ¿Qué modelo soy?</strong></p>
                <ul>
                  <li>Soy <strong>GLM-5.3-Flash Free</strong>, entrenado por <strong>Z.ai</strong> detrás de <strong>OpenCode</strong>.</li>
                </ul>
                <p><strong>¿Dónde estoy ejecutándome?</strong></p>
                <ul>
                  <li>📱 <strong>Plataforma:</strong> Android nativo, <strong>ARM64 (aarch64)</strong>, con libc Bionic (sin PRoot).</li>
                  <li>📦 <strong>App:</strong> dentro del sandbox de <code>com.oc.ide</code> (OpenCode para Android).</li>
                  <li>📁 <strong>Directorio:</strong> <code>/data/user/0/com.oc.ide/files</code></li>
                </ul>
              </div>
            </div>
          </div>

          <div class="tr-oc-footer">
            <div class="tr-oc-box">
              <div class="tr-prompt-line" data-part="input" data-placeholder="Pregunta lo que quieras, / para comandos, @ para contexto...">Pregunta lo que quieras, / para comandos, @ para contexto...</div>
              <div class="tr-oc-modes">
                <span>Build &or;</span>
                <span>GLM-5.3-Flash Free &or;</span>
                <span>Max &or;</span>
              </div>
            </div>
            <div class="tr-oc-bottom-row">
              <div class="tr-oc-tools"><span>+</span><span>/</span><span>@</span><span>!</span></div>
              <div class="tr-oc-send" data-part="send-btn">Enviar &uarr;</div>
            </div>
          </div>
          <div class="tr-gesture-pill"></div>
        </div>`;
    },
    timeline: [
      { at: 0.00, cam: 'rotateX(5deg) rotateY(5deg) scale(0.96)', cx: 50, cy: 55, state: 'idle' },
      { at: 0.16, cam: 'translate3d(4%, -25%, 55px) rotateX(6deg) rotateY(-2deg) scale(1.34)', cx: 36, cy: 82, state: 'typing' },
      { at: 0.56, cam: 'translate3d(-14%, -26%, 58px) rotateX(5deg) rotateY(-4deg) scale(1.36)', cx: 90, cy: 93, state: 'send' },
      { at: 0.68, cam: 'translate3d(0%, 10%, 28px) rotateX(3deg) rotateY(2deg) scale(1.12)', cx: 65, cy: 42, state: 'response' },
      { at: 0.86, cam: 'rotateX(2deg) rotateY(-2deg) scale(1.0)', cx: 75, cy: 50, state: 'response' }
    ]
  },

  claude: {
    id: 'claude',
    fullName: 'Claude Code for Android',
    pkg: 'com.cc.ide · 127.0.0.1:45177 · Keystore AES-256-GCM',
    accent: '#e07a5f',
    url: 'claude-android/',
    duration: 11800,
    promptText: 'Tienes instalado craft anything listo para hacer ingeniería inversa',
    renderScreen() {
      return `
        <div class="tr-app tr-cc">
          <div class="tr-sysbar"><span>8:59</span><span>Wi-Fi · Keystore GCM · 95%</span></div>
          <div class="tr-cc-topbar">
            <div><span class="tr-ic-box">◫</span> <strong>Modelo y entorno de ejecución</strong></div>
            <div class="tr-cc-top-r"><span>🔖</span><span>📄</span><span class="tr-ic-box">&gt;_</span></div>
          </div>

          <div class="tr-cc-body">
            <div class="tr-cc-welcome" data-part="welcome">
              <div class="tr-cc-star">✻</div>
              <div class="tr-cc-wtitle">Claude Code Full-Editor</div>
              <div class="tr-cc-wsub">Anthropic v2.1.331 &middot; AndroidKeyStore AES-256-GCM &middot; com.cc.ide</div>
            </div>

            <div class="tr-cc-convo" data-part="response">
              <div class="tr-cc-prompt-row">Tienes instalado craft anything listo para hacer ingeniería inversa</div>
              <div class="tr-cc-bullet muted"><span>•</span><span>Thought for 1s</span></div>
              <div class="tr-cc-bullet"><span>•</span><span>Lo compruebo rápido.</span></div>
              <div class="tr-cc-bullet ok"><span>●</span><span><strong>Bash</strong> Check Craft Anything binaries and Ghidra install</span></div>
              <div class="tr-cc-bash">
                <div><em>IN</em> <code>for b in craft-plus craft-anything-cli craft-ghidra-setup</code></div>
                <div><em>OUT</em> <code>/data/user/0/com.cc.ide/files/usr/bin/craft-plus</code><br/><code>/data/user/0/com.cc.ide/files/usr/bin/craft-anything-cli</code></div>
              </div>
              <div class="tr-cc-bullet ok"><span>●</span><span><strong>Sí, Craft Anything está instalado y listo para ingeniería inversa.</strong><br/><small>Servidor MCP <code>craft-anything</code> conectado (335 herramientas en Rust + Ghidra 12.1.4).</small></span></div>
            </div>
          </div>

          <div class="tr-cc-composer">
            <div class="tr-prompt-line" data-part="input" data-placeholder="ctrl esc to focus or unfocus Claude">ctrl esc to focus or unfocus Claude</div>
            <div class="tr-cc-ctrl">
              <div class="tr-cc-ctrl-l">
                <span>+</span>
                <span class="tr-ic-box">/</span>
                <span>🕒 5m</span>
                <span class="tr-cc-model-pill">Opus 5.5 Medium</span>
              </div>
              <div class="tr-cc-ctrl-r">
                <span>✋ Manual</span>
                <span class="tr-cc-send" data-part="send-btn">&uarr;</span>
              </div>
            </div>
          </div>
          <div class="tr-gesture-pill"></div>
        </div>`;
    },
    timeline: [
      { at: 0.00, cam: 'rotateX(5deg) rotateY(-5deg) scale(0.96)', cx: 52, cy: 52, state: 'idle' },
      { at: 0.15, cam: 'translate3d(4%, -26%, 58px) rotateX(6deg) rotateY(2deg) scale(1.36)', cx: 34, cy: 86, state: 'typing' },
      { at: 0.56, cam: 'translate3d(-15%, -26%, 58px) rotateX(5deg) rotateY(-4deg) scale(1.36)', cx: 93, cy: 92, state: 'send' },
      { at: 0.68, cam: 'translate3d(0%, 10%, 30px) rotateX(3deg) rotateY(-2deg) scale(1.14)', cx: 48, cy: 48, state: 'response' },
      { at: 0.86, cam: 'rotateX(2deg) rotateY(2deg) scale(1.0)', cx: 70, cy: 56, state: 'response' }
    ]
  },

  codex: {
    id: 'codex',
    fullName: 'Codex for Android',
    pkg: 'com.ce.ide · 127.0.0.1:45197 · O(1) webview-bundle.pak',
    accent: '#10b981',
    url: 'codex-android/',
    duration: 11800,
    promptText: 'Revisa si tienes instalado Craft Anything para ingeniería inversa',
    renderScreen() {
      return `
        <div class="tr-app tr-ce">
          <div class="tr-sysbar"><span>10:30</span><span>373 KB/s · Wi-Fi · 96%</span></div>
          <div class="tr-ce-topbar">
            <span>&larr; Identificar modelo y entorno</span>
            <div class="tr-ce-icons"><span>↺</span><span>⚙</span><span>✎</span></div>
          </div>

          <div class="tr-ce-center" data-part="welcome">
            <div class="tr-ce-knot">&gt;_</div>
          </div>

          <div class="tr-ce-convo" data-part="response">
            <div class="tr-ce-user">Revisa si tienes instalado Craft Anything para ingeniería inversa</div>
            <div class="tr-ce-worked">Ha trabajado durante 12s &rsaquo;</div>
            <div class="tr-ce-ans">
              <p><strong>Sí, Craft Anything está instalado, conectado y responde correctamente.</strong></p>
              <ul>
                <li>Hay <strong>335 herramientas</strong> disponibles para ingeniería inversa.</li>
                <li>Se ejecuta en <strong>Android ARM64</strong>, con modo <strong>Deep</strong> activo (<code>/data/user/0/com.ce.ide/files/workspace</code>).</li>
              </ul>
            </div>
          </div>

          <!-- Exact 1:1 Codex Model Selector Popover (from models_and_workspace.jpg) -->
          <div class="tr-ce-popover" data-part="dropdown">
            <div class="tr-pop-hdr">Seleccionar modelo</div>
            <div class="tr-pop-subhdr">Selección recomendada de modelos</div>
            <div class="tr-pop-item"><span>GPT-6.1 Sol</span><span></span></div>
            <div class="tr-pop-item is-active"><span>GPT-6 Astra</span><span>✓</span></div>
            <div class="tr-pop-item"><span>GPT-6.1 Terra</span><span></span></div>
            <div class="tr-pop-item"><span>GPT-6 Sol</span><span></span></div>
            <div class="tr-pop-item"><span>GPT-6 Luna</span><span></span></div>
          </div>

          <div class="tr-ce-composer-wrap">
            <div class="tr-ce-localbar"><span>💻 Trabajar localmente</span><span class="tr-ce-badge-sm">&gt;_</span></div>
            <div class="tr-ce-composer">
              <div class="tr-prompt-line" data-part="input" data-placeholder="Dime qué quieres hacer">Dime qué quieres hacer</div>
              <div class="tr-ce-ctrl">
                <div class="tr-ce-ctrl-l">
                  <span>+</span>
                  <span>▢ workspace &or;</span>
                  <span class="tr-ce-orange">① Acceso completo</span>
                </div>
                <div class="tr-ce-ctrl-r">
                  <span class="tr-ce-model-pill" data-part="model-btn">GPT-6 Astra <em>Alto</em> &or;</span>
                  <span class="tr-ce-send" data-part="send-btn">&uarr;</span>
                </div>
              </div>
            </div>
          </div>
          <div class="tr-gesture-pill"></div>
        </div>`;
    },
    timeline: [
      { at: 0.00, cam: 'rotateX(5deg) rotateY(-5deg) scale(0.96)', cx: 50, cy: 50, state: 'idle' },
      { at: 0.14, cam: 'translate3d(-10%, -22%, 55px) rotateX(6deg) rotateY(-3deg) scale(1.34)', cx: 74, cy: 92, state: 'click-model' },
      { at: 0.34, cam: 'translate3d(-6%, -16%, 45px) rotateX(4deg) rotateY(-2deg) scale(1.26)', cx: 58, cy: 73, state: 'dropdown-open' },
      { at: 0.48, cam: 'translate3d(6%, -24%, 55px) rotateX(5deg) rotateY(2deg) scale(1.34)', cx: 32, cy: 86, state: 'typing' },
      { at: 0.72, cam: 'translate3d(-16%, -24%, 55px) rotateX(5deg) rotateY(-4deg) scale(1.34)', cx: 94, cy: 92, state: 'send' },
      { at: 0.82, cam: 'translate3d(0%, 6%, 18px) rotateX(3deg) rotateY(-2deg) scale(1.04)', cx: 60, cy: 42, state: 'response' }
    ]
  },

  deepseek: {
    id: 'deepseek',
    fullName: 'DeepSeek for Android',
    pkg: 'com.ds.ide · 127.0.0.1:45187 · Rust Zstd JNI (~2.5s)',
    accent: '#4d6bfe',
    url: 'deepseek-android/',
    duration: 11200,
    promptText: 'Ejecuta auditoría nativa ARM64 y monta los 15 plugins MCP en Cordis',
    renderScreen() {
      return `
        <div class="tr-app tr-ds">
          <div class="tr-sysbar"><span>10:29</span><span>Wi-Fi · Zstd 2.46s · 99%</span></div>
          <div class="tr-ds-topbar"><span>◫</span><span>◫</span></div>

          <!-- Exact Dotted Whale Silhouette Watermark (from hero_workspace.jpg) -->
          <div class="tr-ds-watermark" aria-hidden="true"></div>

          <div class="tr-ds-hero" data-part="welcome">
            <div class="tr-ds-brand-row">
              <span class="tr-ds-whale">🐋</span>
              <strong>Hacia lo desconocido</strong>
              <span class="tr-ds-prev">Vista previa</span>
            </div>

            <div class="tr-ds-ctx-row">
              <span>📁 Documents &or;</span>
              <span>♺ Modo estándar &or;</span>
            </div>

            <div class="tr-ds-composer">
              <div class="tr-prompt-line" data-part="input" data-placeholder="Describe lo que quieres construir, / comandos, @ archivos o sesiones">Describe lo que quieres construir, / comandos, @ archivos o sesiones</div>
              <div class="tr-ds-ctrl">
                <div class="tr-ds-ctrl-l">
                  <span class="tr-ds-plus">+</span>
                  <span>🛡 Acceso completo &or;</span>
                </div>
                <div class="tr-ds-ctrl-r">
                  <span>DeepSeek-V4.1-Flash <em>High</em> &or;</span>
                  <span class="tr-ds-send" data-part="send-btn">&uarr;</span>
                </div>
              </div>
            </div>
          </div>

          <div class="tr-ds-convo" data-part="response">
            <div class="tr-ds-user">Ejecuta auditoría nativa ARM64 y monta los 15 plugins MCP en Cordis</div>
            <div class="tr-ds-card">
              <div class="tr-ds-card-hdr">⚛ DeepSeek-V4.1-Flash &middot; Cordis HMR (:45187)</div>
              <p>Entorno nativo <code>com.ds.ide</code> verificado vía <code>libds_bootstrap.so</code> (<code>mmap</code> Zstandard en 2.46s, 0 PRoot):</p>
              <ul>
                <li>✓ <strong>15 plugins ARM64 en Rust</strong> montados en caliente en <code>~/.dsh/cordis.patch.yml</code></li>
                <li>✓ <strong>Blender 5.0 3D</strong>, <strong>ARTEX Security</strong> y <strong>Craft Anything (335 MCP)</strong> activos</li>
                <li>✓ Reconocimiento de voz offline <strong>SenseVoice</strong> (<code>sherpa-onnx</code>) listo</li>
              </ul>
            </div>
          </div>
          <div class="tr-gesture-pill"></div>
        </div>`;
    },
    timeline: [
      { at: 0.00, cam: 'rotateX(5deg) rotateY(-5deg) scale(0.96)', cx: 50, cy: 40, state: 'idle' },
      { at: 0.16, cam: 'translate3d(4%, -6%, 55px) rotateX(6deg) rotateY(2deg) scale(1.32)', cx: 34, cy: 54, state: 'typing' },
      { at: 0.58, cam: 'translate3d(-14%, -8%, 58px) rotateX(5deg) rotateY(-4deg) scale(1.35)', cx: 91, cy: 61, state: 'send' },
      { at: 0.70, cam: 'translate3d(0%, 4%, 22px) rotateX(3deg) rotateY(-2deg) scale(1.08)', cx: 58, cy: 45, state: 'response' },
      { at: 0.88, cam: 'rotateX(2deg) rotateY(2deg) scale(1.0)', cx: 70, cy: 50, state: 'response' }
    ]
  },

  zcode: {
    id: 'zcode',
    fullName: 'ZCode for Android',
    pkg: 'com.zc.ide · 127.0.0.1:45207 · Keystore AES-256-GCM',
    accent: '#a855f7',
    url: 'zcode-android/',
    duration: 12000,
    promptText: 'Hola quién eres, dónde te ejecutas y revisa Craft Anything MCP',
    renderScreen() {
      return `
        <div class="tr-app tr-zc">
          <div class="tr-sysbar"><span>7:53</span><span>Wi-Fi · Keystore GCM · 100%</span></div>
          <div class="tr-zc-topbar"><span>◫</span><span>&larr;</span><span>&rarr;</span><span>💬</span></div>

          <!-- Exact Outlined Geometric Z Watermark (from home_workspace.jpg) -->
          <svg class="tr-zc-watermark" viewBox="0 0 300 240" aria-hidden="true">
            <path d="M40 30 H165 L140 66 H25 Z M195 30 H275 L135 210 H55 Z" fill="none" stroke="rgba(255,255,255,0.045)" stroke-width="2.5"/>
          </svg>

          <!-- Act 1: Exact ZCode Home Screen -->
          <div class="tr-zc-home" data-part="welcome">
            <div class="tr-zc-greeting">Morning, ready when you are</div>
            <div class="tr-zc-card-outer">
              <div class="tr-zc-proj">📁 Select project &or;</div>
              <div class="tr-zc-composer">
                <div class="tr-prompt-line" data-part="input" data-placeholder="Ask ZCode anything, @ to add context, / for commands or capabilities">Ask ZCode anything, @ to add context, / for commands or capabilities</div>
                <div class="tr-zc-ctrl">
                  <div><span>+</span> <span>✋ Ask before changes &or;</span></div>
                  <div class="tr-zc-ctrl-r"><span>◯</span> <span>GLM-5.4 <em>High</em> &or;</span> <span class="tr-zc-send" data-part="send-btn">&uarr;</span></div>
                </div>
              </div>
            </div>
            <div class="tr-zc-chips">
              <span>⏰ Weekly Summary</span>
              <span>🪲 Error Fix</span>
              <span>🖥 PPT Creation</span>
              <span>🌙 Idle-time task</span>
            </div>
          </div>

          <!-- Act 2 & 3: Exact ZCode MCP Live Approval Screen (from mcp_live_approval.jpg) -->
          <div class="tr-zc-convo" data-part="response">
            <div class="tr-zc-user">Hola quién eres, dónde te ejecutas y revisa Craft Anything MCP</div>
            <div class="tr-zc-thought">🧠 Thought <em>4 seconds</em></div>
            <p class="tr-zc-p">¡Hola! Déjame verificar el estado real del plugin antes de responderte.</p>
            <div class="tr-zc-mcp-calls">
              <div>🔌 <strong>MCP</strong> Craft anything <em>Core session show</em></div>
              <div>🔌 <strong>MCP</strong> Craft anything <em>Engines list</em></div>
              <div>🔌 <strong>MCP</strong> Craft anything <em>Setup doctor</em></div>
            </div>

            <div class="tr-zc-perm-modal">
              <div class="tr-zc-perm-title">Permission required</div>
              <div class="tr-zc-perm-sub">🔧 Awaiting approval <code>mcp__craft-anything__core_session_show</code></div>
              <div class="tr-zc-perm-opt is-selected"><strong>1. Allow</strong> <span>Allow only this time</span></div>
              <div class="tr-zc-perm-opt"><strong>2. Always allow in this project</strong> <span>Do not ask again</span></div>
              <div class="tr-zc-perm-opt"><strong>3. Allow and switch to</strong> <em style="color:#60a5fa;">🛡 Autonomous mode &or;</em></div>
              <div class="tr-zc-perm-foot">
                <span>ⓘ Use Tab / arrow keys or tap Confirm</span>
                <span class="tr-zc-confirm" data-part="confirm-btn">Confirm</span>
              </div>
            </div>
          </div>
          <div class="tr-gesture-pill"></div>
        </div>`;
    },
    timeline: [
      { at: 0.00, cam: 'rotateX(5deg) rotateY(-5deg) scale(0.96)', cx: 50, cy: 36, state: 'idle' },
      { at: 0.15, cam: 'translate3d(4%, -4%, 55px) rotateX(6deg) rotateY(2deg) scale(1.32)', cx: 34, cy: 48, state: 'typing' },
      { at: 0.52, cam: 'translate3d(-15%, -6%, 58px) rotateX(5deg) rotateY(-4deg) scale(1.35)', cx: 91, cy: 53, state: 'send' },
      { at: 0.64, cam: 'translate3d(0%, 8%, 22px) rotateX(3deg) rotateY(-2deg) scale(1.06)', cx: 52, cy: 35, state: 'response' },
      { at: 0.80, cam: 'translate3d(-8%, -20%, 52px) rotateX(5deg) rotateY(-3deg) scale(1.28)', cx: 89, cy: 91, state: 'confirm' }
    ]
  }
};

export function mountProductTrailer(container, options = {}) {
  if (!container) return null;
  let currentKey = options.initialIde || 'antigravity';
  let spec = TRAILER_SPECS[currentKey] || TRAILER_SPECS.antigravity;
  let playing = true;
  let startTs = performance.now();
  let pausedElapsed = 0;
  let lastClickState = '';

  container.innerHTML = `
    <div class="tr-viewport">
      <div class="tr-ambient-orb"></div>
      <div class="tr-camera" id="tr-camera">
        <div class="tr-screen-host" id="tr-screen-host"></div>
        <div class="tr-cursor" id="tr-cursor" aria-hidden="true">
          <svg viewBox="0 0 28 28"><path d="M6 3L23 14.5L14.5 16.5L10.5 24.5L6 3Z" fill="#ffffff" stroke="#07090e" stroke-width="2" stroke-linejoin="round"/></svg>
          <span class="tr-ripple" id="tr-ripple"></span>
        </div>
      </div>
    </div>
    <div class="tr-scrubber-bar">
      <button type="button" class="tr-play-btn" id="tr-play-btn" aria-label="Pause or play product animation">❚❚</button>
      <div class="tr-chapters" role="group" aria-label="Animation scenes">
        <button type="button" class="tr-chap" data-seek="0.02">01 Home</button>
        <button type="button" class="tr-chap" data-seek="0.46">02 Prompt</button>
        <button type="button" class="tr-chap" data-seek="0.78">03 Execution</button>
      </div>
      <div class="tr-progress-track"><div class="tr-progress-fill" id="tr-progress-fill"></div></div>
    </div>
  `;

  const camEl = container.querySelector('#tr-camera');
  const hostEl = container.querySelector('#tr-screen-host');
  const cursorEl = container.querySelector('#tr-cursor');
  const rippleEl = container.querySelector('#tr-ripple');
  const fillEl = container.querySelector('#tr-progress-fill');
  const playBtn = container.querySelector('#tr-play-btn');
  const chapBtns = Array.from(container.querySelectorAll('[data-seek]'));

  function renderAppMarkup() {
    hostEl.innerHTML = spec.renderScreen();
    container.style.setProperty('--tr-accent', spec.accent);
    document.documentElement.style.setProperty('--active-ide-glow', spec.accent);
    lastClickState = '';
  }
  renderAppMarkup();

  function triggerRipple() {
    rippleEl.classList.remove('is-pop');
    void rippleEl.offsetWidth;
    rippleEl.classList.add('is-pop');
  }

  function applyTimeline(ratio) {
    fillEl.style.width = `${(ratio * 100).toFixed(1)}%`;

    // Find active timeline segment
    const tl = spec.timeline;
    let segIdx = 0;
    for (let i = 0; i < tl.length; i++) {
      if (ratio >= tl[i].at) segIdx = i;
    }
    const cur = tl[segIdx];
    const next = tl[(segIdx + 1) % tl.length];
    const segEnd = segIdx < tl.length - 1 ? next.at : 1.0;
    const localT = Math.max(0, Math.min(1, (ratio - cur.at) / Math.max(0.01, segEnd - cur.at)));
    const smoothT = localT * localT * (3 - 2 * localT);

    camEl.style.transform = cur.cam;

    const cx = cur.cx + (next.cx - cur.cx) * smoothT * 0.35;
    const cy = cur.cy + (next.cy - cur.cy) * smoothT * 0.35;
    cursorEl.style.left = `${cx}%`;
    cursorEl.style.top = `${cy}%`;

    // Highlight active chapter pill
    chapBtns.forEach((b, idx) => {
      const active = (idx === 0 && ratio < 0.38) || (idx === 1 && ratio >= 0.38 && ratio < 0.72) || (idx === 2 && ratio >= 0.72);
      b.classList.toggle('is-active', active);
    });

    // Update 1:1 Screen DOM states cleanly without innerHTML thrashing!
    const appRoot = hostEl.firstElementChild;
    if (!appRoot) return;

    const welcomeEl = appRoot.querySelector('[data-part="welcome"]');
    const respEl = appRoot.querySelector('[data-part="response"]');
    const dropEl = appRoot.querySelector('[data-part="dropdown"]');
    const inputEl = appRoot.querySelector('[data-part="input"]');

    const st = cur.state;
    const showResp = st === 'response' || st === 'confirm';
    const showDrop = st === 'click-model' || st === 'dropdown-open';

    if (welcomeEl) welcomeEl.classList.toggle('is-hidden', showResp);
    if (respEl) respEl.classList.toggle('is-visible', showResp);
    if (dropEl) dropEl.classList.toggle('is-open', showDrop);

    if (inputEl) {
      const placeholder = inputEl.getAttribute('data-placeholder') || '';
      if (st === 'typing') {
        const chars = Math.max(1, Math.floor(spec.promptText.length * Math.min(1, localT * 1.18)));
        inputEl.textContent = spec.promptText.slice(0, chars);
        inputEl.classList.add('is-typing');
      } else if (st === 'send') {
        inputEl.textContent = spec.promptText;
        inputEl.classList.add('is-typing');
      } else {
        inputEl.textContent = placeholder;
        inputEl.classList.remove('is-typing');
      }
    }

    if ((st === 'click-model' || st === 'send' || st === 'confirm') && lastClickState !== st) {
      lastClickState = st;
      triggerRipple();
    }
  }

  playBtn.addEventListener('click', () => {
    playing = !playing;
    playBtn.textContent = playing ? '❚❚' : '▶';
    if (playing) startTs = performance.now() - pausedElapsed;
  });

  chapBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const seekRatio = parseFloat(btn.getAttribute('data-seek') || '0');
      pausedElapsed = seekRatio * spec.duration;
      startTs = performance.now() - pausedElapsed;
      applyTimeline(seekRatio);
    });
  });

  let isVisible = true;
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { isVisible = en.isIntersecting; });
    }, { threshold: 0.05 });
    io.observe(container);
  }

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function tick(now) {
    if (playing && isVisible && !document.hidden && !reducedMotion) {
      pausedElapsed = (now - startTs) % spec.duration;
      applyTimeline(pausedElapsed / spec.duration);
    }
    requestAnimationFrame(tick);
  }
  applyTimeline(0.02);
  requestAnimationFrame(tick);

  return {
    setIde(ideKey) {
      if (!TRAILER_SPECS[ideKey]) return;
      currentKey = ideKey;
      spec = TRAILER_SPECS[ideKey];
      renderAppMarkup();
      startTs = performance.now();
      pausedElapsed = 0;
      applyTimeline(0.02);
    }
  };
}
