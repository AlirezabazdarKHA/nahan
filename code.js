// REM panel - based on Project Nahan by itsyebekhe (MIT License)
// dashboard.html
var dashboard_default = `<!DOCTYPE html><html lang="en" class="dark"><head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
      <meta name="apple-mobile-web-app-capable" content="yes">
      <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
      <meta name="mobile-web-app-capable" content="yes">
      <meta name="theme-color" content="#061516">
      <meta name="apple-mobile-web-app-title" content="REM">
      <meta name="format-detection" content="telephone=no">
      <meta name="msapplication-tap-highlight" content="no">
      <link rel="apple-touch-icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='8' fill='%233B82F6'/><text x='50' y='62' font-size='40' text-anchor='middle' fill='white' font-family='sans-serif' font-weight='bold'>N</text></svg>">
      <title>REM</title>
      <!-- Dithered Design System Typography: Space Grotesk (display), Open Sans (body), IBM Plex Mono (code/mono), Vazirmatn (fa) -->
      <link rel="preconnect" href="https://fonts.googleapis.com">
      <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
      <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600;700&family=Open+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&family=Space+Grotesk:wght@500;600;700&family=Vazirmatn:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
      <script src="https://cdn.tailwindcss.com/3.4.17"></script>
      <script>
          tailwind.config = {
    darkMode: 'class',
    theme: {
        extend: {
            fontFamily: {
                sans: ['"Open Sans"', '"Vazirmatn"', 'sans-serif'],
                display: ['"Space Grotesk"', 'sans-serif'],
                mono: ['"IBM Plex Mono"', 'monospace'],
                fa: ['"Vazirmatn"', 'sans-serif']
            },
            colors: {
                ...(()=>{const t={50:'#effaf8',100:'#d8f1ed',200:'#b4e2dc',300:'#86ccc4',400:'#52aba3',500:'#2e8f88',600:'#1c736e',700:'#175b58',800:'#103f3e',900:'#0b2b2b',950:'#061b1c'};return{slate:t,gray:t,blue:t,indigo:t,sky:t,violet:t,purple:t,cyan:t,darkbg:'#061516',darkcard:'#0b2222',darkborder:'#17403e'}})(),
                primary: 'var(--color-primary)',
                secondary: 'var(--color-secondary)',
                success: 'var(--color-success)',
                warning: 'var(--color-warning)',
                danger: 'var(--color-danger)',
                darkbg: 'var(--color-bg)',
                darkcard: 'var(--color-surface)',
                darkborder: 'var(--color-border)',
                
                // Map hardcoded colors in HTML to CSS vars
                white: '#ffffff',
                black: '#000000',
                slate: {
                    50: 'var(--slate-50)',
                    100: 'var(--slate-100)',
                    200: 'var(--slate-200)',
                    300: 'var(--slate-300)',
                    400: 'var(--slate-400)',
                    500: 'var(--slate-500)',
                    600: 'var(--slate-600)',
                    700: 'var(--slate-700)',
                    800: 'var(--slate-800)',
                    900: 'var(--slate-900)',
                }
            },
            borderRadius: {
                sm: '4px',
                md: '8px',
                DEFAULT: '4px',
                lg: '8px',
                xl: '8px',
                '2xl': '8px',
                '3xl': '8px',
            }
        }
    }
}
</script>
      
  <style>
:root {
    /* Dithered Design System Tokens from DESIGN.md */
    --color-primary: #3B82F6;
    --color-primary-hover: #2563EB;
    --color-secondary: #8B5CF6;
    --color-success: #16A34A;
    --color-warning: #D97706;
    --color-danger: #DC2626;
    --color-surface: #FFFFFF;
    --color-text: #0b2222;
    --color-text-muted: #64748B;
    --color-bg: #F8FAFC;
    --color-bg-alt: #F1F5F9;
    --color-border: #E2E8F0;

    --dither-dot-color: rgba(59, 130, 246, 0.12);
    --dither-grid-size: 8px;

    /* Light Mode slate mappings */
    --slate-50: #F8FAFC;
    --slate-100: #F1F5F9;
    --slate-200: #E2E8F0;
    --slate-300: #CBD5E1;
    --slate-400: #94A3B8;
    --slate-500: #64748B;
    --slate-600: #475569;
    --slate-700: #334155;
    --slate-800: #143533;
    --slate-900: #0b2222;
}
html.dark {
    --color-primary: #3B82F6;
    --color-primary-hover: #2563EB;
    --color-secondary: #8B5CF6;
    --color-success: #16A34A;
    --color-warning: #D97706;
    --color-danger: #DC2626;
    --color-surface: #0b2222;
    --color-text: #F9FAFB;
    --color-text-muted: #9CA3AF;
    --color-bg: #061516;
    --color-bg-alt: #143533;
    --color-border: #143533;

    --dither-dot-color: rgba(59, 130, 246, 0.2);

    /* Dark Mode slate mappings */
    --slate-50: #061516;
    --slate-100: #151B26;
    --slate-200: #143533;
    --slate-300: #CBD5E1;
    --slate-400: #94A3B8;
    --slate-500: #64748B;
    --slate-600: #9CA3AF;
    --slate-700: #CBD5E1;
    --slate-800: #0b2222;
    --slate-900: #061516;
}
/* Ocean Theme */
html[data-theme="ocean"] {
    --color-primary: #0EA5E9;
    --color-primary-hover: #0284C7;
    --color-secondary: #8B5CF6;
    --color-bg: #F0F9FF;
    --color-surface: #FFFFFF;
    --color-bg-alt: #E0F2FE;
    --color-border: #BAE6FD;
    --color-text: #0C4A6E;
    --color-text-muted: #0369A1;

    --slate-50: #F0F9FF;
    --slate-100: #E0F2FE;
    --slate-200: #BAE6FD;
    --slate-300: #7DD3FC;
    --slate-400: #38BDF8;
    --slate-500: #0EA5E9;
    --slate-600: #0284C7;
    --slate-700: #0369A1;
    --slate-800: #075985;
    --slate-900: #0C4A6E;
}
html[data-theme="ocean"].dark {
    --color-primary: #38BDF8;
    --color-primary-hover: #0EA5E9;
    --color-secondary: #A78BFA;
    --color-bg: #031E30;
    --color-surface: #072F49;
    --color-bg-alt: #0C4A6E;
    --color-border: #0C4A6E;
    --color-text: #E0F2FE;
    --color-text-muted: #7DD3FC;

    --slate-50: #031E30;
    --slate-100: #072F49;
    --slate-200: #0C4A6E;
    --slate-300: #BAE6FD;
    --slate-400: #7DD3FC;
    --slate-500: #38BDF8;
    --slate-600: #0EA5E9;
    --slate-700: #BAE6FD;
    --slate-800: #072F49;
    --slate-900: #031E30;
}
/* Forest Theme */
html[data-theme="forest"] {
    --color-primary: #16A34A;
    --color-primary-hover: #15803D;
    --color-secondary: #3B82F6;
    --color-bg: #F0FDF4;
    --color-surface: #FFFFFF;
    --color-bg-alt: #DCFCE7;
    --color-border: #BBF7D0;
    --color-text: #022C22;
    --color-text-muted: #15803D;

    --slate-50: #F0FDF4;
    --slate-100: #DCFCE7;
    --slate-200: #BBF7D0;
    --slate-300: #86EFAC;
    --slate-400: #4ADE80;
    --slate-500: #22C55E;
    --slate-600: #16A34A;
    --slate-700: #15803D;
    --slate-800: #166534;
    --slate-900: #14532D;
}
html[data-theme="forest"].dark {
    --color-primary: #34D399;
    --color-primary-hover: #10B981;
    --color-secondary: #60A5FA;
    --color-bg: #021A11;
    --color-surface: #042F1D;
    --color-bg-alt: #064E3B;
    --color-border: #064E3B;
    --color-text: #DCFCE7;
    --color-text-muted: #86EFAC;

    --slate-50: #021A11;
    --slate-100: #042F1D;
    --slate-200: #064E3B;
    --slate-300: #BBF7D0;
    --slate-400: #86EFAC;
    --slate-500: #4ADE80;
    --slate-600: #22C55E;
    --slate-700: #BBF7D0;
    --slate-800: #042F1D;
    --slate-900: #021A11;
}
/* Sunset Theme */
html[data-theme="sunset"] {
    --color-primary: #F43F5E;
    --color-primary-hover: #E11D48;
    --color-secondary: #8B5CF6;
    --color-bg: #FFF5F5;
    --color-surface: #FFFFFF;
    --color-bg-alt: #FFE3E3;
    --color-border: #FFC9C9;
    --color-text: #4C0519;
    --color-text-muted: #E03131;

    --slate-50: #FFF5F5;
    --slate-100: #FFE3E3;
    --slate-200: #FFC9C9;
    --slate-300: #FFA8A8;
    --slate-400: #FF8787;
    --slate-500: #FF6B6B;
    --slate-600: #FA5252;
    --slate-700: #E03131;
    --slate-800: #C92A2A;
    --slate-900: #4C0519;
}
html[data-theme="sunset"].dark {
    --color-primary: #FB7185;
    --color-primary-hover: #F43F5E;
    --color-secondary: #C084FC;
    --color-bg: #1F030A;
    --color-surface: #3B0713;
    --color-bg-alt: #5C091F;
    --color-border: #5C091F;
    --color-text: #FFE4E6;
    --color-text-muted: #FFA8A8;

    --slate-50: #1F030A;
    --slate-100: #3B0713;
    --slate-200: #5C091F;
    --slate-300: #FFC9C9;
    --slate-400: #FFA8A8;
    --slate-500: #FF8787;
    --slate-600: #FF6B6B;
    --slate-700: #FFC9C9;
    --slate-800: #3B0713;
    --slate-900: #1F030A;
}
/* Dracula Theme */
html[data-theme="dracula"] {
    --color-primary: #BD93F9;
    --color-primary-hover: #A774EE;
    --color-secondary: #FF79C6;
    --color-bg: #1E1F29;
    --color-surface: #282A36;
    --color-bg-alt: #44475A;
    --color-border: #44475A;
    --color-text: #F8F8F2;
    --color-text-muted: #6272A4;

    --slate-50: #1E1F29;
    --slate-100: #282A36;
    --slate-200: #44475A;
    --slate-300: #F8F8F2;
    --slate-400: #6272A4;
    --slate-500: #BD93F9;
    --slate-600: #FF79C6;
    --slate-700: #F8F8F2;
    --slate-800: #282A36;
    --slate-900: #1E1F29;
}

html[lang="fa"] body, html[lang="fa"] body *:not(.font-mono) {
    font-family: 'Vazirmatn', sans-serif !important;
}

body {
    background: var(--color-bg);
    color: var(--color-text);
    font-family: 'Open Sans', 'Vazirmatn', sans-serif;
    transition: background 0.2s ease, color 0.2s ease;
}

h1, h2, h3, h4, h5, #view-title, .font-display {
    font-family: 'Space Grotesk', sans-serif !important;
    font-weight: 700;
}

.font-mono, #app-version, #top-version-badge, code, pre {
    font-family: 'IBM Plex Mono', monospace !important;
}

/* Dithered Dot Matrix Patterns */
.dither-bg {
    background-image: radial-gradient(circle, var(--dither-dot-color) 1.2px, transparent 1.2px);
    background-size: var(--dither-grid-size) var(--dither-grid-size);
}
.dither-dense {
    background-image: radial-gradient(circle, var(--dither-dot-color) 1.5px, transparent 1.5px);
    background-size: 6px 6px;
}

/* Strict 4px and 8px radii constraints from DESIGN.md */
.rounded-3xl, .rounded-2xl, .rounded-xl {
    border-radius: 8px !important;
}
.rounded-lg, .rounded {
    border-radius: 4px !important;
}

/* Form styling with high contrast and 4px radius */
input[type="text"]:not(.login-input), input[type="password"]:not(.login-input), select, textarea {
    background-color: var(--slate-100) !important;
    color: var(--slate-900) !important;
    border-color: var(--slate-200) !important;
    transition: all 0.2s;
    border-radius: 4px !important;
}
input[type="text"]:not(.login-input):focus, input[type="password"]:not(.login-input):focus, select:focus, textarea:focus {
    border-color: var(--color-primary) !important;
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.25) !important;
}
html.dark input[type="text"]:not(.login-input), html.dark input[type="password"]:not(.login-input), html.dark select, html.dark textarea {
    background-color: var(--slate-100) !important;
    color: var(--slate-300) !important;
    border-color: var(--slate-200) !important;
}
select option {
    background-color: var(--slate-50) !important;
    color: var(--slate-900) !important;
}
html.dark select option {
    background-color: var(--slate-100) !important;
    color: var(--slate-300) !important;
}

::-webkit-scrollbar { width: 6px; height: 6px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: var(--color-border); border-radius: 4px; }
[data-accordion-content] { max-height: 0; overflow: hidden; transition: max-height 0.3s ease; }

.login-input {
    background-color: var(--color-bg-alt) !important;
    border-color: var(--color-border) !important;
    color: var(--color-text) !important;
    border-radius: 4px !important;
}
.login-input:focus {
    border-color: var(--color-primary) !important;
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.25) !important;
}

.btn-top-bar {
    border-radius: 4px !important;
}
.nav-item {
    border-radius: 4px !important;
    transition: background 0.15s, color 0.15s;
}
.nav-item.active {
    background: color-mix(in srgb, var(--color-primary) 12%, transparent);
    color: var(--color-primary) !important;
    border-inline-start: 3px solid var(--color-primary);
}

/* Accessibility: WCAG 2.2 AA visible focus rings */
button:focus-visible, a:focus-visible, input:focus-visible, select:focus-visible {
    outline: 2px solid var(--color-primary) !important;
    outline-offset: 2px !important;
}

/* Animations */
@keyframes fadeIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
@keyframes slideDown { from { opacity: 0; max-height: 0; } to { opacity: 1; max-height: 500px; } }
@keyframes scaleIn { from { opacity: 0; transform: scale(0.97); } to { opacity: 1; transform: scale(1); } }
.animate-fade-in { animation: fadeIn 0.25s ease-out; }
.animate-slide-down { animation: slideDown 0.25s ease-out; overflow: hidden; }
.animate-scale-in { animation: scaleIn 0.2s ease-out; }
</style><style>html,body{background:#061516!important;color:#d6d9e0}
.dark [class*="bg-white"],.dark [class*="bg-slate-8"]{background-color:#0b2222!important}
.tabular-nums,.font-mono,[id*="stat"],[id*="count"],[id*="usage"]{color:#5ef2c2!important}
input[type=number]{color:#ffd166!important}</style><style>:root{--color-primary:#12877f!important}
.rem-box{display:flex;flex-direction:column;gap:8px;padding:12px;border:1px solid #1f5c57;border-radius:14px;direction:rtl}
.rem-box button{margin:0 0 4px 4px;padding:6px 12px;border-radius:99px;border:1px solid #12877f}
.rem-box button.on{background:#12877f;color:#fff}
.rem-box textarea{background:transparent;border:1px solid #1f5c57;border-radius:10px;padding:8px}
@media(min-width:900px){
:has(>.rem-form){max-width:1040px!important;width:95vw}
.rem-form{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;grid-auto-rows:max-content;align-content:start;align-items:start}
.rem-form>*{margin:0!important;min-width:0}}</style></head>
  <body class="text-[var(--color-text)] h-[100dvh] flex flex-col md:flex-row overflow-hidden selection:bg-primary selection:text-white transition-colors duration-200 bg-[var(--color-bg)]">

      <!-- Global Controls -->
      <div class="fixed top-4 end-4 md:top-5 md:end-5 flex items-center gap-2 z-50">
          <span id="top-version-badge" class="hidden md:inline-block px-2.5 py-1 rounded-[4px] text-[11px] font-mono font-bold" style="background: color-mix(in srgb, var(--color-primary) 12%, transparent); border: 1px solid color-mix(in srgb, var(--color-primary) 30%, transparent); color: var(--color-primary);">v__CURRENT_VERSION__</span>
          <a href="https://github.com/itsyebekhe/nahan" id="github-link-btn" target="_blank" class="hidden md:inline-flex btn-top-bar p-2 rounded-[4px] transition-all" style="background: var(--color-surface); border: 1px solid var(--color-border); color: var(--color-text-muted);" title="GitHub Repository">
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clip-rule="evenodd"></path></svg>
          </a>
          <button onclick="toggleLang()" id="lang-toggle" class="btn-top-bar px-2.5 py-1 rounded-[4px] text-xs font-bold transition-all font-mono" style="background: var(--color-surface); border: 1px solid var(--color-border); color: var(--color-text);">EN</button>
          <button onclick="toggleTheme()" class="btn-top-bar p-2 rounded-[4px] transition-all" style="background: var(--color-surface); border: 1px solid var(--color-border); color: #f59e0b;" title="Toggle Theme">
              <svg class="w-4 h-4 hidden dark:block" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg>
              <svg class="w-4 h-4 block dark:hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
          </button>
          <button onclick="logout()" id="btn-logout-mob" class="hidden md:hidden p-2 rounded-[4px] transition-all" style="background:rgba(220,38,38,0.1);border:1px solid rgba(220,38,38,0.25);color:#f87171;" title="Logout">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
          </button>
      </div>

      <!-- LOGIN SCREEN WITH DITHERED RETRO-MODERN AESTHETIC -->
      <div id="login-box" class="absolute inset-0 flex items-center justify-center p-4 z-40 overflow-hidden dither-bg" style="background-color: var(--color-bg);">
          <div class="relative w-full max-w-sm">
              
              <div class="text-center mb-6">
                  <div class="relative inline-flex items-center justify-center mb-4">
                      <div class="lock-pulse relative w-16 h-16 rounded-[8px] flex items-center justify-center" style="background: var(--color-surface); border: 2px solid var(--color-primary); box-shadow: 0 4px 14px rgba(59, 130, 246, 0.25);">
                          <svg class="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                      </div>
                  </div>
                  <h2 class="text-2xl font-display font-bold" style="color: var(--color-text);" data-i18n="title">REM</h2>
                  <p class="text-xs mt-1 font-mono" style="color: var(--color-text-muted);">Cloudflare Tunnel & Gateway Management</p>
              </div>
              <div class="rounded-[8px] p-px" style="background: var(--color-border); box-shadow: 0 8px 30px rgba(0,0,0,0.15);">
                  <div class="rounded-[8px] p-6 sm:p-7" style="background: var(--color-surface); border: 1px solid var(--color-border);">
                      <div class="flex items-center gap-2 mb-5 pb-4" style="border-bottom: 1px solid var(--color-border);">
                          <span class="w-2 h-2 rounded-[2px] flex-shrink-0" style="background:#16A34A;box-shadow:0 0 6px #16A34A;"></span>
                          <span class="text-xs text-green-600 dark:text-green-400 font-semibold" data-i18n="system_online">System online</span>
                          <span class="flex-1"></span>
                          <span class="text-[11px] font-mono" style="color: var(--color-text-muted);">TLS Encrypted</span>
                      </div>
                      __HAS_DB_WARNING__
                      <div class="mb-4">
                          <label class="block text-xs font-semibold mb-2" style="color: var(--color-text-muted);" data-i18n="login_password">Password</label>
                          <div class="relative">
                              <div class="absolute inset-y-0 start-0 flex items-center ps-3 text-primary">
                                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"></path></svg>
                              </div>
                              <input type="password" id="pwd" data-i18n="pass_ph" placeholder="Enter your password" class="login-input w-full ps-10 pe-10 py-2.5 text-xs rounded-[4px] outline-none transition-all font-mono">
                              <button type="button" onclick="const n=document.getElementById('pwd');n.type=n.type==='password'?'text':'password'" class="eye-btn absolute inset-y-0 end-0 flex items-center px-3 transition-colors" style="color: var(--color-primary); opacity: 0.7;" aria-label="Toggle password visibility">
                                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                              </button>
                          </div>
                      </div>
                      <p id="err-msg" class="hidden text-xs mb-3 flex items-center gap-1.5 px-3 py-2 rounded-[4px]" style="background:rgba(220,38,38,0.1);border:1px solid rgba(220,38,38,0.3);color:#DC2626;"><span>⚠️</span><span data-i18n="err_pass">Wrong password, please try again.</span></p>
                      <button onclick="doLogin()" class="login-btn w-full py-2.5 rounded-[4px] font-display font-bold text-xs relative overflow-hidden transition-all bg-primary hover:bg-blue-600 text-white shadow-sm" data-i18n="login_btn">
                          Sign In
                      </button>
                  </div>
              </div>
          </div>
      </div>

      <!-- DASHBOARD CONTAINER -->
      <div id="dash-box" class="hidden w-full h-full flex-col md:flex-row relative dash-box-native" style="padding-top: env(safe-area-inset-top, 0px);">

          <!-- SIDEBAR (Desktop) -->
          <aside class="hidden md:flex w-64 bg-[var(--color-surface)]  border-e border-slate-200 dark:border-darkborder flex-col z-20 shrink-0">
              <div class="flex items-center p-6 border-b border-slate-100 dark:border-darkborder/50">
                  <div class="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-900/40 text-primary flex items-center justify-center me-3 shrink-0"><svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg></div>
                  <div class="flex flex-col">
                      <h1 class="font-black text-xl leading-none" data-i18n="title">REM</h1>
                      <span id="app-version" class="text-[10px] font-mono text-slate-400 mt-1 font-semibold">v__CURRENT_VERSION__</span>
                  </div>
              </div>
              <nav class="flex-1 p-4 space-y-2 overflow-y-auto">
                  <button onclick="switchTab('overview')" id="tab-overview" class="nav-item active flex items-center w-full px-4 py-3 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-white group">
                      <svg class="w-6 h-6 me-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
                      <span class="font-semibold" data-i18n="tab_overview">Dashboard</span>
                  </button>
                  <button onclick="switchTab('info')" id="tab-info" class="nav-item flex items-center w-full px-4 py-3 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-white group">
                      <svg class="w-6 h-6 me-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"></path></svg>
                      <span class="font-semibold" data-i18n="tab_info">Endpoints</span>
                  </button>
                  <button onclick="switchTab('network')" id="tab-network" class="nav-item flex items-center w-full px-4 py-3 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-white group">
                      <svg class="w-6 h-6 me-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
                      <span class="font-semibold" data-i18n="tab_status">Metrics</span>
                  </button>
                  <button onclick="switchTab('settings')" id="tab-settings" class="nav-item flex items-center w-full px-4 py-3 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-white group">
                      <svg class="w-6 h-6 me-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                      <span class="font-semibold" data-i18n="tab_settings">System</span>
                  </button>
                  <button onclick="switchTab('advanced')" id="tab-advanced" class="nav-item flex items-center w-full px-4 py-3 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-white group">
                      <svg class="w-6 h-6 me-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                      <span class="font-semibold" data-i18n="tab_adv">Advanced</span>
                  </button>
                  <button onclick="switchTab('logs')" id="tab-logs" class="nav-item flex items-center w-full px-4 py-3 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-white group">
                      <svg class="w-6 h-6 me-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                      <span class="font-semibold" data-i18n="tab_logs">Logs</span>
                  </button>
                  <button onclick="switchTab('users')" id="tab-users" class="nav-item flex items-center w-full px-4 py-3 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-white group">
                      <svg class="w-6 h-6 me-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                      <span class="font-semibold" data-i18n="tab_users">Clients</span>
                  </button>
                  <button onclick="switchTab('help')" id="tab-help" class="nav-item flex items-center w-full px-4 py-3 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-white group">
                      <svg class="w-6 h-6 me-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
                      <span class="font-semibold" data-i18n="tab_help">Help & FAQ</span>
                  </button>
              </nav>
              <div class="p-4 border-t border-slate-100 dark:border-darkborder/50">
                  <button onclick="logout()" class="flex items-center justify-center w-full px-4 py-2 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 font-semibold transition-colors">
                      <svg class="w-5 h-5 me-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
                      <span data-i18n="logout">Disconnect</span>
                  </button>
              </div>
          </aside>

          <!-- MAIN CONTENT AREA -->
          <main class="flex-1 flex flex-col h-full overflow-hidden">
              <header class="h-14 md:h-24 shrink-0 flex items-center px-4 md:px-10 z-10 pt-[env(safe-area-inset-top,0px)] md:pt-0 bg-[var(--color-surface)] backdrop-blur-xl border-b border-[var(--color-border)]">
                  <h2 id="view-title" class="text-lg md:text-3xl font-black text-slate-800 dark:text-white mt-0 md:mt-2">Overview</h2>
              </header>

              <!-- Scrollable Content -->
              <div class="scroll-content flex-1 overflow-y-auto p-4 md:p-10">
                  <div class="max-w-4xl mx-auto space-y-6 fade-in">

                      <!-- Update Banner -->
                      <div id="update-alert-banner" class="hidden bg-gradient-to-r from-amber-500/10 to-primary/10 border-2 border-amber-300 dark:border-amber-950/20 rounded-3xl p-6 shadow-md flex-col items-center justify-between gap-4 fade-in">
                          <div class="flex flex-col sm:flex-row items-center justify-between gap-4 w-full">
                              <div class="flex items-center space-x-4 space-x-reverse text-start w-full">
                                  <div class="p-3 bg-amber-500/10 text-amber-500 rounded-2xl shrink-0">
                                      <svg class="w-6 h-6 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13l-3 3m0 0l-3-3m3 3V8m0 13a9 9 0 110-18 9 9 0 010 18z"></path></svg>
                                  </div>
                                  <div>
                                      <h4 class="font-black text-amber-800 dark:text-amber-400 text-base" data-i18n="update_avail">New version available!</h4>
                                      <p id="update-alert-text" class="text-xs text-slate-500 dark:text-slate-400 mt-1"></p>
                                  </div>
                              </div>
                              <div class="flex gap-2 w-full sm:w-auto shrink-0 justify-end">
                                  <button onclick="dismissUpdate()" class="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/80 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold rounded-xl text-xs transition-colors" data-i18n="btn_cancel">Cancel</button>
                                  <button onclick="doUpdate()" id="update-deploy-btn" class="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl text-xs transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-1.5" data-i18n="deploy_btn">
                                      🚀 Deploy Now
                                  </button>
                              </div>
                          </div>
                          <!-- Sub-options for format choice -->
                          <div class="w-full flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-amber-500/5 dark:bg-amber-500/[0.02] p-4 rounded-2xl border border-amber-500/10 mt-2 text-start">
                              <div class="space-y-1">
                                  <span class="text-xs font-bold text-amber-800 dark:text-amber-400" data-i18n="lbl_update_format">Update Format &amp; Obfuscation:</span>
                                  <p class="text-[10px] text-slate-500 dark:text-slate-400" data-i18n="desc_update_format">Deploy clean source code, or encrypt using dynamic XOR byte-shifting to avoid network interception.</p>
                              </div>
                              <div class="flex items-center gap-4 shrink-0 font-medium">
                                  <label class="inline-flex items-center cursor-pointer">
                                      <input type="radio" name="update-format" value="normal" checked="" class="form-radio text-amber-500 w-4 h-4">
                                      <span class="ms-1.5 text-xs text-slate-700 dark:text-slate-300 font-bold" data-i18n="format_normal">Normal (_worker.js)</span>
                                  </label>
                                  <label class="inline-flex items-center cursor-pointer">
                                      <input type="radio" name="update-format" value="obfuscated" class="form-radio text-amber-500 w-4 h-4">
                                      <span class="ms-1.5 text-xs text-slate-700 dark:text-slate-300 font-bold" data-i18n="format_obfuscated">Obfuscated (UTF-8 + XOR)</span>
                                  </label>
                              </div>
                          </div>
                          <!-- Dynamic Changelog Section -->
                          <div id="update-changelog-area" class="hidden w-full border-t border-amber-300/30 dark:border-amber-950/20 pt-4 mt-2">
                              <h5 class="text-xs font-bold text-amber-800 dark:text-amber-400 mb-2 flex items-center gap-1.5">
                                  <svg class="w-4 h-4 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                                  <span data-i18n="changelog_title">Changelog of New Version:</span>
                              </h5>
                              <div id="update-changelog-content" class="text-xs text-slate-600 dark:text-slate-400 bg-amber-500/[0.04] dark:bg-slate-900/40 p-4 rounded-2xl max-h-48 overflow-y-auto font-sans leading-relaxed border border-amber-200/20 max-w-none text-start">
                                  <p class="animate-pulse">Loading changelog...</p>
                              </div>
                          </div>
                          <div id="update-deploy-status" class="hidden w-full mt-3 p-3 rounded-xl text-sm font-bold text-center"></div>
                          <div class="w-full mt-2 text-center">
                              <a id="update-github-link" href="https://github.com/itsyebekhe/nahan" target="_blank" class="text-xs text-slate-400 hover:text-amber-500 transition-colors underline" data-i18n="view_github">View on GitHub</a>
                          </div>
                      </div>

                      <!-- OVERVIEW / DASHBOARD VIEW -->
                      <div id="view-overview" class="space-y-3 md:space-y-6 block">
                          <!-- User Summary Cards -->
                          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 md:gap-4">
                              <div class="native-press bg-[var(--color-surface)]  rounded-xl md:rounded-2xl p-3 md:p-4 shadow-sm border border-slate-200 dark:border-darkborder">
                                  <div class="flex items-center justify-between mb-1 md:mb-2">
                                      <span class="text-[9px] md:text-[10px] font-bold text-slate-400 uppercase tracking-wider" data-i18n="ov_total_users">Total Users</span>
                                      <div class="p-1.5 md:p-2 bg-primary/10 text-primary rounded-md md:rounded-lg"><svg class="w-3.5 h-3.5 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656-.126-1.283-.356-1.857M12 4.354a4 4 0 110 5.292"></path></svg></div>
                                  </div>
                                  <p id="ov-total-users" class="text-xl md:text-2xl font-black text-slate-800 dark:text-white">-</p>
                              </div>
                              <div class="native-press bg-[var(--color-surface)]  rounded-xl md:rounded-2xl p-3 md:p-4 shadow-sm border border-slate-200 dark:border-darkborder">
                                  <div class="flex items-center justify-between mb-1 md:mb-2">
                                      <span class="text-[9px] md:text-[10px] font-bold text-slate-400 uppercase tracking-wider" data-i18n="ov_active_users">Active</span>
                                      <div class="p-1.5 md:p-2 bg-emerald-500/10 text-emerald-500 rounded-md md:rounded-lg"><svg class="w-3.5 h-3.5 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg></div>
                                  </div>
                                  <p id="ov-active-users" class="text-xl md:text-2xl font-black text-emerald-600 dark:text-emerald-400">-</p>
                              </div>
                              <div class="native-press bg-[var(--color-surface)]  rounded-xl md:rounded-2xl p-3 md:p-4 shadow-sm border border-slate-200 dark:border-darkborder">
                                  <div class="flex items-center justify-between mb-1 md:mb-2">
                                      <span class="text-[9px] md:text-[10px] font-bold text-slate-400 uppercase tracking-wider" data-i18n="ov_paused_users">Paused</span>
                                      <div class="p-1.5 md:p-2 bg-amber-500/10 text-amber-500 rounded-md md:rounded-lg"><svg class="w-3.5 h-3.5 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg></div>
                                  </div>
                                  <p id="ov-paused-users" class="text-xl md:text-2xl font-black text-amber-600 dark:text-amber-400">-</p>
                              </div>
                              <div class="native-press bg-[var(--color-surface)]  rounded-xl md:rounded-2xl p-3 md:p-4 shadow-sm border border-slate-200 dark:border-darkborder">
                                  <div class="flex items-center justify-between mb-1 md:mb-2">
                                      <span class="text-[9px] md:text-[10px] font-bold text-slate-400 uppercase tracking-wider" data-i18n="ov_auto_disabled">Auto-Disabled</span>
                                      <div class="p-1.5 md:p-2 bg-red-500/10 text-red-500 rounded-md md:rounded-lg"><svg class="w-3.5 h-3.5 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"></path></svg></div>
                                  </div>
                                  <p id="ov-auto-disabled" class="text-xl md:text-2xl font-black text-red-600 dark:text-red-400">-</p>
                              </div>
                              <div class="native-press bg-[var(--color-surface)]  rounded-xl md:rounded-2xl p-3 md:p-4 shadow-sm border border-slate-200 dark:border-darkborder">
                                  <div class="flex items-center justify-between mb-1 md:mb-2">
                                      <span class="text-[9px] md:text-[10px] font-bold text-slate-400 uppercase tracking-wider" data-i18n="ov_expired_users">Expired</span>
                                      <div class="p-1.5 md:p-2 bg-slate-500/10 text-slate-500 rounded-md md:rounded-lg"><svg class="w-3.5 h-3.5 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg></div>
                                  </div>
                                  <p id="ov-expired-users" class="text-xl md:text-2xl font-black text-slate-600 dark:text-slate-400">-</p>
                              </div>
                          </div>

                          <!-- Traffic & System Cards -->
                          <div class="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-2 md:gap-4">
                              <div class="native-press bg-[var(--color-surface)]  rounded-xl md:rounded-2xl p-3 md:p-5 shadow-sm border border-slate-200 dark:border-darkborder">
                                  <div class="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
                                      <div class="p-1.5 md:p-2.5 bg-violet-500/10 text-violet-500 rounded-lg md:rounded-xl"><svg class="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg></div>
                                       <span class="text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-wider" data-i18n="ov_total_traffic">Total Traffic</span>
                                  </div>
                                   <p id="ov-total-traffic" class="text-base md:text-xl font-black text-slate-800 dark:text-white">- GB</p>
                                  <p class="text-[9px] md:text-[10px] text-slate-400 mt-0.5 md:mt-1"><span id="ov-total-reqs">-</span> <span data-i18n="ov_requests">requests</span></p>
                              </div>
                              <div class="native-press bg-[var(--color-surface)]  rounded-xl md:rounded-2xl p-3 md:p-5 shadow-sm border border-slate-200 dark:border-darkborder">
                                  <div class="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
                                      <div class="p-1.5 md:p-2.5 bg-cyan-500/10 text-cyan-500 rounded-lg md:rounded-xl"><svg class="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg></div>
                                       <span class="text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-wider" data-i18n="ov_today_traffic">Today's Traffic</span>
                                  </div>
                                  <p id="ov-today-traffic" class="text-base md:text-xl font-black text-slate-800 dark:text-white">- GB</p>
                                  <p class="text-[9px] md:text-[10px] text-slate-400 mt-0.5 md:mt-1"><span id="ov-today-reqs">-</span> <span data-i18n="ov_requests">requests</span></p>
                              </div>
                              <div class="native-press bg-[var(--color-surface)]  rounded-xl md:rounded-2xl p-3 md:p-5 shadow-sm border border-slate-200 dark:border-darkborder">
                                  <div class="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
                                      <div class="p-1.5 md:p-2.5 bg-blue-500/10 text-blue-500 rounded-lg md:rounded-xl"><svg class="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5.636 18.364a9 9 0 010-12.728m12.728 0a9 9 0 010 12.728m-9.9-2.829a5 5 0 010-7.07m7.072 0a5 5 0 010 7.07M13 12a1 1 0 11-2 0 1 1 0 012 0z"></path></svg></div>
                                       <span class="text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-wider" data-i18n="ov_active_conns">Active Connections</span>
                                  </div>
                                  <p id="ov-active-conns" class="text-base md:text-xl font-black text-slate-800 dark:text-white">-</p>
                              </div>
                              <div class="native-press bg-[var(--color-surface)]  rounded-xl md:rounded-2xl p-3 md:p-5 shadow-sm border border-slate-200 dark:border-darkborder">
                                  <div class="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
                                      <div class="p-1.5 md:p-2.5 bg-indigo-500/10 text-indigo-500 rounded-lg md:rounded-xl"><svg class="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg></div>
                                       <span class="text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-wider" data-i18n="ov_system">System</span>
                                  </div>
                                  <p id="ov-version" class="text-base md:text-xl font-black text-slate-800 dark:text-white">-</p>
                              </div>
                          </div>

                          <!-- Recent Activity & Quick Actions Row -->
                          <div class="grid grid-cols-1 lg:grid-cols-3 gap-3 md:gap-4">
                              <!-- Recent Activity -->
                              <div class="lg:col-span-2 bg-[var(--color-surface)]  rounded-2xl md:rounded-3xl p-4 md:p-6 shadow-sm border border-slate-200 dark:border-darkborder">
                                  <div class="flex items-center justify-between mb-3 md:mb-4">
                                      <h3 class="text-xs md:text-sm uppercase font-bold text-slate-500 tracking-wider" data-i18n="ov_recent_activity">Recent Activity</h3>
                                      <button onclick="switchTab('logs')" class="text-[11px] md:text-xs text-primary hover:text-primary/80 font-bold transition-colors" data-i18n="ov_view_all">View All →</button>
                                  </div>
                                  <div id="ov-activity-list" class="space-y-1.5 md:space-y-2.5">
                                      <p class="text-sm text-slate-400 text-center py-6" data-i18n="ov_loading">Loading...</p>
                                  </div>
                              </div>
                              <!-- Quick Actions -->
                              <div class="bg-[var(--color-surface)]  rounded-2xl md:rounded-3xl p-4 md:p-6 shadow-sm border border-slate-200 dark:border-darkborder">
                                  <h3 class="text-xs md:text-sm uppercase font-bold text-slate-500 tracking-wider mb-3 md:mb-4" data-i18n="ov_quick_actions">Quick Actions</h3>
                                  <div class="grid grid-cols-2 gap-2 md:grid-cols-1 md:gap-3">
                                       <button onclick="openAddUserPage()" class="native-press flex items-center justify-center md:justify-start gap-2 md:gap-3 px-3 py-2.5 md:px-4 md:py-3 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg md:rounded-xl font-bold text-xs md:text-sm transition-colors">
                                           <svg class="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
                                           <span data-i18n="ov_add_user">Add User</span>
                                       </button>
                                       <button onclick="switchTab('users')" class="native-press flex items-center justify-center md:justify-start gap-2 md:gap-3 px-3 py-2.5 md:px-4 md:py-3 bg-violet-500/10 hover:bg-violet-500/20 text-violet-600 dark:text-violet-400 rounded-lg md:rounded-xl font-bold text-xs md:text-sm transition-colors">
                                           <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
                                           <span data-i18n="ov_manage_users">Manage Users</span>
                                      </button>
                                       <button onclick="exportConfig()" class="native-press flex items-center justify-center md:justify-start gap-2 md:gap-3 px-3 py-2.5 md:px-4 md:py-3 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-lg md:rounded-xl font-bold text-xs md:text-sm transition-colors">
                                           <svg class="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                                           <span data-i18n="ov_backup_config">Backup Config</span>
                                       </button>
                                       <button onclick="loadDashboard()" class="native-press flex items-center justify-center md:justify-start gap-2 md:gap-3 px-3 py-2.5 md:px-4 md:py-3 bg-blue-500/10 hover:bg-blue-500/20 text-blue-600 dark:text-blue-400 rounded-lg md:rounded-xl font-bold text-xs md:text-sm transition-colors">
                                           <svg class="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
                                           <span data-i18n="ov_refresh">Refresh Statistics</span>
                                      </button>
                                  </div>
                              </div>
                          </div>
                      </div>

                      <!-- INFO VIEW -->
                      <div id="view-info" class="hidden space-y-6">
                          <div id="dyn-profiles-container" class="columns-1 md:columns-2 gap-4"></div>
                      </div>

                      <!-- NETWORK/METRICS VIEW -->
                      <div id="view-network" class="hidden space-y-6">
                            <div class="bg-[var(--color-surface)]/70 /70 backdrop-blur-xl rounded-3xl p-6 shadow-lg border border-white/20 dark:border-white/10 mb-6">
                              <h3 class="text-sm uppercase font-bold text-slate-500 tracking-wider mb-4" data-i18n="metrics_live">Live Profile Usage</h3>
                              <div id="usage-metrics-container" class="flex flex-col">
                                  <p class="text-xs text-slate-400 text-center py-4" data-i18n="no_metrics">No active connection data yet.</p>
                              </div>
                          </div>
                          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                              <div class="bg-[var(--color-surface)]  p-6 rounded-3xl shadow-sm border border-slate-200 dark:border-darkborder relative overflow-hidden group">
                                  <svg class="w-8 h-8 text-blue-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"></path></svg>
                                  <p class="text-xs uppercase font-bold text-slate-400 mb-1" data-i18n="stat_ip">Origin IP</p>
                                  <p id="net-ip" class="text-xl md:text-2xl font-black font-mono">...</p>
                              </div>
                              <div class="bg-[var(--color-surface)]  p-6 rounded-3xl shadow-sm border border-slate-200 dark:border-darkborder relative overflow-hidden group">
                                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"></path></svg>
                                  <p class="text-xs uppercase font-bold text-slate-400 mb-1" data-i18n="stat_dc">Edge Node</p>
                                  <p id="net-colo" class="text-xl md:text-2xl font-black font-mono">...</p>
                              </div>
                              <div class="bg-[var(--color-surface)]  p-6 rounded-3xl shadow-sm border border-slate-200 dark:border-darkborder relative overflow-hidden group sm:col-span-2 lg:col-span-1">
                                  <svg class="w-8 h-8 text-purple-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                  <p class="text-xs uppercase font-bold text-slate-400 mb-1" data-i18n="stat_loc">Data Region</p>
                                  <p id="net-loc" class="text-lg font-bold truncate">...</p>
                              </div>
                              <div class="bg-[var(--color-surface)]  p-6 rounded-3xl shadow-sm border border-slate-200 dark:border-darkborder relative overflow-hidden group sm:col-span-2 lg:col-span-1">
                                  <svg class="w-8 h-8 text-blue-500 mb-4" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 6v6l-4-2"></path></svg>
                                  <p class="text-xs uppercase font-bold text-slate-400 mb-1" data-i18n="stat_datetime">Date Time</p>
                                  <p id="net-datetime" class="text-lg font-bold truncate text-center" dir="rtl">...</p>
                              </div>
                              <!-- Diagnostics Segment -->
                              <div class="bg-[var(--color-surface)]  p-6 rounded-3xl shadow-sm border border-slate-200 dark:border-darkborder relative overflow-hidden group sm:col-span-2 lg:col-span-3">
                                  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                      <div>
                                          <h3 class="text-sm uppercase font-bold text-slate-400 mb-1" data-i18n="ping_test_title">Latency Diagnostics</h3>
                                          <p class="text-xs text-slate-500" data-i18n="ping_test_desc">Test response time to your active node target.</p>
                                      </div>
                                      <button onclick="runPingTest()" class="px-6 py-2.5 bg-primary/10 hover:bg-primary/20 text-primary font-bold rounded-xl transition-colors text-sm" data-i18n="run_diagnostics">
                                          ⚡ Run Diagnostics
                                      </button>
                                  </div>
                                  <div id="ping-results" class="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-4 hidden">
                                      <div class="bg-[var(--color-bg)] p-3 rounded-xl border border-slate-100 dark:border-darkborder/50">
                                          <p class="text-[10px] uppercase font-bold text-slate-400" data-i18n="target_node">Target Node</p>
                                          <p id="ping-target" class="text-sm font-bold font-mono truncate">...</p>
                                      </div>
                                      <div class="bg-[var(--color-bg)] p-3 rounded-xl border border-slate-100 dark:border-darkborder/50">
                                          <p class="text-[10px] uppercase font-bold text-slate-400" data-i18n="response">Response</p>
                                          <p id="ping-time" class="text-sm font-bold font-mono text-emerald-500">...</p>
                                      </div>
                                      <div class="bg-[var(--color-bg)] p-3 rounded-xl border border-slate-100 dark:border-darkborder/50">
                                          <p class="text-[10px] uppercase font-bold text-slate-400" data-i18n="status">Status</p>
                                          <p id="ping-status" class="text-sm font-bold">...</p>
                                      </div>
                                      <div class="bg-[var(--color-bg)] p-3 rounded-xl border border-slate-100 dark:border-darkborder/50">
                                          <p class="text-[10px] uppercase font-bold text-slate-400" data-i18n="local_port">Local Port</p>
                                          <p id="ping-port" class="text-sm font-bold font-mono">...</p>
                                      </div>
                                  </div>
                              </div>
                          </div>
                      </div>

                      <!-- SETTINGS VIEW -->
                      <div id="view-settings" class="hidden">
                          <div class="bg-[var(--color-surface)]/70 /70 backdrop-blur-xl rounded-3xl p-6 shadow-lg border border-white/20 dark:border-white/10 grid grid-cols-1 gap-5">
                              <div class="space-y-1 mb-4">
        <label class="block text-sm font-bold text-slate-600 dark:text-slate-300 ms-1 mb-1 flex items-center gap-2">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"></path></svg>
            Display Theme
        </label>
        <select id="theme-selector" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none" onchange="window.changeThemeVariant(this.value)">
                <option value="system">Default</option>
                <option value="ocean">Ocean Blue</option>
                <option value="forest">Forest Green</option>
                <option value="sunset">Sunset Rose</option>
                <option value="dracula">Dracula (Dark)</option>
            </select>
    </div><div class="space-y-1">
                                  <label class="block text-sm font-bold text-slate-600 dark:text-slate-300 ms-1" data-i18n="lbl_proto">Primary Display Mode</label>
                                  <select id="cfg-proto" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary focus:ring-1 outline-none appearance-none">
                                      <option value="alpha">Alpha Mode (V-Core)</option>
                                      <option value="beta">Beta Mode (T-Core)</option>
                                      <option value="both">Both (V-Core &amp; T-Core)</option>
                                  </select>
                              </div>
                               <div class="space-y-1">
                                  <label class="block text-sm font-bold text-slate-600 dark:text-slate-300 ms-1" data-i18n="lbl_port">Data Port (Checkbox Selection)</label>
                                  <select id="cfg-port" multiple="" class="hidden">
                                      <option value="443">443</option>
                                      <option value="2053">2053</option>
                                      <option value="2083">2083</option>
                                      <option value="2087">2087</option>
                                      <option value="2096">2096</option>
                                      <option value="8443">8443</option>
                                      <option value="80">80</option>
                                      <option value="8080">8080</option>
                                      <option value="8880">8880</option>
                                      <option value="2052">2052</option>
                                      <option value="2082">2082</option>
                                      <option value="2086">2086</option>
                                      <option value="2095">2095</option>
                                  </select>
                                  <div id="port-checkboxes-container" class="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-darkborder p-4 rounded-xl space-y-3 font-mono text-xs max-h-48 overflow-y-auto">
                                      <!-- TLS ports -->
                                      <div class="space-y-1.5">
                                          <div class="text-[10px] uppercase tracking-wider font-bold text-slate-400 dark:text-slate-500">🔒 Secure (TLS)</div>
                                          <div class="grid grid-cols-2 gap-2">
                                              <label class="flex items-center gap-2 p-1.5 rounded bg-[var(--color-surface)] dark:bg-slate-900 border border-slate-100 dark:border-slate-800 cursor-pointer hover:border-primary transition">
                                                  <input type="checkbox" value="443" onchange="togglePortCheckbox('443', this.checked)" class="accent-primary">
                                                  <span>443</span>
                                              </label>
                                              <label class="flex items-center gap-2 p-1.5 rounded bg-[var(--color-surface)] dark:bg-slate-900 border border-slate-100 dark:border-slate-800 cursor-pointer hover:border-primary transition">
                                                  <input type="checkbox" value="2053" onchange="togglePortCheckbox('2053', this.checked)" class="accent-primary">
                                                  <span>2053</span>
                                              </label>
                                              <label class="flex items-center gap-2 p-1.5 rounded bg-[var(--color-surface)] dark:bg-slate-900 border border-slate-100 dark:border-slate-800 cursor-pointer hover:border-primary transition">
                                                  <input type="checkbox" value="2083" onchange="togglePortCheckbox('2083', this.checked)" class="accent-primary">
                                                  <span>2083</span>
                                              </label>
                                              <label class="flex items-center gap-2 p-1.5 rounded bg-[var(--color-surface)] dark:bg-slate-900 border border-slate-100 dark:border-slate-800 cursor-pointer hover:border-primary transition">
                                                  <input type="checkbox" value="2087" onchange="togglePortCheckbox('2087', this.checked)" class="accent-primary">
                                                  <span>2087</span>
                                              </label>
                                              <label class="flex items-center gap-2 p-1.5 rounded bg-[var(--color-surface)] dark:bg-slate-900 border border-slate-100 dark:border-slate-800 cursor-pointer hover:border-primary transition">
                                                  <input type="checkbox" value="2096" onchange="togglePortCheckbox('2096', this.checked)" class="accent-primary">
                                                  <span>2096</span>
                                              </label>
                                              <label class="flex items-center gap-2 p-1.5 rounded bg-[var(--color-surface)] dark:bg-slate-900 border border-slate-100 dark:border-slate-800 cursor-pointer hover:border-primary transition">
                                                  <input type="checkbox" value="8443" onchange="togglePortCheckbox('8443', this.checked)" class="accent-primary">
                                                  <span>8443</span>
                                              </label>
                                          </div>
                                      </div>
                                      <!-- Non-TLS ports -->
                                      <div class="space-y-1.5 pt-1 border-t border-slate-200 dark:border-slate-700">
                                          <div class="text-[10px] uppercase tracking-wider font-bold text-slate-400 dark:text-slate-500">🔓 Standard</div>
                                          <div class="grid grid-cols-2 gap-2">
                                              <label class="flex items-center gap-2 p-1.5 rounded bg-[var(--color-surface)] dark:bg-slate-900 border border-slate-100 dark:border-slate-800 cursor-pointer hover:border-primary transition">
                                                  <input type="checkbox" value="80" onchange="togglePortCheckbox('80', this.checked)" class="accent-primary">
                                                  <span>80</span>
                                              </label>
                                              <label class="flex items-center gap-2 p-1.5 rounded bg-[var(--color-surface)] dark:bg-slate-900 border border-slate-100 dark:border-slate-800 cursor-pointer hover:border-primary transition">
                                                  <input type="checkbox" value="8080" onchange="togglePortCheckbox('8080', this.checked)" class="accent-primary">
                                                  <span>8080</span>
                                              </label>
                                              <label class="flex items-center gap-2 p-1.5 rounded bg-[var(--color-surface)] dark:bg-slate-900 border border-slate-100 dark:border-slate-800 cursor-pointer hover:border-primary transition">
                                                  <input type="checkbox" value="8880" onchange="togglePortCheckbox('8880', this.checked)" class="accent-primary">
                                                  <span>8880</span>
                                              </label>
                                              <label class="flex items-center gap-2 p-1.5 rounded bg-[var(--color-surface)] dark:bg-slate-900 border border-slate-100 dark:border-slate-800 cursor-pointer hover:border-primary transition">
                                                  <input type="checkbox" value="2052" onchange="togglePortCheckbox('2052', this.checked)" class="accent-primary">
                                                  <span>2052</span>
                                              </label>
                                              <label class="flex items-center gap-2 p-1.5 rounded bg-[var(--color-surface)] dark:bg-slate-900 border border-slate-100 dark:border-slate-800 cursor-pointer hover:border-primary transition">
                                                  <input type="checkbox" value="2082" onchange="togglePortCheckbox('2082', this.checked)" class="accent-primary">
                                                  <span>2082</span>
                                              </label>
                                              <label class="flex items-center gap-2 p-1.5 rounded bg-[var(--color-surface)] dark:bg-slate-900 border border-slate-100 dark:border-slate-800 cursor-pointer hover:border-primary transition">
                                                  <input type="checkbox" value="2086" onchange="togglePortCheckbox('2086', this.checked)" class="accent-primary">
                                                  <span>2086</span>
                                              </label>
                                              <label class="flex items-center gap-2 p-1.5 rounded bg-[var(--color-surface)] dark:bg-slate-900 border border-slate-100 dark:border-slate-800 cursor-pointer hover:border-primary transition col-span-2">
                                                  <input type="checkbox" value="2095" onchange="togglePortCheckbox('2095', this.checked)" class="accent-primary">
                                                  <span>2095</span>
                                              </label>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                              <div class="space-y-1 md:col-span-2">
                                  <div class="flex justify-between items-center">
                                      <label class="block text-sm font-bold text-slate-600 dark:text-slate-300 ms-1" data-i18n="lbl_id">Device UUID (Empty=Auto)</label>
                                      <button type="button" onclick="document.getElementById('cfg-uuid').value = crypto.randomUUID()" class="text-xs text-primary bg-primary/10 hover:bg-primary/20 px-2 py-1 rounded transition-colors duration-200" data-i18n="btn_generate_uuid">Generate UUID</button>
                                  </div>
                                  <input type="text" id="cfg-uuid" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none font-mono text-sm">
                              </div>
                              <div class="space-y-1">
                                  <label class="block text-sm font-bold text-slate-600 dark:text-slate-300 ms-1" data-i18n="lbl_path">API Route (Hidden Path)</label>
                                  <input type="text" id="cfg-path" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none">
                              </div>
                              <div class="space-y-1">
                                  <label class="block text-sm font-bold text-slate-600 dark:text-slate-300 ms-1" data-i18n="lbl_pass">Master Key</label>
                                  <div class="relative">
                                      <input type="password" id="cfg-pass" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none pe-12">
                                      <button type="button" onclick="const n=document.getElementById('cfg-pass');n.type=n.type==='password'?'text':'password'" class="absolute inset-y-0 end-0 flex items-center px-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">👁️</button>
                                  </div>
                              </div>
                              <div class="space-y-1 md:col-span-2">
                                  <label class="block text-sm font-bold text-slate-600 dark:text-slate-300 ms-1" data-i18n="lbl_github_repo">GitHub Update Repository</label>
                                  <input type="text" id="cfg-github-repo" placeholder="itsyebekhe/nahan" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm">
                                  <div class="flex justify-start items-center gap-2 mt-2">
                                      <button type="button" onclick="triggerManualRedeploy()" class="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 hover:bg-primary/20 text-primary text-xs font-bold rounded-lg transition-colors border border-primary/20">
                                          🔄 <span data-i18n="btn_redeploy_force">Force Redeploy / Switch Format</span>
                                      </button>
                                  </div>
                              </div>
                              <div class="space-y-1 md:col-span-2">
                                  <label class="block text-sm font-bold text-slate-600 dark:text-slate-300 ms-1" data-i18n="lbl_sub_ua">Custom Subscription User-Agent</label>
                                  <input type="text" id="cfg-sub-ua" placeholder="e.g. MySpecialUABypass" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm">
                                  <p class="text-xs text-slate-500 mt-1 ms-1" data-i18n="desc_sub_ua">Allow specific browser User-Agent containing this text to bypass camouflage and retrieve profile data directly in web browser.</p>
                              </div>
                              <div class="space-y-1 md:col-span-2">
                                  <label class="block text-sm font-bold text-slate-600 dark:text-slate-300 ms-1" data-i18n="lbl_custom_panel_url">Custom Panel URL / Subscription Domain</label>
                                  <input type="text" id="cfg-custom-panel-url" placeholder="e.g. custom.domain.com or https://custom.domain.com" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm">
                                  <p class="text-xs text-slate-500 mt-1 ms-1" data-i18n="desc_custom_panel_url">Optionally specify a custom domain/URL to be used for subscription/sync links. If empty, the default Worker address will be used.</p>
                              </div>
                              <!-- System Toggles -->
                              <div class="flex flex-col sm:flex-row gap-3 md:col-span-2">
                                  <label class="flex-1 flex items-center justify-between cursor-pointer bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl">
                                      <span class="text-sm font-bold text-slate-700 dark:text-slate-300" data-i18n="lbl_silent">Silent UI Alerts</span>
                                      <div class="relative inline-flex items-center cursor-pointer">
                                          <input type="checkbox" id="cfg-silent" class="sr-only peer">
                                          <div class="w-11 h-6 bg-slate-300 dark:bg-slate-600 rounded-full peer peer-checked:after:translate-x-5 rtl:peer-checked:after:-translate-x-5 peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-[var(--color-surface)] after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-500 peer-checked:bg-primary"></div>
                                      </div>
                                  </label>
                                  <label class="flex-1 flex items-center justify-between cursor-pointer bg-red-50 dark:bg-red-900/10 p-4 rounded-2xl border border-red-200 dark:border-red-900/30">
                                      <span class="text-sm font-bold text-red-600 dark:text-red-400" data-i18n="lbl_pause">Kill Switch</span>
                                      <div class="relative inline-flex items-center cursor-pointer">
                                          <input type="checkbox" id="cfg-pause" class="sr-only peer">
                                          <div class="w-11 h-6 bg-red-200 dark:bg-red-900/50 rounded-full peer peer-checked:after:translate-x-5 rtl:peer-checked:after:-translate-x-5 peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-[var(--color-surface)] after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-500 peer-checked:bg-red-500"></div>
                                      </div>
                                  </label>
                               </div>
                               <div class="space-y-3 md:col-span-2">
                                   <label class="flex items-center justify-between bg-emerald-50 dark:bg-emerald-900/10 p-4 rounded-2xl border border-emerald-200 dark:border-emerald-900/30 cursor-pointer">
                                       <div>
                                           <span class="text-sm font-bold text-emerald-700 dark:text-emerald-400" data-i18n="lbl_auto_update">Auto-Update</span>
                                           <p class="text-[10px] text-emerald-500/70 dark:text-emerald-400/60 mt-0.5">Automatically deploy when a new version is detected</p>
                                       </div>
                                       <div class="relative inline-flex items-center">
                                           <input type="checkbox" id="cfg-auto-update" class="sr-only peer">
                                           <div class="w-11 h-6 bg-slate-300 dark:bg-slate-600 rounded-full peer peer-checked:after:translate-x-5 rtl:peer-checked:after:-translate-x-5 peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-[var(--color-surface)] after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-500 peer-checked:bg-emerald-500"></div>
                                       </div>
                                   </label>
                                   <div id="auto-update-format-wrap" class="hidden">
                                       <label class="block text-xs font-bold text-slate-500 mb-2" data-i18n="lbl_auto_update_format">Update Format</label>
                                       <div class="flex gap-3">
                                           <label class="flex-1 flex items-center gap-2 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-darkborder cursor-pointer hover:border-emerald-400 transition-colors">
                                               <input type="radio" name="auto-update-format" value="normal" checked="" class="accent-emerald-500">
                                               <div>
                                               <span class="text-xs font-bold text-slate-700 dark:text-slate-300" data-i18n="format_normal_label">Normal</span>
                                               <p class="text-[10px] text-slate-400" data-i18n="desc_format_normal">Standard _worker.js</p>
                                               </div>
                                           </label>
                                           <label class="flex-1 flex items-center gap-2 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-darkborder cursor-pointer hover:border-emerald-400 transition-colors">
                                               <input type="radio" name="auto-update-format" value="obfuscated" class="accent-emerald-500">
                                               <div>
                                               <span class="text-xs font-bold text-slate-700 dark:text-slate-300" data-i18n="format_obfuscated_label">Obfuscated</span>
                                               <p class="text-[10px] text-slate-400" data-i18n="desc_format_obfuscated">XOR byte-shifting</p>
                                               </div>
                                           </label>
                                       </div>
                                   </div>
                                </div>

                                <!-- API Keys Management -->
                                <div class="bg-[var(--color-surface)]/70 /70 backdrop-blur-xl rounded-3xl p-6 shadow-lg border border-white/20 dark:border-white/10 md:col-span-2 space-y-4">
                                    <div class="flex items-center justify-between">
                                        <div>
                                            <h3 class="text-sm font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2">
                                                🔑 <span data-i18n="lbl_api_keys">Panel API Keys</span>
                                            </h3>
                                            <p class="text-[10px] text-slate-500 dark:text-slate-400 mt-1" data-i18n="desc_api_keys">Generate API keys to securely connect remote panels. Remote panels use these keys instead of sharing your master key.</p>
                                        </div>
                                        <button onclick="generateApiKey()" class="px-4 py-2 bg-primary text-white text-xs font-bold rounded-xl hover:opacity-90 transition-opacity" data-i18n="btn_generate_key">Generate Key</button>
                                    </div>
                                    <div id="api-keys-list" class="space-y-2"></div>
                                    <div id="api-key-new" class="hidden bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-xl p-4 space-y-2">
                                        <p class="text-xs font-bold text-emerald-700 dark:text-emerald-400" data-i18n="api_key_created">API Key Created! Copy it now — it won't be shown again.</p>
                                        <div class="flex items-center gap-2">
                                            <input type="text" id="api-key-value" readonly="" class="flex-1 px-3 py-2 bg-[var(--color-surface)] dark:bg-slate-800 rounded-lg text-xs font-mono border border-emerald-300 dark:border-emerald-700 text-slate-700 dark:text-slate-300">
                                            <button onclick="copyApiKey()" class="px-3 py-2 bg-emerald-600 text-white text-xs font-bold rounded-lg hover:bg-emerald-700">Copy</button>
                                        </div>
                                    </div>
                                </div>

                                <!-- Import/Export Config Area -->
                               <div class="bg-[var(--color-surface)]/70 /70 backdrop-blur-xl rounded-3xl p-6 shadow-lg border border-white/20 dark:border-white/10 md:col-span-2 space-y-4">
                                  <h3 class="text-sm uppercase font-bold text-slate-400 tracking-wider" data-i18n="backup_restore_title">Backup &amp; Restore</h3>
                                  <div class="flex flex-col sm:flex-row gap-4">
                                      <button onclick="exportConfig()" class="flex-1 py-3 px-4 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold rounded-xl transition-colors text-sm" data-i18n="export_btn">
                                          📥 Export Configuration (JSON)
                                      </button>
                                      <label class="flex-1 py-3 px-4 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold rounded-xl transition-colors text-sm text-center cursor-pointer">
                                          <span data-i18n="import_btn">📤 Import Configuration (JSON)</span>
                                          <input type="file" id="import-file" class="hidden" accept=".json" onchange="importConfig(event)">
                                      </label>
                                  </div>
                              </div>
                          </div>
                      </div>

                      <!-- ADVANCED VIEW -->
                      <div id="view-advanced" class="hidden space-y-4">

                          <!-- Section: Network & DNS -->
                          <div class="bg-[var(--color-surface)]  rounded-2xl border border-slate-200 dark:border-darkborder overflow-hidden" data-accordion="">
                              <button onclick="toggleAccordion(this)" class="w-full flex items-center justify-between px-5 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                  <div class="flex items-center gap-3">
                                      <span class="text-lg">🌐</span>
                                      <span class="text-sm font-bold text-slate-700 dark:text-white" data-i18n="adv_network_dns">Network &amp; DNS</span>
                                  </div>
                                  <svg class="w-4 h-4 text-slate-400 transform transition-transform duration-200 accordion-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                              </button>
                              <div data-accordion-content="" class="transition-all duration-300" style="max-height:0;overflow:hidden;visibility:hidden">
                                  <div class="space-y-4 px-5 pb-5 pt-1">
                                      <div>
                                          <div class="flex items-center justify-between mb-2">
                                              <label class="text-sm font-bold text-slate-600 dark:text-slate-300" data-i18n="lbl_clean_ips">Clean IPs (Multi-Generator)</label>
                                              <span class="text-xs bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 px-2 py-1 rounded-md font-bold" id="ip-count-badge">1 Config Set</span>
                                          </div>
                                          <div class="flex gap-2 mb-2">
                                              <input type="text" id="helper-clean-ip" placeholder="1.2.3.4" class="flex-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary focus:ring-1 outline-none text-sm">
                                              <input type="text" id="helper-ip-name" placeholder="Name (Optional)" class="w-1/3 px-3 py-2 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary focus:ring-1 outline-none text-sm">
                                              <button type="button" onclick="addHelperIpToTextarea('helper-clean-ip', 'helper-ip-name', 'cfg-ips')" class="px-3 py-2 bg-primary text-white rounded-xl font-bold hover:bg-primary-hover transition-colors">+</button>
                                          </div>
                                          <textarea id="cfg-ips" rows="3" data-i18n="ph_clean_ips" placeholder="1.2.3.4#Germany
5.6.7.8#US
9.10.11.12#France" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary focus:ring-1 outline-none font-mono text-sm resize-none"></textarea>
                                          <p class="text-xs text-slate-400 mt-2" data-i18n="desc_clean_ips">One IP per line. Use <code class="bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono">IP#Name</code> format to tag IPs (e.g. <code class="bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono">1.2.3.4#Germany</code>). Use <code class="bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono">{IP_NAME}</code> in name strategy.</p>
                                          <button id="btn-resolve-smart-ips" onclick="resolveSmartCleanIps()" class="mt-3 w-full sm:w-auto px-4 py-2.5 bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2">
                                              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                                              Auto-Resolve CDN &amp; Clean IPs
                                          </button>
                                      </div>
                                      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                          <div class="space-y-1">
                                              <label class="block text-sm font-bold text-slate-600 dark:text-slate-300" data-i18n="lbl_fp">TLS Signature</label>
                                              <select id="cfg-fp" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none appearance-none">
                                                  <option value="chrome">Chrome</option><option value="firefox">Firefox</option><option value="safari">Safari</option><option value="ios">iOS</option><option value="android">Android</option><option value="edge">Edge</option><option value="360">360</option><option value="qq">QQ</option><option value="random">Random</option><option value="randomized">Randomized</option>
                                              </select>
                                          </div>
                                          <div class="space-y-1">
                                              <label class="block text-sm font-bold text-slate-600 dark:text-slate-300" data-i18n="lbl_dns">Resolver IP</label>
                                              <input type="text" id="cfg-dns" placeholder="1.1.1.1" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm">
                                          </div>
                                          <div class="space-y-1 md:col-span-2">
                                              <label class="block text-sm font-bold text-slate-600 dark:text-slate-300" data-i18n="lbl_doh">Custom DNS (DoH Provider)</label>
                                              <input type="text" id="cfg-custom-dns" placeholder="https://cloudflare-dns.com/dns-query" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm">
                                          </div>
                                      </div>
                                  </div>
                              </div>
                          </div>

                          <!-- Section: Proxy & Relay -->
                          <div class="bg-[var(--color-surface)]  rounded-2xl border border-slate-200 dark:border-darkborder overflow-hidden" data-accordion="">
                              <button onclick="toggleAccordion(this)" class="w-full flex items-center justify-between px-5 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                  <div class="flex items-center gap-3">
                                      <span class="text-lg">🔗</span>
                                      <span class="text-sm font-bold text-slate-700 dark:text-white" data-i18n="adv_proxy_relay">Proxy &amp; Relay</span>
                                  </div>
                                  <svg class="w-4 h-4 text-slate-400 transform transition-transform duration-200 accordion-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                              </button>
                              <div data-accordion-content="" class="transition-all duration-300" style="max-height:0;overflow:hidden;visibility:hidden">
                                  <div class="space-y-4 px-5 pb-5 pt-1">
                                      <div class="space-y-1">
                                          <label class="block text-sm font-bold text-slate-600 dark:text-slate-300" data-i18n="lbl_relay">Proxy IPs (Comma/Newline separated)</label>
                                          <textarea id="cfg-relay" rows="3" placeholder="104.20.0.1
proxyip.cmliussss.net" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary focus:ring-1 outline-none font-mono text-sm resize-none"></textarea>
                                      </div>
                                      <div class="space-y-1">
                                          <label class="block text-sm font-bold text-slate-600 dark:text-slate-300" data-i18n="lbl_nat64">NAT64 Prefix</label>
                                          <textarea id="cfg-nat64" rows="2" placeholder="64:ff9b::/96
2001:db8:64::/96" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary focus:ring-1 outline-none font-mono text-sm resize-none"></textarea>
                                          <p class="text-xs text-slate-400 mt-1" data-i18n="desc_nat64">Optional. Converts IPv4 Proxy IPs to NAT64 IPv6 addresses. Supports multiple prefixes (one per line).</p>
                                      </div>
                                      <label class="flex items-center justify-between cursor-pointer bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl">
                                          <div>
                                              <span class="text-sm font-bold text-slate-700 dark:text-slate-300" data-i18n="lbl_direct_configs">Include Direct Configs</span>
                                              <p class="text-[10px] text-slate-400 mt-0.5">Generate configs without Proxy IP alongside relay configs</p>
                                          </div>
                                          <div class="relative inline-flex items-center cursor-pointer">
                                              <input type="checkbox" id="cfg-direct-configs" class="sr-only peer">
                                              <div class="w-11 h-6 bg-slate-300 dark:bg-slate-600 rounded-full peer peer-checked:after:translate-x-5 rtl:peer-checked:after:-translate-x-5 peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-[var(--color-surface)] after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-500 peer-checked:bg-primary"></div>
                                          </div>
                                      </label>
                                  </div>
                              </div>
                          </div>

                          
                          <!-- Section: Custom Routing -->
                          <div class="bg-[var(--color-surface)]  rounded-2xl border border-slate-200 dark:border-darkborder overflow-hidden" data-accordion="">
                              <button onclick="toggleAccordion(this)" class="w-full flex items-center justify-between px-5 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                  <div class="flex items-center gap-3">
                                      <span class="text-lg">🔀</span>
                                      <span class="text-sm font-bold text-slate-700 dark:text-white" data-i18n="adv_routing_title">Custom Routing</span>
                                  </div>
                                  <svg class="w-4 h-4 text-slate-400 transform transition-transform duration-200 accordion-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                              </button>
                              <div data-accordion-content="" class="transition-all duration-300" style="max-height:0;overflow:hidden;visibility:hidden">
                                  <div class="space-y-4 px-5 pb-5 pt-1">
                                      <div class="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-900/30 text-xs text-indigo-700 dark:text-indigo-300 leading-relaxed font-sans">
                                          <p data-i18n="adv_routing_desc"><strong>این بخش چیکار میکنه؟</strong><br>بعضی سایت‌ها یا آدرس‌ها رو می‌خوای بدون پروکسی باز کنی (مستقیم وصل بشی). اینجا آدرس‌ها رو بنویس تا ترافیکشون از مسیر عادی رد بشه و از پروکسی رد نشه.</p>
                                      </div>
                                      <div class="space-y-1">
                                          <label class="block text-sm font-bold text-slate-600 dark:text-slate-300" data-i18n="adv_routing_label">مسیریابی مستقیم سفارشی</label>
                                          <textarea id="cfg-custom-routing" rows="4" placeholder="example.com&#10;1.2.3.4&#10;geoip:ir&#10;geosite:ir" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary focus:ring-1 outline-none font-mono text-sm resize-none"></textarea>
                                          <p class="text-xs text-slate-400 mt-1" data-i18n="adv_routing_hint">هر خط یه آدرس، IP، geoip (مثلاً geoip:ir) یا geosite (مثلاً geosite:ir) باشه.</p>
                                           <div class="mt-2 p-3 rounded-xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/30 text-xs text-amber-700 dark:text-amber-300 leading-relaxed font-sans flex gap-2">
                                               <span>⚠️</span>
                                               <span data-i18n="adv_routing_warning">اگه آدرس اشتباه بنویسی یا فرمت درست نباشه، اتصال قطع میشه. قبل از ذخیره حتماً چک کن.</span>
                                           </div>
                                      </div>
                                  </div>
                              </div>
                          </div>
                          <!-- Section: Upstream VLESS -->
                          <div class="bg-[var(--color-surface)]  rounded-2xl border border-slate-200 dark:border-darkborder overflow-hidden" data-accordion="">
                              <button onclick="toggleAccordion(this)" class="w-full flex items-center justify-between px-5 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                  <div class="flex items-center gap-3">
                                      <span class="text-lg">🔗</span>
                                      <span class="text-sm font-bold text-slate-700 dark:text-white" data-i18n="adv_upstream_title">Upstream VLESS</span>
                                      <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800" data-i18n="adv_upstream_badge">Sing-Box / Clash</span>
                                  </div>
                                  <svg class="w-4 h-4 text-slate-400 transform transition-transform duration-200 accordion-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                              </button>
                              <div data-accordion-content="" class="transition-all duration-300" style="max-height:0;overflow:hidden;visibility:hidden">
                                  <div class="space-y-4 px-5 pb-5 pt-1">
                                      <!-- Explanation box -->
                                      <div class="p-4 rounded-xl bg-indigo-50 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-900/30 text-xs text-indigo-700 dark:text-indigo-300 leading-relaxed font-sans space-y-2">
                                          <p data-i18n="adv_upstream_desc1"><strong>این بخش چیکار میکنه؟</strong><br>یه سرور رایگان VLESS (مثلاً از سایت‌هایی مثل RaceVPN یا SSHMax) به پنل معرفی می‌کنی تا تمام ترافیکت از اون سوراخ رد بشه. یعنی IP خروجیت میشه IP اون سرور.</p>
                                          <p data-i18n="adv_upstream_desc2"><strong>چرا لازمه؟</strong><br>بعضی وقتا به IP یه کشور خاص (مثلاً آلمان یا آمریکا) نیاز داری ولی نمی‌خوای سرور بخری. با این بخش می‌تونی رایگان از IP اون کشور استفاده کنی.</p>
                                          <p data-i18n="adv_upstream_desc3"><strong>چطوری استفاده کنم؟</strong><br>۱. از یکی از سایت‌های زیر یه لینک VLESS بگیر<br>۲. لینک رو اینجا paste کن<br>۳. Save کن<br>۴. از لینک سابسکریپشن (فرمت Sing-Box یا Clash) استفاده کن</p>
                                      </div>
                                      <div class="space-y-1">
                                          <label class="block text-sm font-bold text-slate-600 dark:text-slate-300" data-i18n="adv_upstream_label">لینک سرور VLESS</label>
                                          <textarea id="cfg-upstream" rows="3" placeholder="vless://uuid@server:port?type=ws&amp;security=tls&amp;sni=example.com&amp;path=/ws#Upstream-Name" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary focus:ring-1 outline-none font-mono text-xs resize-none"></textarea>
                                          <p class="text-xs text-slate-400 mt-1" data-i18n="adv_upstream_hint">لینک VLESS رو از سایت‌های زیر کپی کن و اینجا بذار:</p>
                                      </div>
                                      <!-- Free VLESS providers -->
                                      <div class="space-y-2">
                                          <p class="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider" data-i18n="adv_upstream_providers">سایت‌های دریافت لینک رایگان:</p>
                                          <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
                                              <a href="https://sshmax.net" target="_blank" class="flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-darkborder text-xs text-slate-600 dark:text-slate-300 hover:border-primary transition-colors">
                                                  <span>🌐</span><span>SSHMax</span>
                                              </a>
                                              <a href="https://sshocean.com" target="_blank" class="flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-darkborder text-xs text-slate-600 dark:text-slate-300 hover:border-primary transition-colors">
                                                  <span>🌐</span><span>SSHOcean</span>
                                              </a>
                                              <a href="https://vpnjantit.com" target="_blank" class="flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-darkborder text-xs text-slate-600 dark:text-slate-300 hover:border-primary transition-colors">
                                                  <span>🌐</span><span>VPNJantit</span>
                                              </a>
                                              <a href="https://fcbind.com" target="_blank" class="flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-darkborder text-xs text-slate-600 dark:text-slate-300 hover:border-primary transition-colors">
                                                  <span>🌐</span><span>FCBind</span>
                                              </a>
                                              <a href="https://sslvpn.buzz" target="_blank" class="flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-darkborder text-xs text-slate-600 dark:text-slate-300 hover:border-primary transition-colors">
                                                  <span>🌐</span><span>SslVpn</span>
                                              </a>
                                              <a href="https://cloudv2ray.com" target="_blank" class="flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-darkborder text-xs text-slate-600 dark:text-slate-300 hover:border-primary transition-colors">
                                                  <span>🌐</span><span>CloudV2ray</span>
                                              </a>
                                          </div>
                                      </div>
                                      <div class="mt-2 p-3 rounded-xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/30 text-xs text-amber-700 dark:text-amber-300 leading-relaxed font-sans flex gap-2">
                                          <span>⚠️</span>
                                          <span data-i18n="adv_upstream_warning">کانفیگ‌های رایگان معمولاً چند روز بیشتر دوام ندارن. اگه اتصال قطع شد، لینک جدید بگیر و جایگزین کن. همچنین فقط با فرمت‌های Sing-Box و Clash کار می‌کنه.</span>
                                      </div>
                                  </div>
                              </div>
                          </div>
                          <!-- Section: Subscription -->
                          <div class="bg-[var(--color-surface)]  rounded-2xl border border-slate-200 dark:border-darkborder overflow-hidden" data-accordion="">
                              <button onclick="toggleAccordion(this)" class="w-full flex items-center justify-between px-5 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                  <div class="flex items-center gap-3">
                                      <span class="text-lg">📝</span>
                                      <span class="text-sm font-bold text-slate-700 dark:text-white" data-i18n="adv_subscription">Subscription</span>
                                  </div>
                                  <svg class="w-4 h-4 text-slate-400 transform transition-transform duration-200 accordion-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                              </button>
                              <div data-accordion-content="" class="transition-all duration-300" style="max-height:0;overflow:hidden;visibility:hidden">
                                  <div class="space-y-4 px-5 pb-5 pt-1">
                                      <div class="grid grid-cols-1 gap-4">
                                          <div class="space-y-1">
                                              <label class="block text-sm font-bold text-slate-600 dark:text-slate-300" data-i18n="lbl_strategy">Configuration Name Strategy</label>
                                              <div class="relative">
                                                  <input type="text" id="cfg-name-strategy" placeholder="{FLAG} {PROTOCOL}-{USER}-{PORT}" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none">
                                                  <div id="cfg-strategy-suggestions" class="absolute z-10 w-full mt-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-darkborder rounded-xl shadow-lg hidden">
                                                      <div class="p-2 flex flex-wrap gap-1 text-xs">
                                                          <button type="button" class="tag-btn bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-primary hover:bg-slate-200 dark:hover:bg-slate-600">{FLAG}</button>
                                                          <button type="button" class="tag-btn bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-primary hover:bg-slate-200 dark:hover:bg-slate-600">{COUNTRY}</button>
                                                          <button type="button" class="tag-btn bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-primary hover:bg-slate-200 dark:hover:bg-slate-600">{CITY}</button>
                                                          <button type="button" class="tag-btn bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-primary hover:bg-slate-200 dark:hover:bg-slate-600">{ISP}</button>
                                                          <button type="button" class="tag-btn bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-primary hover:bg-slate-200 dark:hover:bg-slate-600">{PROTOCOL}</button>
                                                          <button type="button" class="tag-btn bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-primary hover:bg-slate-200 dark:hover:bg-slate-600">{USER}</button>
                                                          <button type="button" class="tag-btn bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-primary hover:bg-slate-200 dark:hover:bg-slate-600">{PORT}</button>
                                                          <button type="button" class="tag-btn bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-primary hover:bg-slate-200 dark:hover:bg-slate-600">{PREFIX}</button>
                                                          <button type="button" class="tag-btn bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-primary hover:bg-slate-200 dark:hover:bg-slate-600">{IP}</button>
                                                          <button type="button" class="tag-btn bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-primary hover:bg-slate-200 dark:hover:bg-slate-600">{IP_NAME}</button>
                                                          <button type="button" class="tag-btn bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-primary hover:bg-slate-200 dark:hover:bg-slate-600">{HOST}</button>
                                                      </div>
                                                  </div>
                                              </div>
                                              <p data-i18n="html_desc_strategy" class="text-[11px] text-slate-400 dark:text-slate-500 mt-1 leading-relaxed">
                                                  Supported templates: <code class="bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono">default</code>, <code class="bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono">type-user-port</code>, <code class="bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono">user-port</code>, <code class="bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono">host-port-user</code>, <code class="bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono">prefix-user-port</code>, <code class="bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono">ip</code>. Tags: <code class="bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono">{FLAG}</code> <code class="bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono">{IP_NAME}</code> <code class="bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono">{USER}</code> <code class="bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono">{PORT}</code>
                                              </p>
                                          </div>
                                          <div class="space-y-1">
                                              <label class="block text-sm font-bold text-slate-600 dark:text-slate-300" data-i18n="lbl_prefix">Custom Name Prefix</label>
                                              <input type="text" id="cfg-name-prefix" placeholder="Core" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm">
                                              <p class="text-[11px] text-slate-400 mt-1" data-i18n="html_desc_prefix_note">This prefix is injected where the <code class="bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono">{PREFIX}</code> tag is used in your naming strategy.</p>
                                          </div>
                                       </div>
                                       <div class="border-t border-slate-100 dark:border-darkborder pt-4">
                                          <div class="flex items-center justify-between mb-3">
                                              <div>
                                                  <h4 class="text-sm font-bold text-slate-600 dark:text-slate-300" data-i18n="lbl_fake_configs">Subscription Fake Entries</h4>
                                                  <p class="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5" data-i18n="desc_fake_configs">Customize info entries shown in subscription profiles. Use <code class="bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono">{usage}</code> and <code class="bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono">{expiry}</code> for dynamic values.</p>
                                              </div>
                                              <button onclick="addFakeConfig()" class="px-3 py-1.5 bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shrink-0">
                                                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
                                                  <span data-i18n="btn_add_entry">Add Entry</span>
                                              </button>
                                          </div>
                                          <div id="fake-configs-list" class="space-y-2"></div>
                                      </div>
                                  </div>
                              </div>
                          </div>

                          <!-- Section: Protocol -->
                          <div class="bg-[var(--color-surface)]  rounded-2xl border border-slate-200 dark:border-darkborder overflow-hidden" data-accordion="">
                              <button onclick="toggleAccordion(this)" class="w-full flex items-center justify-between px-5 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                  <div class="flex items-center gap-3">
                                      <span class="text-lg">⚡</span>
                                      <span class="text-sm font-bold text-slate-700 dark:text-white" data-i18n="adv_protocol">Protocol</span>
                                  </div>
                                  <svg class="w-4 h-4 text-slate-400 transform transition-transform duration-200 accordion-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                              </button>
                              <div data-accordion-content="" class="transition-all duration-300" style="max-height:0;overflow:hidden;visibility:hidden">
                                  <div class="flex flex-col sm:flex-row gap-3">
                                      <label class="flex-1 flex items-center justify-between cursor-pointer bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl">
                                          <span class="text-sm font-bold text-slate-700 dark:text-slate-300" data-i18n="lbl_tfo">TCP Fast Open</span>
                                          <div class="relative inline-flex items-center cursor-pointer">
                                              <input type="checkbox" id="cfg-tfo" class="sr-only peer">
                                              <div class="w-11 h-6 bg-slate-300 dark:bg-slate-600 rounded-full peer peer-checked:after:translate-x-5 rtl:peer-checked:after:-translate-x-5 peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-[var(--color-surface)] after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-500 peer-checked:bg-primary"></div>
                                          </div>
                                      </label>
                                      <label class="flex-1 flex items-center justify-between cursor-pointer bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl">
                                          <span class="text-sm font-bold text-slate-700 dark:text-slate-300" data-i18n="lbl_ech">Secure Hello (ECH)</span>
                                          <div class="relative inline-flex items-center cursor-pointer">
                                              <input type="checkbox" id="cfg-ech" class="sr-only peer">
                                              <div class="w-11 h-6 bg-slate-300 dark:bg-slate-600 rounded-full peer peer-checked:after:translate-x-5 rtl:peer-checked:after:-translate-x-5 peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-[var(--color-surface)] after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-500 peer-checked:bg-primary"></div>
                                          </div>
                                      </label>
                                  </div>
                              </div>
                          </div>

                          <!-- Section: Cluster -->
                          <div class="bg-indigo-50 dark:bg-indigo-950/20 rounded-2xl border border-indigo-100 dark:border-indigo-900/50 overflow-hidden" data-accordion="">
                               <button onclick="toggleAccordion(this)" class="w-full flex items-center justify-between px-5 py-4 hover:bg-indigo-100/50 dark:hover:bg-indigo-900/30 transition-colors">
                                   <div class="flex items-center gap-3">
                                       <span class="text-lg">🔬</span>
                                       <span class="text-sm font-bold text-indigo-700 dark:text-indigo-300" data-i18n="other_nodes_title">Other Nodes</span>
                                   </div>
                                   <svg class="w-4 h-4 text-indigo-400 transform transition-transform duration-200 accordion-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                               </button>
                               <div data-accordion-content="" class="transition-all duration-300" style="max-height:0;overflow:hidden;visibility:hidden">
                                   <div class="space-y-3 px-5 pb-5 pt-1">
                                       <p class="text-xs text-indigo-600/80 dark:text-indigo-300/70 leading-relaxed" data-i18n="other_nodes_desc">External nodes (URL + API Key) for cross-panel management.</p>
                                       <div class="flex items-center justify-between">
                                           <div id="linked-nodes-list" class="space-y-2 flex-1"></div>
                                       </div>
                                       <button onclick="showAddNodeModal()" type="button" class="w-full py-3 border-2 border-dashed border-indigo-300 dark:border-indigo-700 hover:border-indigo-500 dark:hover:border-indigo-500 text-indigo-500 dark:text-indigo-400 text-sm font-bold rounded-xl transition-colors flex items-center justify-center gap-2">
                                           <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
                                           <span data-i18n="add_node_confirm">Add Node</span>
                                       </button>
                                   </div>
                               </div>
                           </div>

                          <!-- Modal: Add Other Node -->
                           <div id="modal-add-node" class="hidden fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 pb-4 sm:p-4 bg-slate-900/50 backdrop-blur-sm">
                               <div class="bg-[var(--color-surface)]  rounded-t-3xl sm:rounded-3xl w-full sm:max-w-md max-h-[calc(100vh-2rem)] sm:max-h-[85vh] flex flex-col shadow-2xl border border-slate-200 dark:border-darkborder">
                                  <div class="px-6 pt-6 pb-4">
                                      <h3 class="text-lg font-bold" data-i18n="add_node_title">Add External Node</h3>
                                      <p class="text-xs text-slate-400 mt-1" data-i18n="add_node_desc">Enter the URL and API Key of the external panel.</p>
                                  </div>
                                   <div class="px-6 pb-4 space-y-4 overflow-y-auto flex-1 min-h-0">
                                      <div>
                                          <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="add_node_url">Node URL</label>
                                          <input type="text" id="add-node-url" placeholder="node.example.com" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm font-mono">
                                      </div>
                                      <div>
                                          <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="add_node_apikey">API Key</label>
                                          <input type="password" id="add-node-apikey" placeholder="nahan_..." class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm font-mono pe-12">
                                          <button type="button" onclick="const n=document.getElementById('add-node-apikey');n.type=n.type==='password'?'text':'password'" class="absolute end-14 mt-[-36px] px-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">👁️</button>
                                      </div>
                                  </div>
                                  <div class="px-6 py-4 border-t border-slate-200 dark:border-darkborder flex justify-end gap-2">
                                      <button onclick="document.getElementById('modal-add-node').classList.add('hidden')" class="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold text-sm" data-i18n="btn_cancel">Cancel</button>
                                      <button onclick="commitAddNode()" class="px-4 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white font-bold text-sm" data-i18n="add_node_confirm">Add Node</button>
                                  </div>
                              </div>
                          </div>

                          <!-- Section: Telegram -->
                          <div class="bg-[var(--color-surface)]  rounded-2xl border border-slate-200 dark:border-darkborder overflow-hidden" data-accordion="">
                              <button onclick="toggleAccordion(this)" class="w-full flex items-center justify-between px-5 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                  <div class="flex items-center gap-3">
                                      <span class="text-lg">🤖</span>
                                      <span class="text-sm font-bold text-slate-700 dark:text-white" data-i18n="adv_telegram">Telegram Bot</span>
                                  </div>
                                  <svg class="w-4 h-4 text-slate-400 transform transition-transform duration-200 accordion-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                              </button>
                              <div data-accordion-content="" class="transition-all duration-300" style="max-height:0;overflow:hidden;visibility:hidden">
                                  <div class="space-y-3 px-5 pb-5 pt-1">
                                      <div class="space-y-1">
                                          <label class="block text-sm font-bold text-slate-600 dark:text-slate-300" data-i18n="lbl_tg_token">Bot Token</label>
                                          <div class="relative">
                                              <input type="password" id="cfg-tg-token" placeholder="123456:ABC-DEF1234ghIkl-zyx5c" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm pe-12">
                                              <button type="button" onclick="const n=document.getElementById('cfg-tg-token');n.type=n.type==='password'?'text':'password'" class="absolute inset-y-0 end-0 flex items-center px-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">👁️</button>
                                          </div>
                                      </div>
                                      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                                          <div class="space-y-1">
                                              <label class="block text-sm font-bold text-slate-600 dark:text-slate-300" data-i18n="lbl_tg_chat">Chat ID</label>
                                              <input type="text" id="cfg-tg-chat" placeholder="123456789" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm">
                                          </div>
                                          <div class="space-y-1">
                                              <label class="block text-sm font-bold text-slate-600 dark:text-slate-300" data-i18n="lbl_tg_admin">Authorized Admin ID</label>
                                              <input type="text" id="cfg-tg-admin" placeholder="123456789" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm">
                                              <p class="text-xs text-slate-400" data-i18n="desc_tg_admin">Only this Telegram User ID can manage the panel via bot. Leave empty to use Chat ID.</p>
                                          </div>
                                      </div>
                                      <p class="text-xs text-slate-400" data-i18n="desc_tg_bot">Set these values to receive login alerts via Telegram.</p>
                                  </div>
                              </div>
                          </div>

                          <!-- Section: Cloudflare -->
                          <div class="bg-[var(--color-surface)]  rounded-2xl border border-slate-200 dark:border-darkborder overflow-hidden" data-accordion="">
                              <button onclick="toggleAccordion(this)" class="w-full flex items-center justify-between px-5 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                  <div class="flex items-center gap-3">
                                      <span class="text-lg">☁️</span>
                                      <span class="text-sm font-bold text-slate-700 dark:text-white" data-i18n="adv_cloudflare">Cloudflare</span>
                                  </div>
                                  <svg class="w-4 h-4 text-slate-400 transform transition-transform duration-200 accordion-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                              </button>
                              <div data-accordion-content="" class="transition-all duration-300" style="max-height:0;overflow:hidden;visibility:hidden">
                                  <div class="space-y-3 px-5 pb-5 pt-1">
                                      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                                          <div class="space-y-1">
                                              <label class="block text-sm font-bold text-slate-600 dark:text-slate-300" data-i18n="lbl_cf_acc">CF Account ID</label>
                                              <input type="text" id="cfg-cf-acc" placeholder="a1b2c3d4e5f6..." class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm font-mono">
                                          </div>
                                          <div class="space-y-1">
                                              <label class="block text-sm font-bold text-slate-600 dark:text-slate-300" data-i18n="lbl_cf_token">CF API Token</label>
                                              <div class="relative">
                                                  <input type="password" id="cfg-cf-token" placeholder="Bearer Token (Read Analytics)" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm font-mono pe-12">
                                                  <button type="button" onclick="const n=document.getElementById('cfg-cf-token');n.type=n.type==='password'?'text':'password'" class="absolute inset-y-0 end-0 flex items-center px-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">👁️</button>
                                              </div>
                                          </div>
                                      </div>
                                      <div class="space-y-1">
                                          <label class="block text-sm font-bold text-slate-600 dark:text-slate-300" data-i18n="lbl_cf_worker">CF Worker Script Name</label>
                                          <input type="text" id="cfg-cf-worker" placeholder="e.g. nahan" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm font-mono">
                                          <p class="text-xs text-slate-400" data-i18n="desc_cf_worker">Required for in-panel updates. The script name shown in your Cloudflare Workers dashboard.</p>
                                      </div>
                                      <p class="text-xs text-slate-400" data-i18n="desc_cf_api">Optional: Monitor Worker free usage limits (100k/day). Needs Account Analytics Read permission.</p>
                                      <div class="border-t border-slate-100 dark:border-darkborder pt-3">
                                          <button type="button" onclick="document.getElementById('cf-helper-guide').classList.toggle('hidden')" class="w-full text-start px-4 py-3 bg-primary/10 hover:bg-primary/15 text-primary text-xs font-bold rounded-xl flex items-center justify-between transition-colors">
                                              <span class="flex items-center gap-1.5">
                                                  💡 <span data-i18n="cf_help_title">Need help getting these? Beginner's Guide</span>
                                              </span>
                                              <span class="text-[10px] transform transition-transform duration-200">▼</span>
                                          </button>
                                          <div id="cf-helper-guide" class="hidden mt-3 p-4 bg-slate-50/50 dark:bg-slate-900/30 border border-slate-200 dark:border-darkborder rounded-2xl text-[11px] space-y-4 text-start leading-relaxed">
                                              <div class="space-y-1 pb-3 border-b border-dashed border-slate-200 dark:border-darkborder">
                                                  <h5 class="font-extrabold text-[var(--color-text)] flex items-center gap-1">🇬🇧 Beginner's Walkthrough:</h5>
                                                  <ol class="list-decimal list-inside space-y-1 text-slate-500 dark:text-slate-400">
                                                      <li><strong>CF API Token:</strong> Click <a href="https://dash.cloudflare.com/profile/api-tokens?template=edit-workers" target="_blank" class="text-primary hover:underline font-bold">Api Token Template ↗</a>. Click <strong>Use Template</strong>, then <strong>Continue to summary</strong> &gt; <strong>Create Token</strong>. Copy and paste above!</li>
                                                      <li><strong>CF Account ID:</strong> Open any Cloudflare Workers page. Copy the 32-char string after <code>dash.cloudflare.com/</code> in the URL.</li>
                                                      <li><strong>Worker Script Name:</strong> Go to <strong>Compute &gt; Workers &amp; Pages</strong> in Cloudflare. Copy your worker's name.</li>
                                                  </ol>
                                              </div>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                          </div>

                      </div>

                          <!-- USERS VIEW -->
                      <div id="view-users" class="hidden space-y-4">
                          <!-- Compact Stats Bar -->
                          <div class="bg-[var(--color-surface)]  rounded-2xl border border-slate-200 dark:border-darkborder p-4 flex flex-wrap items-center gap-4 md:gap-6">
                              <div class="flex items-center gap-2">
                                  <div class="p-1.5 bg-primary/10 text-primary rounded-lg"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg></div>
                                  <div><span class="text-[10px] font-bold text-slate-400 uppercase" data-i18n="stat_total_subscribers">Total</span><span id="stat-total-users" class="ms-1.5 text-sm font-black text-slate-800 dark:text-white">0</span></div>
                              </div>
                              <div class="flex items-center gap-2">
                                  <div class="p-1.5 bg-emerald-500/10 text-emerald-500 rounded-lg"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg></div>
                                  <div><span class="text-[10px] font-bold text-slate-400 uppercase" data-i18n="stat_active_paused">Active/Paused</span><span id="stat-active-users" class="ms-1.5 text-sm font-black text-slate-800 dark:text-white">0 / 0</span></div>
                              </div>
                              <div class="flex items-center gap-2">
                                  <div class="p-1.5 bg-violet-500/10 text-violet-500 rounded-lg"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg></div>
                                  <div><span class="text-[10px] font-bold text-slate-400 uppercase" data-i18n="stat_cumulative_traffic">Traffic</span><span id="stat-total-traffic" class="ms-1.5 text-sm font-black text-slate-800 dark:text-white">0 GB</span></div>
                              </div>
                              <div class="flex items-center gap-2">
                                  <div class="p-1.5 bg-red-500/10 text-red-500 rounded-lg"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"></path></svg></div>
                                  <div><span class="text-[10px] font-bold text-slate-400 uppercase" data-i18n="stat_auto_disabled">Disabled</span><span id="stat-auto-disabled" class="ms-1.5 text-sm font-black text-slate-800 dark:text-white">0</span></div>
                              </div>
                          </div>

                          <!-- Recently Disabled Users Panel -->
                          <div id="disabled-users-panel" class="hidden">
                              <div class="bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950/30 dark:to-orange-950/30 rounded-3xl p-6 shadow-sm border border-red-200 dark:border-red-800/40 relative overflow-hidden">
                                  <div class="flex items-center justify-between mb-4">
                                      <div class="flex items-center gap-3">
                                          <div class="p-2.5 bg-red-100 dark:bg-red-900/40 rounded-xl">
                                              <svg class="w-5 h-5 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"></path></svg>
                                          </div>
                                          <div>
                                              <h3 class="text-sm font-bold text-red-700 dark:text-red-300" data-i18n="disabled_panel_title">Recently Disabled Users</h3>
                                              <p class="text-[11px] text-red-500/70 dark:text-red-400/60" data-i18n="disabled_panel_desc">Users automatically disabled due to quota or expiration limits</p>
                                          </div>
                                      </div>
                                      <span id="disabled-panel-badge" class="px-3 py-1 bg-red-500 text-white text-xs font-bold rounded-full shadow-sm">0</span>
                                  </div>
                                  <div id="disabled-users-list" class="space-y-2.5 max-h-64 overflow-y-auto pr-1">
                                  </div>
                              </div>
                          </div>

                          <div class="bg-[var(--color-surface)]  rounded-3xl p-4 md:p-6 shadow-sm border border-slate-200 dark:border-darkborder relative overflow-hidden">
                              <div class="flex flex-col sm:flex-row items-stretch sm:items-center justify-between mb-4 md:mb-6 gap-3">
                                   <h3 class="text-sm uppercase font-bold text-slate-500 tracking-wider" data-i18n="sub_directory_title">Subscriber Directory</h3>
                                   <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                                       <select id="user-status-filter" onchange="renderUsersTable()" class="bg-[var(--color-bg)] border border-slate-200 dark:border-darkborder px-3 py-2.5 rounded-xl text-xs outline-none font-sans text-slate-600 dark:text-slate-400 focus:border-primary">
                                           <option value="all" data-i18n="filter_all">All Users</option>
                                           <option value="active" data-i18n="filter_active">Active</option>
                                           <option value="paused" data-i18n="filter_paused">Paused</option>
                                           <option value="auto-disabled" data-i18n="filter_auto_disabled">Auto-Disabled</option>
                                       </select>
                                       <input type="text" id="user-search-input" onkeyup="renderUsersTable()" placeholder="🔍 Find by Name or UUID..." data-i18n="user_search_placeholder" class="bg-[var(--color-bg)] border border-slate-200 dark:border-darkborder px-3 py-2.5 rounded-xl text-xs outline-none font-sans text-slate-600 dark:text-slate-400 focus:border-primary">
                                       <button onclick="openAddUserPage()" class="native-press px-4 py-2.5 bg-primary hover:bg-primary/90 text-white rounded-xl text-xs font-bold transition-colors shadow-sm whitespace-nowrap" data-i18n="btn_add_user">+ Add New User</button>
                                   </div>
                               </div>
                              <div class="overflow-x-auto">
                                  <div id="tbl-users" class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
                                  </div>
                              </div>
                          </div>
                       </div>

                       <!-- PAGE: Add User -->
                       <div id="view-add-user" class="hidden h-full flex flex-col">
                           <div class="bg-[var(--color-surface)] rounded-2xl md:rounded-3xl shadow-sm border border-slate-200 dark:border-darkborder overflow-hidden flex flex-col flex-1 min-h-0">
                               <div class="flex items-center gap-3 px-5 py-4 border-b border-slate-200 dark:border-darkborder shrink-0">
                                   <button onclick="closeAddUserPage()" class="native-press p-2 -ms-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                                       <svg class="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>
                                   </button>
                                   <h3 class="text-lg font-bold text-slate-800 dark:text-white" data-i18n="modal_add_title">افزودن کاربر جدید</h3>
                               </div>
                               <div class="overflow-y-auto flex-1 min-h-0 p-5 space-y-4 rem-form">
                                   <!-- Name + UUID -->
                                   <div class="bg-slate-50/50 dark:bg-slate-800/30 p-4 rounded-2xl border border-slate-100 dark:border-slate-700/50">
                                       <h4 class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                                           <span class="w-5 h-5 flex items-center justify-center rounded bg-primary/10 text-primary text-[10px]">1</span>
                                           <span data-i18n="section_basic_info">اطلاعات پایه</span>
                                       </h4>
                                       <div class="space-y-3">
                                           <div>
                                               <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_u_name">نام کاربر</span> <span class="text-red-400">*</span><</label>
                                               <input type="text" id="add-user-name" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm" data-i18n-placeholder="placeholder_user_name" placeholder="e.g. Ali" data-i18n-placeholder="placeholder_user_name">
                                               <p class="text-[10px] text-slate-400 mt-1" data-i18n="desc_user_name">نامی که در لیست کاربران نمایش داده میشه</p>
                                           </div>
                                           <div>
                                               <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_custom_config_name">نام سفارشی کانفیگ</span> <span class="text-[10px] font-normal text-slate-400">(اختیاری)</span></label>
                                               <input type="text" id="add-user-custom-name" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm" data-i18n-placeholder="placeholder_config_name" placeholder="Leave empty to use user name" data-i18n-placeholder="placeholder_config_name">
                                           </div>
                                       </div>
                                   </div>
                                   <!-- Limits -->
                                   <div class="bg-slate-50/50 dark:bg-slate-800/30 p-4 rounded-2xl border border-slate-100 dark:border-slate-700/50">
                                       <h4 class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                                           <span class="w-5 h-5 flex items-center justify-center rounded bg-emerald-500/10 text-emerald-500 text-[10px]">2</span>
                                           <span data-i18n="section_limits">محدودیت‌ها</span>
                                       </h4>
                                       <div class="space-y-3">
                                           <div class="grid grid-cols-2 gap-3">
                                               <div>
                                                   <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_traffic_limit_gb">محدودیت ترافیک (GB)</span> <span class="text-[10px] font-normal text-slate-400">(اختیاری)</span></label>
                                                   <input type="number" id="add-user-total-reqs" placeholder="Unlimited" data-i18n-placeholder="unlimited" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm">
                                               </div>
                                               <div>
                                                   <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_daily_limit_gb">محدودیت روزانه (GB)</span> <span class="text-[10px] font-normal text-slate-400">(اختیاری)</span></label>
                                                   <input type="number" id="add-user-daily-reqs" placeholder="Unlimited" data-i18n-placeholder="unlimited" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm">
                                               </div>
                                           </div>
                                           <div>
                                               <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_expiration_days">تعداد روز اعتبار</span> <span class="text-[10px] font-normal text-slate-400">(اختیاری)</span></label>
                                               <input type="number" id="add-user-days" placeholder="Unlimited" data-i18n-placeholder="unlimited" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm">
                                           </div>
                                           <div>
                                               <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_conn_limit">محدودیت اتصال همزمان</span> <span class="text-[10px] font-normal text-slate-400">(اختیاری)</span></label>
                                               <input type="number" id="add-user-conn-limit" placeholder="Unlimited" data-i18n-placeholder="unlimited" min="1" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm" data-i18n-placeholder="unlimited">
                                               <p class="text-[10px] text-slate-400 mt-1" data-i18n="desc_conn_limit">حداکثر اتصال همزمان از یک IP. خالی = نامحدود.</p>
                                           </div>
                                       </div>
                                   </div>
                                   <!-- Network (Collapsible) -->
                                   <div class="bg-slate-50/50 dark:bg-slate-800/30 rounded-2xl border border-slate-100 dark:border-slate-700/50 overflow-hidden">
                                       <button onclick="toggleAddUserSection('network')" class="w-full flex items-center justify-between p-4 hover:bg-slate-100/50 dark:hover:bg-slate-700/30 transition-colors">
                                           <h4 class="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                                               <span class="w-5 h-5 flex items-center justify-center rounded bg-blue-500/10 text-blue-500 text-[10px]">3</span>
                                               <span data-i18n="section_network">شبکه</span>
                                               <span class="text-[10px] font-normal text-slate-400" data-i18n="section_advanced_tag">(پیشرفته)</span>
                                           </h4>
                                           <svg id="add-network-arrow" class="w-4 h-4 text-slate-400 transform transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                                       </button>
                                       <div id="add-network-content" class="hidden px-4 pb-4 space-y-3">
                                           <div>
                                               <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_clean_ips">آی‌پی تمیز</span> <span class="text-[10px] font-normal text-slate-400">(اختیاری)</span></label>
                                               <div id="add-user-clean-ips-wrap" class="flex flex-wrap gap-2 mt-1 text-slate-500"></div>
                                               <div class="flex gap-2 mt-1 mb-1">
                                                   <input type="text" id="add-user-helper-ip" placeholder="1.2.3.4" class="flex-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary focus:ring-1 outline-none text-xs">
                                                   <input type="text" id="add-user-helper-name" placeholder="Name" data-i18n-placeholder="placeholder_name" class="w-1/3 px-3 py-2 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary focus:ring-1 outline-none text-xs">
                                                   <button type="button" onclick="addHelperIpToTextarea('add-user-helper-ip', 'add-user-helper-name', 'add-user-custom-clean')" class="px-3 py-2 bg-primary text-white rounded-xl font-bold hover:bg-primary-hover transition-colors">+</button>
                                               </div>
                                               <textarea id="add-user-custom-clean" rows="2" placeholder="1.2.3.4#آلمان, 5.6.7.8" class="w-full px-4 py-2 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm"></textarea>
                                           </div>
                                           <div>
                                               <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_proxy_ips">آی‌پی پروکسی</span> <span class="text-[10px] font-normal text-slate-400">(اختیاری)</span></label>
                                               <div id="add-user-proxy-ips-wrap" class="flex flex-wrap gap-2 mt-1 text-slate-500"></div>
                                               <textarea id="add-user-custom-proxy" rows="2" placeholder="proxy1.com:443" class="w-full mt-1 px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm"></textarea>
                                           </div>
                                           <div>
                                               <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_assigned_nodes">نودهای اختصاصی</span> <span class="text-[10px] font-normal text-slate-400">(اختیاری)</span></label>
                                               <div id="add-user-nodes-wrap" class="flex flex-wrap gap-2 mt-1 text-slate-500"></div>
                                               <textarea id="add-user-custom-nodes" rows="2" placeholder="node1.example.com" class="w-full mt-1 px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm"></textarea>
                                               <p class="text-[10px] text-slate-400 mt-1" data-i18n="desc_assigned_nodes">خالی = استفاده از همه نودها</p>
                                           </div>
                                           <div>
                                               <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_user_panel_url">آدرس پنل اصلی</span> <span class="text-[10px] font-normal text-slate-400">(اختیاری)</span></label>
                                               <input type="text" id="add-user-panel-url" placeholder="panel.example.com" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm">
                                           </div>
                                           <div>
                                               <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_nat64">پیشوند NAT64</span> <span class="text-[10px] font-normal text-slate-400">(اختیاری)</span></label>
                                               <input type="text" id="add-user-nat64" placeholder="64:ff9b::/96" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm font-mono">
                                           </div>
                                       </div>
                                   </div>
                                   <!-- Advanced (Collapsible) -->
                                   <div class="bg-slate-50/50 dark:bg-slate-800/30 rounded-2xl border border-slate-100 dark:border-slate-700/50 overflow-hidden">
                                       <button onclick="toggleAddUserSection('advanced')" class="w-full flex items-center justify-between p-4 hover:bg-slate-100/50 dark:hover:bg-slate-700/30 transition-colors">
                                           <h4 class="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                                               <span class="w-5 h-5 flex items-center justify-center rounded bg-amber-500/10 text-amber-500 text-[10px]">4</span>
                                               <span data-i18n="section_advanced">پیشرفته</span>
                                               <span class="text-[10px] font-normal text-slate-400" data-i18n="section_advanced_subtag">(پروتکل و پورت)</span>
                                           </h4>
                                           <svg id="add-advanced-arrow" class="w-4 h-4 text-slate-400 transform transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                                       </button>
                                       <div id="add-advanced-content" class="hidden px-4 pb-4 space-y-3">
                                           <div>
                                               <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_protocol_mode">پروتکل</span> <span class="text-[10px] font-normal text-slate-400">(اختیاری)</span></label>
                                               <div id="add-user-mode-wrap" class="flex gap-3 mt-2">
                                                   <label class="flex items-center gap-2 cursor-pointer group">
                                                       <div class="relative">
                                                           <input type="checkbox" value="alpha" class="add-mode-cb sr-only peer">
                                                           <div class="w-10 h-5 bg-slate-300 dark:bg-slate-600 rounded-full peer peer-checked:bg-indigo-500 transition-colors"></div>
                                                           <div class="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transform peer-checked:translate-x-5 transition-transform"></div>
                                                       </div>
                                                       <span class="text-sm font-medium text-slate-600 dark:text-slate-300 group-hover:text-indigo-500 transition-colors">VLESS</span>
                                                   </label>
                                                   <label class="flex items-center gap-2 cursor-pointer group">
                                                       <div class="relative">
                                                           <input type="checkbox" value="beta" class="add-mode-cb sr-only peer">
                                                           <div class="w-10 h-5 bg-slate-300 dark:bg-slate-600 rounded-full peer peer-checked:bg-violet-500 transition-colors"></div>
                                                           <div class="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transform peer-checked:translate-x-5 transition-transform"></div>
                                                       </div>
                                                       <span class="text-sm font-medium text-slate-600 dark:text-slate-300 group-hover:text-violet-500 transition-colors">Trojan</span>
                                                   </label>
                                               </div>
                                               <p class="text-[10px] text-slate-400 mt-1">خالی = استفاده از تنظیمات پیش‌فرض</p>
                                           </div>
                                           <div>
                                               <label class="block text-xs font-bold text-slate-500 mb-1">پورت‌ها <span class="text-[10px] font-normal text-slate-400">(اختیاری)</span></label>
                                               <div id="add-user-ports-wrap" class="flex flex-wrap gap-2 mt-1"></div>
                                           </div>
                                           <div>
                                               <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_max_configs">حداکثر کانفیگ</span> <span class="text-[10px] font-normal text-slate-400">(اختیاری)</span></label>
                                               <input type="number" id="add-user-max-configs" placeholder="Unlimited" data-i18n-placeholder="unlimited" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm" data-i18n-placeholder="unlimited">
                                           </div>
                                       </div>
                                   </div>
                               </div>
                                   <!-- Segmentation anti-filter (Collapsible) -->
                                   <div class="bg-slate-50/50 dark:bg-slate-800/30 rounded-2xl border border-slate-100 dark:border-slate-700/50 overflow-hidden">
                                       <button onclick="toggleAddUserSection('seg')" class="w-full flex items-center justify-between p-4 hover:bg-slate-100/50 dark:hover:bg-slate-700/30 transition-colors">
                                           <h4 class="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                                               <span class="w-5 h-5 flex items-center justify-center rounded bg-violet-500/10 text-violet-500 text-[10px]">5</span>
                                               <span>تکه‌تکه‌سازی ضدفیلتر</span>
                                               <span class="text-[10px] font-normal text-slate-400">(اختیاری)</span>
                                           </h4>
                                           <svg id="add-seg-arrow" class="w-4 h-4 text-slate-400 transform transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                                       </button>
                                       <div id="add-seg-content" class="hidden px-4 pb-4 space-y-3">
                                           <div>
                                               <label class="block text-xs font-bold text-slate-500 mb-1">حالت تکه‌تکه‌سازی</label>
                                               <select id="add-user-seg-mode" onchange="toggleSegMode('add')" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm">
                                                   <option value="off">خاموش</option>
                                                   <option value="builder">سازنده (بسته‌ها / اندازه‌ها / تاخیرها / سقف تکه)</option>
                                                   <option value="manual">دستی (رشته کلاسیک یا JSON)</option>
                                               </select>
                                           </div>
                                           <div id="add-user-seg-builder" class="hidden space-y-3">
                                               <div class="grid grid-cols-2 gap-3">
                                                   <div>
                                                       <label class="block text-xs font-bold text-slate-500 mb-1">بسته‌ها (packets)</label>
                                                       <input type="text" id="add-user-seg-packets" placeholder="tlshello" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm font-mono" dir="ltr">
                                                   </div>
                                                   <div>
                                                       <label class="block text-xs font-bold text-slate-500 mb-1">سقف تکه (maxSplit)</label>
                                                       <input type="text" id="add-user-seg-maxsplit" placeholder="0" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm font-mono" dir="ltr">
                                                   </div>
                                               </div>
                                               <div>
                                                   <label class="block text-xs font-bold text-slate-500 mb-1">اندازه‌ها (lengths، با کاما)</label>
                                                   <input type="text" id="add-user-seg-lengths" placeholder="5,94,1" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm font-mono" dir="ltr">
                                               </div>
                                               <div>
                                                   <label class="block text-xs font-bold text-slate-500 mb-1">تاخیرها (delays، با کاما)</label>
                                                   <input type="text" id="add-user-seg-delays" placeholder="0" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm font-mono" dir="ltr">
                                               </div>
                                           </div>
                                           <div id="add-user-seg-manual-wrap" class="hidden">
                                               <label class="block text-xs font-bold text-slate-500 mb-1">متن دستی (فقط یکی: رشته کلاسیک یا JSON)</label>
                                               <textarea id="add-user-seg-manual" rows="3" placeholder='200-3000,1-2,tlshello  یا  {"tcp":[...]}' class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm font-mono" dir="ltr"></textarea>
                                           </div>
                                           <div>
                                               <label class="block text-xs font-bold text-slate-500 mb-1">ماسک TLS (اختیاری)</label>
                                               <input type="text" id="add-user-tls-mask" placeholder="TLS_AES_128_GCM_SHA256:TLS_CHACHA20_POLY1305_SHA256" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm font-mono" dir="ltr">
                                               <p class="text-[10px] text-slate-400 mt-1">لیست سایفرها با جداکننده دونقطه. خالی = پیش‌فرض.</p>
                                           </div>
                                       </div>
                                   </div>
                               <div class="px-5 py-4 border-t border-slate-200 dark:border-darkborder bg-[var(--color-surface)] flex justify-between items-center shrink-0">
                                   <button onclick="closeAddUserPage()" class="px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold text-sm" data-i18n="btn_cancel">انصراف</button>
                                   <button onclick="commitAddUser()" class="native-press px-6 py-2.5 rounded-xl bg-primary text-white font-bold text-sm shadow-sm flex items-center gap-2">
                                       <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                                       <span data-i18n="save_btn_user">ذخیره کاربر</span>
                                   </button>
                               </div>
                           </div>
                       </div>

                       <!-- PAGE: Edit User -->
                       <div id="view-edit-user" class="hidden h-full flex flex-col">
                           <div class="bg-[var(--color-surface)]  rounded-2xl md:rounded-3xl shadow-sm border border-slate-200 dark:border-darkborder overflow-hidden flex flex-col flex-1 min-h-0">
                               <div class="flex items-center gap-3 px-5 py-4 border-b border-slate-200 dark:border-darkborder shrink-0">
                                   <button onclick="closeEditUserPage()" class="native-press p-2 -ms-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                                       <svg class="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>
                                   </button>
                                   <h3 class="text-lg font-bold text-slate-800 dark:text-white" data-i18n="edit_sub">ویرایش کاربر</h3>
                                   <input type="hidden" id="edit-user-id">
                               </div>
                               <div class="overflow-y-auto flex-1 min-h-0 p-5 space-y-4 rem-form">
                                  <!-- Name -->
                                  <div class="bg-slate-50/50 dark:bg-slate-800/30 p-4 rounded-2xl border border-slate-100 dark:border-slate-700/50">
                                      <h4 class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                                          <span class="w-5 h-5 flex items-center justify-center rounded bg-primary/10 text-primary text-[10px]">1</span>
                                          <span data-i18n="section_basic_info">اطلاعات پایه</span>
                                      </h4>
                                      <div class="space-y-3">
                                          <div>
                                              <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_name_ph">نام کاربر <span class="text-red-400">*</span></label>
                                              <input type="text" id="edit-user-name" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm">
                                          </div>
                                          <div>
                                              <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_custom_config_name">نام سفارشی کانفیگ</span> <span class="text-[10px] font-normal text-slate-400">(اختیاری)</span></label>
                                              <input type="text" id="edit-user-custom-name" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm">
                                          </div>
                                      </div>
                                  </div>
                                  <!-- Limits -->
                                  <div class="bg-slate-50/50 dark:bg-slate-800/30 p-4 rounded-2xl border border-slate-100 dark:border-slate-700/50">
                                      <h4 class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                                          <span class="w-5 h-5 flex items-center justify-center rounded bg-emerald-500/10 text-emerald-500 text-[10px]">2</span>
                                          <span data-i18n="section_limits">محدودیت‌ها</span>
                                      </h4>
                                      <div class="space-y-3">
                                          <div class="grid grid-cols-2 gap-3">
                                              <div>
                                                  <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_traffic_limit_gb">محدودیت ترافیک (GB)</span> <span class="text-[10px] font-normal text-slate-400">(اختیاری)</span></label>
                                                  <input type="number" id="edit-user-total-reqs" placeholder="Unlimited" data-i18n-placeholder="unlimited" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm">
                                              </div>
                                              <div>
                                                  <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_daily_limit_gb">محدودیت روزانه (GB)</span> <span class="text-[10px] font-normal text-slate-400">(اختیاری)</span></label>
                                                  <input type="number" id="edit-user-daily-reqs" placeholder="Unlimited" data-i18n-placeholder="unlimited" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm">
                                              </div>
                                          </div>
                                          <div>
                                              <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_expiration_days">تعداد روز اعتبار</span> <span class="text-[10px] font-normal text-slate-400">(اختیاری)</span></label>
                                              <input type="number" id="edit-user-days" placeholder="Unlimited" data-i18n-placeholder="unlimited" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm">
                                          </div>
                                          <div>
                                              <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_conn_limit">محدودیت اتصال همزمان</span> <span class="text-[10px] font-normal text-slate-400">(اختیاری)</span></label>
                                              <input type="number" id="edit-user-conn-limit" placeholder="Unlimited" data-i18n-placeholder="unlimited" min="1" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm" data-i18n-placeholder="unlimited">
                                              <p class="text-[10px] text-slate-400 mt-1" data-i18n="desc_conn_limit">حداکثر اتصال همزمان از یک IP. خالی = نامحدود.</p>
                                          </div>
                                      </div>
                                  </div>
                                   <!-- Network (Collapsible) -->
                                   <div class="bg-slate-50/50 dark:bg-slate-800/30 rounded-2xl border border-slate-100 dark:border-slate-700/50 overflow-hidden">
                                       <button onclick="toggleEditUserSection('network')" class="w-full flex items-center justify-between p-4 hover:bg-slate-100/50 dark:hover:bg-slate-700/30 transition-colors">
                                           <h4 class="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                                               <span class="w-5 h-5 flex items-center justify-center rounded bg-blue-500/10 text-blue-500 text-[10px]">3</span>
                                               <span data-i18n="section_network">شبکه</span>
                                               <span class="text-[10px] font-normal text-slate-400" data-i18n="section_advanced_tag">(پیشرفته)</span>
                                           </h4>
                                           <svg id="edit-network-arrow" class="w-4 h-4 text-slate-400 transform transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                                       </button>
                                       <div id="edit-network-content" class="hidden px-4 pb-4 space-y-3">
                                           <div>
                                               <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_clean_ips">آی‌پی تمیز</span> <span class="text-[10px] font-normal text-slate-400">(اختیاری)</span></label>
                                               <div id="edit-user-clean-ips-wrap" class="flex flex-wrap gap-2 mt-1 text-slate-500"></div>
                                               <div class="flex gap-2 mt-1 mb-1">
                                                   <input type="text" id="edit-user-helper-ip" placeholder="1.2.3.4" class="flex-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary focus:ring-1 outline-none text-xs">
                                                   <input type="text" id="edit-user-helper-name" placeholder="Name" data-i18n-placeholder="placeholder_name" class="w-1/3 px-3 py-2 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary focus:ring-1 outline-none text-xs">
                                                   <button type="button" onclick="addHelperIpToTextarea('edit-user-helper-ip', 'edit-user-helper-name', 'edit-user-custom-clean')" class="px-3 py-2 bg-primary text-white rounded-xl font-bold hover:bg-primary-hover transition-colors">+</button>
                                               </div>
                                               <textarea id="edit-user-custom-clean" rows="2" placeholder="1.2.3.4#آلمان, 5.6.7.8" class="w-full px-4 py-2 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm"></textarea>
                                           </div>
                                           <div>
                                               <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_proxy_ips">آی‌پی پروکسی</span> <span class="text-[10px] font-normal text-slate-400">(اختیاری)</span></label>
                                               <div id="edit-user-proxy-ips-wrap" class="flex flex-wrap gap-2 mt-1 text-slate-500"></div>
                                               <textarea id="edit-user-custom-proxy" rows="2" placeholder="proxy1.com:443" class="w-full mt-1 px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm"></textarea>
                                           </div>
                                           <div>
                                               <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_assigned_nodes">نودهای اختصاصی</span> <span class="text-[10px] font-normal text-slate-400">(اختیاری)</span></label>
                                               <div id="edit-user-nodes-wrap" class="flex flex-wrap gap-2 mt-1 text-slate-500"></div>
                                               <textarea id="edit-user-custom-nodes" rows="2" placeholder="node1.example.com" class="w-full mt-1 px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm"></textarea>
                                               <p class="text-[10px] text-slate-400 mt-1" data-i18n="desc_assigned_nodes">خالی = استفاده از همه نودها</p>
                                           </div>
                                           <div>
                                               <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_user_panel_url">آدرس پنل اصلی</span> <span class="text-[10px] font-normal text-slate-400">(اختیاری)</span></label>
                                               <input type="text" id="edit-user-panel-url" placeholder="panel.example.com" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm">
                                           </div>
                                           <div>
                                               <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_nat64">پیشوند NAT64</span> <span class="text-[10px] font-normal text-slate-400">(اختیاری)</span></label>
                                               <input type="text" id="edit-user-nat64" placeholder="64:ff9b::/96" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm font-mono">
                                           </div>
                                       </div>
                                   </div>
                                   <!-- Advanced (Collapsible) -->
                                   <div class="bg-slate-50/50 dark:bg-slate-800/30 rounded-2xl border border-slate-100 dark:border-slate-700/50 overflow-hidden">
                                       <button onclick="toggleEditUserSection('advanced')" class="w-full flex items-center justify-between p-4 hover:bg-slate-100/50 dark:hover:bg-slate-700/30 transition-colors">
                                           <h4 class="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                                               <span class="w-5 h-5 flex items-center justify-center rounded bg-amber-500/10 text-amber-500 text-[10px]">4</span>
                                               <span data-i18n="section_advanced">پیشرفته</span>
                                               <span class="text-[10px] font-normal text-slate-400" data-i18n="section_advanced_subtag">(پروتکل و پورت)</span>
                                           </h4>
                                           <svg id="edit-advanced-arrow" class="w-4 h-4 text-slate-400 transform transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                                       </button>
                                       <div id="edit-advanced-content" class="hidden px-4 pb-4 space-y-3">
                                           <div>
                                               <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_protocol_mode">پروتکل</span> <span class="text-[10px] font-normal text-slate-400">(اختیاری)</span></label>
                                               <div id="edit-user-mode-wrap" class="flex gap-3 mt-2">
                                                   <label class="flex items-center gap-2 cursor-pointer group">
                                                       <div class="relative">
                                                           <input type="checkbox" value="alpha" class="edit-mode-cb sr-only peer">
                                                           <div class="w-10 h-5 bg-slate-300 dark:bg-slate-600 rounded-full peer peer-checked:bg-indigo-500 transition-colors"></div>
                                                           <div class="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transform peer-checked:translate-x-5 transition-transform"></div>
                                                       </div>
                                                       <span class="text-sm font-medium text-slate-600 dark:text-slate-300 group-hover:text-indigo-500 transition-colors">VLESS</span>
                                                   </label>
                                                   <label class="flex items-center gap-2 cursor-pointer group">
                                                       <div class="relative">
                                                           <input type="checkbox" value="beta" class="edit-mode-cb sr-only peer">
                                                           <div class="w-10 h-5 bg-slate-300 dark:bg-slate-600 rounded-full peer peer-checked:bg-violet-500 transition-colors"></div>
                                                           <div class="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transform peer-checked:translate-x-5 transition-transform"></div>
                                                       </div>
                                                       <span class="text-sm font-medium text-slate-600 dark:text-slate-300 group-hover:text-violet-500 transition-colors">Trojan</span>
                                                   </label>
                                               </div>
                                               <p class="text-[10px] text-slate-400 mt-1">خالی = استفاده از تنظیمات پیش‌فرض</p>
                                           </div>
                                           <div>
                                               <label class="block text-xs font-bold text-slate-500 mb-1">پورت‌ها <span class="text-[10px] font-normal text-slate-400">(اختیاری)</span></label>
                                               <div id="edit-user-ports-wrap" class="flex flex-wrap gap-2 mt-1"></div>
                                           </div>
                                           <div>
                                               <label class="block text-xs font-bold text-slate-500 mb-1" data-i18n="lbl_max_configs">حداکثر کانفیگ</span> <span class="text-[10px] font-normal text-slate-400">(اختیاری)</span></label>
                                               <input type="number" id="edit-user-max-configs" placeholder="Unlimited" data-i18n-placeholder="unlimited" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm" data-i18n-placeholder="unlimited">
                                           </div>
                                       </div>
                                   </div>
                               </div>
                                   <!-- Segmentation anti-filter (Collapsible) -->
                                   <div class="bg-slate-50/50 dark:bg-slate-800/30 rounded-2xl border border-slate-100 dark:border-slate-700/50 overflow-hidden">
                                       <button onclick="toggleEditUserSection('seg')" class="w-full flex items-center justify-between p-4 hover:bg-slate-100/50 dark:hover:bg-slate-700/30 transition-colors">
                                           <h4 class="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                                               <span class="w-5 h-5 flex items-center justify-center rounded bg-violet-500/10 text-violet-500 text-[10px]">5</span>
                                               <span>تکه‌تکه‌سازی ضدفیلتر</span>
                                               <span class="text-[10px] font-normal text-slate-400">(اختیاری)</span>
                                           </h4>
                                           <svg id="edit-seg-arrow" class="w-4 h-4 text-slate-400 transform transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                                       </button>
                                       <div id="edit-seg-content" class="hidden px-4 pb-4 space-y-3">
                                           <div>
                                               <label class="block text-xs font-bold text-slate-500 mb-1">حالت تکه‌تکه‌سازی</label>
                                               <select id="edit-user-seg-mode" onchange="toggleSegMode('edit')" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm">
                                                   <option value="off">خاموش</option>
                                                   <option value="builder">سازنده (بسته‌ها / اندازه‌ها / تاخیرها / سقف تکه)</option>
                                                   <option value="manual">دستی (رشته کلاسیک یا JSON)</option>
                                               </select>
                                           </div>
                                           <div id="edit-user-seg-builder" class="hidden space-y-3">
                                               <div class="grid grid-cols-2 gap-3">
                                                   <div>
                                                       <label class="block text-xs font-bold text-slate-500 mb-1">بسته‌ها (packets)</label>
                                                       <input type="text" id="edit-user-seg-packets" placeholder="tlshello" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm font-mono" dir="ltr">
                                                   </div>
                                                   <div>
                                                       <label class="block text-xs font-bold text-slate-500 mb-1">سقف تکه (maxSplit)</label>
                                                       <input type="text" id="edit-user-seg-maxsplit" placeholder="0" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm font-mono" dir="ltr">
                                                   </div>
                                               </div>
                                               <div>
                                                   <label class="block text-xs font-bold text-slate-500 mb-1">اندازه‌ها (lengths، با کاما)</label>
                                                   <input type="text" id="edit-user-seg-lengths" placeholder="5,94,1" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm font-mono" dir="ltr">
                                               </div>
                                               <div>
                                                   <label class="block text-xs font-bold text-slate-500 mb-1">تاخیرها (delays، با کاما)</label>
                                                   <input type="text" id="edit-user-seg-delays" placeholder="0" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm font-mono" dir="ltr">
                                               </div>
                                           </div>
                                           <div id="edit-user-seg-manual-wrap" class="hidden">
                                               <label class="block text-xs font-bold text-slate-500 mb-1">متن دستی (فقط یکی: رشته کلاسیک یا JSON)</label>
                                               <textarea id="edit-user-seg-manual" rows="3" placeholder='200-3000,1-2,tlshello  یا  {"tcp":[...]}' class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm font-mono" dir="ltr"></textarea>
                                           </div>
                                           <div>
                                               <label class="block text-xs font-bold text-slate-500 mb-1">ماسک TLS (اختیاری)</label>
                                               <input type="text" id="edit-user-tls-mask" placeholder="TLS_AES_128_GCM_SHA256:TLS_CHACHA20_POLY1305_SHA256" class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-darkborder bg-slate-50 dark:bg-slate-800 focus:border-primary outline-none text-sm font-mono" dir="ltr">
                                               <p class="text-[10px] text-slate-400 mt-1">لیست سایفرها با جداکننده دونقطه. خالی = پیش‌فرض.</p>
                                           </div>
                                       </div>
                                   </div>
                               <div class="px-5 py-4 border-t border-slate-200 dark:border-darkborder bg-[var(--color-surface)] flex justify-between items-center shrink-0">
                                   <button onclick="closeEditUserPage()" class="px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold text-sm" data-i18n="btn_cancel">انصراف</button>
                                   <button onclick="commitEditUser()" class="native-press px-6 py-2.5 rounded-xl bg-primary text-white font-bold text-sm shadow-sm flex items-center gap-2">
                                       <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                                       <span data-i18n="btn_save_changes">ذخیره تغییرات</span>
                                   </button>
                               </div>
                           </div>
                       </div>

                      <!-- LOGS VIEW -->
                      <div id="view-logs" class="hidden space-y-6">
                          <div class="bg-[var(--color-surface)]/70 /70 backdrop-blur-xl rounded-3xl p-6 shadow-lg border border-white/20 dark:border-white/10 relative overflow-hidden">
                              <div class="flex items-center justify-between mb-6">
                                  <h3 class="text-sm uppercase font-bold text-slate-500 tracking-wider" data-i18n="tab_logs">System Activity Logs</h3>
                                  <button onclick="loadLogs()" class="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg text-xs font-bold transition-colors">
                                      🔄 Refresh
                                  </button>
                              </div>
                              <div class="space-y-3" id="logs-container">
                                  <p class="text-sm text-slate-400 text-center py-8" data-i18n="loading_logs">Loading activity logs...</p>
                              </div>
                          </div>
                      </div>

                      <!-- HELP & FAQ VIEW -->
                      <div id="view-help" class="hidden space-y-6">
                          <div class="bg-[var(--color-surface)]/70 backdrop-blur-xl rounded-3xl p-6 shadow-lg border border-slate-200 dark:border-darkborder/50 relative overflow-hidden">
                              <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                                  <div>
                                      <h3 class="text-lg font-black text-slate-800 dark:text-white" data-i18n="help_title">Help & Common Questions</h3>
                                      <p class="text-xs text-slate-500 dark:text-slate-400 mt-1" data-i18n="help_desc">Learn about fields, features, and troubleshooting on your REM.</p>
                                  </div>
                                  <!-- Search bar -->
                                  <div class="relative w-full md:w-72">
                                      <input type="text" id="faq-search" oninput="filterFAQs()" placeholder="Search FAQ / جستجو در راهنما..." class="w-full px-4 py-2.5 text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-darkborder rounded-xl text-slate-700 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary">
                                  </div>
                              </div>

                              <div class="space-y-4" id="faq-list">
                                  <!-- Item 1 -->
                                  <div class="faq-item bg-slate-50/50 dark:bg-slate-900/30 rounded-2xl border border-slate-100 dark:border-darkborder/50 p-4 transition-all duration-200">
                                      <button onclick="toggleFAQ(this)" class="w-full flex items-center justify-between text-start focus:outline-none font-bold text-slate-800 dark:text-white hover:text-primary transition-colors">
                                          <span class="flex items-center gap-2">
                                              <span class="text-primary text-sm">❓</span>
                                              <span class="text-sm md:text-base">What is REM? / دروازه REM چیست؟</span>
                                          </span>
                                          <svg class="w-5 h-5 transform transition-transform duration-200 shrink-0 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                                      </button>
                                      <div class="faq-content hidden mt-3 space-y-3 text-xs md:text-sm leading-relaxed">
                                          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/30" dir="ltr">
                                              <div class="flex items-center gap-1.5 mb-2"><span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-blue-500 text-white">EN</span><span class="text-[10px] text-blue-600 dark:text-blue-400 font-semibold">English</span></div>
                                              <p class="text-slate-700 dark:text-blue-200/80 text-left" dir="ltr">REM is an advanced, high-performance, single-file subscription and proxy manager built directly for Cloudflare Workers. It acts as a gateway to securely distribute configurations (Clash, Sing-box, Trojan, VMess) to clients while concealing the main panel's backend server behind Cloudflare's global edge network.</p>
                                          </div>
                                          <div class="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/30">
                                              <div class="flex items-center gap-1.5 mb-2"><span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-emerald-500 text-white">FA</span><span class="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">فارسی</span></div>
                                              <p class="text-slate-700 dark:text-emerald-200/80">دروازه REM یک سیستم مدیریت اشتراک و پروکسی پیشرفته و تک‌فایلی است که برای کلودفلر ورکرز توسعه یافته است. این سیستم به عنوان یک دروازه عمل می‌کند تا کانفیگ‌ها (Clash, Sing-box, Trojan, VMess) را به صورت امن توزیع کند و سرور اصلی شما را پشت شبکه جهانی کلودفلر پREM کند.</p>
                                          </div>
                                      </div>
                                  </div>

                                  <!-- Item 2 -->
                                  <div class="faq-item bg-slate-50/50 dark:bg-slate-900/30 rounded-2xl border border-slate-100 dark:border-darkborder/50 p-4 transition-all duration-200">
                                      <button onclick="toggleFAQ(this)" class="w-full flex items-center justify-between text-start focus:outline-none font-bold text-slate-800 dark:text-white hover:text-primary transition-colors">
                                          <span class="flex items-center gap-2">
                                              <span class="text-primary text-sm">❓</span>
                                              <span class="text-sm md:text-base">How does "Auto-Update" work? / قابلیت «آپدیت خودکار» چطور کار می‌کند؟</span>
                                          </span>
                                          <svg class="w-5 h-5 transform transition-transform duration-200 shrink-0 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                                      </button>
                                      <div class="faq-content hidden mt-3 space-y-3 text-xs md:text-sm leading-relaxed">
                                          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/30" dir="ltr">
                                              <div class="flex items-center gap-1.5 mb-2"><span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-blue-500 text-white">EN</span><span class="text-[10px] text-blue-600 dark:text-blue-400 font-semibold">English</span></div>
                                              <p class="text-slate-700 dark:text-blue-200/80 text-left" dir="ltr">When Auto-Update is enabled in System settings, a Cron Trigger runs on the background periodically checking the GitHub repository for updates. If a newer version is released, the worker automatically pulls the fresh code, applies the selected format (Normal or Obfuscated), deploys itself directly, and triggers updates across all linked panels/nodes.</p>
                                          </div>
                                          <div class="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/30">
                                              <div class="flex items-center gap-1.5 mb-2"><span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-emerald-500 text-white">FA</span><span class="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">فارسی</span></div>
                                              <p class="text-slate-700 dark:text-emerald-200/80">وقتی آپدیت خودکار در تنظیمات فعال باشد، یک کرون جاب به صورت دوره‌ای در پس‌زمینه نسخه مخزن گیت‌هاب را بررسی می‌کند. در صورت وجود نسخه جدیدتر، ورکر به صورت خودکار کد جدید را دریافت کرده، قالب انتخابی (معمولی یا مبهم‌سازی‌شده) را اعمال می‌کند، خود را مستقیماً دپلوی کرده و تمام نودها/پنل‌های متصل را همگام‌سازی می‌کند.</p>
                                          </div>
                                      </div>
                                  </div>

                                  <!-- Item 3 -->
                                  <div class="faq-item bg-slate-50/50 dark:bg-slate-900/30 rounded-2xl border border-slate-100 dark:border-darkborder/50 p-4 transition-all duration-200">
                                      <button onclick="toggleFAQ(this)" class="w-full flex items-center justify-between text-start focus:outline-none font-bold text-slate-800 dark:text-white hover:text-primary transition-colors">
                                          <span class="flex items-center gap-2">
                                              <span class="text-primary text-sm">❓</span>
                                              <span class="text-sm md:text-base">What is the difference between Normal and Obfuscated formats? / تفاوت فرمت معمولی و مبهم‌سازی چیست؟</span>
                                          </span>
                                          <svg class="w-5 h-5 transform transition-transform duration-200 shrink-0 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                                      </button>
                                      <div class="faq-content hidden mt-3 space-y-3 text-xs md:text-sm leading-relaxed">
                                          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/30" dir="ltr">
                                              <div class="flex items-center gap-1.5 mb-2"><span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-blue-500 text-white">EN</span><span class="text-[10px] text-blue-600 dark:text-blue-400 font-semibold">English</span></div>
                                              <p class="text-slate-700 dark:text-blue-200/80 text-left" dir="ltr"><strong>Normal:</strong> Deploys raw JS code. Easily readable, but prone to traffic analysis/firewall scanning.<br><strong>Obfuscated:</strong> Uses XOR byte-shifting to obscure the source code. The Cloudflare Edge compiles it at runtime using high-speed dynamic decoders, preventing third-party scanning.</p>
                                          </div>
                                          <div class="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/30">
                                              <div class="flex items-center gap-1.5 mb-2"><span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-emerald-500 text-white">FA</span><span class="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">فارسی</span></div>
                                              <p class="text-slate-700 dark:text-emerald-200/80"><strong>معمولی:</strong> کد خام جاوااسکریپت دپلوی می‌شود. خوانایی آسانی دارد اما در معرض آنالیز ترافیک فایروال‌ها است.<br><strong>مبهم‌سازی‌شده:</strong> از شیفت بایت XOR برای پREM‌سازی کد استفاده می‌کند. کلودفلر در زمان اجرا آن را به سرعت رمزگشایی می‌کند.</p>
                                          </div>
                                      </div>
                                  </div>

                                  <!-- Item 4 -->
                                  <div class="faq-item bg-slate-50/50 dark:bg-slate-900/30 rounded-2xl border border-slate-100 dark:border-darkborder/50 p-4 transition-all duration-200">
                                      <button onclick="toggleFAQ(this)" class="w-full flex items-center justify-between text-start focus:outline-none font-bold text-slate-800 dark:text-white hover:text-primary transition-colors">
                                          <span class="flex items-center gap-2">
                                              <span class="text-primary text-sm">❓</span>
                                              <span class="text-sm md:text-base">What are "Clients" & "Subscription Fake Entries"? / کاربران و ورودی‌های اطلاعاتی اشتراک چیست؟</span>
                                          </span>
                                          <svg class="w-5 h-5 transform transition-transform duration-200 shrink-0 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                                      </button>
                                      <div class="faq-content hidden mt-3 space-y-3 text-xs md:text-sm leading-relaxed">
                                          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/30" dir="ltr">
                                              <div class="flex items-center gap-1.5 mb-2"><span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-blue-500 text-white">EN</span><span class="text-[10px] text-blue-600 dark:text-blue-400 font-semibold">English</span></div>
                                              <p class="text-slate-700 dark:text-blue-200/80 text-left" dir="ltr">The <strong>Clients</strong> tab lets you provision individual subscriber tokens with specific limits (Quota, Expiry, IP connection count limits). <strong>Subscription Fake Entries</strong> customize what gets shown in the subscription profile UI inside the client app, such as remaining traffic or days left using placeholder patterns like <code>{usage}</code> and <code>{expiry}</code>.</p>
                                          </div>
                                          <div class="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/30">
                                              <div class="flex items-center gap-1.5 mb-2"><span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-emerald-500 text-white">FA</span><span class="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">فارسی</span></div>
                                              <p class="text-slate-700 dark:text-emerald-200/80">تب <strong>کاربران</strong> به شما اجازه می‌دهد اشتراک‌های یکتا با محدودیت‌های ترافیک، تاریخ انقضا و تعداد اتصالات همزمان بسازید. <strong>ورودی‌های اطلاعاتی اشتراک</strong> مشخص می‌کند چه پیام‌هایی با کدهای پویایی مانند <code>{usage}</code> و <code>{expiry}</code> درون نرم‌افزار کاربر نمایش داده شوند.</p>
                                          </div>
                                      </div>
                                  </div>

                                  <!-- Item 5 -->
                                  <div class="faq-item bg-slate-50/50 dark:bg-slate-900/30 rounded-2xl border border-slate-100 dark:border-darkborder/50 p-4 transition-all duration-200">
                                      <button onclick="toggleFAQ(this)" class="w-full flex items-center justify-between text-start focus:outline-none font-bold text-slate-800 dark:text-white hover:text-primary transition-colors">
                                          <span class="flex items-center gap-2">
                                              <span class="text-primary text-sm">❓</span>
                                              <span class="text-sm md:text-base">What are "Other Nodes" / linked panels? / «سایر نودها» (پنل‌های متصل) چیست؟</span>
                                          </span>
                                          <svg class="w-5 h-5 transform transition-transform duration-200 shrink-0 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                                      </button>
                                      <div class="faq-content hidden mt-3 space-y-3 text-xs md:text-sm leading-relaxed">
                                          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/30" dir="ltr">
                                              <div class="flex items-center gap-1.5 mb-2"><span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-blue-500 text-white">EN</span><span class="text-[10px] text-blue-600 dark:text-blue-400 font-semibold">English</span></div>
                                              <p class="text-slate-700 dark:text-blue-200/80 text-left" dir="ltr">"Other Nodes" represents external linked panels. By generating a Panel API Key and registering the child node's URL, the main panel automatically synchronizes, updates, and deploys the identical worker code to all linked nodes whenever an update is triggered on the main panel.</p>
                                          </div>
                                          <div class="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/30">
                                              <div class="flex items-center gap-1.5 mb-2"><span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-emerald-500 text-white">FA</span><span class="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">فارسی</span></div>
                                              <p class="text-slate-700 dark:text-emerald-200/80">«سایر نودها» پنل‌های فرعی متصل هستند. با ساخت یک کلید دسترسی پنل (API Key) و ثبت آدرس نود فرعی، پنل اصلی با هر بروزرسانی به صورت خودکار نسخه جدید را برای تمام نودهای متصل ارسال و دپلوی می‌کند.</p>
                                          </div>
                                      </div>
                                  </div>

                                  <!-- Item 6 -->
                                  <div class="faq-item bg-slate-50/50 dark:bg-slate-900/30 rounded-2xl border border-slate-100 dark:border-darkborder/50 p-4 transition-all duration-200">
                                      <button onclick="toggleFAQ(this)" class="w-full flex items-center justify-between text-start focus:outline-none font-bold text-slate-800 dark:text-white hover:text-primary transition-colors">
                                          <span class="flex items-center gap-2">
                                              <span class="text-primary text-sm">❓</span>
                                              <span class="text-sm md:text-base">Explain critical fields like Clean IPs and Proxy IPs / توضیح فیلدهای آی‌پی تمیز و پروکسی آی‌پی</span>
                                          </span>
                                          <svg class="w-5 h-5 transform transition-transform duration-200 shrink-0 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                                      </button>
                                      <div class="faq-content hidden mt-3 space-y-3 text-xs md:text-sm leading-relaxed">
                                          <div class="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/30" dir="ltr">
                                              <div class="flex items-center gap-1.5 mb-2"><span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-blue-500 text-white">EN</span><span class="text-[10px] text-blue-600 dark:text-blue-400 font-semibold">English</span></div>
                                              <p class="text-slate-700 dark:text-blue-200/80 text-left" dir="ltr"><strong>Clean IPs:</strong> Clean non-filtered Cloudflare IPs. The gateway generates unique config sets multiplied for each clean IP added here, giving users redundancy.<br><strong>Proxy IPs:</strong> Behind-the-scene IPv4/IPv6 transit nodes to fetch data from blocking target sites.</p>
                                          </div>
                                          <div class="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/30">
                                              <div class="flex items-center gap-1.5 mb-2"><span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-emerald-500 text-white">FA</span><span class="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">فارسی</span></div>
                                              <p class="text-slate-700 dark:text-emerald-200/80"><strong>آی‌پی‌های تمیز:</strong> آی‌پی‌های بدون فیلتر کلودفلر. این سیستم برای تک‌تک آی‌پی‌های ثبت شده در این بخش خروجی‌های مجزا می‌سازد تا اتصالی پایدار ارائه شود.<br><strong>آی‌پی‌های پروکسی:</strong> آی‌پی‌های ترانزیت پشت‌صحنه برای برقراری ارتباط با سایت‌های هدف فیلترشده.</p>
                                          </div>
                                      </div>
                                  </div>
                              </div>
                          </div>
                      </div>
                  </div>
              </div>

              <!-- Save Bar (Docked to bottom of main content) -->
              <div class="shrink-0 bg-[var(--color-surface)]  border-t border-slate-200 dark:border-darkborder p-4 flex justify-between md:justify-end items-center z-20 mobile-save-bar">
                  <span id="save-status" class="text-sm font-bold text-slate-500 md:me-4"></span>
                  <button onclick="doSave()" class="native-press px-8 py-3 bg-primary text-white font-bold rounded-xl shadow-lg hover:opacity-90 transition-opacity" data-i18n="save_btn">Save Config</button>
              </div>
          </main>

          <!-- BOTTOM NAV (Mobile) -->
          <nav class="md:hidden w-full mobile-bottom-nav flex justify-around items-center z-30 shrink-0" style="height:calc(4rem + env(safe-area-inset-bottom, 0px));padding-bottom:env(safe-area-inset-bottom, 0px);">
              <button onclick="switchTab('overview')" id="mob-tab-overview" class="mobile-tab-item mobile-nav-item active flex flex-col items-center justify-center w-full h-full text-slate-400">
                  <svg class="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
                  <span class="text-[10px] font-bold" data-i18n="tab_overview">Dashboard</span>
              </button>
              <button onclick="switchTab('info')" id="mob-tab-info" class="mobile-tab-item mobile-nav-item flex flex-col items-center justify-center w-full h-full text-slate-400">
                  <svg class="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"></path></svg>
                  <span class="text-[10px] font-bold" data-i18n="tab_info">Endpoints</span>
              </button>
              <button onclick="switchTab('network')" id="mob-tab-network" class="mobile-tab-item mobile-nav-item flex flex-col items-center justify-center w-full h-full text-slate-400">
                  <svg class="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
                  <span class="text-[10px] font-bold" data-i18n="tab_status">Metrics</span>
              </button>
              <button onclick="switchTab('settings')" id="mob-tab-settings" class="mobile-tab-item mobile-nav-item flex flex-col items-center justify-center w-full h-full text-slate-400">
                  <svg class="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                  <span class="text-[10px] font-bold" data-i18n="tab_settings">System</span>
              </button>
              <button onclick="switchTab('advanced')" id="mob-tab-advanced" class="mobile-tab-item mobile-nav-item flex flex-col items-center justify-center w-full h-full text-slate-400">
                  <svg class="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                  <span class="text-[10px] font-bold" data-i18n="tab_adv">Advanced</span>
              </button>
              <button onclick="switchTab('logs')" id="mob-tab-logs" class="mobile-tab-item mobile-nav-item flex flex-col items-center justify-center w-full h-full text-slate-400">
                  <svg class="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                  <span class="text-[10px] font-bold" data-i18n="tab_logs">Logs</span>
              </button>
              <button onclick="switchTab('users')" id="mob-tab-users" class="mobile-tab-item mobile-nav-item flex flex-col items-center justify-center w-full h-full text-slate-400">
                  <svg class="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                  <span class="text-[10px] font-bold" data-i18n="tab_users">Clients</span>
              </button>
              <button onclick="switchTab('help')" id="mob-tab-help" class="mobile-tab-item mobile-nav-item flex flex-col items-center justify-center w-full h-full text-slate-400">
                  <svg class="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
                  <span class="text-[10px] font-bold" data-i18n="tab_help">Help</span>
              </button>
          </nav>
      </div>

      <!-- Toast Notification -->
      <div id="copy-toast" class="fixed top-20 md:top-10 left-1/2 -translate-x-1/2 bg-slate-800 dark:bg-[var(--color-surface)] text-white dark:text-slate-900 px-6 py-3 rounded-full shadow-2xl font-bold text-sm z-50 transition-all transform -translate-y-20 opacity-0 pointer-events-none">
          <span data-i18n="copied">Copied!</span>
      </div>
      <div id="toast" class="fixed bottom-10 left-1/2 -translate-x-1/2 px-5 py-3 text-white rounded-xl text-sm font-bold shadow-xl transition-opacity duration-300 pointer-events-none z-50 opacity-0"></div>

      <!-- Confirm Modal -->
      <div id="confirm-modal" class="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] hidden items-center justify-center p-4">
          <div class="bg-[var(--color-surface)] rounded-3xl p-8 max-w-sm w-full shadow-2xl border border-slate-200 dark:border-darkborder relative">
              <div class="flex flex-col items-center text-center">
                  <div class="w-16 h-16 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center mb-4">
                      <svg class="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"></path></svg>
                  </div>
                  <h3 id="confirm-modal-title" class="text-lg font-bold text-slate-800 dark:text-white mb-2"></h3>
                  <p id="confirm-modal-msg" class="text-sm text-slate-500 dark:text-slate-400 mb-6"></p>
                  <div class="flex gap-3 w-full">
                      <button onclick="confirmModalResolve(false)" class="flex-1 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold text-sm hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer">انصراف</button>
                      <button onclick="confirmModalResolve(true)" class="flex-1 px-4 py-2.5 rounded-xl bg-red-500 text-white font-bold text-sm hover:bg-red-600 transition-colors cursor-pointer">تایید</button>
                  </div>
              </div>
          </div>
      </div>

      <!-- QR Code Modal (Enhanced) -->
      <div id="qr-modal" class="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] hidden items-center justify-center p-4">
          <div class="bg-[var(--color-surface)]  rounded-3xl p-8 max-w-sm w-full shadow-2xl border border-slate-200 dark:border-darkborder relative">
              <button onclick="closeQRModal()" class="absolute top-4 end-4 text-slate-400 hover:text-slate-800 dark:hover:text-white">
                  <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
              <div class="text-center mb-6">
                  <h3 id="qr-modal-title" class="text-xl font-bold text-slate-800 dark:text-white" data-i18n="qr_title">Scan to Connect</h3>
                  <p class="text-xs text-slate-500 mt-1" data-i18n="qr_subtitle">Scan with your V-Core or T-Core client</p>
              </div>
              <div class="bg-[var(--color-surface)] p-4 rounded-2xl shadow-inner border border-slate-100 mb-4">
                  <img id="qr-modal-img" src="" alt="QR Code" class="w-full aspect-square object-contain">
              </div>
              <div class="bg-slate-50 dark:bg-slate-800 p-3 rounded-xl break-all text-xs font-mono text-slate-600 dark:text-slate-400 max-h-24 overflow-auto border border-slate-200 dark:border-darkborder" id="qr-modal-link"></div>
          </div>
      </div>

      <!-- Modal: Version Update Highlights -->
      <div id="modal-version-update" class="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[101] hidden items-center justify-center p-4">
          <div class="bg-[var(--color-surface)]  rounded-3xl p-8 max-w-lg w-full shadow-2xl border border-slate-200 dark:border-darkborder relative overflow-hidden transform transition-all duration-300">
              <div class="absolute top-0 right-0 left-0 h-2 bg-gradient-to-r from-indigo-500 via-primary to-emerald-500"></div>
              <div class="flex items-center justify-between mb-6">
                  <div class="flex items-center gap-2.5">
                      <div class="bg-primary/10 text-primary p-2.5 rounded-2xl">
                          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                          </svg>
                      </div>
                      <div>
                          <h3 class="text-lg font-black text-slate-800 dark:text-white" data-i18n="v_pop_title">Version Update</h3>
                          <span id="modal-version-badge" class="text-[10px] font-bold px-2 py-0.5 bg-indigo-500 text-white rounded-full tracking-wide"></span>
                      </div>
                  </div>
                  <button onclick="closeVersionModal()" class="text-slate-400 hover:text-slate-700 dark:hover:text-white bg-slate-50 dark:bg-slate-800 p-2 rounded-xl border border-slate-100 dark:border-darkborder transition-colors">
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                      </svg>
                  </button>
              </div>

              <div class="space-y-4">
                  <div class="p-4 bg-slate-50 dark:bg-slate-800/30 rounded-2xl border border-slate-100 dark:border-darkborder/50">
                      <p class="text-xs font-bold text-slate-400 uppercase tracking-widest" data-i18n="v_pop_whatsnew">What's New in This Version</p>
                      <h4 id="modal-version-headline" class="text-sm font-black text-slate-700 dark:text-white mt-1"></h4>
                  </div>

                  <div id="modal-changelog-container" class="space-y-4 max-h-[50vh] overflow-y-auto pe-2 text-start">
                  </div>
              </div>

              <div class="mt-6 pt-5 border-t border-slate-100 dark:border-darkborder/50 flex justify-end">
                  <button onclick="closeVersionModal()" class="px-5 py-2.5 bg-primary hover:bg-primary/95 text-white rounded-xl text-xs font-bold shadow-md transition-all transform hover:scale-105 active:scale-95" data-i18n="v_pop_btn">Got it!</button>
              </div>
          </div>
      </div>

      <script>
          function parseImportBindings(importStr) {
              const cleanStr = importStr.replace(/\\/\\/.*$/gm, '').replace(/\\/\\*[\\s\\S]*?\\*\\//g, '').trim();
              const content = cleanStr
                  .replace(/^import\\s+/, '')
                  .replace(/\\s+from\\s+["'].*?["'];?$/, '')
                  .trim();

              const bindings = [];

              if (content.startsWith('*')) {
                  const match = content.match(/\\*\\s+as\\s+(\\w+)/);
                  if (match) bindings.push({ name: match[1], isNamespace: true });
                  return bindings;
              }

              const braceStart = content.indexOf('{');
              if (braceStart !== -1) {
                  const defaultPart = content.slice(0, braceStart).replace(/,/, '').trim();
                  if (defaultPart) {
                      bindings.push({ name: defaultPart, isDefault: true });
                  }
                  const bracePart = content.slice(braceStart + 1, content.lastIndexOf('}')).trim();
                  const namedImports = bracePart.split(',').map(s => s.trim()).filter(Boolean);
                  namedImports.forEach(item => {
                      if (item.includes(' as ')) {
                          const parts = item.split(/\\s+as\\s+/);
                           bindings.push({ name: parts[1], original: parts[0] });
                      } else {
                          bindings.push({ name: item });
                      }
                  });
              } else {
                  bindings.push({ name: content, isDefault: true });
              }

              return bindings;
          }

          function obfuscateCode(srcText) {
              const importRegex = /import\\s+[\\s\\S]*?from\\s+["'].*?["'];?/g;
              const imports = [];
              let match;

              while ((match = importRegex.exec(srcText)) !== null) {
                  imports.push(match[0]);
              }

              let cleanCode = srcText.replace(importRegex, '');

              const bindings = [];
              imports.forEach(imp => {
                  const parsed = parseImportBindings(imp);
                  bindings.push(...parsed);
              });

              const uniqueBindings = [];
              const seenNames = new Set();
              bindings.forEach(b => {
                  if (!seenNames.has(b.name)) {
                      seenNames.add(b.name);
                      uniqueBindings.push(b);
                  }
              });

              cleanCode = cleanCode.replace(/export\\s+default\\s+/g, 'const _0xNahanModule = ');
              cleanCode += '\\nreturn _0xNahanModule;';

              const randKey = Math.floor(Math.random() * 80) + 64;

              const encoder = new TextEncoder();
              const bytes = encoder.encode(cleanCode);

              let hexOutput = '';
              for (let i = 0; i < bytes.length; i++) {
                  const xorByte = bytes[i] ^ randKey;
                  hexOutput += xorByte.toString(16).padStart(2, '0');
               }

              const rawImportsStr = imports.join('\\n');
              const bindingNames = uniqueBindings.map(b => b.name);

              const finalLoaderCode = rawImportsStr + '\\n\\n' +
                  '// REM - Obfuscated Loader Context (v2.5.4.2 Optimized)\\n' +
                  'const _0xNahanPayload = "' + hexOutput + '";\\n' +
                  'const _0xNahanKey = ' + randKey + ';\\n\\n' +
                  'const _0xNahanBytes = new Uint8Array((_0xNahanPayload.match(/.{1,2}/g) || []).map(x => parseInt(x, 16) ^ _0xNahanKey));\\n' +
                  'const _0xNahanCode = new TextDecoder().decode(_0xNahanBytes);\\n' +
                  'const _0xNahanRuntime = new Function(' + bindingNames.map(name => '"' + name + '"').join(', ') + ', _0xNahanCode)(' + bindingNames.join(', ') + ');\\n\\n' +
                  'export default _0xNahanRuntime;';

              return finalLoaderCode;
          }

          const CURRENT_VERSION = "__CURRENT_VERSION__";
          const i18n = {
              en: {
                  title: "REM", pass_ph: "Master Key", login_btn: "Authenticate", err_pass: "Access Denied", missing_db: "⚠️ IOT_DB namespace missing! Settings won't save.", system_online: "System online",
                  logout: "Disconnect", tab_overview: "Dashboard", tab_info: "Endpoints", tab_status: "Metrics", tab_settings: "System", tab_adv: "Advanced", tab_logs: "Logs", tab_help: "Help & FAQ",
                  qr_title: "Direct Stream Link", badge_multi: "Dual-Core Multiplexed", copy: "Copy", copied: "Copied to clipboard!", sync_link: "Cloud Sync URL", active_id: "Hardware ID",
                  stat_ip: "Origin IP", stat_dc: "Edge Node", stat_loc: "Data Region",
                  lbl_proto: "Primary Display Mode", lbl_port: "Data Port", lbl_id: "Device UUID (Empty=Auto)",
                  lbl_path: "API Route (Hidden Path)", lbl_pass: "Master Key", lbl_fp: "TLS Signature", lbl_dns: "Resolver IP",
                  lbl_clean_ips: "Clean IPs (Multi-Generator)", ph_clean_ips: "1.1.1.1, 2.2.2.2", desc_clean_ips: "Separate IPs by comma or new line. The Sync URL will multiply configs for all IPs.",
                  lbl_fake: "Maintenance Hosts (Camouflage)", lbl_relay: "Backup Relay IP", lbl_tfo: "TCP Fast Open", lbl_ech: "Secure Hello (ECH)",
                  lbl_fake_configs: "Subscription Fake Entries", desc_fake_configs: "Customize info entries shown in subscription profiles. Use {usage} and {expiry} for dynamic values.", btn_add_entry: "Add Entry",                   lbl_tg_token: "Telegram Bot Token", lbl_tg_chat: "Telegram Chat ID", lbl_tg_admin: "Authorized Telegram Admin ID", desc_tg_admin: "Only this Telegram User ID can manage the panel via bot. Leave empty to use Chat ID.", desc_tg_bot: "Set these values to receive login alerts via Telegram.",
                  lbl_cf_acc: "Cloudflare Account ID", lbl_cf_token: "Cloudflare API Token", desc_cf_api: "Optional: Monitor Worker daily usage limit (100k/day). Requires Account Analytics read permission.",
                  lbl_silent: "Silent UI Alerts", lbl_pause: "Kill Switch (Pause System)",
                  lbl_sub_ua: "Custom Subscription User-Agent", desc_sub_ua: "Allow specific browser User-Agent containing this text to bypass camouflage and retrieve profile data directly in web browser.",
                  tab_users: "Clients",
                  user_mgt_title: "User Management", user_mgt_desc: "Manage multiple users, set traffic limits, and expiration dates.", btn_add_user: "+ Add New User",
                  tbl_name: "Name", tbl_uuid: "UUID", tbl_traffic: "Traffic (Used / Limit)", tbl_exp: "Expiration", tbl_action: "Action", no_users: "No users found. Create one above.",
                  modal_add_title: "Add New User", lbl_u_name: "Name (Required)", lbl_u_gb: "Traffic Limit (GB) - Optional", lbl_u_days: "Duration (Days) - Optional", btn_cancel: "Cancel", btn_confirm: "Add User",
                  limit_total: "Traffic (GB) Limit (Leave empty for unlimited)", limit_daily: "Daily Requests Limit (Leave empty for unlimited)",
                  limit_days: "Expiration limit (Days) - Leave empty for unlimited", edit_sub: "Edit Subscriber", lbl_name_ph: "Name or UUID",
                  btn_save_changes: "Save Changes", save_btn_user: "Save User", save_btn: "Save Config", msg_saving: "Saving...", msg_saved: "Saved!", msg_err: "Connection Error", status_active: "Active", status_paused: "Paused", status_expired: "Expired",
                  stat_total_subscribers: "Total Subscribers", stat_active_paused: "Active / Paused", stat_cumulative_traffic: "Cumulative Traffic", stat_auto_disabled: "Auto-Disabled",
                  sub_directory_title: "Subscriber Directory", sub_directory_desc: "Search, modify bounds, toggle traffic limits or clear billing sessions.", user_search_placeholder: "🔍 Find by Name or UUID...",
                  filter_all: "All Users", filter_active: "Active", filter_paused: "Paused", filter_auto_disabled: "Auto-Disabled",
                  disabled_panel_title: "Recently Disabled Users", disabled_panel_desc: "Users automatically disabled due to quota or expiration limits",
                  lbl_u_Protocol:"Protocol Mode (Leave empty to use global setting)",
                  lbl_u_ports:"Custom Ports (Optional - overrides global ports, comma separated e.g. 443,80",
                  lbl_u_max_config:"Max Configs",
                  login_password:"Password",
                  lbl_u_ipproxy:"User Proxy IP(s) (Optional - overrides global Clean IP, comma/newline separated)",
                   lbl_custom_panel_url:"Custom Panel URL / Subscription Domain",
                   lbl_api_keys: "Panel API Keys", desc_api_keys: "Generate API keys to securely connect remote panels. Remote panels use these keys instead of sharing your master key.",
                   btn_generate_key: "Generate Key", api_key_created: "API Key Created! Copy it now — it won't be shown again.",
                   api_keys_empty: "No API keys generated yet.", enter_key_name: "Enter a name for this API key:",
                   confirm_revoke: "Revoke this API key? The remote panel will lose access.", revoke: "Revoke",
                   created: "Created", last_used: "Last used", never: "Never",
                   v_pop_title: "Release Notice", v_pop_whatsnew: "What's New", v_pop_headline: "New Features & Improvements",
                  v_pop_btn: "Got it!",
                  changelog_title: "Release Notes & Changelog:",
                  changelog_added: "Added", changelog_fixed: "Fixed", changelog_improved: "Improved", changelog_changed: "Changed", changelog_note: "Important Notes",
                  ov_total_users: "Total Users", ov_active_users: "Active", ov_paused_users: "Paused", ov_auto_disabled: "Auto-Disabled", ov_expired_users: "Expired",
                  ov_total_traffic: "Total Traffic", ov_today_traffic: "Today's Traffic", ov_requests: "requests", ov_active_conns: "Active Connections",
                  ov_system: "Settings", ov_recent_activity: "Recent Activity", ov_view_all: "View All →", ov_loading: "Loading...",
                   ov_quick_actions: "Quick Actions", ov_add_user: "Add User", ov_backup_config: "Backup Config", ov_refresh: "Refresh Statistics", ov_manage_users: "Manage Users",
                   ov_gb_unit: "GB",
                    lbl_allow_sync:"Allow Sync",
                    other_nodes_title: "Other Nodes", other_nodes_desc: "External nodes (URL + API Key) for cross-panel management.",
                    add_node_title: "Add External Node", add_node_desc: "Enter the URL and API Key of the external panel.",
                    add_node_url: "Node URL", add_node_apikey: "API Key", add_node_confirm: "Add Node", add_node_invalid: "Please enter both URL and API Key.",
                    node_added: "Node added successfully!", node_removed: "Node removed.",
                    deploy_btn: "Deploy Now", update_deploying: "Deploying update...",
                   update_success: "Update successful! Reloading...", update_error: "Update failed",
                   lbl_cf_worker: "CF Worker Script Name", desc_cf_worker: "Required for in-panel updates. The script name shown in your Cloudflare Workers dashboard.",
                   view_github: "View on GitHub",
                    cf_help_title: "Need help getting these? Beginner's Step-by-Step Guide",
                    lbl_update_format: "Update Format & Obfuscated Options:",
                    desc_update_format: "Deploy clean source code, or encrypt using dynamic XOR byte-shifting to avoid network interception.",
                    format_normal: "Normal (_worker.js)",
                    format_obfuscated: "Obfuscated (UTF-8 + XOR)",
                     btn_redeploy_force: "Force Redeploy / Switch Format",
                    adv_network_dns: "Network & DNS", adv_proxy_relay: "Proxy & Relay", adv_subscription: "Subscription",
                    adv_upstream_title: "Upstream VLESS", adv_upstream_badge: "Sing-Box / Clash",
                    adv_upstream_desc1: "<strong>What does this do?</strong><br>It lets you use a free VLESS server (from sites like RaceVPN or SSHMax) so all your traffic goes through that server. Your exit IP becomes the server's IP.",
                    adv_upstream_desc2: "<strong>Why is it useful?</strong><br>Sometimes you need an IP from a specific country (like Germany or USA) but don't want to buy a server. This lets you use that country's IP for free.",
                    adv_upstream_desc3: "<strong>How to use?</strong><br>1. Get a VLESS link from one of the sites below<br>2. Paste it here<br>3. Click Save<br>4. Use the subscription link (Sing-Box or Clash format)",
                    adv_upstream_label: "VLESS Server Link", adv_upstream_hint: "Copy a VLESS link from one of these sites and paste it here:",
                    adv_upstream_providers: "Free VLESS Providers:", adv_upstream_warning: "Free configs usually expire after a few days. If the connection drops, get a new link and replace it. Also only works with Sing-Box and Clash formats.",
                    adv_routing_title: "Custom Routing", adv_routing_desc: "<strong>What does this do?</strong><br>Some sites or addresses you want to access directly without proxy. Add them here so their traffic goes through the normal path instead of the proxy.", adv_routing_label: "Custom Direct Routing", adv_routing_hint: "One domain, IP, geoip (e.g., geoip:ir) or geosite (e.g., geosite:ir) per line.", adv_routing_warning: "Wrong entries or bad formatting can break connections. Double check before saving.",
                    adv_protocol: "Protocol", adv_telegram: "Telegram Bot", adv_cloudflare: "Cloudflare",
                    stat_datetime: "Date Time",
                    desc_custom_panel_url: "Optionally specify a custom domain/URL to be used for subscription/sync links. If empty, the default Worker address will be used.",
                    lbl_custom_config_name: "Custom Config Name",
                    lbl_traffic_limit_gb: "Traffic Limit (GB)",
                    lbl_daily_limit_gb: "Daily Limit (GB)",
                    lbl_expiration_days: "Expiration (Days)",
                    loading_logs: "Loading activity logs...", show_qr: "Show QR Code",
                    no_matching_users: "No matching subscribers found", no_active_conn: "No active connection data yet.",
                    qr_subtitle: "Scan with your V-Core or T-Core client",
                    no_activity_logs: "No activity logs found.", no_recent_activity: "No recent activity.",
                    no_ips_advanced: "No IPs added in Advanced Tab", no_nodes_advanced: "No slave nodes in Advanced Tab",
                    no_changelog: "No changelog available for this version.", no_changes: "No changes documented.",
                    update_requires_cf: "Set CF Account ID, API Token, and Worker Name to enable in-panel deploy.",
                    section_basic_info: "Basic Info", section_limits: "Limits", section_network: "Network", section_advanced: "Advanced",
                    section_advanced_tag: "(Advanced)", section_advanced_subtag: "(Protocol & Ports)", unlimited: "Unlimited", placeholder_user_name: "e.g. Ali", placeholder_config_name: "Leave empty to use user name", desc_user_name: "Name shown in the user list", placeholder_name: "Name",
                    placeholder_user_name: "e.g. Ali", placeholder_config_name: "Leave empty to use user name", desc_user_name: "Name shown in the user list", placeholder_name: "Name",
                    lbl_nat64: "NAT64 Prefix", desc_nat64: "Optional. Converts IPv4 Proxy IPs to NAT64 IPv6 addresses. Supports multiple prefixes.",
                    lbl_direct_configs: "Include Direct Configs", desc_direct_configs: "Generate configs without Proxy IP alongside relay configs",
                    lbl_sync_api_key: "Sync API Key (Slave Push)", desc_sync_api_key: "API key from a slave panel. Main uses this to push config. Same key must exist on each slave's Panel API Keys.",
                    lbl_auto_update: "Auto-Update", desc_auto_update: "Automatically deploy when a new version is detected",
                    lbl_auto_update_format: "Update Format", format_normal_label: "Normal", format_obfuscated_label: "Obfuscated",
                    desc_format_normal: "Standard _worker.js", desc_format_obfuscated: "XOR byte-shifting",
                    lbl_prefix: "Custom Name Prefix", html_desc_prefix_note: "This prefix is injected where the <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{PREFIX}</code> tag is used in your naming strategy.", lbl_clean_ips: "Clean IPs", lbl_proxy_ips: "Proxy IPs", lbl_assigned_nodes: "Assigned Nodes",
                    lbl_protocol_mode: "Protocol Mode", lbl_max_configs: "Max Configs",
                    desc_assigned_nodes: "Custom Nodes (comma/newline, empty = all nodes)",
                    desc_nat64_user: "Optional. Converts IPv4 Proxy IPs to NAT64 IPv6 addresses.",
                    desc_proxy_ips: "Custom Proxy IPs (comma/newline)",
                    desc_clean_ips_modal: "Custom Clean IPs (comma/newline)",
                    btn_generate_uuid: "Generate UUID",
                    lbl_conn_limit: "Connection Limit", desc_conn_limit: "Max simultaneous connections per user. Leave empty for unlimited.",
                    lbl_user_panel_url: "Main Panel URL", desc_user_panel_url: "Main panel domain for custom nodes. If empty, default panel URL is used.",
                    html_desc_strategy: "<details><summary class='cursor-pointer text-primary'>View supported placeholders...</summary><div class='mt-2'>Supported placeholders: <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{FLAG}</code>, <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{COUNTRY}</code>, <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{CITY}</code>, <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{ISP}</code>, <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{PROTOCOL}</code>, <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{USER}</code>, <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{PORT}</code>, <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{PREFIX}</code>, <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{IP}</code>, <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{IP_NAME}</code>, <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{HOST}</code>, <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{DATE}</code>, <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{INDEX}</code>, <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{WORKER}</code>.<br><span class='text-[10px] text-slate-400 dark:text-slate-500 leading-snug'>• <b>{FLAG}</b>: Country flag emoji (e.g. 🇺🇸).<br>• <b>{COUNTRY}</b>: Country name.<br>• <b>{CITY}</b>: City name.<br>• <b>{ISP}</b>: ISP / ASN org.<br>• <b>{PROTOCOL}</b>: Core mode (VLESS / Trojan).<br>• <b>{USER}</b>: Subscriber name.<br>• <b>{PORT}</b>: Active port.<br>• <b>{PREFIX}</b>: Custom prefix.<br>• <b>{IP}</b>: Clean IP address.<br>• <b>{IP_NAME}</b>: Clean IP name.<br>• <b>{HOST}</b>: Hostname.<br>• <b>{DATE}</b>: Current date.<br>• <b>{INDEX}</b>: Config index.<br>• <b>{WORKER}</b>: Worker name.</span><br>Pre-defined strategies: <code>default</code>, <code>type-user-port</code>, <code>user-port</code>, <code>host-port-user</code>, <code>prefix-user-port</code>, <code>ip</code>.</div></details>",
               },
              fa: {
                  title: "دروازه REM", pass_ph: "کلید اصلی", login_btn: "ورود به سیستم", err_pass: "دسترسی مسدود شد", missing_db: "⚠️ فضای پایگاه داده یافت نشد! تنظیمات ذخیره نمی‌شوند.", system_online: "سیستم فعال است",
                  logout: "خروج", tab_overview: "نمای کلی", tab_info: "نودها", tab_status: "شبکه", tab_settings: "تنظیمات", tab_adv: "پیشرفته", tab_logs: "گزارش فعالیت", tab_help: "راهنما و سوالات",
                  qr_title: "لینک اتصال مستقیم", badge_multi: "ترکیب ترانزیت پیشرفته دوگانه", copy: "کپی", copied: "در حافظه کپی شد!", sync_link: "لینک ساب (همگام سازی ابری)", active_id: "شناسه سخت‌افزار",
                  stat_ip: "آی‌پی مبدا", stat_dc: "گره لبه", stat_loc: "منطقه داده",
                  lbl_proto: "پروتکل نمایش مستقیم", lbl_port: "پورت داده", lbl_id: "شناسه یکتا (خالی=خودکار)",
                  lbl_path: "مسیر مخفی آی‌پی‌آی", lbl_pass: "کلید اصلی", lbl_fp: "امضای امنیتی", lbl_dns: "آی‌پی تحلیلگر",
                  lbl_clean_ips: "آی‌پی‌های تمیز (مولد چندگانه)", ph_clean_ips: "1.1.1.1, 2.2.2.2", desc_clean_ips: "آی‌پی ها را با کاما یا خط جدید جدا کنید. لینک ساب برای همه ترکیب می‌سازد.",
                  lbl_fake: "سایت‌های استتار (حالت مخفی)", lbl_relay: "آی‌پی جایگزین (کمکی)", lbl_tfo: "اتصال سریع", lbl_ech: "سلام امن",
                  lbl_fake_configs: "ورودی‌های اطلاعاتی اشتراک", desc_fake_configs: "متن نمایشی ورودی‌ها در پروفایل اشتراک را سفارشی کنید. از {usage} و {expiry} برای مقادیر پویا استفاده کنید.", btn_add_entry: "افزودن ورودی", lbl_tg_token: "توکن ربات تلگرام", lbl_tg_chat: "شناسه عددی تلگرام", lbl_tg_admin: "شناسه مدیر تلگرام", desc_tg_admin: "فقط این شناسه کاربری تلگرام می‌تواند پنل را از طریق ربات مدیریت کند. خالی بگذارید برای استفاده از شناسه چت.", desc_tg_bot: "با تنظیم این مقادیر، جزئیات ورود به پنل به تلگرام ارسال می‌شود.",
                  lbl_cf_acc: "شناسه اکانت ابری", lbl_cf_token: "توکن دسترسی کاربری", desc_cf_api: "اختیاری: برای نمایش میزان مصرف روزانه کارگر از صد هزار درخواست رایگان در پیام‌های تلگرام.",
                  lbl_silent: "هشدار و پیغام خاموش", lbl_pause: "کلید توقف اضطراری",
                   lbl_sub_ua: "یوزراجنت سفارشی ساب", desc_sub_ua: "درخواست‌های مرورگر که حاوی این متن باشند، استتار را خنثی کرده و مستقیم به ساب دسترسی پیدا می‌کنند.",
                   lbl_api_keys: "کلیدهای API پنل", desc_api_keys: "کلیدهای API برای اتصال امن پنل‌های راهدور ایجاد کنید. پنل‌های راهدور به جای اشتراک‌گذاری کلید اصلی، از این کلیدها استفاده می‌کنند.",
                   btn_generate_key: "ایجاد کلید", api_key_created: "کلید API ایجاد شد! آن را کپی کنید — دوباره نمایش داده نخواهد شد.",
                   api_keys_empty: "هنوز کلید API ایجاد نشده.", enter_key_name: "نامی برای این کلید API وارد کنید:",
                   confirm_revoke: "این کلید API لغو شود؟ پنل راهدور دسترسی خود را از دست خواهد داد.", revoke: "لغو",
                   created: "ایجاد شده", last_used: "آخرین استفاده", never: "هرگز",
                   tab_users: "کاربران",
                  user_mgt_title: "مدیریت کاربران", user_mgt_desc: "مدیریت کاربران متعدد، تنظیم محدودیت ترافیک، و تاریخ انقضا.", btn_add_user: "+ افزودن کاربر جدید",
                  tbl_name: "نام", tbl_uuid: "شناسه یکتا", tbl_traffic: "ترافیک (مصرفی/محدودیت)", tbl_exp: "انقضا", tbl_action: "عملیات", no_users: "کاربری یافت نشد. از دکمه بالا یک کاربر ایجاد کنید.",
                  modal_add_title: "افزودن کاربر جدید", lbl_u_name: "نام (الزامی)", lbl_u_gb: "محدودیت ترافیک (گیگابایت) - اختیاری", lbl_u_days: "مدت زمان اعتبار (روز) - اختیاری", btn_cancel: "انصراف", btn_confirm: "افزودن کاربر",
                  save_btn: "ذخیره تنظیمات", msg_saving: "در حال ثبت...", msg_saved: "موفق!", msg_err: "خطای ارتباط",
                  backup_restore_title: "پشتیبان‌گیری و بازیابی", ping_test_title: "عیب‌یابی تاخیر شبکه", ping_test_desc: "تاخیر پاسخ‌دهی را به آی‌پی تمیز فعال اندازه بگیرید.",
                  lbl_github_repo: "مخزن منبع جهت بروزرسانی", update_avail: "بروزرسانی جدید در دسترس است!", update_btn: "دریافت آخرین کد",
                    cf_help_title: "آموزش بدست آوردن این اطلاعات برای کاربران مبتدی",
                    lbl_update_format: "قالب بروزرسانی و حذف ردگیری:",
                    desc_update_format: "سورس کد معمولی را دپلوی کنید یا از مبهم‌سازی بایت‌ها با کلید متغیر XOR برای عدم فیلترینگ استفاده نمایید.",
                    format_normal: "معمولی (_worker.js)",
                    format_obfuscated: "مبهم‌سازی شده (UTF-8 + XOR)",
                    btn_redeploy_force: "تفویض مجدد / تغییر قالب پنل",
                    adv_network_dns: "شبکه و DNS", adv_proxy_relay: "پروکسی و رله", adv_subscription: "اشتراک",
                    adv_upstream_title: "آپ‌استریم VLESS", adv_upstream_badge: "Sing-Box / Clash",
                    adv_upstream_desc1: "<strong>این بخش چیکار میکنه؟</strong><br>یه سرور رایگان VLESS (مثلاً از سایت‌هایی مثل RaceVPN یا SSHMax) به پنل معرفی می‌کنی تا تمام ترافیکت از اون سوراخ رد بشه. یعنی IP خروجیت میشه IP اون سرور.",
                    adv_upstream_desc2: "<strong>چرا لازمه؟</strong><br>بعضی وقتا به IP یه کشور خاص (مثلاً آلمان یا آمریکا) نیاز داری ولی نمی‌خوای سرور بخری. با این بخش می‌تونی رایگان از IP اون کشور استفاده کنی.",
                    adv_upstream_desc3: "<strong>چطوری استفاده کنم؟</strong><br>۱. از یکی از سایت‌های زیر یه لینک VLESS بگیر<br>۲. لینک رو اینجا paste کن<br>۳. Save کن<br>۴. از لینک سابسکریپشن (فرمت Sing-Box یا Clash) استفاده کن",
                    adv_upstream_label: "لینک سرور VLESS", adv_upstream_hint: "لینک VLESS رو از سایت‌های زیر کپی کن و اینجا بذار:",
                    adv_upstream_providers: "سایت‌های دریافت لینک رایگان:", adv_upstream_warning: "کانفیگ‌های رایگان معمولاً چند روز بیشتر دوام ندارن. اگه اتصال قطع شد، لینک جدید بگیر و جایگزین کن. همچنین فقط با فرمت‌های Sing-Box و Clash کار می‌کنه.",
                    adv_routing_title: "مسیریابی سفارشی", adv_routing_desc: "<strong>این بخش چیکار میکنه؟</strong><br>بعضی سایت‌ها یا آدرس‌ها رو می‌خوای بدون پروکسی باز کنی (مستقیم وصل بشی). اینجا آدرس‌ها رو بنویس تا ترافیکشون از مسیر عادی رد بشه.", adv_routing_label: "مسیریابی مستقیم سفارشی", adv_routing_hint: "هر خط یه آدرس، IP، geoip (مثلاً geoip:ir) یا geosite (مثلاً geosite:ir) باشه.", adv_routing_warning: "اگه آدرس اشتباه بنویسی یا فرمت درست نباشه، اتصال قطع میشه. قبل از ذخیره حتماً چک کن.",
                    adv_protocol: "پروتکل", adv_telegram: "ربات تلگرام", adv_cloudflare: "کلودفلر",
                    stat_datetime: "تاریخ و زمان",
                    desc_custom_panel_url: "اختیاری. یک دامنه/آدرس سفارشی برای لینک‌های ساب/همگام‌سازی وارد کنید. اگر خالی باشد، آدرس پیش‌فرض ورکر استفاده می‌شود.",
                    lbl_custom_config_name: "نام/پیشوند سفارشی کانفیگ",
                    lbl_traffic_limit_gb: "محدودیت ترافیک (GB)",
                    lbl_daily_limit_gb: "محدودیت روزانه (GB)",
                    lbl_expiration_days: "تاریخ انقضا (روز)",
                    loading_logs: "در حال بارگذاری گزارش‌ها...", show_qr: "نمایش کد QR",
                    no_matching_users: "کاربری مطابقت نداشت", no_active_conn: "هنوز داده اتصال فعالی ثبت نشده.",
                    qr_subtitle: "با کلاینت V-Core یا T-Core اسکن کنید",
                    no_activity_logs: "گزارش فعالیتی یافت نشد.", no_recent_activity: "فعالیت اخیری ثبت نشده.",
                    no_ips_advanced: "آی‌پی‌ای در بخش پیشرفته اضافه نشده", no_nodes_advanced: "نود فرعی‌ای در بخش پیشرفته اضافه نشده",
                    no_changelog: "گزارش تغییراتی برای این نسخه موجود نیست.", no_changes: "تغییراتی ثبت نشده.",
                    section_basic_info: "اطلاعات پایه", section_limits: "محدودیت‌ها", section_network: "شبکه", section_advanced: "پیشرفته",
                    section_advanced_tag: "(پیشرفته)", section_advanced_subtag: "(پروتکل و پورت)", unlimited: "نامحدود", placeholder_user_name: "مثلاً: علی", placeholder_config_name: "خالی = از نام کاربر استفاده بشه", desc_user_name: "نامی که در لیست کاربران نمایش داده میشه", placeholder_name: "نام",
                    placeholder_user_name: "مثلاً: علی", placeholder_config_name: "خالی = از نام کاربر استفاده بشه", desc_user_name: "نامی که در لیست کاربران نمایش داده میشه", placeholder_name: "نام",
                    lbl_nat64: "پیشوند NAT64", desc_nat64: "اختیاری. آی‌پی‌های پروکسی IPv4 را به آدرس‌های NAT64 IPv6 تبدیل می‌کند. چند پیشوند پشتیبانی می‌شود.",
                    lbl_direct_configs: "شامل کانفیگ‌های مستقیم", desc_direct_configs: "تولید کانفیگ‌ها بدون آی‌پی پروکسی در کنار کانفیگ‌های رله",
                    lbl_sync_api_key: "کلید API همگام‌سازی (ارسال به اسلیو)", desc_sync_api_key: "کلید API از پنل اسلیو. پنل اصلی با این کلید کانفیگ را ارسال می‌کند. این کلید باید در کلیدهای API پنل اسلیو وجود داشته باشد.",
                    lbl_auto_update: "بروزرسانی خودکار", desc_auto_update: "دپلوی خودکار هنگام شناسایی نسخه جدید",
                    lbl_auto_update_format: "قالب بروزرسانی", format_normal_label: "معمولی", format_obfuscated_label: "مبهم‌سازی شده",
                    desc_format_normal: "استاندارد _worker.js", desc_format_obfuscated: "جابجایی بایت XOR",
                    lbl_clean_ips: "آی‌پی‌های تمیز", lbl_proxy_ips: "آی‌پی‌های پروکسی", lbl_assigned_nodes: "نودهای اختصاصی",
                    lbl_protocol_mode: "پروتکل", lbl_max_configs: "حداکثر کانفیگ",
                    desc_assigned_nodes: "نودهای سفارشی (کاما/خط جدید، خالی = همه نودها)",
                    desc_nat64_user: "اختیاری. آی‌پی‌های پروکسی IPv4 را به آدرس‌های NAT64 IPv6 تبدیل می‌کند.",
                    desc_proxy_ips: "آی‌پی‌های پروکسی سفارشی (کاما/خط جدید)",
                    desc_clean_ips_modal: "آی‌پی‌های تمیز سفارشی (کاما/خط جدید)",
                    btn_generate_uuid: "تولید UUID",
                    lbl_conn_limit: "محدودیت اتصال همزمان", desc_conn_limit: "حداکثر اتصالات همزمان برای هر کاربر. برای نامحدود خالی بگذارید.",
                    lbl_user_panel_url: "آدرس پنل اصلی (نودهای سفارشی)", desc_user_panel_url: "دامنه پنل اصلی برای نودهای سفارشی. اگر خالی باشد، آدرس پنل پیش‌فرض استفاده می‌شود.",
                  metrics_live: "وضعیت زنده مصرف اتصالات و پردازش", no_metrics: "هنوز داده‌ای از تراکنش و اتصالات فعال ثبت نشده است.", run_diagnostics: "⚡ اجرای عیب‌یابی شبکه",
                  target_node: "هدف گره شبکه", response: "مدت زمان تاخیر پاسخگویی", status: "وضعیت گره", local_port: "درگاه محلی",
                  lbl_doh: "تحلیل‌گر تخصصی آدرس‌یابی عددی", lbl_strategy: "روش نام‌گذاری کانفیگ‌ها", lbl_prefix: "پیشوند نام کانفیگ‌ها", html_desc_prefix_note: "این پیشوند در هر جایی از طرح نام‌گذاری که متغیر <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{PREFIX}</code> قرار داشته باشد جایگزین می‌شود.",
                    
                  slave_title: "سایر نودهای موازی", slave_desc: "آدرس دامنه سایر ورکرها را وارد نمایید (هر خط یک آدرس). نود اصلی تنظیمات و مشترکین را به صورت خودکار با آن‌ها هماهنگ می‌کند!",
                  force_sync: "همگام‌سازی اجباری نودها", limit_total: "محدودیت تعداد کل درخواست‌ها (GB)  (برای نامحدود خالی بگذارید)", limit_daily: "محدودیت درخواست‌های روزانه (GB)  (برای نامحدود خالی بگذارید)",
                  limit_days: "مدت زمان اعتبار قانونی (روز) - برای نامحدود خالی بگذارید", edit_sub: "ویرایش مشترک", lbl_name_ph: "نام یا شناسه یکتا",
                  btn_save_changes: "ذخیره تغییرات", save_btn_user: "ثبت کاربر جدید", status_active: "فعال", status_paused: "متوقف شده", status_expired: "منقضی شده",
                  export_btn: "📥 برون‌بری فایل پیکربندی (نسخه پشتیبان)", import_btn: "📤 درون‌ریزی فایل پیکربندی (نسخه پشتیبان)",
                  stat_total_subscribers: "کل مشترکین", stat_active_paused: "فعال / متوقف شده", stat_cumulative_traffic: "ترافیک کل انباشته", stat_auto_disabled: "غیرفعال خودکار",
                  sub_directory_title: "فهرست مشترکین", sub_directory_desc: "جستجو، اصلاح محدودیت‌ها، تغییر محدودیت‌های ترافیک یا پاک کردن جلسات حسابداری.", user_search_placeholder: "🔍 جستجو بر اساس نام یا شناسه...",
                  filter_all: "همه کاربران", filter_active: "فعال", filter_paused: "متوقف شده", filter_auto_disabled: "غیرفعال خودکار",
                  disabled_panel_title: "کاربران اخیراً غیرفعال شده", disabled_panel_desc: "کاربرانی که به دلیل اتمام سهمیه یا تاریخ انقضا غیرفعال شده‌اند",
                  lbl_u_Protocol:"نوع پروتکل(خالی بر اساس تنظیمات کلی)",
                  lbl_u_ports:"نوع پورت",
                  lbl_u_max_config:"حداکثر تعداد کانفیگ",
                  login_password:"رمز ورود",
                  lbl_u_ipproxy:"آی‌پی(های) پروکسی کاربر (اختیاری - آی‌پی پاک سراسری را نادیده می‌گیرد، با کاما/خط جدید از هم جدا می‌شوند)",
                  v_pop_title: "اطلاعیه تعمیرات", v_pop_whatsnew: "ویژگی‌های جدید", v_pop_headline: "امکانات جدید و بهبودها",
                  v_pop_btn: "متوجه شدم!",
                  changelog_title: "گزارش تغییرات و توضیحات نسخه جدید:",
                   changelog_added: "اضافه شده", changelog_fixed: "رفع شده", changelog_improved: "بهبود یافته", changelog_changed: "تغییر یافته", changelog_note: "نکات مهم",
                   ov_total_users: "کل کاربران", ov_active_users: "فعال", ov_paused_users: "متوقف", ov_auto_disabled: "غیرفعال خودکار", ov_expired_users: "منقضی",
                   ov_total_traffic: "ترافیک کل", ov_today_traffic: "ترافیک امروز", ov_requests: "درخواست", ov_active_conns: "اتصالات فعال",
                   ov_system: "سیستم", ov_recent_activity: "فعالیت‌های اخیر", ov_view_all: "مشاهده همه ←", ov_loading: "در حال بارگذاری...",
                   ov_quick_actions: "عملیات سریع", ov_add_user: "افزودن کاربر", ov_backup_config: "پشتیبان‌گیری", ov_refresh: "بروزرسانی آمار", ov_manage_users: "مدیریت کاربران",
                   ov_gb_unit: "گیگابایت",
                     lbl_allow_sync:"اجازه همگام سازی",
                     other_nodes_title: "سایر نودها", other_nodes_desc: "نودهای خارجی (URL + کلید API) برای مدیریت بین پنل‌ها.",
                     add_node_title: "افزودن نود خارجی", add_node_desc: "آدرس URL و کلید API پنل خارجی را وارد کنید.",
                     add_node_url: "آدرس نود", add_node_apikey: "کلید API", add_node_confirm: "افزودن نود", add_node_invalid: "لطفاً URL و کلید API را وارد کنید.",
                     node_added: "نود با موفقیت اضافه شد!", node_removed: "نود حذف شد.",
                      deploy_btn: "هم‌اکنون نصب کن", update_deploying: "در حال نصب بروزرسانی...",
                      update_success: "بروزرسانی موفق! در حال بارگذاری...", update_error: "خطا در بروزرسانی",
                      lbl_cf_worker: "نام اسکریپت کارگر ابری", desc_cf_worker: "برای بروزرسانی خودکار الزامی است. نام اسکریپت در داشبورد کارگرهای ابری.",
                      view_github: "مشاهده در گیت‌هاب",
                     update_requires_cf: "برای نصب خودکار، شناسه اکانت، توکن API و نام کارگر را تنظیم کنید.",
                     html_desc_strategy: "<details><summary class='cursor-pointer text-primary'>مشاهده متغیرهای پشتیبانی شده...</summary><div class='mt-2'>متغیرهای پشتیبانی شده: <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{FLAG}</code>، <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{COUNTRY}</code>، <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{CITY}</code>، <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{ISP}</code>، <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{PROTOCOL}</code>، <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{USER}</code>، <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{PORT}</code>، <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{PREFIX}</code>، <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{IP}</code>، <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{IP_NAME}</code>، <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{HOST}</code>، <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{DATE}</code>، <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{INDEX}</code>، <code class='bg-slate-100 dark:bg-slate-800/80 px-1 py-0.5 rounded text-rose-500 font-mono'>{WORKER}</code>.<br><span class='text-[10px] text-slate-400 dark:text-slate-500 leading-snug'>• <b>{FLAG}</b>: ایموجی پرچم.<br>• <b>{COUNTRY}</b>: نام کشور.<br>• <b>{CITY}</b>: نام شهر.<br>• <b>{ISP}</b>: نام ارائه‌دهنده اینترنت.<br>• <b>{PROTOCOL}</b>: پروتکل اصلی.<br>• <b>{USER}</b>: نام مشترک.<br>• <b>{PORT}</b>: پورت فعال.<br>• <b>{PREFIX}</b>: پیشوند دلخواه.<br>• <b>{IP}</b>: آی‌پی تمیز.<br>• <b>{IP_NAME}</b>: نام آی‌پی تمیز.<br>• <b>{HOST}</b>: نام دامنه.<br>• <b>{DATE}</b>: تاریخ.<br>• <b>{INDEX}</b>: شماره ردیف کانفیگ.<br>• <b>{WORKER}</b>: نام اسکریپت.</span><br>طرح‌های پیش‌فرض: <code>default</code>، <code>type-user-port</code>، <code>user-port</code>، <code>host-port-user</code>، <code>prefix-user-port</code>، <code>ip</code>.</div></details>",
                }
          };

          const CHANGELOG_DATA = {

              "3.0.0": {
                  headline: { en: "Upstream VLESS, Redesigned User Management & Better UX", fa: "Upstream VLESS، بازطراحی مدیریت کاربران و تجربه کاربری بهتر" },
                  added: [
                      { en: "Upstream VLESS / Proxy Chaining — you can now chain your panel with another VLESS server to bypass restrictions", fa: "قابلیت Upstream VLESS / پروکسی زنجیره‌ای — حالا می‌تونی پنلت رو با یه سرور VLESS دیگه زنجیره کنی تا محدودیت‌ها دور زده بشه" },
                      { en: "Upstream VLESS section with simple explanations and links to free config providers", fa: "بخش Upstream VLESS با توضیحات ساده و لینک سایت‌های دریافت کانفیگ رایگان" },
                      { en: "v2rayN JSON subscription format (?flag=vjson) added to subscription page", fa: "فرمت سابسکریپشن v2rayN JSON (?flag=vjson) به صفحه سابسکریپشن اضافه شد" },
                      { en: "Custom Routing section now has bilingual descriptions (Farsi + English)", fa: "بخش مسیریابی سفارشی حالا توضیحات دوزبانه داره (فارسی + انگلیسی)" },
                      { en: "Custom confirm modal instead of browser's default alert/confirm dialogs", fa: "مودال تأیید سفارشی به جای دیالوگ‌های پیش‌فرض مرورگر" },
                      { en: "Draft save for Add User form — if you close the page, your data won't be lost", fa: "ذخیره خودکار پیش‌نویس فرم اضافه کردن کاربر — اگه صفحه رو ببندی، اطلاعاتت از بین نمیره" },
                      { en: "Auto-copy subscription link after creating a new user", fa: "کپی خودکار لینک سابسکریپشن بعد از ساخت کاربر جدید" },
                      { en: "Toast notifications for actions like save, copy, and delete", fa: "اعلان‌های Toast برای اعمالی مثل ذخیره، کپی و حذف" }
                  ],
                  fixed: [
                      { en: "Language switching now updates all text instantly without page refresh", fa: "تغییر زبان حالا همه متن‌ها رو فوری آپدیت می‌کنه بدون نیاز به رفرش صفحه" },
                      { en: "FAQ section text contrast improved in dark mode", fa: "کنتراست متن‌های بخش سؤالات متداول در حالت تاریک بهتر شد" },
                      { en: "Fixed RTL layout issues on subscription page — boxes and buttons stay in correct position", fa: "رفع مشکل لایوت RTL در صفحه سابسکریپشن — باکس‌ها و دکمه‌ها در جای درست خودشون میمونن" },
                      { en: "Fixed FAQ English answer boxes now display LTR correctly", fa: "رفع مشکل نمایش باکس‌های پاسخ انگلیسی FAQ که حالا درست از چپ به راست نمایش داده میشن" },
                      { en: "Fixed sidebar hover color — now white in dark mode", fa: "رفع رنگ هاور سایدبار — حالا در حالت تاریک سفید میشه" },
                      { en: "Fixed mobile Nodes tab icon alignment with other sidebar items", fa: "رفع هم‌تراشی آیکون تب نودها در موبایل با بقیه آیتم‌های سایدبار" },
                      { en: "Settings tab now uses full width instead of half-empty layout", fa: "تب تنظیمات حالا تمام عرض صفحه رو اشغال میکنه به جای لایوت نصفه" }
                  ],
                  improved: [
                      { en: "Redesigned Add/Edit User forms — numbered sections with collapsible advanced settings", fa: "بازطراحی فرم‌های اضافه/ویرایش کاربر — بخش‌های شماره‌گذاری شده با تنظیمات پیشرفته جمع‌شونده" },
                      { en: "Modern toggle switches for protocol selection (VLESS/Trojan) instead of plain checkboxes", fa: "سوئیچ‌های مدرن برای انتخاب پروتکل (VLESS/Trojan) به جای چک‌باکس‌های ساده" },
                      { en: "Redesigned user cards with status badges (Active/Paused/Expired), UUID display, and action buttons with labels", fa: "بازطراحی کارت‌های کاربر با بج وضعیت (فعال/متوقف/منقضی)، نمایش UUID و دکمه‌های عملیات با لیبل" },
                      { en: "Improved user card action buttons with hover effects and Farsi/English labels", fa: "بهبود دکمه‌های عملیات کارت کاربر با افکت‌های Hover و لیبل‌های فارسی/انگلیسی" },
                      { en: "All form labels and placeholders are now fully bilingual (Farsi + English)", fa: "همه لیبل‌ها و placeholder های فرم حالا کاملاً دوزبانه هستن (فارسی + انگلیسی)" },
                      { en: "Form field validation with visual feedback (red border on error)", fa: "اعتبارسنجی فیلدهای فرم با بازخورد بصری (حاشیه قرمز در صورت خطا)" },
                      { en: "Smooth CSS animations for accordion sections and UI transitions", fa: "انیمیشن‌های CSS نرم برای بخش‌های آکاردئون و انتقال‌های رابط کاربری" }
                  ],
                  changed: [
                      { en: "Version upgraded from 2.9.4 to 3.0.0", fa: "ارتقای ورژن از ۲.۹.۴ به ۳.۰.۰" }
                  ],
                  notes: []
              },

              "2.9.4": {
                  headline: { en: "Live Active Connections, Auto-Update Cron & v2rayN JSON", fa: "اتصالات زنده، کرون‌جاب آپدیت خودکار و خروجی v2rayN JSON" },
                  added: [
                      { en: "Added maxConfigs option per user to limit the number of generated configurations", fa: "افزودن قابلیت maxConfigs برای محدود کردن تعداد کانفیگ‌های تولید شده هر کاربر" },
                      { en: "Live active connections stream count in the dashboard for each user/profile", fa: "تعداد لحظه‌ای اتصالات استریم زنده در داشبورد برای هر کاربر/پروفایل" },
                      { en: "Added scheduled cron job capability for automatic Cloudflare worker updates", fa: "افزودن قابلیت برنامه‌ریزی کرون‌جاب (cron) برای بروزرسانی خودکار ورکر Cloudflare" },
                      { en: "Added ?format=vjson parameter support for raw V2Ray/v2rayN JSON configuration outputs", fa: "پشتیبانی از پارامتر ?format=vjson برای خروجی پیکربندی‌های خام V2Ray/v2rayN JSON" },
                      { en: "Dashboard HTML & Subscription Info HTML are now dynamically fetched reducing worker size", fa: "فایل‌های HTML داشبورد و صفحه اشتراک اکنون به صورت داینامیک دریافت می‌شوند که حجم ورکر را به شدت کاهش می‌دهد" }
                  ],
                  fixed: [
                      { en: "Fixed activeConnections tracking limit logic and decrements upon WebSocket close", fa: "رفع مشکل منطق محدودیت activeConnections و کاهش آن هنگام بسته شدن وب‌ساکت" },
                      { en: "Security: Removed url authentication key fallback to prevent potential API key logging", fa: "امنیت: حذف جستجوی کلید احراز هویت از پارامتر URL برای جلوگیری از ثبت در لاگ‌ها" }
                  ],
                  improved: [
                      { en: "Added auto-refreshing dashboard stats using setInterval on dashboard intervals", fa: "اضافه شدن تازه‌سازی خودکار آمار داشبورد با استفاده از کرون زمان‌بندی داخلی داشبورد" },
                      { en: "Added memory management limit that clears configRegistry if it exceeds 10,000 entries", fa: "افزودن محدودیت مدیریت حافظه که configRegistry را پس از ۱۰ هزار ورود پاک می‌کند" }
                  ],
                  notes: []
              },
              "2.9.0": {
                  headline: { en: "Protocol Fix & Per-Config Node Routing", fa: "رفع پروتکل و مسیریابی نود به‌ازای هر کانفیگ" },
                  added: [
                      { en: "Per-config node routing for beta protocol via WebSocket path payload — beta nodes now route through their designated gateway IP just like alpha", fa: "مسیریابی نود به‌ازای هر کانفیگ پروتکل بتا از طریق مسیر وب‌ساکت — نودهای بتا اکنون مانند آلفا از طریق آدرس دروازه تعیین‌شده مسیریابی می‌کنند" },
                      { en: "Server-side node index extraction with triple fallback: query parameter → numeric path segment → base64 JSON payload", fa: "استخراج شاخص نود سمت سرور با زنجیره سه‌گانه بازگشت: پارامتر کوئری → بخش عددی مسیر → بار پیلود JSON باینری" },
                      { en: "Device connection limit per user (connLimit) — cap simultaneous connections per subscriber", fa: "محدودیت اتصال دستگاه به‌ازای هر کاربر (connLimit) — محدود کردن اتصالات همزمان هر مشترک" },
                      { en: "Panel API key system for secure node-to-panel authentication", fa: "سیستم کلید API پنل برای احراز هویت امن اتصال نود به پنل" },
                      { en: "Mobile-friendly add/edit user modals with improved responsive layout", fa: "فرم‌های افزودن/ویرایش کاربر سازگار با موبایل با طرح‌بندی واکنش‌گرا بهبودیافته" }
                  ],
                  fixed: [
                      { en: "Fixed beta protocol header offset parsing — beta connections were silently dropping payload data after the port field", fa: "رفع خطای اندازه‌گیری افست هدر پروتکل بتا — اتصالات بتا به‌طور خاموش داده پس از فیلد پورت را حذف می‌کردند" },
                      { en: "Fixed beta protocol authentication — password was set to generated internal ID instead of raw user identifier, causing permanent auth failure", fa: "رفع احراز هویت پروتکل بتا — رمز عبور به‌جای شناسه داخلی تولیدشده از شناسه خام کاربر استفاده می‌کند" },
                      { en: "Added SHA224 hash registration in configRegistry so beta lookup works when isolate is warm", fa: "افزودن ثبت هش SHA224 در configRegistry تا جستجوی بتا در isolate گرم کار کند" },
                      { en: "Removed Maintenance Hosts and Sync API Key fields from Advanced tab network section as requested", fa: "حذف فیلدهای میزبان‌های نگهداری و کلید API همگام‌سازی از بخش شبکه پیشرفته" }
                  ],
                  improved: [
                      { en: "Beta node routing now uses the same base64 JSON WebSocket path payload format as alpha for maximum client compatibility", fa: "مسیریابی نود بتا اکنون از همان قالب پیلود مسیر وب‌ساکت JSON باینری آلفا برای حداکثر سازگاری استفاده می‌کند" },
                      { en: "Node resolution uses getEffectivePips with NAT64 awareness for both alpha and beta protocols", fa: "解析 نود از getEffectivePips با آگاهی NAT64 برای هر دو پروتکل آلفا و بتا استفاده می‌کند" },
                      { en: "Added reqPath variable to buildYamlProfile for consistent path generation", fa: "افزودن متغیر reqPath به buildYamlProfile برای تولید مسیر یکپارچه" }
                  ],
                  notes: []
              },
              "2.6.0": {
                  headline: { en: "Bilingual Subscription Page & NAT64 Support", fa: "صفحه اشتراک چندزبانه و پشتیبانی NAT64" },
                  added: [
                      { en: "Full Persian and English language support on the subscription info page with RTL layout", fa: "پشتیبانی کامل از فارسی و انگلیسی در صفحه اطلاعات اشتراک با چیدمان RTL" },
                      { en: "Dark and light mode toggle on the subscription page with saved preference", fa: "قابلیت تغییر حالت تاریک/روشن در صفحه اشتراک با ذخیره ترجیح کاربر" },
                      { en: "NAT64 support for automatic IPv4 to IPv6 address conversion", fa: "پشتیبانی NAT64 برای تبدیل خودکار آدرس IPv4 به IPv6" },
                      { en: "Per-user custom hostnames for multi-region deployments", fa: "هاست‌های اختصاصی برای هر کاربر جهت استقرار چند منطقه‌ای" },
                      { en: "Direct connection configs that work without gateway IPs", fa: "کانفیگ‌های اتصال مستقیم بدون نیاز به آدرس دروازه" },
                      { en: "Auto update from GitHub directly inside the dashboard", fa: "بروزرسانی خودکار از GitHub مستقیماً از داشبورد" },
                      { en: "Customizable fake subscription entries with usage and expiry display", fa: "ورودی‌های اشتراک جعلی سفارشی با نمایش مصرف و انقضا" },
                      { en: "Full gateway management via Telegram inline buttons", fa: "مدیریت کامل دروازه از طریق دکمه‌های اینلاین تلگرام" }
                  ],
                  fixed: [
                      { en: "Fixed garbled Persian text in the user interface", fa: "اصلاح متن‌های فارسی نادرست در رابط کاربری" },
                      { en: "Fixed subscription page not loading properly", fa: "رفع مشکل بارگذاری صفحه اشتراک" }
                  ],
                  improved: [
                      { en: "Significantly faster dashboard scrolling and page loading", fa: "سرعت اسکرول و بارگذاری صفحات داشبورد بهبود چشمگیر یافت" },
                      { en: "Rewritten config generators for better compatibility", fa: "بازنویسی مولدهای کانفیگ برای سازگاری بهتر" },
                      { en: "Faster and more accurate country flag detection", fa: "سرعت و دقت نمایش پرچم کشورها بهبود یافت" },
                      { en: "New config naming tags: country, city, ISP, date, and worker name", fa: "تگ‌های جدید نامگذاری: کشور، شهر، ارائه‌دهنده، تاریخ و نام ورکر" }
                  ],
                  notes: []
              },
              "2.5.8": {
                  headline: { en: "Advanced Naming Tags & GeoIP Tag Engine", fa: "موتور نامگذاری پیشرفته با تگ‌های جغرافیایی" },
                  added: [
                      { en: "Added 7 new config naming placeholders: {COUNTRY}, {CITY}, {ISP}, {HOST}, {DATE}, {INDEX}, {WORKER}", fa: "اضافه شدن ۷ متغیر جدید نامگذاری: {COUNTRY}، {CITY}، {ISP}، {HOST}، {DATE}، {INDEX}، {WORKER}" },
                      { en: "Replaced single-purpose flag API with batch ip-api.com GeoIP enrichment for country, city, and ISP data", fa: "جایگزینی API پرچم با غنی‌سازی GeoIP دسته‌ای ip-api.com برای داده‌های کشور، شهر و ارائه‌دهنده اینترنت" },
                      { en: "Added tag validation engine that detects and reports unknown/invalid tags in naming strategies", fa: "افزودن موتور اعتبارسنجی تگ که تگ‌های ناشناخته یا نامعتبر در استراتژی نامگذاری را شناسایی و گزارش می‌کند" }
                  ],
                  fixed: [
                      { en: "GeoIP cache now stores full geo metadata (country, city, ISP) instead of only flag emoji", fa: "کش GeoIP اکنون فراداده‌های کامل جغرافیایی (کشور، شهر، ارائه‌دهنده) را به جای فقط ایموجی پرچم ذخیره می‌کند" }
                  ],
                  improved: [
                      { en: "Config name generation now receives config index for sequential naming patterns via {INDEX}", fa: "تولید نام کانفیگ اکنون شماره ردیف را برای الگوهای نامگذاری متوالی از طریق {INDEX} دریافت می‌کند" },
                      { en: "Updated dashboard documentation with full list of all 13 supported naming tags in English and Persian", fa: "به‌روزرسانی مستندات داشبورد با لیست کامل ۱۳ تگ نامگذاری پشتیبانی شده در فارسی و انگلیسی" }
                  ],
                  notes: []
              },
              "2.5.7": {
                  headline: { en: "Dynamic Multi-IP Failover & Keyless Country Flagging", fa: "لینک هوشمند آی‌پی‌ها، بهبود کلودفلر و نگاشت پرچم بدون تحریم" },
                  added: [
                      { en: "Support entering custom clean IPs, gateway IPs, and custom config names for each subscriber dynamically in Add/Edit user modals, with automatic extraction and seamless database merging", fa: "امکان ثبت آی‌پی تمیز دلخواه، آی‌پی دروازه دلخواه و نام کانفیگ دلخواه برای هر کاربر به صورت مجزا با قابلیت استخراج خودکار و ادغام هوشمند" },
                      { en: "Integrated free, open-source and keyless api.country.is for country flag mapping of IP addresses", fa: "یکپارچه‌سازی وب‌سرویس رایگان و متن‌باز api.country.is جهت نگاشت پرچم کشورهای مربوط به آدرس‌های آی‌پی" }
                  ],
                  fixed: [
                      { en: "Resolved Cloudflare API compatibility flag error ('No such compatibility flag: unsafe-eval' and startup 'Uncaught EvalError') by updating to 'allow_eval_during_startup'", fa: "رفع خطای ناسازگاری فلگ کلودفلر (خطای عدم وجود فلگ unsafe-eval و خطای زمان شروع کار EvalError) در بخش استقرار خودکار با بازنویسی به فلگ مدرن allow_eval_during_startup" },
                      { en: "Fixed a critical issue where selecting multiple gateway IPs for a user caused session disruptions (IP splitting) on sites behind Cloudflare, resolved via user-consistent hashing and smart gateway failover", fa: "رفع مشکل عدم باز شدن وب‌سایت‌های پشت کلودفلر هنگام انتخاب چندین آی‌پی دروازه با پیاده‌سازی مکانیزم Hashing پایدار کاربر و سوییچ خودکار (Failover) بر روی دروازه‌های جایگزین" },
                      { en: "Fixed client-side regular expression parsing to correctly split global IPs separated by backslashes, tabs, commas, or semicolons in the browser", fa: "اصلاح عبارات منظم فرانت‌اند در مروگر جهت تفکیک صحیح لیست آی‌پی‌های تفکیک شده با اینتر، ویرگول، نقطه ویرگول یا بک‌اسلش" }
                  ],
                  improved: [
                      { en: "Enhanced reliability of user management dashboard modals and subscription validation logic", fa: "بهبود پایداری پنجره‌های مدیریتی داشبورد و منطق بررسی اعتبار اشتراک‌ها" }
                  ],
                  notes: []
              },
              "2.5.6.1": {
                  headline: { en: "Multi-IP Management & Crucial Bug Fixes", fa: "مدیریت آی‌پی‌های چندگانه و رفع خطاهای بحرانی" },
                  added: [
                       { en: "Support setting custom config name, custom gateway IP, and custom clean IP for each user dynamically in the Add User modal", fa: "اضافه شدن امکان ثبت نام کانفیگ دلخواه، آی‌پی دروازه اختصاصی و آی‌پی تمیز اختصاصی به صورت مجزا برای هر کاربر در پنجره افزودن کاربر" }
                  ],
                  fixed: [
                      { en: "Fixed a critical JavaScript rollback error ('ReferenceError: proxyIp is not defined') when adding a new user", fa: "رفع خطای بحرانی جاوااسکریپت ('ReferenceError: proxyIp is not defined') هنگام تلاش برای افزودن یک کاربر جدید" }
                  ],
                  improved: [
                      { en: "Streamlined alignment of custom user values with subscription generation", fa: "بهبود همگام‌سازی مقادیر اختصاصی کاربران با فرایند ساخت کانفیگ‌ها در اشتراک" }
                  ],
                  notes: []
              },
              "2.5.6": {
                  headline:                { en: "Multiple Gateway IPs & Flag Matching", fa: "آی‌پی‌های دروازه متعدد و انطباق پرچم" },
                  added: [
                      { en: "Support multi-gateway IP lists (rotated/distributed across generated configs to bypass Cloudflare limits)", fa: "پشتیبانی از لیست‌های آی‌پی دروازه چندگانه (چرخش و توزیع خودکار میان کانفیگ‌ها برای عبور از محدودیت‌های کلودفلر)" },
                      { en: "Proper country flag matching for configs based on the actual gateway IP used", fa: "انطباق صحیح پرچم کشور برای کانفیگ‌ها بر اساس آی‌پی دروازه واقعی استفاده‌شده" }
                  ],
                  fixed: [
                      { en: "Fixed outbound transport and websocket configurations formatting errors", fa: "رفع خطاهای فرمت‌دهی در کانفیگ‌های حمل و نقل خروجی و وب‌ساکت" }
                  ],
                  improved: [
                      { en: "Distributed multiple gateway IPs evenly across subscription sub-configs", fa: "توزیع یکنواخت چندین آی‌پی دروازه میان زیرکانفیگ‌های اشتراک" },
                      { en: "Enhanced IP API resolving and flag caching logic", fa: "بهبود منطق حل‌وفصل و کش پرچم برای آی‌پی‌ها" }
                  ],
                  notes: []
              },
              "2.5.5": {
                  headline: { en: "One-Click Panel Update", fa: "بروزرسانی پنل با یک کلیک" },
                  added: [
                      { en: "Update the panel directly from the admin panel — no need to use Cloudflare dashboard", fa: "بروزرسانی پنل مستقیماً از پنل مدیریت — بدون نیاز به داشبورد کلودفلر" },
                      { en: "One-click deployment inside the panel for quick and easy updates", fa: "نصب با یک کلیک داخل پنل برای بروزرسانی سریع و آسان" },
                  ],
                  fixed: [],
                  improved: [
                      { en: "Improved stability and reliability of the update system", fa: "بهبود پایداری و اطمینان سیستم بروزرسانی" },
                  ],
                  notes: []
              },
              "2.5.4.2": {
                  headline: { en: "Performance Optimization & Background Processing", fa: "بهینه‌سازی عملکرد و پردازش پس‌زمینه" },
                  added: [],
                  fixed: [],
                  improved: [
                      { en: "Improved system performance using smart caching (faster responses and less database load)", fa: "بهبود عملکرد سیستم با استفاده از کش هوشمند (پاسخ‌ سریع‌تر و بار کمتر روی پایگاه داده)" },
                      { en: "Added smart caching system (TTL) for configuration and usage data", fa: "افزودن سیستم کش هوشمند (TTL) برای داده‌های تنظیمات و مصرف" },
                      { en: "Reduced database calls to make the panel faster and more efficient", fa: "کاهش درخواست‌ها به پایگاه داده برای سریع‌تر و کاراتر شدن پنل" },
                      { en: "Background processing added for non-critical tasks to improve speed", fa: "افزودن پردازش پس‌زمینه برای کارهای غیربحرانی جهت بهبود سرعت" },
                  ],
                  notes: []
              },
              "2.5.4.1": {
                  headline: { en: "Security Hotfix — Bot Authorization", fa: "اصلاح امنیتی — احراز هویت ربات" },
                  added: [],
                  fixed: [
                      { en: "Fixed critical issue where unauthorized users could access bot and panel data via Worker", fa: "رفع مشکل بحرانی دسترسی کاربران غیرمجاز به اطلاعات ربات و پنل از طریق Worker" },
                      { en: "Added proper Telegram user ID validation for all Worker-related requests", fa: "افزودن بررسی صحیح آیدی عددی تلگرام برای تمام درخواست‌های مربوط به Worker" },
                  ],
                  improved: [
                      { en: "Only users with approved admin IDs can interact with the bot and access panel data", fa: "فقط کاربرانی که آیدی آن‌ها در لیست ادمین‌ها ثبت شده باشد اجازه دسترسی به ربات و اطلاعات پنل را دارند" },
                      { en: "Unauthorized users now receive a clear access denied message", fa: "کاربران غیرمجاز اکنون پیام خطای دسترسی مناسب دریافت می‌کنند" },
                  ],
                  notes: [
                      { en: "Security update — recommended for all users", fa: "به‌روزرسانی امنیتی — توصیه‌شده برای تمام کاربران" },
                  ]
              },
              "2.5.4": {
                  headline: { en: "Overview Dashboard & Mobile Improvements", fa: "داشبورد نمای کلی و بهبود نمایش در موبایل" },
                  added: [
                      { en: "Added Overview Dashboard as the default home page", fa: "اضافه شدن داشبورد نمای کلی به عنوان صفحه اصلی پنل" },
                      { en: "Added quick statistics and recent activity section", fa: "اضافه شدن بخش آمار سریع و فعالیت‌های اخیر" },
                  ],
                  fixed: [],
                  improved: [
                      { en: "Improved mobile responsiveness of the Overview page", fa: "بهبود نمایش صفحه نمای کلی در موبایل" },
                      { en: "Localized traffic units for Persian language", fa: "نمایش واحد ترافیک به فارسی در صفحه نمای کلی" },
                  ],
                  notes: []
              },
              "2.5.3": {
                  headline: { en: "Telegram Bot Fixes & Formatting Cleanup", fa: "رفع مشکلات ربات تلگرام و اصلاح فرمت‌بندی" },
                  added: [],
                  fixed: [
                      { en: "Fixed admin buttons not showing immediately after /start in some cases", fa: "رفع مشکل نمایش ندادن دکمه‌های مدیر بلافاصله پس از /start در بعضی موارد" },
                      { en: "Fixed subscription link button returning per-user links instead of master link", fa: "رفع مشکل بازگشت لینک‌های کاربری به جای لینک اصلی هنگام فشردن دکمه لینک اشتراک" },
                      { en: "Fixed duplicate messages when clicking Update Usage with unchanged stats", fa: "رفع مشکل ارسال پیام تکراری هنگام فشردن بروزرسانی مصرف بدون تغییر آمار" },
                      { en: "Fixed <code> tags showing as raw text in Telegram messages", fa: "رفع مشکل نمایش تگ‌های <code> به صورت متن خام در پیام‌های تلگرام" },
                      { en: "Fixed subscription links not being clickable in Telegram", fa: "رفع مشکل غیرقابل کلیک بودن لینک‌های اشتراک در تلگرام" },
                  ],
                  improved: [
                      { en: "Subscription links now use tap-to-copy formatting in Telegram", fa: "لینک‌های اشتراک اکنون با فرمت کپی با یک لمس در تلگرام نمایش داده می‌شوند" },
                      { en: "UUIDs now use tap-to-copy formatting in user lists and detail views", fa: "شناسه‌های یکتا اکنون با فرمت کپی با یک لمس در لیست و جزئیات کاربران نمایش داده می‌شوند" },
                      { en: "Bot menu now correctly shows admin options on first interaction after login", fa: "منوی ربات اکنون گزینه‌های مدیریتی را در اولین تعامل پس از ورود به درستی نمایش می‌دهد" },
                      { en: "Update Usage button now edits the existing message instead of sending a new one", fa: "دکمه بروزرسانی مصرف اکنون پیام موجود را ویرایش می‌کند به جای ارسال پیام جدید" },
                  ],
                  notes: [
                      { en: "No breaking changes — fully backward compatible", fa: "بدون تغییرات ناسازگار — کاملاً سازگار با نسخه‌های قبلی" },
                  ]
              },
              "2.5.2": {
                  headline: { en: "Modal Responsiveness & Mobile UX", fa: "واکنش‌گرایی مودال و تجربه کاربری موبایل" },
                  added: [],
                  fixed: [],
                  improved: [
                      { en: "Improved Add/Edit User modal responsiveness on all screen sizes", fa: "بهبود واکنش‌گرایی مودال افزودن/ویرایش کاربر در تمام اندازه‌های صفحه" },
                      { en: "Added sticky action buttons in modals for better mobile support", fa: "افزودن دکمه‌های شناور در مودال‌ها برای پشتیبانی بهتر از موبایل" },
                      { en: "Enhanced scrolling behavior — form content scrolls independently while buttons stay visible", fa: "بهبود رفتار اسکرول — محتوای فرم به‌طور مستقل اسکرول می‌شود در حالی که دکمه‌ها قابل مشاهده باقی می‌مانند" },
                      { en: "Improved overall user experience when managing subscribers", fa: "بهبود تجربه کاربری هنگام مدیریت مشترکین" },
                  ],
                  notes: [
                      { en: "No breaking changes — fully backward compatible", fa: "بدون تغییرات ناسازگار — کاملاً سازگار با نسخه‌های قبلی" },
                  ]
              },
              "2.5.1": {
                  headline: { en: "Simplified Panel Management & Bot Stability", fa: "مدیریت ساده‌شده پنل و پایداری ربات" },
                  added: [
                      { en: "Web login signal system — bot auto-detects the last active web-logged panel", fa: "سیستم سیگنال ورود وب — ربات به‌طور خودکار آخرین پنل واردشده از وب را شناسایی می‌کند" },
                      { en: "Login sync endpoint (/tg/sync_panel) for remote panels to notify the hub on admin login", fa: "نقطه پایانی همگام‌سازی ورود (/tg/sync_panel) برای اطلاع‌رسانی پنل‌های راهدور به هاب هنگام ورود مدیر" },
                      { en: "Hub panel URL config (hubPanelUrl) for remote panels to signal login events", fa: "پیکربندی آدرس هاب پنل (hubPanelUrl) برای ارسال سیگنال ورود از پنل‌های راهدور" },
                      { en: "Full user management via Telegram bot (create, edit, delete, search, disable, re-enable)", fa: "مدیریت کامل کاربران از طریق ربات تلگرام (ایجاد، ویرایش، حذف، جستجو، غیرفعال‌سازی، فعال‌سازی مجدد)" },
                      { en: "HTTP REST API for all user operations at /api/users (GET, POST, PUT, DELETE)", fa: "API جدید REST برای تمام عملیات کاربران در /api/users" },
                      { en: "Statistics API at /api/stats with user counts, traffic totals, and system status", fa: "API آمار در /api/stats با تعداد کاربران، مجموع ترافیک و وضعیت سیستم" },
                  ],
                  fixed: [
                      { en: "Removed multi-panel selection system that caused session confusion and incorrect panel switching", fa: "حذف سیستم انتخاب چندپنلی که باعث سردرگمی نشست و جابجایی نادرست پنل می‌شد" },
                      { en: "Fixed bot not responding after pressing /start due to stale step state", fa: "رفع مشکل پاسخ ندادن ربات پس از فشار دادن /start به دلیل وضعیت مرحله قدیمی" },
                      { en: "Fixed panel context mixing when switching between panels", fa: "رفع مشکل ترکیب زمینه پنل هنگام جابجایی بین پنل‌ها" },
                      { en: "Fixed race condition in bot state persistence from non-blocking D1 writes", fa: "رفع مشکل شرایط مسابقه در ماندگاری وضعیت ربات ناشی از نوشتن غیرهمزمان D1" },
                  ],
                  improved: [
                      { en: "/start now directly opens panel management based on last web login — no panel selection menu", fa: "/start اکنون مستقیماً مدیریت پنل را بر اساس آخرین ورود وب باز می‌کند — بدون منوی انتخاب پنل" },
                      { en: "Bot automatically links Telegram session to the last active web-logged panel", fa: "ربات به‌طور خودکار نشست تلگرام را به آخرین پنل فعال واردشده از وب متصل می‌کند" },
                      { en: "Simplified bot logic with clean 1-to-1 mapping between web login and Telegram session", fa: "ساده‌سازی منطق ربات با نگاشت یک‌به‌یک بین ورود وب و نشست تلگرام" },
                      { en: "Telegram bot main menu redesigned with inline keyboard layout for mobile-first management", fa: "منوی اصلی ربات تلگرام با طرح‌بندی کیبورد درون‌خطی برای مدیریت موبایل‌محور بازطراحی شد" },
                  ],
                  notes: [
                      { en: "Single-panel mode works more reliably — it is recommended to use one Telegram bot per panel for best stability", fa: "حالت تک‌پنلی پایدارتر است — توصیه می‌شود برای بهترین پایداری از یک ربات تلگرام برای هر پنل استفاده کنید" },
                      { en: "For multi-panel setups: set hubPanelUrl on each remote panel to enable automatic login sync", fa: "برای تنظیمات چندپنلی: hubPanelUrl را روی هر پنل راهدور تنظیم کنید تا همگام‌سازی خودکار ورود فعال شود" },
                      { en: "Each panel having its own dedicated bot improves session accuracy and prevents panel mix-up issues", fa: "داشتن ربات اختصاصی برای هر پنل، دقت نشست را بهبود می‌دهد و از مشکلات ترکیب پنل جلوگیری می‌کند" },
                      { en: "API endpoints are authenticated via Master Key (Bearer token or ?key= parameter)", fa: "نقاط پایانی API از طریق کلید اصلی احراز هویت می‌شوند (توکن Bearer یا پارامتر ?key=)" },
                  ]
              },
              "2.5.0": {
                  headline: { en: "User Auto-Disable & Management Improvements", fa: "غیرفعال‌سازی خودکار کاربر و بهبود مدیریت" },
                  added: [
                      { en: "Automatic user disable on traffic limit exceeded", fa: "غیرفعال‌سازی خودکار کاربر هنگام اتمام محدودیت ترافیک" },
                      { en: "Automatic user disable on expiration date reached", fa: "غیرفعال‌سازی خودکار کاربر هنگام رسیدن به تاریخ انقضا" },
                      { en: "Activity log and Telegram notification for auto-disabled users", fa: "ثبت در گزارش فعالیت و ارسال اعلان تلگرام برای کاربران غیرفعال شده خودکار" },
                      { en: "Recently Disabled Users notification panel in Users tab", fa: "پنل اعلان کاربران اخیراً غیرفعال شده در بخش کاربران" },
                      { en: "Status filter dropdown (All/Active/Paused/Auto-Disabled)", fa: "فیلتر وضعیت (همه/فعال/متوقف/غیرفعال خودکار)" },
                      { en: "Auto-Disabled statistics card in dashboard", fa: "کارت آمار غیرفعال‌سازی خودکار در داشبورد" },
                  ],
                  fixed: [
                      { en: "Expired users are now disabled instead of deleted", fa: "کاربران منقضی شده اکنون غیرفعال می‌شوند به جای حذف" },
                      { en: "Users exceeding traffic limits are preserved in panel", fa: "کاربرانی که محدودیت ترافیک را رد می‌کنند در پنل حفظ می‌شوند" },
                  ],
                  improved: [
                      { en: "User data, statistics, and history are now preserved", fa: "داده‌ها، آمار و تاریخچه کاربران اکنون حفظ می‌شود" },
                      { en: "Account renewal workflow for administrators", fa: "فرآیند تمدید حساب برای مدیران" },
                  ],
                  notes: [
                      { en: "Re-enabling a user clears the auto-disable reason", fa: "فعال‌سازی مجدد کاربر، دلیل غیرفعال‌سازی خودکار را پاک می‌کند" },
                  ]
              },
              "2.4.9": {
                  headline: { en: "Custom Protocol & Port Configuration", fa: "پیکربندی پروتکل و پورت سفارشی" },
                  added: [
                      { en: "Custom protocol mode per user (VLESS/Beta/Both)", fa: "حالت پروتکل سفارشی برای هر کاربر (VLESS/Beta/هر دو)" },
                      { en: "Custom port configuration per user", fa: "پیکربندی پورت سفارشی برای هر کاربر" },
                      { en: "Maximum configs limit per user", fa: "محدودیت حداکثر کانفیگ برای هر کاربر" },
                  ],
                  fixed: [],
                  improved: [
                      { en: "User management panel interface", fa: "رابط کاربری پنل مدیریت کاربران" },
                  ],
                  notes: []
              }
          };

          function renderChangelog(version) {
              const container = document.getElementById('modal-changelog-container');
              if (!container) return;

              const data = CHANGELOG_DATA[version];
              if (!data) {
                  container.innerHTML = '<p class="text-slate-400 text-xs">' + (i18n[lang]?.no_changelog || 'No changelog available for this version.') + '</p>';
                  return;
              }

              const t = (key) => i18n[lang]?.[key] || i18n['en']?.[key] || key;
              let html = '';

              if (data.headline) {
                  const headlineEl = document.getElementById('modal-version-headline');
                  if (headlineEl) headlineEl.textContent = data.headline[lang] || data.headline['en'];
              }

              const sections = [
                  { key: 'added', icon: '✨', color: 'emerald', items: data.added },
                  { key: 'fixed', icon: '🔧', color: 'blue', items: data.fixed },
                  { key: 'improved', icon: '⚡', color: 'violet', items: data.improved },
                  { key: 'changed', icon: '🔄', color: 'amber', items: data.changed },
                  { key: 'note', icon: '⚠️', color: 'red', items: data.notes },
              ];

              sections.forEach(section => {
                  if (section.items && section.items.length > 0) {
                      html += '<div class="mb-4">';
                      html += '<div class="flex items-center gap-2 mb-2">';
                      html += '<span class="text-sm">' + section.icon + '</span>';
                      html += '<h5 class="text-xs font-bold text-' + section.color + '-600 dark:text-' + section.color + '-400 uppercase tracking-wider">' + t('changelog_' + section.key) + '</h5>';
                      html += '</div>';
                      html += '<div class="space-y-1.5 ps-6">';
                      section.items.forEach(item => {
                          html += '<div class="flex items-start gap-2">';
                          html += '<span class="text-' + section.color + '-400 mt-1.5">•</span>';
                          html += '<span class="text-xs text-slate-600 dark:text-slate-300">' + (item[lang] || item['en']) + '</span>';
                          html += '</div>';
                      });
                      html += '</div></div>';
                  }
              });

              container.innerHTML = html || '<p class="text-slate-400 text-xs">' + (i18n[lang]?.no_changes || 'No changes documented.') + '</p>';
          }

          let lang = localStorage.getItem('lang') || 'fa';
          let sessionKey = "", baseRoute = window.location.pathname.split('/dash')[0];
          let hostName = window.location.hostname, localUUID = "";

          window.addEventListener('DOMContentLoaded', () => {
              let savedSession = localStorage.getItem('nahan_session');
              if (savedSession) {
                  try {
                      let parsed = JSON.parse(savedSession);
                      if (parsed && parsed.expiry && Date.now() < parsed.expiry) {
                           sessionKey = parsed.key;
                           doLogin(true).then(() => loadDashboard());
                      } else {
                          localStorage.removeItem('nahan_session');
                      }
                  } catch(e){}
              }
              checkVersionPopup();
          });

          function applyLang() {
              document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr'; document.documentElement.lang = lang;
              document.getElementById('lang-toggle').innerText = lang === 'fa' ? 'EN' : 'فا';
              document.querySelectorAll('[data-i18n]').forEach(el => {
                  const key = el.getAttribute('data-i18n');
                  if (i18n[lang] && i18n[lang][key] !== undefined && i18n[lang][key] !== null) {
                      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                          el.placeholder = i18n[lang][key];
                      } else {
                          if (key.startsWith('html_') || /<[a-z][\\s\\S]*>/i.test(i18n[lang][key])) {
                              el.innerHTML = i18n[lang][key];
                          } else {
                              el.innerText = i18n[lang][key];
                          }
                      }
                  }
              });
              document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
                  const key = el.getAttribute('data-i18n-placeholder');
                  if (i18n[lang] && i18n[lang][key] !== undefined && i18n[lang][key] !== null) {
                      el.placeholder = i18n[lang][key];
                  }
              });
              const gbUnit = i18n[lang]?.ov_gb_unit || 'GB';
              ['ov-total-traffic','ov-today-traffic'].forEach(id => {
                  const el = document.getElementById(id);
                  if (el && el.textContent.trim() === '- GB') el.textContent = '- ' + gbUnit;
              });
              const statTrafficEl = document.getElementById('stat-total-traffic');
              if (statTrafficEl && statTrafficEl.textContent.trim() === '0 GB') statTrafficEl.textContent = '0 ' + gbUnit;
          }
          function toggleLang() {
              lang = lang === 'fa' ? 'en' : 'fa';
              localStorage.setItem('lang', lang);
              applyLang();
              updateTitle();
              updateUI();
              try {
                  const m = document.getElementById('modal-version-update');
                  if (m && !m.classList.contains('hidden')) {
                      renderChangelog(CURRENT_VERSION);
                  }
              } catch(e){}
              try { renderUsersTable(); } catch(e){}
              try { renderLinkedNodes(); } catch(e){}
              try { renderFakeConfigs(window._fakeConfigs); } catch(e){}
          }
          applyLang();

          if (localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
              document.documentElement.classList.add('dark');
          } else {
              document.documentElement.classList.remove('dark');
          }

          function toggleTheme() {
              document.documentElement.classList.toggle('dark');
              localStorage.setItem('theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
          }

          function checkVersionPopup() {
              const popupKey = \`nahan_shown_v__CURRENT_VERSION__\`;
              if (!localStorage.getItem(popupKey)) {
                  setTimeout(() => {
                      const badge = document.getElementById('modal-version-badge');
                      if (badge) badge.textContent = 'v' + CURRENT_VERSION;
                      renderChangelog(CURRENT_VERSION);
                      const m = document.getElementById('modal-version-update');
                      if (m) {
                          m.classList.remove('hidden');
                          m.classList.add('flex');
                      }
                  }, 800);
              }
          }

          function closeVersionModal() {
              const m = document.getElementById('modal-version-update');
              if (m) {
                  m.classList.add('hidden');
                  m.classList.remove('flex');
              }
              const popupKey = \`nahan_shown_v__CURRENT_VERSION__\`;
              localStorage.setItem(popupKey, 'true');
          }

          function updateTitle() {
              const activeTab = document.querySelector('.nav-item.active span');
              if(activeTab) document.getElementById('view-title').innerText = activeTab.innerText;
          }

          let dashboardInterval = null;
          let networkInterval = null;
          function switchTab(tab) {
            ['overview','info','network','settings','advanced','logs','users','help'].forEach(t => {
                  const view = document.getElementById('view-'+t);
                  const deskBtn = document.getElementById('tab-'+t);
                  const mobBtn = document.getElementById('mob-tab-'+t);
                  if (tab === t) {
                      view.classList.remove('hidden'); view.classList.add('block', 'fade-in');
                      if(deskBtn) deskBtn.classList.add('active');
                      if(mobBtn) mobBtn.classList.add('active');
                  } else {
                      view.classList.add('hidden'); view.classList.remove('block', 'fade-in');
                      if(deskBtn) deskBtn.classList.remove('active');
                      if(mobBtn) mobBtn.classList.remove('active');
                  }
              });
            document.getElementById('view-add-user').classList.add('hidden');
            document.getElementById('view-edit-user').classList.add('hidden');
            var sc = document.querySelector('.scroll-content');
            if (sc) {
                sc.style.overflow = '';
                sc.classList.remove('flex', 'flex-col');
                if (sc.firstElementChild) sc.firstElementChild.classList.remove('flex-1', 'min-h-0', 'flex', 'flex-col');
                sc.scrollTop = 0;
            }
            updateTitle();
            
            if(dashboardInterval) { clearInterval(dashboardInterval); dashboardInterval = null; }
            if(networkInterval) { clearInterval(networkInterval); networkInterval = null; }
            
            if(tab === 'overview') {
                loadDashboard();
                dashboardInterval = setInterval(loadDashboard, 15000);
            }
            if(tab === 'logs') loadLogs();
            if(tab === 'network') {
                doLogin(true);
                networkInterval = setInterval(()=>doLogin(true), 15000);
            }
          }

        function toggleFAQ(button) {
            const content = button.nextElementSibling;
            const svg = button.querySelector('svg');
            if (content.classList.contains('hidden')) {
                content.classList.remove('hidden');
                svg.classList.add('rotate-180');
            } else {
                content.classList.add('hidden');
                svg.classList.remove('rotate-180');
            }
        }

        function filterFAQs() {
            const query = document.getElementById('faq-search').value.toLowerCase();
            const items = document.querySelectorAll('.faq-item');
            items.forEach(item => {
                const text = item.textContent.toLowerCase();
                if (text.includes(query)) {
                    item.classList.remove('hidden');
                } else {
                    item.classList.add('hidden');
                }
            });
        }

        async function loadLogs() {
            const container = document.getElementById('logs-container');
            if(!container) return;
            container.innerHTML = '<p class="text-sm text-slate-400 text-center py-4">' + (i18n[lang]?.loading_logs || 'Loading logs...') + '</p>';
            try {
                const res = await fetch(baseRoute + '/api/logs', { method: 'POST', body: JSON.stringify({ key: sessionKey }) });
                const data = await res.json();
                if (data.success && data.logs) {
                    if (data.logs.length === 0) {
                        container.innerHTML = '<p class="text-sm text-slate-400 text-center py-4">' + (i18n[lang]?.no_activity_logs || 'No activity logs found.') + '</p>';
                        return;
                    }
                    let logsHtml = '';
                    data.logs.forEach(log => {
                        const dateStr = new Date(log.ts).toLocaleString('en-US', {hour12: false});
                        logsHtml += \`<div class="flex flex-col sm:flex-row sm:items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-darkborder/50 gap-2"><div><p class="text-sm font-bold text-slate-700 dark:text-slate-200">\${log.type}</p><p class="text-xs text-slate-500 truncate max-w-[200px] sm:max-w-xs" title="\${log.detail}">\${log.detail}</p></div><span class="text-[10px] font-mono text-slate-400 bg-[var(--color-surface)]  px-2 py-1 rounded shrink-0">\${dateStr}</span></div>\`;
                    });
                    container.innerHTML = logsHtml;
                } else {
                    container.innerHTML = '<p class="text-sm text-red-400 text-center py-4">Failed to load logs.</p>';
                }
            } catch (err) {
                container.innerHTML = '<p class="text-sm text-red-400 text-center py-4">Error loading logs.</p>';
            }
        }

        async function loadDashboard() {
            try {
                const [statsRes, logsRes] = await Promise.all([
                    fetch(baseRoute + '/api/stats', { method: 'GET', headers: { 'Authorization': 'Bearer ' + sessionKey } }),
                    fetch(baseRoute + '/api/logs', { method: 'POST', body: JSON.stringify({ key: sessionKey }) })
                ]);
                const statsData = await statsRes.json();
                const logsData = await logsRes.json();

                if (statsData.success && statsData.stats) {
                    const s = statsData.stats;
                    document.getElementById('ov-total-users').textContent = s.users.total;
                    document.getElementById('ov-active-users').textContent = s.users.active;
                    document.getElementById('ov-paused-users').textContent = s.users.paused;
                    document.getElementById('ov-auto-disabled').textContent = s.users.autoDisabled;
                    document.getElementById('ov-expired-users').textContent = s.users.expired;
                    document.getElementById('ov-total-traffic').textContent = s.traffic.totalGB + ' ' + (i18n[lang]?.ov_gb_unit || 'GB');
                    document.getElementById('ov-total-reqs').textContent = s.traffic.totalRequests.toLocaleString();
                    document.getElementById('ov-today-traffic').textContent = s.traffic.dailyGB + ' ' + (i18n[lang]?.ov_gb_unit || 'GB');
                    document.getElementById('ov-today-reqs').textContent = s.traffic.dailyRequests.toLocaleString();
                    document.getElementById('ov-active-conns').textContent = s.system.activeConnections;
                    
                    document.getElementById('ov-version').textContent = 'v' + s.system.version;
                    
                    const usageCont = document.getElementById('usage-metrics-container');
                    if(usageCont && statsData.stats.usage && window.nahanProfiles) {
                        let usageHtml = '';
                        window.nahanProfiles.forEach(p => {
                            let hash = p.id.replace(/-/g, '').toLowerCase();
                            let use = statsData.stats.usage[hash];
                            if(use) {
                                let timeStr = new Date(use.last).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit', second:'2-digit'});
                                usageHtml += \`<div class="flex items-center justify-between p-3 border-b border-slate-100 dark:border-darkborder/50 last:border-0"><div class="flex flex-col"><span class="text-sm font-bold text-slate-700 dark:text-white">\${p.name}</span><span class="text-[10px] text-slate-400 font-mono">\${p.id.split('-')[0]}...</span></div><div class="flex flex-col items-end"><span class="text-xs font-bold text-emerald-500">\${use.connects} Conns</span><span class="text-[10px] text-slate-400">\${timeStr}</span></div></div>\`;
                            }
                        });
                        if(usageHtml) usageCont.innerHTML = usageHtml;
                    }

                }

                const actList = document.getElementById('ov-activity-list');
                if (logsData.success && logsData.logs && logsData.logs.length > 0) {
                    let actHtml = '';
                    logsData.logs.slice(0, 8).forEach(log => {
                        const dateStr = new Date(log.ts).toLocaleString('en-US', {hour12: false});
                        const typeColors = { 'Auth Success': 'bg-emerald-500', 'Auth Failed': 'bg-red-500', 'User Created': 'bg-blue-500', 'User Deleted': 'bg-red-500', 'User Toggled': 'bg-amber-500', 'User Updated': 'bg-indigo-500', 'User Auto-Disabled': 'bg-red-500', 'Traffic Reset': 'bg-cyan-500', 'Config Changed': 'bg-violet-500' };
                        const dotColor = typeColors[log.type] || 'bg-slate-400';
                        actHtml += '<div class="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl"><div class="w-2 h-2 rounded-full shrink-0 ' + dotColor + '"></div><div class="flex-1 min-w-0"><p class="text-sm font-semibold text-slate-700 dark:text-slate-200 truncate">' + log.type + '</p><p class="text-[11px] text-slate-400 truncate">' + log.detail + '</p></div><span class="text-[10px] font-mono text-slate-400 shrink-0">' + dateStr + '</span></div>';
                    });
                    actList.innerHTML = actHtml;
                } else {
                    actList.innerHTML = '<p class="text-sm text-slate-400 text-center py-6">' + (i18n[lang]?.no_recent_activity || 'No recent activity.') + '</p>';
                }
            } catch (err) {
                console.error('Dashboard load error:', err);
            }
            loadApiKeys();
        }

          function copyData(id) {
              const input = document.getElementById(id); input.select(); navigator.clipboard.writeText(input.value);
              const toast = document.getElementById('copy-toast');
              toast.style.transform = 'translate(-50%, 0)'; toast.style.opacity = '1';
              setTimeout(() => { toast.style.transform = 'translate(-50%, -5rem)'; toast.style.opacity = '0'; }, 2000);
          }

          function copyToClipboard(text) {
              navigator.clipboard.writeText(text).then(() => {
                  showToast(lang === 'fa' ? 'کپی شد!' : 'Copied!', 'success');
              }).catch(() => {
                  showToast(lang === 'fa' ? 'خطا در کپی' : 'Copy failed', 'error');
              });
          }

          function showQR(name, url) {
              document.getElementById('qr-modal-title').innerText = name;
              document.getElementById('qr-modal-img').src = "https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=" + encodeURIComponent(url);
              document.getElementById('qr-modal-link').innerText = url;
              document.getElementById('qr-modal').classList.remove('hidden');
              document.getElementById('qr-modal').classList.add('flex');
          }

          window.toggleAccordion = function(btn) {
              const card = btn.closest('[data-accordion]');
              if (!card) return;
              const content = card.querySelector('[data-accordion-content]');
              const icon = btn.querySelector('.accordion-icon');
              const isOpen = content.style.visibility === 'visible';

              content.style.transition = 'max-height 0.3s ease, visibility 0.3s ease';

              if (isOpen) {
                  content.style.maxHeight = content.scrollHeight + 'px';
                  requestAnimationFrame(() => {
                      content.style.maxHeight = '0';
                      content.style.visibility = 'hidden';
                  });
                  icon.style.transform = 'rotate(0deg)';
              } else {
                  content.style.visibility = 'visible';
                  content.style.maxHeight = content.scrollHeight + 'px';
                  icon.style.transform = 'rotate(180deg)';
                  setTimeout(() => { if (content.style.visibility === 'visible') content.style.maxHeight = 'none'; }, 350);
              }
          }

          window.handleCopy = function handleCopy(btn) {
              copyData('sync-' + btn.dataset.id);
          }
          window.handleQR = function handleQR(btn) {
              showQR(btn.dataset.name, document.getElementById('sync-' + btn.dataset.id).value);
          }

          function closeQRModal() {
              document.getElementById('qr-modal').classList.add('hidden');
              document.getElementById('qr-modal').classList.remove('flex');
          }

          function updateUI() {
              try {
                  let portsStr = Array.from(document.getElementById('cfg-port').selectedOptions).map(o=>o.value).join(',');
                  let port = portsStr ? portsStr.split(',')[0] : '443';
                  let proto = document.getElementById('cfg-proto').value === 'beta' ? String.fromCharCode(116, 114, 111, 106, 97, 110) : String.fromCharCode(118, 108, 101, 115, 115);
                  let rawIps = document.getElementById('cfg-ips').value || "";

                  let ipsList = rawIps.replace(/,/g, '\\n').replace(/;/g, '\\n').split('\\n').map(s=>s.trim()).filter(Boolean);
                  let finalIP = ipsList.length > 0 ? ipsList[0] : (hostName.endsWith('.pages.dev') ? 'time.is' : hostName);

                  let fp = document.getElementById('cfg-fp').value;
                  let path = encodeURI("/" + document.getElementById('cfg-path').value);
                  let sec = ["80","8080"].includes(port) ? "none" : "tls";

                  let rawLink = proto + "://" + localUUID + "@" + finalIP + ":" + port + "?encryption=none&security=" + sec + "&sni=" + hostName + "&fp=" + fp + "&type=ws&host=" + hostName + "&path=" + path;
                  if (document.getElementById('cfg-ech').checked) rawLink += "&ech=" + encodeURIComponent("cloudflare-ech.com+https://dns.google/dns-query");
                  rawLink += "#" + hostName;

                  // FIX: Check if elements exist
                  const linkEl = document.getElementById('link-direct');
                  if (linkEl) linkEl.value = rawLink;

                  const qrEl = document.getElementById('qr-code');
                  if (qrEl) qrEl.src = "https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=" + encodeURIComponent(rawLink);

                  let totalIps = ipsList.length === 0 ? 1 : ipsList.length;
                  let tCfg = totalIps * 2;
                  document.getElementById('ip-count-badge').innerText = lang === 'fa' ? (tCfg + ' کانفیگ تولید شد') : (tCfg + ' Configs Active');
              } catch(e) { console.error(e); }
          }

          function logout() {
              localStorage.removeItem('nahan_session');
              window.location.reload();
          }

          function showAddNodeModal() {
              document.getElementById('modal-add-node').classList.remove('hidden');
              document.getElementById('add-node-url').value = '';
              document.getElementById('add-node-apikey').value = '';
              document.getElementById('add-node-url').focus();
          }

          function commitAddNode() {
              const url = document.getElementById('add-node-url').value.trim();
              const apiKey = document.getElementById('add-node-apikey').value.trim();
              if (!url || !apiKey) {
                  const t = i18n[lang] || i18n['en'];
                  alert(t.add_node_invalid || 'Please enter both URL and API Key.');
                  return;
              }
              if (!window.nahanConfig) window.nahanConfig = {};
              if (!Array.isArray(window.nahanConfig.linkedPanels)) window.nahanConfig.linkedPanels = [];
              window.nahanConfig.linkedPanels.push({ url, apiKey });
              document.getElementById('modal-add-node').classList.add('hidden');
              document.getElementById('add-node-url').value = '';
              document.getElementById('add-node-apikey').value = '';
              renderLinkedNodes();
              doSaveDirectly();
          }

          function removeLinkedNode(idx) {
              if (!window.nahanConfig || !Array.isArray(window.nahanConfig.linkedPanels)) return;
              window.nahanConfig.linkedPanels.splice(idx, 1);
              renderLinkedNodes();
          }

          function renderLinkedNodes() {
              const list = document.getElementById('linked-nodes-list');
              if (!list) return;
              const panels = (window.nahanConfig && Array.isArray(window.nahanConfig.linkedPanels)) ? window.nahanConfig.linkedPanels : [];
              if (panels.length === 0) {
                  list.innerHTML = '<p class="text-xs text-slate-400 dark:text-slate-500 italic">' + ((i18n[lang] || i18n['en']).no_nodes_advanced || 'No external nodes added yet.') + '</p>';
                  return;
              }
              list.innerHTML = panels.map((p, i) => \`
                  <div class="flex items-center justify-between gap-2 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-darkborder/50">
                      <div class="min-w-0 flex-1">
                          <p class="text-sm font-mono font-bold text-slate-700 dark:text-slate-200 truncate">\${p.url}</p>
                          <p class="text-[11px] text-slate-400 dark:text-slate-500 font-mono truncate">\${p.apiKey.substring(0, 12)}...</p>
                      </div>
                      <button onclick="removeLinkedNode(\${i})" class="p-1.5 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-colors shrink-0" title="Remove">
                          <svg class="w-3.5 h-3.5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                      </button>
                  </div>
              \`).join('');
          }

          function renderFakeConfigs(configs) {
              const list = document.getElementById('fake-configs-list');
              if (!list) return;
              list.innerHTML = '';
              if (!configs || configs.length === 0) {
                  configs = [
                      { name: "📊 {usage}", enabled: true },
                      { name: "📅 {expiry}", enabled: true }
                  ];
              }
              configs.forEach((cfg, idx) => {
                  const item = document.createElement('div');
                  item.className = 'flex items-center gap-2 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-darkborder/50';
                  item.innerHTML = \`
                      <div class="relative inline-flex items-center cursor-pointer shrink-0">
                          <input type="checkbox" \${cfg.enabled ? 'checked' : ''} onchange="toggleFakeConfig(\${idx})" class="sr-only peer">
                          <div class="w-9 h-5 bg-slate-300 dark:bg-slate-600 rounded-full peer peer-checked:after:translate-x-4 rtl:peer-checked:after:-translate-x-4 peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-[var(--color-surface)] after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                      </div>
                      <input type="text" value="\${cfg.name.replace(/"/g, '&quot;')}" onchange="updateFakeConfigName(\${idx}, this.value)" class="flex-1 min-w-0 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-darkborder bg-[var(--color-surface)] dark:bg-slate-900 focus:border-primary outline-none text-sm font-mono">
                      <button onclick="moveFakeConfig(\${idx}, -1)" class="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors shrink-0" title="Move up">
                          <svg class="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"></path></svg>
                      </button>
                      <button onclick="moveFakeConfig(\${idx}, 1)" class="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors shrink-0" title="Move down">
                          <svg class="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                      </button>
                      <button onclick="removeFakeConfig(\${idx})" class="p-1.5 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-colors shrink-0" title="Remove">
                          <svg class="w-3.5 h-3.5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                      </button>
                  \`;
                  list.appendChild(item);
              });
              window._fakeConfigs = configs;
          }

          function addFakeConfig() {
              if (!window._fakeConfigs) window._fakeConfigs = [];
              window._fakeConfigs.push({ name: "Custom Entry", enabled: true });
              renderFakeConfigs(window._fakeConfigs);
          }

          function removeFakeConfig(idx) {
              if (!window._fakeConfigs) return;
              window._fakeConfigs.splice(idx, 1);
              renderFakeConfigs(window._fakeConfigs);
          }

          function toggleFakeConfig(idx) {
              if (!window._fakeConfigs || !window._fakeConfigs[idx]) return;
              window._fakeConfigs[idx].enabled = !window._fakeConfigs[idx].enabled;
          }

          function updateFakeConfigName(idx, value) {
              if (!window._fakeConfigs || !window._fakeConfigs[idx]) return;
              window._fakeConfigs[idx].name = value;
          }

          function moveFakeConfig(idx, direction) {
              if (!window._fakeConfigs) return;
              const newIdx = idx + direction;
              if (newIdx < 0 || newIdx >= window._fakeConfigs.length) return;
              const temp = window._fakeConfigs[idx];
              window._fakeConfigs[idx] = window._fakeConfigs[newIdx];
              window._fakeConfigs[newIdx] = temp;
              renderFakeConfigs(window._fakeConfigs);
          }

          function getFakeConfigsFromUI() {
              return window._fakeConfigs || [
                  { name: "📊 {usage}", enabled: true },
                  { name: "📅 {expiry}", enabled: true }
              ];
          }

          // Export active page inputs configuration
          function exportConfig() {
              const el = id => document.getElementById(id);
              const payload = {
                  mode: el('cfg-proto').value, socketPorts: Array.from(el('cfg-port').selectedOptions).map(o=>o.value).join(','), deviceId: el('cfg-uuid').value,
                  apiRoute: el('cfg-path').value, masterKey: el('cfg-pass').value, agent: el('cfg-fp').value,
                   resolveIp: el('cfg-dns').value, customDns: el('cfg-custom-dns').value ? el('cfg-custom-dns').value : 'https://cloudflare-dns.com/dns-query', cleanIps: el('cfg-ips').value, maintenanceHost: el('cfg-fake') ? el('cfg-fake').value : '', backupRelay: el('cfg-relay').value, customRouting: el('cfg-custom-routing') ? el('cfg-custom-routing').value : '', upstreamUri: el('cfg-upstream') ? el('cfg-upstream').value.trim() : '', nat64Prefix: el('cfg-nat64') ? el('cfg-nat64').value : '', enableDirectConfigs: el('cfg-direct-configs') ? el('cfg-direct-configs').checked : false, syncApiKey: el('cf...ey') ? el('cfg-sync-api-key').value.trim() : '', autoUpdate: el('cfg-auto-update') ? el('cfg-auto-update').checked : false, autoUpdateFormat: document.querySelector('input[name="auto-update-format"]:checked')?.value || 'normal',
                   enableOpt1: el('cfg-tfo').checked, enableOpt2: el('cfg-ech').checked,
                   tgToken: el('cfg-tg-token').value, tgChatId: el('cfg-tg-chat').value, tgAdminId: el('cfg-tg-admin').value,
                  cfAccountId: el('cfg-cf-acc').value, cfApiToken: el('cfg-cf-token').value,
                  cfWorkerName: el('cfg-cf-worker').value,
                  isPaused: el('cfg-pause').checked, silentAlerts: el('cfg-silent').checked,
                  githubRepo: el('cfg-github-repo').value,
                  subUserAgent: el('cfg-sub-ua').value,
                  customPanelUrl: el('cfg-custom-panel-url').value,
                  fakeConfigs: getFakeConfigsFromUI(),
                  linkedPanels: (window.nahanConfig && Array.isArray(window.nahanConfig.linkedPanels)) ? window.nahanConfig.linkedPanels : []
              };
              const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(payload, null, 2));
              const dlAnchor = document.createElement('a');
              dlAnchor.setAttribute("href", dataStr);
              dlAnchor.setAttribute("download", "nahan-gateway-config.json");
              document.body.appendChild(dlAnchor);
              dlAnchor.click();
              dlAnchor.remove();
          }

          // Import backup json to overwrite config inputs
          function importConfig(event) {
              const file = event.target.files[0];
              if (!file) return;
              const reader = new FileReader();
              reader.onload = function(e) {
                  try {
                      const conf = JSON.parse(e.target.result);
                      const mapId = (id, val) => { const el = document.getElementById(id); if (el && val !== undefined) el.value = val; };
                      mapId('cfg-proto', conf.mode);
                      let pList = (conf.socketPorts || conf.socketPort || '443').split(',');
                      Array.from(document.getElementById('cfg-port').options).forEach(o => o.selected = pList.includes(o.value));
                      mapId('cfg-uuid', conf.deviceId);
                      mapId('cfg-path', conf.apiRoute);
                      mapId('cfg-pass', conf.masterKey);
                      mapId('cfg-fp', conf.agent);
                      mapId('cfg-dns', conf.resolveIp);
                      mapId('cfg-custom-dns', conf.customDns);
                      mapId('cfg-ips', conf.cleanIps);
                      mapId('cfg-fake', conf.maintenanceHost);
                      mapId('cfg-relay', 'cfg-custom-routing', conf.backupRelay);
                      mapId('cfg-custom-routing', conf.customRouting);
                      if(document.getElementById('cfg-upstream')) document.getElementById('cfg-upstream').value = conf.upstreamUri || '';

                      mapId('cfg-tg-token', conf.tgToken);
                      mapId('cfg-tg-chat', conf.tgChatId);
                      mapId('cfg-tg-admin', conf.tgAdminId);
                      mapId('cfg-cf-acc', conf.cfAccountId);
                      mapId('cfg-cf-token', conf.cfApiToken);
                      mapId('cfg-cf-worker', conf.cfWorkerName);
                      mapId('cfg-github-repo', conf.githubRepo);
                      mapId('cfg-sub-ua', conf.subUserAgent);
                      mapId('cfg-custom-panel-url', conf.customPanelUrl);

                      if (conf.enableOpt1 !== undefined) document.getElementById('cfg-tfo').checked = conf.enableOpt1;
                      if (conf.enableOpt2 !== undefined) document.getElementById('cfg-ech').checked = conf.enableOpt2;
                      if (conf.isPaused !== undefined) document.getElementById('cfg-pause').checked = conf.isPaused;
                      if (conf.silentAlerts !== undefined) document.getElementById('cfg-silent').checked = conf.silentAlerts;
                      mapId('cfg-nat64', conf.nat64Prefix);
                      if (conf.enableDirectConfigs !== undefined && document.getElementById('cfg-direct-configs')) document.getElementById('cfg-direct-configs').checked = conf.enableDirectConfigs;
                      if (document.getElementById('cfg-sync-api-key')) document.getElementById('cfg-sync-api-key').value = conf.syncApiKey || '';
                      if (conf.autoUpdate !== undefined && document.getElementById('cfg-auto-update')) {
                          document.getElementById('cfg-auto-update').checked = conf.autoUpdate;
                          const wrap = document.getElementById('auto-update-format-wrap');
                          if (wrap) wrap.classList.toggle('hidden', !conf.autoUpdate);
                      }
                      if (conf.autoUpdateFormat) {
                          const radio = document.querySelector(\`input[name="auto-update-format"][value="\${conf.autoUpdateFormat}"]\`);
                          if (radio) radio.checked = true;
                      }

                      if (conf.fakeConfigs) renderFakeConfigs(conf.fakeConfigs);
                      if (conf.linkedPanels) {
                          if (!window.nahanConfig) window.nahanConfig = {};
                          window.nahanConfig.linkedPanels = conf.linkedPanels;
                          renderLinkedNodes();
                      }

                      updateUI();
                      alert(lang === 'fa' ? 'پیکربندی با موفقیت وارد شد! روی ذخیره کلیک کنید.' : 'Configuration parsed! Click save to write changes.');
                  } catch(err) {
                      alert(lang === 'fa' ? 'فایل نامعتبر است!' : 'Invalid configuration file!');
                  }
              };
              reader.readAsText(file);
          }

          // Browser-level latency check diagnostics
          async function runPingTest() {
              const rawIps = document.getElementById('cfg-ips').value || "";
              let ipsList = rawIps.replace(/,/g, '\\n').replace(/;/g, '\\n').split('\\n').map(s=>s.trim()).filter(Boolean);
              let targetIP = ipsList.length > 0 ? ipsList[0] : (hostName.endsWith('.pages.dev') ? 'time.is' : hostName);

              const resultsDiv = document.getElementById('ping-results');
              resultsDiv.classList.remove('hidden');

              document.getElementById('ping-target').textContent = targetIP;
              document.getElementById('ping-time').textContent = 'Testing...';
              document.getElementById('ping-status').textContent = 'Dialing...';
              document.getElementById('ping-port').textContent = window.location.port || (window.location.protocol === 'https:' ? '443' : '80');

              const startTime = performance.now();
              try {
                  await fetch('https://' + targetIP + '/favicon.ico?cb=' + startTime, { mode: 'no-cors', cache: 'no-store' });
                  const duration = Math.round(performance.now() - startTime);
                  document.getElementById('ping-time').textContent = duration + ' ms';
                  document.getElementById('ping-status').className = "text-sm font-bold text-emerald-500";
                  document.getElementById('ping-status').textContent = "Success";
              } catch (err) {
                  const duration = Math.round(performance.now() - startTime);
                  if (duration < 1500) {
                      document.getElementById('ping-time').textContent = duration + ' ms';
                      document.getElementById('ping-status').className = "text-sm font-bold text-amber-500";
                      document.getElementById('ping-status').textContent = "Indirect-OK";
                  } else {
                      document.getElementById('ping-time').textContent = 'Timeout';
                      document.getElementById('ping-status').className = "text-sm font-bold text-red-500";
                      document.getElementById('ping-status').textContent = "Unreachable";
                  }
              }
          }

          function togglePortCheckbox(val, checked) {
              const sel = document.getElementById('cfg-port');
              const opt = Array.from(sel.options).find(o => o.value === val);
              if (opt) {
                  opt.selected = checked;
                  sel.dispatchEvent(new Event('change'));
              }
          }
          function syncCheckboxesFromSelect() {
              const sel = document.getElementById('cfg-port');
              const ports = Array.from(sel.selectedOptions).map(o => o.value);
              const checkboxes = document.querySelectorAll('#port-checkboxes-container input[type="checkbox"]');
              checkboxes.forEach(cb => {
                  cb.checked = ports.includes(cb.value);
              });
          }

          async function doLogin(silent = false) {
              const btn = document.querySelector('button[onclick="doLogin()"]');
              const origText = btn.innerText;
              if(!silent) btn.innerText = "...";
              try {
                  const pass = silent ? sessionKey : document.getElementById('pwd').value;
                  const res = await fetch(baseRoute + '/api/auth', { method: 'POST', body: JSON.stringify({ key: pass }) });
                  const data = await res.json();
                  if (data.success) {
                      sessionKey = pass; localUUID = data.deviceId;
                      localStorage.setItem('nahan_session', JSON.stringify({ key: pass, expiry: Date.now() + 30 * 60 * 1000 }));

                      document.getElementById('login-box').classList.add('hidden');
                      document.getElementById('dash-box').classList.remove('hidden');
                      document.getElementById('dash-box').classList.add('flex');
                      document.getElementById('btn-logout-mob').classList.remove('hidden');
                      document.body.classList.add('logged-in');

                      document.getElementById('net-ip').textContent = data.network.ip;
                      document.getElementById('net-colo').textContent = data.network.colo;
                      document.getElementById('net-loc').textContent = data.network.loc;
                      const conf = data.config;
                      if (conf && conf.slaveNodes && conf.slaveNodes.trim().length > 0) {
                          if (!conf.linkedPanels) conf.linkedPanels = [];
                          var nodes = conf.slaveNodes.split(/[\\r\\n,;]+/).map(function(s){return s.trim();}).filter(Boolean);
                          var syncKey = conf.syncApiKey || '';
                          nodes.forEach(function(node) {
                              var cleanNode = node.replace(/^[a-zA-Z]+:\\/\\//, "").split("/")[0].split("@").pop().split(":")[0].toLowerCase();
                              var exists = conf.linkedPanels.some(function(p) {
                                  if (!p || !p.url) return false;
                                  var cleanUrl = p.url.replace(/^[a-zA-Z]+:\\/\\//, "").split("/")[0].split("@").pop().split(":")[0].toLowerCase();
                                  return cleanUrl === cleanNode;
                              });
                              if (!exists) {
                                  conf.linkedPanels.push({ url: node, apiKey: syncKey });
                              }
                          });
                          conf.slaveNodes = '';
                      }
                      document.getElementById('cfg-proto').value = conf.mode || 'alpha';
                      let pList = (conf.socketPorts || conf.socketPort || '443').split(',');
                      Array.from(document.getElementById('cfg-port').options).forEach(o => o.selected = pList.includes(o.value));
                      syncCheckboxesFromSelect();
                      document.getElementById('cfg-uuid').value = conf.deviceId || '';
                      document.getElementById('cfg-path').value = conf.apiRoute || '';
                      document.getElementById('cfg-pass').value = conf.masterKey || '';
                      document.getElementById('cfg-fp').value = conf.agent || 'chrome';
                      document.getElementById('cfg-dns').value = conf.resolveIp || '';
                      document.getElementById('cfg-custom-dns').value = conf.customDns || 'https://cloudflare-dns.com/dns-query';
                      document.getElementById('cfg-ips').value = conf.cleanIps || '';
                      if(document.getElementById('cfg-custom-routing')) document.getElementById('cfg-custom-routing').value = conf.customRouting || '';
                      if(document.getElementById('cfg-upstream')) document.getElementById('cfg-upstream').value = conf.upstreamUri || '';

                      if (document.getElementById('cfg-fake')) document.getElementById('cfg-fake').value = conf.maintenanceHost || '';
                       document.getElementById('cfg-relay').value = conf.backupRelay || '';
                       if (document.getElementById('cfg-nat64')) document.getElementById('cfg-nat64').value = conf.nat64Prefix || '';
                       if (document.getElementById('cfg-direct-configs')) document.getElementById('cfg-direct-configs').checked = conf.enableDirectConfigs || false;
                       if (document.getElementById('cfg-sync-api-key')) document.getElementById('cfg-sync-api-key').value = conf.syncApiKey || '';
                       if (document.getElementById('cfg-auto-update')) {
                           document.getElementById('cfg-auto-update').checked = conf.autoUpdate || false;
                           const wrap = document.getElementById('auto-update-format-wrap');
                           if (wrap) wrap.classList.toggle('hidden', !conf.autoUpdate);
                       }
                       if (conf.autoUpdateFormat) {
                           const radio = document.querySelector(\`input[name="auto-update-format"][value="\${conf.autoUpdateFormat}"]\`);
                           if (radio) radio.checked = true;
                       }
                      document.getElementById('cfg-tfo').checked = conf.enableOpt1 || false;
                      document.getElementById('cfg-ech').checked = conf.enableOpt2 || false;
                      document.getElementById('cfg-tg-token').value = conf.tgToken || '';
                      document.getElementById('cfg-tg-chat').value = conf.tgChatId || '';
                      document.getElementById('cfg-tg-admin').value = conf.tgAdminId || '';
                      document.getElementById('cfg-cf-acc').value = conf.cfAccountId || '';
                      document.getElementById('cfg-cf-token').value = conf.cfApiToken || '';
                      document.getElementById('cfg-cf-worker').value = conf.cfWorkerName || '';
                      document.getElementById('cfg-pause').checked = conf.isPaused || false;
                      document.getElementById('cfg-silent').checked = conf.silentAlerts || false;
                      document.getElementById('cfg-github-repo').value = conf.githubRepo || 'itsyebekhe/nahan';
                      document.getElementById('cfg-name-strategy').value = conf.nameStrategy || 'default';
                      document.getElementById('cfg-name-prefix').value = conf.namePrefix || 'Core';
                      document.getElementById('cfg-sub-ua').value = conf.subUserAgent || '';
                      document.getElementById('cfg-custom-panel-url').value = conf.customPanelUrl || '';
                      renderFakeConfigs(conf.fakeConfigs || [
                          { name: "📊 {usage}", enabled: true },
                          { name: "📅 {expiry}", enabled: true }
                      ]);

                      window.nahanConfig = JSON.parse(JSON.stringify(conf));
                      window.nahanUsage = data.sysUsage || {};
                      window.nahanLiveUsage = data.usage || {};
                      window.nahanProfiles = data.profiles || [];
                      renderUsersTable();
                      renderLinkedNodes();
                      try { checkUpdate(); } catch(ue) { console.error(ue); }
                       if (!silent) switchTab('overview');

                      ['cfg-proto','cfg-port','cfg-fp','cfg-ips','cfg-path', 'cfg-relay', 'cfg-custom-routing', 'cfg-name-strategy', 'cfg-name-prefix', 'cfg-sub-ua', 'cfg-custom-panel-url'].forEach(id => {
                          const el = document.getElementById(id);
                          if(el) { el.addEventListener('input', updateUI); el.addEventListener('change', updateUI); }
                      });
                      ['cfg-ech','cfg-tfo'].forEach(id => {
                          const el = document.getElementById(id);
                          if(el) el.addEventListener('change', updateUI);
                      });
                      const autoUpdateEl = document.getElementById('cfg-auto-update');
                      if (autoUpdateEl) {
                          autoUpdateEl.addEventListener('change', () => {
                              const wrap = document.getElementById('auto-update-format-wrap');
                              if (wrap) wrap.classList.toggle('hidden', !autoUpdateEl.checked);
                          });
                      }
                const pCont = document.getElementById('dyn-profiles-container');
                let profilesHtml = '';
                data.profiles.forEach(p => {
                            const isDef = p.name === 'Default';
                            let html = \`<div class="bg-[var(--color-surface)]  rounded-3xl shadow-sm border border-slate-200 dark:border-darkborder relative mb-4 break-inside-avoid inline-block w-full" data-accordion>
    <div class="absolute top-0 end-0 w-32 h-32 bg-primary/5 rounded-bl-[100px] -z-10"></div>
    <button onclick="toggleAccordion(this)" class="w-full flex items-center justify-between p-5 md:p-6">
        <h3 class="text-lg font-bold text-slate-800 dark:text-white flex items-center">
            <svg class="w-5 h-5 me-2 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"></path></svg>
            \${p.name}
        </h3>
        <div class="flex items-center gap-2">
            \${isDef ? '<span class="text-[10px] bg-slate-100 text-slate-500 px-2 py-1 rounded font-bold uppercase">Master</span>' : ''}
            <svg class="w-4 h-4 text-slate-400 accordion-icon transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
        </div>
    </button>
    <div class="transition-all duration-300" style="max-height:0;overflow:hidden;" data-accordion-content>
        <div class="space-y-3 px-5 md:px-6 pb-5 md:pb-6">
            <div>
                <label class="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">UUID</label>
                <div class="bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-darkborder px-3 py-2 rounded-lg text-xs font-mono text-slate-500">\${p.id}</div>
            </div>
            <div class="relative">
                <label class="block text-[10px] font-semibold text-emerald-500 uppercase tracking-wider mb-1 flex items-center gap-1.5"><span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>Universal Sync URL</label>
                <input type="text" id="sync-\${p.id}" readonly value="\${p.sync}" class="w-full bg-[var(--color-bg)] border border-slate-200 dark:border-darkborder px-4 py-2.5 rounded-xl text-xs outline-none font-mono text-slate-600 dark:text-slate-400 truncate pe-12">
                <button data-id="\${p.id}" onclick="handleCopy(this)" class="absolute bottom-1 end-1 text-primary p-1.5 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-md"><svg class="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg></button>
            </div>
            <div class="mt-2">
                <button data-id="\${p.id}" data-name="\${p.name}" onclick="handleQR(this)" class="w-full flex items-center justify-center p-2.5 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-200 dark:border-darkborder rounded-xl transition-all gap-1.5 text-[11px] font-bold text-slate-600 dark:text-slate-400">
                    <svg class="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m0 11v1m5-7h1m-13 0h1m2-5a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V6a2 2 0 00-2-2h-8zM9 9h1m0 0v1m2-1h1m0 0v1"></path></svg>
                    <span data-i18n="show_qr">Show QR Code</span>
                </button>
<div class="grid grid-cols-2 md:grid-cols-4 gap-2 mt-3">
    <a href="v2rayng://install-sub?url=\${encodeURIComponent(p.sync + (p.sync.includes('?') ? '&flag=base64' : '?flag=base64'))}" class="text-center p-2 rounded-lg bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 text-[10px] font-bold hover:bg-indigo-100 transition-colors">v2rayNG</a>
    <a href="shadowrocket://add/sub://\${btoa(p.sync)}" class="text-center p-2 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-[10px] font-bold hover:bg-blue-100 transition-colors">Shadowrocket</a>
    <a href="streisand://import/\${p.sync}" class="text-center p-2 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold hover:bg-emerald-100 transition-colors">Streisand</a>
    <a href="v2ray://install-sub?url=\${encodeURIComponent(p.sync)}" class="text-center p-2 rounded-lg bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 text-[10px] font-bold hover:bg-purple-100 transition-colors">v2rayN</a>
</div>

            </div>
        </div>
    </div>
</div>\`;
                         profilesHtml += html;
                      });
                      pCont.innerHTML = profilesHtml;



                      // Inject usage metrics table
                      const usageCont = document.getElementById('usage-metrics-container');
                      if(usageCont && data.usage) {
                          let usageHtml = '';
                          data.profiles.forEach(p => {
                              let hash = p.id.replace(/-/g, '').toLowerCase();
                              let use = data.usage[hash];
                              if(use) {
                                  let timeStr = new Date(use.last).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit', second:'2-digit'});
                                  usageHtml += \`<div class="flex items-center justify-between p-3 border-b border-slate-100 dark:border-darkborder/50 last:border-0"><div class="flex flex-col"><span class="text-sm font-bold text-slate-700 dark:text-white">\${p.name}</span><span class="text-[10px] text-slate-400 font-mono">\${p.id.split('-')[0]}...</span></div><div class="flex flex-col items-end"><span class="text-xs font-bold text-emerald-500">\${use.connects} Conns</span><span class="text-[10px] text-slate-400">\${timeStr}</span></div></div>\`;
                              }
                          });
                          usageCont.innerHTML = usageHtml || '<p class="text-xs text-slate-400 text-center py-4">' + (i18n[lang]?.no_active_conn || 'No active connection data yet.') + '</p>';
                      }

                      updateUI();
                  } else {
                      if(!silent) { document.getElementById('err-msg').classList.remove('hidden'); btn.innerText = origText; }
                      else { localStorage.removeItem('nahan_session'); }
                  }
              } catch (err) { if(!silent) btn.innerText = origText; }
          }

          async function doSave() {
              const el = id => document.getElementById(id);
              const prevApiRoute = (window.nahanConfig && window.nahanConfig.apiRoute) || baseRoute.replace(/^\\//, '');
              const payload = {
                  key: sessionKey,
                  config: {
                      mode: el('cfg-proto').value, socketPorts: Array.from(el('cfg-port').selectedOptions).map(o=>o.value).join(','), deviceId: el('cfg-uuid').value,
                      apiRoute: el('cfg-path').value, masterKey: el('cfg-pass').value, agent: el('cfg-fp').value,
                      resolveIp: el('cfg-dns').value, customDns: el('cfg-custom-dns') ? el('cfg-custom-dns').value : 'https://cloudflare-dns.com/dns-query', cleanIps: el('cfg-ips').value, maintenanceHost: el('cfg-fake') ? el('cfg-fake').value : '', backupRelay: el('cfg-relay').value, customRouting: el('cfg-custom-routing') ? el('cfg-custom-routing').value : '', upstreamUri: el('cfg-upstream') ? el('cfg-upstream').value.trim() : '', nat64Prefix: el('cfg-nat64') ? el('cfg-nat64').value : '', enableDirectConfigs: el('cfg-direct-configs') ? el('cfg-direct-configs').checked : false, syncApiKey: el('cfg-sync-api-key') ? el('cfg-sync-api-key').value.trim() : '', autoUpdate: el('cfg-auto-update') ? el('cfg-auto-update').checked : false, autoUpdateFormat: document.querySelector('input[name="auto-update-format"]:checked')?.value || 'normal',
                                            enableOpt1: el('cfg-tfo').checked, enableOpt2: el('cfg-ech').checked,
                                            tgToken: el('cfg-tg-token').value, tgChatId: el('cfg-tg-chat').value, tgAdminId: el('cfg-tg-admin').value,
                                            cfAccountId: el('cfg-cf-acc').value, cfApiToken: el('cfg-cf-token').value,
                                            cfWorkerName: el('cfg-cf-worker').value,
                                            isPaused: el('cfg-pause').checked, silentAlerts: el('cfg-silent').checked,
                                            githubRepo: el('cfg-github-repo').value,
                                            subUserAgent: el('cfg-sub-ua').value,
                                            customPanelUrl: el('cfg-custom-panel-url').value,
                                            nameStrategy: el('cfg-name-strategy').value,
                                            namePrefix: el('cfg-name-prefix').value,
                                            fakeConfigs: getFakeConfigsFromUI(),
                                            slaveNodes: '',
                                            linkedPanels: (window.nahanConfig && Array.isArray(window.nahanConfig.linkedPanels)) ? window.nahanConfig.linkedPanels : []
                                        }
                                    };
                                              //update user port after change global
                                           const globalPorts = (payload.config.socketPorts || '443').split(',').map(s=>s.trim()).filter(Boolean);
                                           payload.config.users = (window.nahanConfig.users || []).map(u => {
                     if (!u.userPorts) return u;
                        const filtered = u.userPorts.split(',').map(s=>s.trim()).filter(p => globalPorts.includes(p));
                      u.userPorts = filtered.length ? filtered.join(',') : globalPorts[0];
                          return u;
                          });
              const stat = el('save-status'); stat.textContent = i18n[lang].msg_saving; stat.className = "text-sm font-bold text-primary animate-pulse md:me-4";
              try {
                  const res = await fetch(baseRoute + '/api/sync', { method: 'POST', body: JSON.stringify(payload) });
                  const data = await res.json();
                  if (data.success) {
                      stat.textContent = i18n[lang].msg_saved; stat.className = "text-sm font-bold text-emerald-500 md:me-4";
                      if (Array.isArray(window.nahanConfig?.linkedPanels) && window.nahanConfig.linkedPanels.length > 0) {
                          const sc = payload.config;
                          const slaveCfg = { ...sc };
                          delete slaveCfg.tgToken; delete slaveCfg.tgChatId; delete slaveCfg.tgAdminId; delete slaveCfg.tgBotLang;
                          delete slaveCfg.cfAccountId; delete slaveCfg.cfApiToken; delete slaveCfg.cfWorkerName;
                          delete slaveCfg.panelApiKeys; delete slaveCfg.linkedPanels; delete slaveCfg.slaveNodes; delete slaveCfg.syncApiKey;
                          delete slaveCfg.masterKey; delete slaveCfg.apiRoute; delete slaveCfg.deviceId; delete slaveCfg.hubPanelUrl; delete slaveCfg.githubRepo; delete slaveCfg.customPanelUrl;
                          const synced = new Set();
                          window.nahanConfig.linkedPanels.forEach(p => {
                              if (!p || !p.url || !p.apiKey) return;
                              const h = p.url.trim().replace(/^https?:\\/\\//, '').replace(/\\/.*$/, '');
                              if (!h || synced.has(h.toLowerCase())) return;
                              synced.add(h.toLowerCase());
                              fetch('https://' + h + '/' + encodeURIComponent(sc.apiRoute || 'sync') + '/api/sync', {
                                  method: 'POST',
                                  headers: { 'Content-Type': 'application/json' },
                                  body: JSON.stringify({ key: p.apiKey, config: slaveCfg, fromMaster: true })
                              }).then(r => { if (!r.ok) console.error('Sync to ' + h + ' failed: HTTP ' + r.status); }).catch(e => { console.error('Sync to ' + h + ' error:', e.message); });
                          });
                      }
                      // Update local config with saved values
                      Object.assign(window.nahanConfig, payload.config);
                      const newApiRoute = data.newRoute || payload.config.apiRoute;
                      if (newApiRoute && newApiRoute !== prevApiRoute) {
                          // API route changed — must redirect to new URL
                          baseRoute = '/' + newApiRoute;
                          setTimeout(() => { window.location.href = '/' + newApiRoute + '/dash'; }, 1000);
                      } else {
                          // Same route — just refresh data silently, no reload
                          baseRoute = '/' + (newApiRoute || prevApiRoute);
                          doLogin(true);
                          setTimeout(() => { stat.textContent = ''; }, 2500);
                      }
                  } else { stat.textContent = i18n[lang].msg_err; stat.className = "text-sm font-bold text-red-500 md:me-4"; }
              } catch(e) { stat.textContent = i18n[lang].msg_err; stat.className = "text-sm font-bold text-red-500 md:me-4"; }
          }

          document.getElementById('pwd').addEventListener('keypress', e => { if (e.key === 'Enter') doLogin(); });

          function renderUsersTable() {
              const tbl = document.getElementById('tbl-users');
              if(!tbl) return;
              let users = window.nahanConfig?.users || [];
              let usage = window.nahanUsage || {};

              // Calculate stats metrics
              let totalUsersVal = users.length;
              let activeSubscribers = users.filter(u => !u.isPaused && (!u.expiryMs || Date.now() <= u.expiryMs)).length;
              let autoDisabledCount = users.filter(u => u.isPaused && u.disabledReason).length;
              let pausedSubscribers = users.filter(u => u.isPaused && !u.disabledReason).length;
              let expiredCount = users.filter(u => u.expiryMs && Date.now() > u.expiryMs && !u.isPaused).length;
              let totalReqsSum = 0;
              users.forEach(u => {
                  let sysU = usage[u.id.replace(/-/g,'').toLowerCase()] || {reqs: 0};
                  totalReqsSum += (typeof sysU.bytes==='number' ? sysU.bytes/(1073741824/6000) : (sysU.reqs||0));
              });
              let totalGBSum = (totalReqsSum / 6000).toFixed(2);

              // Update stats elements in DOM if they exist
              const totalUsersEl = document.getElementById('stat-total-users');
              if (totalUsersEl) totalUsersEl.textContent = totalUsersVal;
              const activeUsersEl = document.getElementById('stat-active-users');
              if (activeUsersEl) activeUsersEl.textContent = \`\${activeSubscribers} / \${pausedSubscribers}\`;
              const totalTrafficEl = document.getElementById('stat-total-traffic');
              if (totalTrafficEl) totalTrafficEl.textContent = \`\${totalGBSum} \${i18n[lang]?.ov_gb_unit || 'GB'}\`;
              const autoDisabledEl = document.getElementById('stat-auto-disabled');
              if (autoDisabledEl) autoDisabledEl.textContent = autoDisabledCount;

              // Render Recently Disabled Users Panel
              const disabledPanel = document.getElementById('disabled-users-panel');
              const disabledList = document.getElementById('disabled-users-list');
              const disabledBadge = document.getElementById('disabled-panel-badge');
              if (disabledPanel && disabledList) {
                  const autoDisabledUsers = users.filter(u => u.isPaused && u.disabledReason)
                      .sort((a, b) => (b.disabledAt || 0) - (a.disabledAt || 0));
                  if (autoDisabledUsers.length > 0) {
                      disabledPanel.classList.remove('hidden');
                      if (disabledBadge) disabledBadge.textContent = autoDisabledUsers.length;
                      disabledList.innerHTML = autoDisabledUsers.map(u => {
                          let timeStr = u.disabledAt ? new Date(u.disabledAt).toLocaleString() : '-';
                          let reasonIcon = u.disabledReason.includes('Traffic') ? '📊' : (u.disabledReason.includes('Expiration') ? '📅' : '⚠️');
                          let btnLabel = lang === 'fa' ? 'فعال‌سازی مجدد' : 'Re-enable';
                          return \`
                              <div class="flex items-center justify-between p-3 bg-[var(--color-surface)]/70 dark:bg-slate-800/50 rounded-xl border border-red-100 dark:border-red-800/20 hover:shadow-md transition-shadow">
                                  <div class="flex items-center gap-3 flex-1 min-w-0">
                                      <div class="text-lg">\${reasonIcon}</div>
                                      <div class="min-w-0">
                                          <div class="text-sm font-bold text-slate-700 dark:text-white truncate">\${u.name}</div>
                                          <div class="text-[11px] text-red-500 dark:text-red-400 font-medium">\${u.disabledReason}</div>
                                          <div class="text-[10px] text-slate-400 mt-0.5">\${timeStr}</div>
                                      </div>
                                  </div>
                                  <button onclick="togglePauseUser('\${u.id}')" class="ml-3 px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white text-[11px] font-bold rounded-lg shadow-sm transition-colors whitespace-nowrap">\${btnLabel}</button>
                              </div>
                          \`;
                      }).join('');
                  } else {
                      disabledPanel.classList.add('hidden');
                  }
              }

              // Apply Status Filter
              const statusFilter = document.getElementById('user-status-filter')?.value || 'all';
              const searchVal = document.getElementById('user-search-input')?.value.toLowerCase().trim() || '';
              let filteredUsers = users.filter(u => {
                  if (statusFilter === 'active' && (u.isPaused || (u.expiryMs && Date.now() > u.expiryMs))) return false;
                  if (statusFilter === 'paused' && (!u.isPaused || u.disabledReason)) return false;
                  if (statusFilter === 'auto-disabled' && !(u.isPaused && u.disabledReason)) return false;
                  return u.name.toLowerCase().includes(searchVal) || u.id.toLowerCase().includes(searchVal);
              });

              tbl.innerHTML = '';
              if (filteredUsers.length === 0) {
                  tbl.innerHTML = '<div class="col-span-full px-4 py-8 text-center text-slate-400 text-sm">' + (i18n[lang]?.no_matching_users || 'No matching subscribers found') + '</div>';
                  return;
              }

              // Alias users to the filtered list for downstream compatibility
              users = filteredUsers;
              if (users.length === 0) {
                  tbl.innerHTML = \`<div class="col-span-full px-4 py-8 text-center text-slate-400 text-sm" data-i18n="no_users">\${i18n[lang].no_users}</div>\`;
                  return;
              }
              let tblHtml = '';
              users.forEach((u, i) => {
                  let sysU = usage[u.id.replace(/-/g,'').toLowerCase()] || {reqs: 0, dReqs: 0, lastDay: ''};
                  let userReqs = (typeof sysU.bytes==='number' ? sysU.bytes/(1073741824/6000) : (sysU.reqs||0));
                  let userDReqs = sysU.lastDay === new Date().toISOString().split('T')[0] ? (sysU.dReqs || 0) : 0;

                  const unlimitedTxt = lang === 'fa' ? 'نامحدود' : 'Unlimited';
                  let limitTotalTxt = u.limitTotalReq ? u.limitTotalReq : unlimitedTxt;
                  let limitDailyTxt = u.limitDailyReq ? u.limitDailyReq : unlimitedTxt;

                  let perT = u.limitTotalReq ? Math.min(100, (userReqs / u.limitTotalReq) * 100).toFixed(1) + '%' : '-';
                  let perD = u.limitDailyReq ? Math.min(100, (userDReqs / u.limitDailyReq) * 100).toFixed(1) + '%' : '-';

                  let expTxt = unlimitedTxt;
                  let isExp = false;
                  if (u.expiryMs) {
                      let date = new Date(u.expiryMs);
                      expTxt = lang === 'fa' ? date.toLocaleDateString('fa-IR') : date.toLocaleDateString();
                      if (Date.now() > u.expiryMs) {
                          const expiredTxt = lang === 'fa' ? ' (منقضی شده)' : ' (Expired)';
                          expTxt += \` <span class="text-xs text-red-500 font-bold">\${expiredTxt}</span>\`;
                          isExp = true;
                      }
                  }

                  // Status badge
                  let isAutoDisabled = u.isPaused && u.disabledReason;
                  let statusBadge = '';
                  if (isAutoDisabled) {
                      statusBadge = \`<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-300 border border-red-200 dark:border-red-800/30">\${lang === 'fa' ? 'غیرفعال' : 'Disabled'}</span>\`;
                  } else if (u.isPaused) {
                      statusBadge = \`<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-300 border border-amber-200 dark:border-amber-800/30">\${lang === 'fa' ? 'متوقف' : 'Paused'}</span>\`;
                  } else if (isExp) {
                      statusBadge = \`<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-300 border border-red-200 dark:border-red-800/30">\${lang === 'fa' ? 'منقضی' : 'Expired'}</span>\`;
                  } else {
                      statusBadge = \`<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/30">\${lang === 'fa' ? 'فعال' : 'Active'}</span>\`;
                  }

                  const totalLabel = lang === 'fa' ? 'کل:' : 'Total:';
                  const dailyLabel = lang === 'fa' ? 'روزانه:' : 'Daily:';
                  const rLabel = lang === 'fa' ? 'درخواست' : 'r';

                  let linkTitle = lang === 'fa' ? 'کپی لینک ساب' : 'Copy Subscription Link';
                  let pauseTitle = u.isPaused ? (lang === 'fa' ? 'فعال‌سازی کاربر' : 'Resume User') : (lang === 'fa' ? 'توقف کاربر' : 'Pause User');
                  let editTitle = lang === 'fa' ? 'ویرایش کاربر' : 'Edit Subscriber';
                  let resetTitle = lang === 'fa' ? 'بازنشانی مصرف ترافیک' : 'Reset Traffic Metrics';
                  let deleteTitle = lang === 'fa' ? 'حذف کاربر' : 'Delete User';
                  let copyUuidTitle = lang === 'fa' ? 'کپی شناسه' : 'Copy UUID';

                   let linkHtml = \`<button onclick="copyData('sync-\${u.id}')" class="native-press flex-1 flex flex-col items-center justify-center gap-0.5 text-primary hover:text-primary bg-primary/5 hover:bg-primary/15 dark:bg-primary/10 dark:hover:bg-primary/30 py-2.5 rounded-xl transition-all duration-200 cursor-pointer group" title="\${linkTitle}">
                       <svg class="w-4 h-4 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                           <path stroke-linecap="round" stroke-linejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                       </svg>
                       <span class="text-[8px] font-bold opacity-70 group-hover:opacity-100 transition-opacity">\${lang === 'fa' ? 'لینک' : 'Link'}</span>
                   </button>\`;

                   let pauseBtnHtml = \`<button onclick="togglePauseUser('\${u.id}')" class="native-press flex-1 flex flex-col items-center justify-center gap-0.5 \${u.isPaused ? 'text-emerald-500 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/30 dark:hover:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-800/30' : 'text-amber-500 bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/30 dark:hover:bg-amber-900/30 border border-amber-200 dark:border-amber-800/30'} py-2.5 rounded-xl transition-all duration-200 cursor-pointer group" title="\${pauseTitle}">
                       \${u.isPaused ? \`
                       <svg class="w-4 h-4 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                           <path d="M8 5v14l11-7z" />
                       </svg>
                       <span class="text-[8px] font-bold opacity-70 group-hover:opacity-100 transition-opacity">فعال</span>
                       \` : \`
                       <svg class="w-4 h-4 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                           <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                       </svg>
                       <span class="text-[8px] font-bold opacity-70 group-hover:opacity-100 transition-opacity">\${lang === 'fa' ? 'توقف' : 'Pause'}</span>
                       \`}
                   </button>\`;

                   let editBtnHtml = \`<button onclick="editUser('\${u.id}')" class="native-press flex-1 flex flex-col items-center justify-center gap-0.5 text-slate-500 hover:text-primary bg-slate-100/50 hover:bg-primary/10 dark:bg-slate-800/50 dark:hover:bg-primary/30 py-2.5 rounded-xl transition-all duration-200 cursor-pointer group" title="\${editTitle}">
                       <svg class="w-4 h-4 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                           <path stroke-linecap="round" stroke-linejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                       </svg>
                       <span class="text-[8px] font-bold opacity-70 group-hover:opacity-100 transition-opacity">\${lang === 'fa' ? 'ویرایش' : 'Edit'}</span>
                   </button>\`;

                   let resetBtnHtml = \`<button onclick="resetUserTraffic('\${u.id}')" class="native-press flex-1 flex flex-col items-center justify-center gap-0.5 text-slate-500 hover:text-violet-500 bg-slate-100/50 hover:bg-violet-500/10 dark:bg-slate-800/50 dark:hover:bg-violet-500/15 py-2.5 rounded-xl transition-all duration-200 cursor-pointer group" title="\${resetTitle}">
                       <svg class="w-4 h-4 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                           <path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                       </svg>
                       <span class="text-[8px] font-bold opacity-70 group-hover:opacity-100 transition-opacity">\${lang === 'fa' ? 'ریست' : 'Reset'}</span>
                   </button>\`;

                   let deleteBtnHtml = \`<button onclick="deleteUser('\${u.id}')" class="native-press flex-1 flex flex-col items-center justify-center gap-0.5 text-red-500 bg-red-50 hover:bg-red-100 dark:bg-red-950/30 dark:hover:bg-red-900/30 py-2.5 rounded-xl transition-all duration-200 cursor-pointer group" title="\${deleteTitle}">
                       <svg class="w-4 h-4 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                           <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                       </svg>
                       <span class="text-[8px] font-bold opacity-70 group-hover:opacity-100 transition-opacity">\${lang === 'fa' ? 'حذف' : 'Delete'}</span>
                   </button>\`;

                  let disableInfoHtml = '';
                  if (isAutoDisabled) {
                      let reasonLabel = u.disabledReason;
                      let timeLabel = u.disabledAt ? new Date(u.disabledAt).toLocaleString() : '';
                      let reasonTitle = lang === 'fa' ? 'علت غیرفعال‌سازی' : 'Disable Reason';
                      let timeTitle = lang === 'fa' ? 'زمان غیرفعال‌سازی' : 'Disabled At';
                      disableInfoHtml = \`
                          <div class="mt-2 p-2 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/30">
                              <div class="flex items-center gap-1.5 text-[10px] font-bold text-red-600 dark:text-red-400">
                                  <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"></path></svg>
                                  <span>\${reasonTitle}:</span>
                              </div>
                              <div class="text-[10px] text-red-500 dark:text-red-300 mt-0.5">\${reasonLabel}</div>
                              \${timeLabel ? \`<div class="text-[9px] text-slate-400 mt-1">\${timeTitle}: \${timeLabel}</div>\` : ''}
                          </div>
                      \`;
                  }

                  let rawSync = window.nahanProfiles?.find(p => p.id === u.id)?.sync || '';
                  if (rawSync) {
                      rawSync += rawSync.includes('?') ? '&flag=a' : '?flag=a';
                  }

                  // Short UUID for display
                  let shortUuid = u.id.substring(0, 8) + '...';

                  tblHtml += \`<div class="native-press bg-[var(--color-surface)] rounded-2xl border border-slate-200 dark:border-darkborder p-4 hover:shadow-md transition-shadow">
                      <!-- Header: Name + Status + UUID -->
                      <div class="flex items-center justify-between mb-2">
                          <div class="flex items-center gap-2 min-w-0 flex-1">
                              <span class="font-bold text-sm text-slate-800 dark:text-white truncate">\${u.name}</span>
                              \${u.proxyIpGeo ? \`<span class="text-[10px] px-1.5 py-0.5 rounded bg-violet-50 dark:bg-violet-900/30 text-violet-600 dark:text-violet-300 font-semibold shrink-0">\${u.proxyIpGeo.flag}</span>\` : ''}
                          </div>
                          \${statusBadge}
                      </div>
                      <!-- UUID row -->
                      <div class="flex items-center gap-1.5 mb-3">
                          <span class="text-[10px] text-slate-400 font-mono">\${shortUuid}</span>
                          <button onclick="copyToClipboard('\${u.id}')" class="text-slate-400 hover:text-primary transition-colors" title="\${copyUuidTitle}">
                              <svg class="w-3 h-3" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
                          </button>
                      </div>
                      <!-- Badges -->
                      <div class="flex flex-wrap gap-1 mb-3">
                          \${u.isPaused && u.disabledReason ? \`<span class="text-[9px] font-bold px-1.5 py-0.5 rounded bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-300">Auto-Disabled</span>\` : ''}
                          \${u.userMode ? \`<span class="text-[9px] font-bold px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300">\${u.userMode === 'alpha' ? 'VLESS' : u.userMode === 'beta' ? 'Trojan' : 'Both'}</span>\` : ''}
                          \${u.userPorts ? \`<span class="text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-300">\${u.userPorts}</span>\` : ''}
                           \${u.maxConfigs ? \`<span class="text-[9px] font-bold px-1.5 py-0.5 rounded bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-300">\${u.maxConfigs} cfgs</span>\` : ''}
                           \${u.connLimit ? \`<span class="text-[9px] font-bold px-1.5 py-0.5 rounded bg-cyan-50 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-300">\${u.connLimit} conn</span>\` : ''}
                      </div>
                      \${disableInfoHtml}
                      <!-- Traffic Cards -->
                      <div class="grid grid-cols-2 gap-3">
                          <div class="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-2.5">
                              <div class="text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1">\${totalLabel}</div>
                              <div class="text-sm font-black text-slate-800 dark:text-white">\${(userReqs/6000).toFixed(2)} <span class="text-[10px] font-semibold text-slate-400">GB</span></div>
                              \${u.limitTotalReq ? \`
                              <div class="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden mt-1.5">
                                  <div class="bg-gradient-to-r \${parseFloat(perT) > 85 ? 'from-red-500 to-rose-600' : parseFloat(perT) > 60 ? 'from-amber-500 to-orange-500' : 'from-emerald-500 to-teal-500'} h-full rounded-full" style="width: \${perT}"></div>
                              </div>
                              <div class="flex items-center justify-between mt-1">
                                  <span class="text-[9px] text-slate-400">/ \${(u.limitTotalReq/6000).toFixed(2)} GB</span>
                                  \${perT !== '-' ? \`<span class="text-[9px] font-bold \${parseFloat(perT) > 85 ? 'text-red-500' : parseFloat(perT) > 60 ? 'text-amber-500' : 'text-emerald-500'}">\${perT}</span>\` : ''}
                              </div>
                              \` : '<div class="text-[9px] text-slate-400 mt-1">' + unlimitedTxt + '</div>'}
                          </div>
                          <div class="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-2.5">
                              <div class="text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1">\${dailyLabel}</div>
                              <div class="text-sm font-black text-slate-800 dark:text-white">\${userDReqs} <span class="text-[10px] font-semibold text-slate-400">\${rLabel}</span></div>
                              \${u.limitDailyReq ? \`
                              <div class="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden mt-1.5">
                                  <div class="bg-gradient-to-r \${parseFloat(perD) > 85 ? 'from-red-500 to-rose-600' : parseFloat(perD) > 60 ? 'from-amber-500 to-orange-500' : 'from-emerald-500 to-teal-500'} h-full rounded-full" style="width: \${perD}"></div>
                              </div>
                              <div class="flex items-center justify-between mt-1">
                                  <span class="text-[9px] text-slate-400">/ \${(u.limitDailyReq/6000).toFixed(2)} GB</span>
                                  \${perD !== '-' ? \`<span class="text-[9px] font-bold \${parseFloat(perD) > 85 ? 'text-red-500' : parseFloat(perD) > 60 ? 'text-amber-500' : 'text-emerald-500'}">\${perD}</span>\` : ''}
                              </div>
                              \` : '<div class="text-[9px] text-slate-400 mt-1">' + unlimitedTxt + '</div>'}
                          </div>
                      </div>
                      <!-- Expiry -->
                      <div class="flex items-center justify-between mt-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                          <span class="text-[10px] text-slate-400 flex items-center gap-1">
                              <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                              \${expTxt}
                          </span>
                      </div>
                      <!-- Action Buttons -->
                      <div class="flex items-center gap-1.5 mt-3">
                          \${linkHtml}
                          \${pauseBtnHtml}
                          \${editBtnHtml}
                          \${resetBtnHtml}
                          \${deleteBtnHtml}
                      </div>
                      <input type="hidden" id="sync-\${u.id}" value="\${rawSync}">
                  \`;
                  tblHtml += '</div>';
              });
              tbl.innerHTML = tblHtml;
              applyLang();
          }

          async function resetUserTraffic(uuid) {
              const resetMsg = lang === 'fa' ? 'آیا از بازنشانی وضعیت ترافیک (کل و روزانه) این مشترک مطمئن هستید؟' : 'Are you sure you want to reset all traffic metrics (Total and Daily) for this subscriber?';
              if(!(await showConfirm(lang === 'fa' ? 'بازنشانی ترافیک' : 'Reset Traffic', resetMsg))) return;
              try {
                  const res = await fetch(baseRoute + '/api/sync', {
                      method: 'POST',
                      headers: {'Content-Type': 'application/json'},
                      body: JSON.stringify({ key: sessionKey, resetUUID: uuid })
                  });
                  if (res.ok) {
                      const successMsg = lang === 'fa' ? 'ترافیک مشترک با موفقیت بازنشانی شد!' : 'Subscriber traffic metrics successfully reset!';
                      alert(successMsg);
                      doLogin(true); // reload usage data from server
                  } else {
                      const errMsg = lang === 'fa' ? 'سرور در بازنشانی ترافیک خطا بازگرداند.' : 'Server returned error while resetting metrics.';
                      alert(errMsg);
                  }
              } catch(e) {
                  const netErr = lang === 'fa' ? 'خطای ارتباط با شبکه.' : 'Network connection error.';
                  alert(netErr);
              }
          }

          async function deleteUser(uuid) {
              const deleteMsg = lang === 'fa' ? 'آیا از حذف این کاربر مطمئن هستید؟' : 'Are you sure you want to delete this user?';
              if(!(await showConfirm(lang === 'fa' ? 'حذف کاربر' : 'Delete User', deleteMsg))) return;
              if(window.nahanConfig && window.nahanConfig.users) {
                  window.nahanConfig.users = window.nahanConfig.users.filter(u => u.id !== uuid);
              }
              // Automatically sync
              renderUsersTable();
              doSaveDirectly();
          }

          function togglePauseUser(uuid) {
              if(window.nahanConfig && window.nahanConfig.users) {
                  let usr = window.nahanConfig.users.find(u => u.id === uuid);
                  if (usr) {
                      usr.isPaused = !usr.isPaused;
                      if (!usr.isPaused) {
                          usr.disabledReason = null;
                          usr.disabledAt = null;
                      }
                      renderUsersTable();
                      doSaveDirectly();
                  }
              }
          }

          function getGlobalPorts() {
              return (window.nahanConfig && window.nahanConfig.socketPorts)
                  ? window.nahanConfig.socketPorts.split(',').map(s=>s.trim()).filter(Boolean)
                  : ['443'];
          }

          function getGlobalMode() {
              return (window.nahanConfig && window.nahanConfig.mode) ? window.nahanConfig.mode : 'alpha';
          }

          // Draft Save/Load for Add User form
          function saveAddUserDraft() {
               const fields = ['add-user-name','add-user-custom-name','add-user-total-reqs','add-user-daily-reqs','add-user-days','add-user-conn-limit','add-user-custom-clean','add-user-custom-proxy','add-user-custom-nodes','add-user-panel-url','add-user-nat64','add-user-max-configs','add-user-seg-packets','add-user-seg-lengths','add-user-seg-delays','add-user-seg-maxsplit','add-user-seg-manual','add-user-tls-mask'];
              const draft = {};
              fields.forEach(id => { const el = document.getElementById(id); if (el) draft[id] = el.value; });
              localStorage.setItem('nahan_add_user_draft', JSON.stringify(draft));
          }
          function loadAddUserDraft() {
              try {
                  const draft = JSON.parse(localStorage.getItem('nahan_add_user_draft') || '{}');
                  Object.keys(draft).forEach(id => { const el = document.getElementById(id); if (el && draft[id]) el.value = draft[id]; });
              } catch(e){}
          }
          function clearAddUserDraft() {
              localStorage.removeItem('nahan_add_user_draft');
               ['add-user-name','add-user-custom-name','add-user-total-reqs','add-user-daily-reqs','add-user-days','add-user-conn-limit','add-user-custom-clean','add-user-custom-proxy','add-user-custom-nodes','add-user-panel-url','add-user-nat64','add-user-max-configs','add-user-seg-packets','add-user-seg-lengths','add-user-seg-delays','add-user-seg-maxsplit','add-user-seg-manual','add-user-tls-mask'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
          }

          function openAddUserPage() {
              document.getElementById('view-users').classList.add('hidden');
              document.getElementById('view-add-user').classList.remove('hidden');
              var sc = document.querySelector('.scroll-content');
              sc.style.overflow = 'hidden';
              sc.classList.add('flex', 'flex-col');
              sc.firstElementChild.classList.add('flex-1', 'min-h-0', 'flex', 'flex-col');
              updateTitleText('Add User');
              buildPortCheckboxes('add-user-ports-wrap', null);
              buildModeCheckboxes('add-user-mode-wrap', null);
              buildIPCheckboxes("add-user-clean-ips-wrap", "", (window.nahanConfig?.cleanIps||"").split(/[\\s,;]+/).map(s=>s.trim()).filter(Boolean));
              buildIPCheckboxes("add-user-proxy-ips-wrap", "", (window.nahanConfig?.backupRelay||"").split(/[\\s,;]+/).map(s=>s.trim()).filter(Boolean));
              buildNodeCheckboxes("add-user-nodes-wrap", "", getGlobalNodeList());
              loadAddUserDraft();
              // Auto-save on input change
              document.getElementById("view-add-user").querySelectorAll("input, textarea").forEach(el => {
                  el.addEventListener("input", saveAddUserDraft);
              });
          }
          function toggleAddUserSection(section) {
              const content = document.getElementById('add-' + section + '-content');
              const arrow = document.getElementById('add-' + section + '-arrow');
              if (content && arrow) {
                  content.classList.toggle('hidden');
                  content.classList.toggle('animate-slide-down');
                  arrow.classList.toggle('rotate-180');
              }
          }
          // Segmentation (fragment) UI: builder XOR manual, TLS mask optional.
          function toggleSegMode(prefix) {
              const modeEl = document.getElementById(prefix + '-user-seg-mode');
              const b = document.getElementById(prefix + '-user-seg-builder');
              const m = document.getElementById(prefix + '-user-seg-manual-wrap');
              const mode = modeEl ? modeEl.value : 'off';
              if (b) b.classList.toggle('hidden', mode !== 'builder');
              if (m) m.classList.toggle('hidden', mode !== 'manual');
          }
          function readSegRangeList(s) {
              const items = String(s || '').split(',').map(x => x.trim()).filter(Boolean).slice(0, 8);
              if (!items.length) return null;
              for (const it of items) { if (!/^\\d{1,5}(-\\d{1,5})?$/.test(it)) return null; }
              return items;
          }
          // Returns { ok:true, data } or { ok:false, err } (bilingual message).
          function validateSegForm(prefix) {
              const gv = (id) => { const el = document.getElementById(prefix + '-' + id); return el ? el.value.trim() : ''; };
              const mode = gv('user-seg-mode') || 'off';
              const tlsMask = gv('user-tls-mask');
              if (tlsMask && !/^(TLS_[A-Za-z0-9_]+)(:TLS_[A-Za-z0-9_]+)*$/.test(tlsMask))
                  return { ok: false, err: lang === 'fa' ? 'ماسک TLS معتبر نیست (مثل TLS_AES_128_GCM_SHA256:...)' : 'Invalid TLS mask (e.g. TLS_AES_128_GCM_SHA256:...)' };
              const out = { segMode: null, segPackets: null, segLengths: null, segDelays: null, segMaxSplit: null, segManual: null, tlsMask: tlsMask || null };
              if (mode === 'builder') {
                  const packets = gv('user-seg-packets');
                  const lengths = readSegRangeList(gv('user-seg-lengths'));
                  const delays = readSegRangeList(gv('user-seg-delays'));
                  const maxSplit = gv('user-seg-maxsplit');
                  if (!packets || (packets !== 'tlshello' && !/^\\d{1,3}-\\d{1,3}$/.test(packets)))
                      return { ok: false, err: lang === 'fa' ? 'بسته‌ها معتبر نیست (tlshello یا مثل 1-3)' : 'Invalid packets (tlshello or e.g. 1-3)' };
                  if (!lengths)
                      return { ok: false, err: lang === 'fa' ? 'اندازه‌ها معتبر نیست (مثل 5,94,1)' : 'Invalid lengths (e.g. 5,94,1)' };
                  if (!delays)
                      return { ok: false, err: lang === 'fa' ? 'تاخیرها معتبر نیست (مثل 0)' : 'Invalid delays (e.g. 0)' };
                  if (!/^\\d{1,6}$/.test(maxSplit))
                      return { ok: false, err: lang === 'fa' ? 'سقف تکه معتبر نیست (عدد)' : 'Invalid maxSplit (number)' };
                  out.segMode = 'builder';
                  out.segPackets = packets;
                  out.segLengths = lengths.join(',');
                  out.segDelays = delays.join(',');
                  out.segMaxSplit = maxSplit;
                  return { ok: true, data: out };
              }
              if (mode === 'manual') {
                  const raw = gv('user-seg-manual');
                  if (!raw)
                      return { ok: false, err: lang === 'fa' ? 'متن دستی خالی است' : 'Manual text is empty' };
                  if (raw.charAt(0) === '{') {
                      try {
                          const obj = JSON.parse(raw);
                          if (!obj || typeof obj !== 'object' || !Array.isArray(obj.tcp) || !obj.tcp.length) throw 0;
                      } catch (e) {
                          return { ok: false, err: lang === 'fa' ? 'JSON معتبر نیست (باید {"tcp":[...]} باشد)' : 'Invalid JSON (must be {"tcp":[...]})' };
                      }
                  } else if (!/^\\d{1,5}-\\d{1,5},\\d{1,5}-\\d{1,5},(tlshello|\\d{1,3}-\\d{1,3})$/.test(raw)) {
                      return { ok: false, err: lang === 'fa' ? 'رشته کلاسیک معتبر نیست (مثل 200-3000,1-2,tlshello)' : 'Invalid classic string (e.g. 200-3000,1-2,tlshello)' };
                  }
                  out.segMode = 'manual';
                  out.segManual = raw;
                  return { ok: true, data: out };
              }
              return { ok: true, data: out };
          }

          // Custom Confirm Modal
          let _confirmResolve = null;
          function showConfirm(title, msg) {
              return new Promise(resolve => {
                  _confirmResolve = resolve;
                  document.getElementById('confirm-modal-title').innerText = title;
                  document.getElementById('confirm-modal-msg').innerText = msg;
                  const m = document.getElementById('confirm-modal');
                  m.classList.remove('hidden');
                  m.classList.add('flex');
              });
          }
          function confirmModalResolve(val) {
              const m = document.getElementById('confirm-modal');
              m.classList.add('hidden');
              m.classList.remove('flex');
              if (_confirmResolve) { _confirmResolve(val); _confirmResolve = null; }
          }

          function showToast(msg, type) {
              const toast = document.getElementById('toast');
              if (!toast) return;
              const colors = { success: 'bg-emerald-600', error: 'bg-red-600', info: 'bg-primary' };
              toast.className = 'fixed bottom-10 left-1/2 -translate-x-1/2 px-5 py-3 text-white rounded-xl text-sm font-bold shadow-xl transition-opacity duration-300 pointer-events-none z-50 ' + (colors[type] || colors.info);
              toast.innerText = msg;
              toast.style.opacity = '1';
              setTimeout(() => { toast.style.opacity = '0'; }, 2500);
          }

          function closeAddUserPage() {
              document.getElementById('view-add-user').classList.add('hidden');
              document.getElementById('view-users').classList.remove('hidden');
              var sc = document.querySelector('.scroll-content');
              sc.style.overflow = '';
              sc.classList.remove('flex', 'flex-col');
              sc.firstElementChild.classList.remove('flex-1', 'min-h-0', 'flex', 'flex-col');
              updateTitle();
          }
          function toggleEditUserSection(section) {
              const content = document.getElementById('edit-' + section + '-content');
              const arrow = document.getElementById('edit-' + section + '-arrow');
              if (content && arrow) {
                  content.classList.toggle('hidden');
                  content.classList.toggle('animate-slide-down');
                  arrow.classList.toggle('rotate-180');
              }
          }

          function closeEditUserPage() {
              document.getElementById('view-edit-user').classList.add('hidden');
              document.getElementById('view-users').classList.remove('hidden');
              var sc = document.querySelector('.scroll-content');
              sc.style.overflow = '';
              sc.classList.remove('flex', 'flex-col');
              sc.firstElementChild.classList.remove('flex-1', 'min-h-0', 'flex', 'flex-col');
              updateTitle();
          }
          function updateTitleText(txt) {
              var el = document.getElementById('view-title');
              if (el) el.innerText = txt;
          }


function buildIPCheckboxes(wrapId, selectedIps, allIps) {
    const wrap = document.getElementById(wrapId);
    if(!wrap) return;
    wrap.innerHTML = '';
    if(!allIps || allIps.length === 0) {
        wrap.innerHTML = '<span class="text-xs text-slate-400">' + (i18n[lang]?.no_ips_advanced || 'No IPs added in Advanced Tab') + '</span>';
        return;
    }
    const selArr = selectedIps ? selectedIps.split(',').map(s=>s.trim()).filter(Boolean) : [];
    allIps.forEach(ip => {
        const lbl = document.createElement('label');
        lbl.className = "flex items-center gap-1.5 text-sm cursor-pointer border border-slate-200 dark:border-darkborder px-2 py-1 rounded-lg";
        const cb = document.createElement('input');
        cb.type = "checkbox";
        cb.className = "accent-primary";
        cb.value = ip;
        if(selArr.includes(ip)) cb.checked = true;

        lbl.appendChild(cb);
        const span = document.createElement('span');
        span.innerText = ip;
        lbl.appendChild(span);
        wrap.appendChild(lbl);
    });
}
function getSelectedCheckboxes(wrapId) {
    const wrap = document.getElementById(wrapId);
    if(!wrap) return '';
    const checked = Array.from(wrap.querySelectorAll('input:checked')).map(cb => cb.value);
    return checked.join(',');
}
function getGlobalNodeList() {
    var nodes = [];
    var lp = (window.nahanConfig && Array.isArray(window.nahanConfig.linkedPanels)) ? window.nahanConfig.linkedPanels : [];
    lp.forEach(function(p){
        var raw = (p && typeof p === 'object') ? (p.url || '') : (p || '');
        raw = String(raw).trim();
        if(!raw) return;
        raw = raw.replace(/^[a-zA-Z]+:\\/\\//, '').split('/')[0].split('@').pop();
        var h = raw.indexOf('[') === 0 ? raw.slice(0, raw.indexOf(']') + 1) : raw.split(':')[0];
        h = h.trim();
        if(h) nodes.push(h);
    });
    return nodes.filter(function(v,i,a){return a.indexOf(v) === i;});
}
function buildNodeCheckboxes(wrapId, selectedNodes, allNodes) {
    const wrap = document.getElementById(wrapId);
    if(!wrap) return;
    wrap.innerHTML = '';
    if(!allNodes || allNodes.length === 0) {
        wrap.innerHTML = '<span class="text-xs text-slate-400">' + (i18n[lang]?.no_nodes_advanced || 'No slave nodes in Advanced Tab') + '</span>';
        return;
    }
    const selArr = selectedNodes ? selectedNodes.split(',').map(s=>s.trim()).filter(Boolean) : [];
    allNodes.forEach(node => {
        const lbl = document.createElement('label');
        lbl.className = "flex items-center gap-1.5 text-sm cursor-pointer border border-slate-200 dark:border-darkborder px-2 py-1 rounded-lg";
        const cb = document.createElement('input');
        cb.type = "checkbox";
        cb.className = "accent-primary";
        cb.value = node;
        if(selArr.includes(node)) cb.checked = true;
        lbl.appendChild(cb);
        const span = document.createElement('span');
        span.innerText = node;
        lbl.appendChild(span);
        wrap.appendChild(lbl);
    });
}

function buildPortCheckboxes(wrapId, selectedPorts) {
              const wrap = document.getElementById(wrapId);
              if (!wrap) return;
              const globalPorts = getGlobalPorts();
              const sel = selectedPorts ? selectedPorts.split(',').map(s=>s.trim()) : ['443'];
              wrap.innerHTML = globalPorts.map(function(p) {
                  return '<label class="flex items-center gap-1.5 text-sm cursor-pointer"><input type="checkbox" value="' + p + '" class="' + wrapId + '-port-cb accent-primary"' + (sel.includes(p) ? ' checked' : '') + '><span>' + p + '</span></label>';
              }).join('');
          }

          function buildModeCheckboxes(wrapId, userMode) {
              const globalMode = getGlobalMode();
              const alphaAllowed = globalMode === 'alpha' || globalMode === 'both';
              const betaAllowed = globalMode === 'beta' || globalMode === 'both';
              const selAlpha = userMode === 'alpha' || userMode === 'both' || (!userMode && alphaAllowed);
              const selBeta = userMode === 'beta' || userMode === 'both' || (!userMode && betaAllowed);
              const wrap = document.getElementById(wrapId);
              if (!wrap) return;
              wrap.querySelectorAll('input[type=checkbox]').forEach(cb => {
                  if (cb.value === 'alpha') { cb.disabled = !alphaAllowed; cb.checked = selAlpha && alphaAllowed; cb.closest			('label').style.opacity = alphaAllowed ? '1' : '0.35'; }
                  if (cb.value === 'beta')  { cb.disabled = !betaAllowed;  cb.checked = selBeta && betaAllowed;  cb.closest			('label').style.opacity = betaAllowed  ? '1' : '0.35'; }
              });
          }

          function readModeFromCheckboxes(cbClass) {
             const cbs = [...document.querySelectorAll('.' + cbClass + ':checked')].map(c=>c.value);
              if (cbs.includes('alpha') && cbs.includes('beta')) return 'both';
              if (cbs.includes('alpha')) return 'alpha';
              if (cbs.includes('beta')) return 'beta';
              return getGlobalMode();
          }

          function readPortsFromCheckboxes(wrapId) {
             const ports = [...document.querySelectorAll('#' + wrapId + ' input[type=checkbox]:checked')].map(c=>c.value);
              return ports.length ? ports.join(',') : getGlobalPorts()[0];
          }

          function commitAddUser() {
              const name = document.getElementById('add-user-name').value.trim();
              if (!name) {
                  document.getElementById('add-user-name').classList.add('border-red-500', 'ring-2', 'ring-red-500/20');
                  document.getElementById('add-user-name').focus();
                  showToast(lang === 'fa' ? 'لطفاً نام کاربر را وارد کنید' : 'Please enter a user name', 'error');
                  return;
              }
              document.getElementById('add-user-name').classList.remove('border-red-500', 'ring-2', 'ring-red-500/20');
              let tReq = document.getElementById('add-user-total-reqs').value;
              tReq = tReq? Math.floor(parseFloat(tReq) * 6000): null;
              let dReq = document.getElementById('add-user-daily-reqs').value;
              dReq = dReq? Math.floor(parseFloat(dReq) * 6000): null;
              let days = document.getElementById('add-user-days').value;
               const cleanIpsCheckbox = getSelectedCheckboxes("add-user-clean-ips-wrap");
               const cleanIpsCustom = document.getElementById("add-user-custom-clean").value.trim();
               let cleanIpArray = [];
               if (cleanIpsCheckbox) cleanIpArray.push(...cleanIpsCheckbox.split(','));
               if (cleanIpsCustom) {
                   cleanIpArray.push(...cleanIpsCustom.split(/[\\s,;]+/).map(s=>s.trim()).filter(Boolean));
               }
               const cleanIp = cleanIpArray.length ? cleanIpArray.join(',') : null;
               const proxyIpsCheckbox = getSelectedCheckboxes("add-user-proxy-ips-wrap");
               const proxyIpsCustom = document.getElementById("add-user-custom-proxy").value.trim();
               let proxyIpArray = [];
               if (proxyIpsCheckbox) proxyIpArray.push(...proxyIpsCheckbox.split(','));
               if (proxyIpsCustom) {
                   proxyIpArray.push(...proxyIpsCustom.split(/[\\s,;]+/).map(s=>s.trim()).filter(Boolean));
               }
               const proxyIp = proxyIpArray.length ? proxyIpArray.join(',') : null;

               const customName = document.getElementById('add-user-custom-name').value.trim() || null;
               const userMode = readModeFromCheckboxes('add-mode-cb');
               const userPorts = readPortsFromCheckboxes('add-user-ports-wrap');
               let maxConfigs = document.getElementById('add-user-max-configs').value;
               maxConfigs = maxConfigs ? parseInt(maxConfigs) : null;
               const nodesCheckbox = getSelectedCheckboxes("add-user-nodes-wrap");
               const nodesCustom = document.getElementById("add-user-custom-nodes").value.trim();
               let nodesArray = [];
               if (nodesCheckbox) nodesArray.push(...nodesCheckbox.split(','));
               if (nodesCustom) nodesArray.push(...nodesCustom.split(/[\\s,;]+/).map(s=>s.trim()).filter(Boolean));
               const userNodes = nodesArray.length ? nodesArray.join(',') : null;
               const nat64 = document.getElementById('edit-user-nat64').value.trim() || null;

               if(!name) {
                   alert(lang === 'fa' ? 'لطفاً نام را وارد کنید' : 'Please enter a name');
                  return;
              }

              if(!window.nahanConfig) window.nahanConfig = {};
              if(!window.nahanConfig.users) window.nahanConfig.users = [];

              if(window.nahanConfig.users.some(u => u.name.trim().toLowerCase() === name.toLowerCase())) {
                  alert(lang === 'fa' ? 'این نام قبلاً استفاده شده است' : 'This name is already taken');
                  return;
              }

               tReq = tReq ? parseInt(tReq) : null;
               dReq = dReq ? parseInt(dReq) : null;
               days = days ? parseInt(days) : null;
               let connLimit = document.getElementById('add-user-conn-limit').value;
               connLimit = connLimit ? parseInt(connLimit) : null;
               const userPanelUrl = document.getElementById('add-user-panel-url').value.trim() || null;
               const segAdd = validateSegForm('add');
               if (!segAdd.ok) { showToast(segAdd.err, 'error'); return; }

               let newId = Array.from(crypto.getRandomValues(new Uint8Array(16)))
                   .map((b,i) => (i===4||i===6||i===8||i===10?'-':'') + b.toString(16).padStart(2,'0')).join('');

                const u = {
                    id: newId,
                    name: name,
                    limitTotalReq: tReq,
                    limitDailyReq: dReq,
                    expiryMs: days ? Date.now() + days*86400000 : null,
                    proxyIp: proxyIp,
                     cleanIp: cleanIp,
                     customName: customName,
                     userMode: userMode,
                     userPorts: userPorts,
                     maxConfigs: maxConfigs,
                     userNodes: userNodes,
                     nat64: nat64,
                     connLimit: connLimit,
                     userPanelUrl: userPanelUrl,
                     segMode: segAdd.data.segMode,
                     segPackets: segAdd.data.segPackets,
                     segLengths: segAdd.data.segLengths,
                     segDelays: segAdd.data.segDelays,
                     segMaxSplit: segAdd.data.segMaxSplit,
                     segManual: segAdd.data.segManual,
                     tlsMask: segAdd.data.tlsMask,
                     ...remRead("add"),
                     createdAt: Date.now()
                };

              window.nahanConfig.users.push(u);
              document.getElementById('view-add-user').classList.add('hidden');
              document.getElementById('view-users').classList.remove('hidden');
              var sc = document.querySelector('.scroll-content');
              sc.style.overflow = '';
              sc.classList.remove('flex', 'flex-col');
              sc.firstElementChild.classList.remove('flex-1', 'min-h-0', 'flex', 'flex-col');
              updateTitle();
              document.getElementById('add-user-name').value = '';
               document.getElementById('add-user-custom-name').value = '';
               document.getElementById('add-user-custom-clean').value = '';
               document.getElementById('add-user-helper-ip').value = '';
               document.getElementById('add-user-helper-name').value = '';
               document.getElementById('add-user-custom-proxy').value = '';
               document.getElementById('add-user-custom-nodes').value = '';
              document.getElementById('add-user-total-reqs').value = '';
              document.getElementById('add-user-daily-reqs').value = '';
              document.getElementById('add-user-days').value = '';
              document.getElementById('add-user-max-configs').value = '';
               document.getElementById('add-user-conn-limit').value = '';
               document.getElementById('add-user-panel-url').value = '';
               document.getElementById('add-user-seg-mode').value = 'off';
               document.getElementById('add-user-seg-packets').value = '';
               document.getElementById('add-user-seg-lengths').value = '';
               document.getElementById('add-user-seg-delays').value = '';
               document.getElementById('add-user-seg-maxsplit').value = '';
               document.getElementById('add-user-seg-manual').value = '';
               document.getElementById('add-user-tls-mask').value = '';
               toggleSegMode('add');

              renderUsersTable();
              doSaveDirectly();
              clearAddUserDraft();
              // Show subscription link toast
              const subUrl = \`\${location.origin}/\${newId}\`;
              navigator.clipboard.writeText(subUrl).catch(() => {});
              showToast(lang === 'fa' ? \`✅ کاربر \${name} ذخیره شد! لینک ساب کپی شد\` : \`✅ User \${name} saved! Sub link copied\`, 'success');
          }

          function editUser(uuid) {
              if(!window.nahanConfig || !window.nahanConfig.users) return;
              let u = window.nahanConfig.users.find(usr => usr.id === uuid);
              if(!u) return;

              document.getElementById('edit-user-id').value = u.id;
              document.getElementById('edit-user-name').value = u.name;
              document.getElementById('edit-user-total-reqs').value = u.limitTotalReq? (u.limitTotalReq / 6000).toFixed(2): '';
              document.getElementById('edit-user-daily-reqs').value = u.limitDailyReq? (u.limitDailyReq / 6000).toFixed(2): '';
                            const globalCleanIps = (window.nahanConfig?.cleanIps||"").split(/[\\r\\n,;]+/).map(s=>s.trim()).filter(Boolean);
              const userCleanIps = (u.cleanIp || "").split(/[\\r\\n,;]+/).map(s=>s.trim()).filter(Boolean);
              const checkedGlobalClean = [];
              const customClean = [];
              userCleanIps.forEach(ip => {
                  let hostOnly = ip.split('#')[0].split(':')[0].trim();
                  let isFound = globalCleanIps.some(g => g.split('#')[0].split(':')[0].trim() === hostOnly || g === ip);
                  if (isFound) checkedGlobalClean.push(ip);
                  else customClean.push(ip);
              });
              buildIPCheckboxes("edit-user-clean-ips-wrap", checkedGlobalClean.join(','), globalCleanIps);
              document.getElementById('edit-user-custom-clean').value = customClean.join(', ');
              document.getElementById('edit-user-helper-ip').value = '';
              document.getElementById('edit-user-helper-name').value = '';

              const globalProxyIps = (window.nahanConfig?.backupRelay||"").split(/[\\r\\n,;]+/).map(s=>s.trim()).filter(Boolean);
              const userProxyIps = (u.proxyIp || "").split(/[\\r\\n,;]+/).map(s=>s.trim()).filter(Boolean);
              const checkedGlobalProxy = [];
              const customProxy = [];
              userProxyIps.forEach(ip => {
                  let hostOnly = ip.split('#')[0].split(':')[0].trim();
                  let isFound = globalProxyIps.some(g => g.split('#')[0].split(':')[0].trim() === hostOnly || g === ip);
                  if (isFound) checkedGlobalProxy.push(ip);
                  else customProxy.push(ip);
              });
               buildIPCheckboxes("edit-user-proxy-ips-wrap", checkedGlobalProxy.join(','), globalProxyIps);
               document.getElementById('edit-user-custom-proxy').value = customProxy.join(', ');

               const globalNodes = getGlobalNodeList();
               const userNodesList = (u.userNodes || "").split(/[\\r\\n,;]+/).map(s=>s.trim()).filter(Boolean);
               const checkedGlobalNodes = [];
               const customNodes = [];
               userNodesList.forEach(node => {
                   let isFound = globalNodes.some(g => g === node);
                   if (isFound) checkedGlobalNodes.push(node);
                   else customNodes.push(node);
               });
               buildNodeCheckboxes("edit-user-nodes-wrap", checkedGlobalNodes.join(','), globalNodes);
               document.getElementById('edit-user-custom-nodes').value = customNodes.join(', ');
               document.getElementById('edit-user-nat64').value = u.nat64 || '';

               document.getElementById('edit-user-custom-name').value = u.customName || '';

              document.getElementById('edit-user-max-configs').value = u.maxConfigs || '';
              document.getElementById('edit-user-conn-limit').value = u.connLimit || '';
              document.getElementById('edit-user-panel-url').value = u.userPanelUrl || '';
              document.getElementById('edit-user-seg-mode').value = (u.segMode === 'builder' || u.segMode === 'manual') ? u.segMode : 'off';
              document.getElementById('edit-user-seg-packets').value = u.segPackets || '';
              document.getElementById('edit-user-seg-lengths').value = u.segLengths || '';
              document.getElementById('edit-user-seg-delays').value = u.segDelays || '';
              document.getElementById('edit-user-seg-maxsplit').value = u.segMaxSplit || '';
              document.getElementById('edit-user-seg-manual').value = u.segManual || '';
              document.getElementById('edit-user-tls-mask').value = u.tlsMask || '';
              remFill(u);
              toggleSegMode('edit');

              buildPortCheckboxes('edit-user-ports-wrap', u.userPorts);
              buildModeCheckboxes('edit-user-mode-wrap', u.userMode);

              let daysLeft = '';
              if(u.expiryMs) {
                  let diff = u.expiryMs - Date.now();
                  daysLeft = diff > 0 ? Math.ceil(diff / 86400000) : 0;
              }
              document.getElementById('edit-user-days').value = daysLeft;

              document.getElementById('view-users').classList.add('hidden');
              document.getElementById('view-edit-user').classList.remove('hidden');
              var sc = document.querySelector('.scroll-content');
              sc.style.overflow = 'hidden';
              sc.classList.add('flex', 'flex-col');
              sc.firstElementChild.classList.add('flex-1', 'min-h-0', 'flex', 'flex-col');
              updateTitleText('Edit Subscriber');
          }

          function commitEditUser() {
              const uuid = document.getElementById('edit-user-id').value;
              const name = document.getElementById('edit-user-name').value.trim();
              if (!name) {
                  document.getElementById('edit-user-name').classList.add('border-red-500', 'ring-2', 'ring-red-500/20');
                  document.getElementById('edit-user-name').focus();
                  showToast(lang === 'fa' ? 'لطفاً نام کاربر را وارد کنید' : 'Please enter a user name', 'error');
                  return;
              }
              document.getElementById('edit-user-name').classList.remove('border-red-500', 'ring-2', 'ring-red-500/20');
              let tReq = document.getElementById('edit-user-total-reqs').value;
              tReq = tReq? Math.floor(parseFloat(tReq) * 6000): null;
              let dReq = document.getElementById('edit-user-daily-reqs').value;
              dReq = dReq? Math.floor(parseFloat(dReq) * 6000): null;
              let days = document.getElementById('edit-user-days').value;
                             const proxyIpsCheckbox = getSelectedCheckboxes("edit-user-proxy-ips-wrap");
               const proxyIpsCustom = document.getElementById("edit-user-custom-proxy").value.trim();
               let proxyIpArray = [];
               if (proxyIpsCheckbox) proxyIpArray.push(...proxyIpsCheckbox.split(','));
               if (proxyIpsCustom) {
                   proxyIpArray.push(...proxyIpsCustom.split(/[\\s,;]+/).map(s=>s.trim()).filter(Boolean));
               }
               const proxyIp = proxyIpArray.length ? proxyIpArray.join(',') : null;

               const customName = document.getElementById('edit-user-custom-name').value.trim() || null;
               const cleanIpsCheckbox = getSelectedCheckboxes("edit-user-clean-ips-wrap");
               const cleanIpsCustom = document.getElementById("edit-user-custom-clean").value.trim();
               let cleanIpArray = [];
               if (cleanIpsCheckbox) cleanIpArray.push(...cleanIpsCheckbox.split(','));
               if (cleanIpsCustom) {
                   cleanIpArray.push(...cleanIpsCustom.split(/[\\s,;]+/).map(s=>s.trim()).filter(Boolean));
               }
               const cleanIp = cleanIpArray.length ? cleanIpArray.join(',') : null;
              const userMode = readModeFromCheckboxes('edit-mode-cb');
              const userPorts = readPortsFromCheckboxes('edit-user-ports-wrap');
               let maxConfigs = document.getElementById('edit-user-max-configs').value;
               maxConfigs = maxConfigs ? parseInt(maxConfigs) : null;
               const nodesCheckbox = getSelectedCheckboxes("edit-user-nodes-wrap");
               const nodesCustom = document.getElementById("edit-user-custom-nodes").value.trim();
               let nodesArray = [];
               if (nodesCheckbox) nodesArray.push(...nodesCheckbox.split(','));
               if (nodesCustom) nodesArray.push(...nodesCustom.split(/[\\s,;]+/).map(s=>s.trim()).filter(Boolean));
               const userNodes = nodesArray.length ? nodesArray.join(',') : null;
                const nat64 = document.getElementById('edit-user-nat64').value.trim() || null;
                let connLimit = document.getElementById('edit-user-conn-limit').value;
                connLimit = connLimit ? parseInt(connLimit) : null;
                const userPanelUrl = document.getElementById('edit-user-panel-url').value.trim() || null;
                const segEdit = validateSegForm('edit');
                if (!segEdit.ok) { showToast(segEdit.err, 'error'); return; }

               if(!name) {
                  alert(lang === 'fa' ? 'لطفاً نام را وارد کنید' : 'Please enter a name');
                  return;
              }
              tReq = tReq ? parseInt(tReq) : null;
              dReq = dReq ? parseInt(dReq) : null;
              days = days ? parseInt(days) : null;

              if(!window.nahanConfig || !window.nahanConfig.users) return;

              if(window.nahanConfig.users.some(u => u.id !== uuid && u.name.trim().toLowerCase() === name.toLowerCase())) {
                  alert(lang === 'fa' ? 'این نام قبلاً استفاده شده است' : 'This name is already taken');
                  return;
              }

              let u = window.nahanConfig.users.find(usr => usr.id === uuid);
              if(!u) return;

              u.name = name;
              u.limitTotalReq = tReq;
              u.limitDailyReq = dReq;
              u.expiryMs = days ? Date.now() + days*86400000 : null;
              u.proxyIp = proxyIp;
               u.cleanIp = cleanIp;
               u.customName = customName;
              u.userMode = userMode;
              u.userPorts = userPorts;
              u.maxConfigs = maxConfigs;
              u.userNodes = userNodes;
              u.nat64 = nat64;
              u.connLimit = connLimit;
              u.userPanelUrl = userPanelUrl;
              u.segMode = segEdit.data.segMode;
              u.segPackets = segEdit.data.segPackets;
              u.segLengths = segEdit.data.segLengths;
              u.segDelays = segEdit.data.segDelays;
              u.segMaxSplit = segEdit.data.segMaxSplit;
              u.segManual = segEdit.data.segManual;
              u.tlsMask = segEdit.data.tlsMask;
              Object.assign(u, remRead("edit"));

              document.getElementById('view-edit-user').classList.add('hidden');
              document.getElementById('view-users').classList.remove('hidden');
              var sc = document.querySelector('.scroll-content');
              sc.style.overflow = '';
              sc.classList.remove('flex', 'flex-col');
              sc.firstElementChild.classList.remove('flex-1', 'min-h-0', 'flex', 'flex-col');
              renderUsersTable();
              doSaveDirectly();
          }

          async function loadApiKeys() {
              try {
                  const res = await fetch(baseRoute + '/api/keys', {
                      headers: { 'Authorization': 'Bearer ' + sessionKey }
                  });
                  const data = await res.json();
                  if (data.success) {
                      const list = document.getElementById('api-keys-list');
                      if (!list) return;
                      if (!data.keys || data.keys.length === 0) {
                          list.innerHTML = '<p class="text-xs text-slate-400 dark:text-slate-500">' + (i18n[lang]?.api_keys_empty || 'No API keys generated yet.') + '</p>';
                          return;
                      }
                      list.innerHTML = data.keys.map(k => {
                          const created = new Date(k.createdAt).toLocaleDateString();
                          const lastUsed = k.lastUsed ? new Date(k.lastUsed).toLocaleDateString() : (i18n[lang]?.never || 'Never');
                          return '<div class="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-darkborder">' +
                              '<div class="flex-1 min-w-0">' +
                              '<p class="text-xs font-bold text-slate-700 dark:text-slate-200 truncate">' + (k.name || 'Unnamed') + '</p>' +
                              '<p class="text-[10px] font-mono text-slate-400 mt-0.5">' + k.keyPreview + '</p>' +
                              '<p class="text-[10px] text-slate-400 mt-0.5">' + (i18n[lang]?.created || 'Created') + ': ' + created + ' · ' + (i18n[lang]?.last_used || 'Last used') + ': ' + lastUsed + '</p>' +
                              '</div>' +
                              '<button onclick="revokeApiKey(\\'' + k.id + '\\')" class="ms-3 px-3 py-1.5 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-[10px] font-bold rounded-lg border border-red-200 dark:border-red-800 hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors">' + (i18n[lang]?.revoke || 'Revoke') + '</button>' +
                              '</div>';
                      }).join('');
                  }
              } catch(e) {}
          }

          async function generateApiKey() {
              const name = prompt(i18n[lang]?.enter_key_name || 'Enter a name for this API key:');
              if (!name) return;
              try {
                  const res = await fetch(baseRoute + '/api/keys', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + sessionKey },
                      body: JSON.stringify({ action: 'create', name })
                  });
                  const data = await res.json();
                  if (data.success && data.key) {
                      const newBox = document.getElementById('api-key-new');
                      const keyInput = document.getElementById('api-key-value');
                      keyInput.value = data.key.key;
                      newBox.classList.remove('hidden');
                      loadApiKeys();
                  } else {
                      alert(data.error || 'Failed to create key');
                  }
              } catch(e) { alert('Error: ' + e.message); }
          }

          async function revokeApiKey(id) {
              if (!(await showConfirm(lang === 'fa' ? 'حذف کلید API' : 'Revoke API Key', i18n[lang]?.confirm_revoke || 'Revoke this API key? The remote panel will lose access.'))) return;
              try {
                  const res = await fetch(baseRoute + '/api/keys', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + sessionKey },
                      body: JSON.stringify({ action: 'revoke', id })
                  });
                  const data = await res.json();
                  if (data.success) loadApiKeys();
                  else alert(data.error || 'Failed to revoke key');
              } catch(e) { alert('Error: ' + e.message); }
          }

          function copyApiKey() {
              const input = document.getElementById('api-key-value');
              navigator.clipboard.writeText(input.value);
              const stat = document.getElementById('save-status');
              if (stat) { stat.textContent = "Copied!"; stat.className = "text-sm font-bold text-emerald-500 md:me-4"; setTimeout(() => { stat.textContent = ""; }, 2000); }
          }

          async function doSaveDirectly() {
              const btn = document.querySelector('button[onclick="doSave()"]');
              const origText = btn?.innerText; if (btn) btn.innerText = "...";
              try {
                  const res = await fetch(baseRoute + '/api/sync', {
                      method: 'POST',
                      headers: {'Content-Type': 'application/json'},
                      body: JSON.stringify({ key: sessionKey, config: window.nahanConfig })
                  });
                  if(res.ok) {
                       const stat = document.getElementById('save-status');
                       if (stat) stat.textContent = i18n[lang]?.msg_saved || "Saved!";
                       setTimeout(() => { doLogin(true); if (stat) stat.textContent = ""; }, 1000);
                  }
              } catch(e) {}
              if (btn) btn.innerText = origText;
          }

          async function resolveSmartCleanIps() {
              const btn = document.getElementById('btn-resolve-smart-ips');
              const origText = btn.innerHTML;
              btn.disabled = true;
              btn.innerHTML = '⚡ Resolving CDN & Clean IPs...';

              const domains = [
                  'www.speedtest.net',
                  'grok.com',
                  'feedback.spotify.com',
                  'www.hcaptcha.com',
                  'chatgpt.com',
                  'sourceforge.net',
                  'snapp.ir',
                  'digikala.com',
                  'divar.ir',
                  'cafebazaar.ir',
                  'shaparak.ir',
                  'aparat.com',
                  'soft98.ir',
                  'varzesh3.com'
              ];

              let resolvedIps = new Set();
              const cleanIpsTextarea = document.getElementById('cfg-ips');

              async function resolveOne(domain) {
                  try {
                      const res = await fetch(\`https://cloudflare-dns.com/dns-query?name=\${encodeURIComponent(domain)}&type=A\`, {
                          headers: { 'accept': 'application/dns-json' }
                      });
                      const data = await res.json();
                      if (data && data.Answer) {
                          data.Answer.forEach(ans => {
                              if (ans.type === 1 && ans.data) {
                                  resolvedIps.add(ans.data);
                              }
                          });
                      }
                  } catch(e) {
                      try {
                          const res = await fetch(\`https://dns.google/resolve?name=\${encodeURIComponent(domain)}&type=A\`);
                          const data = await res.json();
                          if (data && data.Answer) {
                              data.Answer.forEach(ans => {
                                  if (ans.type === 1 && ans.data) {
                                      resolvedIps.add(ans.data);
                                  }
                              });
                          }
                      } catch(ge) {}
                  }
              }

              try {
                  await Promise.all(domains.map(d => resolveOne(d)));
              } catch(err) {
                  console.error("DNS resolving process encountered an issue:", err);
              }

              if (resolvedIps.size > 0) {
                  const ipList = Array.from(resolvedIps).join('\\n');
                  cleanIpsTextarea.value = ipList;
                  cleanIpsTextarea.dispatchEvent(new Event('input'));
                  cleanIpsTextarea.dispatchEvent(new Event('change'));
                  alert((lang === 'fa' ? 'با موفقیت حل شد و ' : 'Successfully resolved and loaded ') + resolvedIps.size + (lang === 'fa' ? ' آی‌پی تمیز بارگذاری شد!' : ' clean IPs!'));
              } else {
                  alert(lang === 'fa' ? 'خطا در تبدیل دامنه به آی‌پی. لطفاً اتصال اینترنت یا DNS سفارشی خود را بررسی کنید.' : 'Failed to resolve domains to IPs. Please verify your internet connection or custom DNS.');
              }

              btn.disabled = false;
              btn.innerHTML = origText;
          }

          async function checkUpdate() {
              try {
                  const res = await fetch(baseRoute + '/api/update', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ key: sessionKey, action: 'check' })
                  });
                  const data = await res.json();
                  if (data.success && data.updateAvailable) {
                      window._updateData = data;
                      if (window.nahanConfig?.autoUpdate && data.canDeploy) {
                          const format = window.nahanConfig.autoUpdateFormat || 'normal';
                          const formatEl = document.querySelector(\`input[name="auto-update-format"][value="\${format}"]\`);
                          if (formatEl) formatEl.checked = true;
                          const autoRadio = document.querySelector(\`input[name="auto-update-format"][value="\${format}"]\`);
                          if (autoRadio) autoRadio.checked = true;
                          doUpdate();
                      } else {
                          showUpdateBanner((document.getElementById('cfg-github-repo')?.value || window.nahanConfig?.githubRepo || 'itsyebekhe/nahan').replace('https://github.com/', '').replace('http://github.com/', '').trim(), data.latest);
                      }
                  }
                  if (data.success && !data.canDeploy) {
                      const statusEl = document.getElementById('update-deploy-status');
                      if (statusEl) {
                          statusEl.classList.remove('hidden');
                          statusEl.className = 'w-full mt-3 p-3 rounded-xl text-sm font-bold text-center text-amber-600 bg-amber-50 dark:bg-amber-900/20 dark:text-amber-400';
                          statusEl.textContent = i18n[lang].update_requires_cf || 'Configure CF credentials to enable auto-deploy.';
                      }
                  }
              } catch(err) {
                  console.error("Update check failed:", err);
              }
          }

          async function doUpdate() {
              const btn = document.getElementById('update-deploy-btn');
              const statusEl = document.getElementById('update-deploy-status');
              if (!btn) return;
              if (!(await showConfirm(lang === 'fa' ? 'دپلوی' : 'Deploy', lang === 'fa' ? 'آیا از دپلوی نسخه فعلی/جدید اطمینان دارید؟' : 'Deploy the selected version now?'))) return;

              const formatEl = document.querySelector('input[name="update-format"]:checked');
              const format = formatEl ? formatEl.value : 'normal';
              const forceDeploy = !window._updateData?.updateAvailable;

              const origText = btn.innerHTML;
              btn.innerHTML = '⏳ ' + (i18n[lang].update_deploying || 'Deploying...');
              btn.disabled = true;
              if (statusEl) {
                  statusEl.classList.remove('hidden');
                  statusEl.className = 'w-full mt-3 p-3 rounded-xl text-sm font-bold text-center text-blue-600 bg-blue-50 dark:bg-blue-900/20 dark:text-blue-400 animate-pulse';
                  statusEl.textContent = i18n[lang].update_deploying || 'Deploying update (processing on server)...';
              }

              try {
                  const res = await fetch(baseRoute + '/api/update', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({
                          key: sessionKey,
                          action: 'deploy',
                          format: format,
                          force: forceDeploy
                      })
                  });
                  const data = await res.json();
                  if (data.success) {
                      if (statusEl) {
                          statusEl.className = 'w-full mt-3 p-3 rounded-xl text-sm font-bold text-center text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 dark:text-emerald-400';
                          statusEl.textContent = (i18n[lang].update_success || 'Update successful!') + ' v' + data.newVersion;
                      }
                      btn.innerHTML = '✅ ' + (i18n[lang].update_success || 'Done!');
                      setTimeout(() => window.location.reload(), 3000);
                  } else {
                      if (statusEl) {
                          statusEl.className = 'w-full mt-3 p-3 rounded-xl text-sm font-bold text-center text-red-600 bg-red-50 dark:bg-red-900/20 dark:text-red-400';
                          statusEl.textContent = (i18n[lang].update_error || 'Update failed') + ': ' + (data.error || 'Unknown error');
                      }
                      btn.innerHTML = origText;
                      btn.disabled = false;
                  }
              } catch(e) {
                  if (statusEl) {
                      statusEl.className = 'w-full mt-3 p-3 rounded-xl text-sm font-bold text-center text-red-600 bg-red-50 dark:bg-red-900/20 dark:text-red-400';
                      statusEl.textContent = 'Error: ' + e.message;
                  }
                  btn.innerHTML = origText;
                  btn.disabled = false;
              }
          }

          async function triggerManualRedeploy() {
              const banner = document.getElementById('update-alert-banner');
              if (!banner) return;

              document.getElementById('update-alert-text').textContent = lang === 'fa'
                  ? 'می‌توانید آخرین نسخه فعال را مجدداً دپلوی نموده یا بین نسخه معمولی و مبهم‌سازی شده جابجا شوید.'
                  : 'You can redeploy the latest code or switch between Normal/Obfuscated version on the fly.';

              banner.classList.remove('hidden');
              banner.classList.add('flex');

              if (!window._updateData) {
                  window._updateData = { latest: CURRENT_VERSION, updateAvailable: false };
              }

              const repo = (document.getElementById('cfg-github-repo')?.value || window.nahanConfig?.githubRepo || 'itsyebekhe/nahan').replace('https://github.com/', '').replace('http://github.com/', '').trim();

              showUpdateBanner(repo, CURRENT_VERSION);

              switchTab('overview');
              document.getElementById('update-alert-banner').scrollIntoView({ behavior: 'smooth' });
          }

          function parseMarkdown(md) {
              if (!md) return '';
              let lines = md.split(/\\r?\\n/);
              let htmlLines = [];
              let inCodeBlock = false;
              let codeContent = [];
              let activeBlockLang = null;

              for (let line of lines) {
                  let trimmed = line.trim();

                  if (trimmed === '<!-- LANG:EN -->' || trimmed === '<!--LANG:EN-->') {
                      if (activeBlockLang === 'en') {
                          activeBlockLang = null;
                      } else {
                          activeBlockLang = 'en';
                      }
                      continue;
                  }
                  if (trimmed === '<!-- LANG:FA -->' || trimmed === '<!--LANG:FA-->') {
                      if (activeBlockLang === 'fa') {
                          activeBlockLang = null;
                      } else {
                          activeBlockLang = 'fa';
                      }
                      continue;
                  }

                  if (activeBlockLang !== null && activeBlockLang !== lang) {
                      continue;
                  }

                  // Toggle code block
                  if (trimmed.startsWith('\\x60\\x60\\x60')) {
                      if (inCodeBlock) {
                          // Close code block
                          let codeText = codeContent.join('\\n')
                              .replace(/&/g, "&amp;")
                              .replace(/</g, "&lt;")
                              .replace(/>/g, "&gt;");
                          htmlLines.push('<pre class="bg-slate-900/90 text-slate-100 p-3 rounded-xl my-2 font-mono text-[10px] overflow-x-auto border border-slate-800 max-h-40">' + codeText + '</pre>');
                          codeContent = [];
                          inCodeBlock = false;
                      } else {
                          inCodeBlock = true;
                      }
                      continue;
                  }

                  if (inCodeBlock) {
                      codeContent.push(line);
                      continue;
                  }

                  if (!trimmed) {
                      continue;
                  }

                  // Process headers
                  if (trimmed.startsWith('### ')) {
                      let text = trimmed.slice(4);
                      htmlLines.push('<h5 class="text-sm font-bold text-amber-800 dark:text-amber-400 mt-3 mb-1">' + parseInlineMarkdown(text) + '</h5>');
                      continue;
                  }
                  if (trimmed.startsWith('## ')) {
                      let text = trimmed.slice(3);
                      htmlLines.push('<h4 class="text-sm font-extrabold text-amber-800 dark:text-amber-400 mt-4 mb-2">' + parseInlineMarkdown(text) + '</h4>');
                      continue;
                  }
                  if (trimmed.startsWith('# ')) {
                      let text = trimmed.slice(2);
                      htmlLines.push('<h3 class="text-base font-black text-amber-900 dark:text-amber-300 mt-4 mb-2">' + parseInlineMarkdown(text) + '</h3>');
                      continue;
                  }

                  // Process lists
                  let listMatch = line.match(/^(\\s*)([-*+])\\s+(.*)$/);
                  if (listMatch) {
                      let text = listMatch[3];
                      htmlLines.push('<div class="flex items-start gap-2 my-1"><span class="text-amber-500 mt-0.5">▪</span><span class="flex-1">' + parseInlineMarkdown(text) + '</span></div>');
                      continue;
                  }

                  // Standard line
                  htmlLines.push('<p class="my-1">' + parseInlineMarkdown(line) + '</p>');
              }

              // Guard for unclosed code block
              if (inCodeBlock && codeContent.length > 0) {
                  let codeText = codeContent.join('\\n')
                      .replace(/&/g, "&amp;")
                      .replace(/</g, "&lt;")
                      .replace(/>/g, "&gt;");
                  htmlLines.push('<pre class="bg-slate-900/90 text-slate-100 p-3 rounded-xl my-2 font-mono text-[10px] overflow-x-auto border border-slate-800 max-h-40">' + codeText + '</pre>');
              }

              return htmlLines.join('\\n');

              function parseInlineMarkdown(text) {
                  let safe = text
                      .replace(/&/g, "&amp;")
                      .replace(/</g, "&lt;")
                      .replace(/>/g, "&gt;");
                  // Bold
                  safe = safe.replace(/\\*\\*(.*?)\\*\\*/g, '<strong class="font-extrabold text-[var(--color-text)]">$1</strong>');
                  // Italic
                  safe = safe.replace(/\\*(.*?)\\*/g, '<em class="italic">$1</em>');
                  // Inline code
                  safe = safe.replace(/[\\x60](.*?)[\\x60]/g, '<code class="bg-amber-500/10 dark:bg-slate-800 px-1.5 py-0.5 rounded text-rose-500 font-mono text-[11px]">$1</code>');
                  return safe;
              }
          }

          async function showUpdateBanner(repo, version) {
              const banner = document.getElementById('update-alert-banner');
              if (!banner) return;

              const msg = lang === 'fa'
                  ? 'نسخه جدیدتر (v' + version + ') در مخزن گیت‌هاب شما (' + repo + ') در دسترس است.'
                  : 'A newer version (v' + version + ') is available in your GitHub repository (' + repo + ').';

              document.getElementById('update-alert-text').textContent = msg;
              const ghLink = document.getElementById('update-github-link');
              if (ghLink) ghLink.href = 'https://github.com/' + repo;
              banner.classList.remove('hidden');
              banner.classList.add('flex');

              const changelogArea = document.getElementById('update-changelog-area');
              const changelogContent = document.getElementById('update-changelog-content');
              if (changelogArea && changelogContent) {
                  changelogArea.classList.remove('hidden');
                  changelogContent.innerHTML = lang === 'fa'
                      ? '<p class="animate-pulse">در حال دریافت گزارش تغییرات...</p>'
                      : '<p class="animate-pulse">Loading changelog...</p>';

                  try {
                      let changelogText = '';
                      try {
                          const res = await fetch('https://api.github.com/repos/' + repo + '/releases/tags/v' + version);
                          if (res.ok) {
                              const rel = await res.json();
                              if (rel && rel.body) {
                                  changelogText = rel.body;
                              }
                          } else {
                              const resNoV = await fetch('https://api.github.com/repos/' + repo + '/releases/tags/' + version);
                              if (resNoV.ok) {
                                  const relNoV = await resNoV.json();
                                  if (relNoV && relNoV.body) {
                                      changelogText = relNoV.body;
                                  }
                              }
                          }
                      } catch(e) {}

                      if (!changelogText) {
                          try {
                              const resLatest = await fetch('https://api.github.com/repos/' + repo + '/releases/latest');
                              if (resLatest.ok) {
                                  const relLatest = await resLatest.json();
                                  if (relLatest && relLatest.body) {
                                      changelogText = relLatest.body;
                                  }
                              }
                          } catch(e) {}
                      }

                      if (!changelogText) {
                          try {
                              const resFile = await fetch('https://raw.githubusercontent.com/' + repo + '/main/CHANGELOG.md');
                              if (resFile.ok) {
                                  changelogText = await resFile.text();
                              }
                          } catch(e) {}
                      }

                      if (changelogText) {
                          changelogContent.innerHTML = parseMarkdown(changelogText);
                      } else {
                          changelogContent.innerHTML = lang === 'fa'
                              ? '<div class="space-y-2">' +
                                '<p class="font-bold">✨ اضافه شده:</p>' +
                                '<ul class="list-disc list-inside text-xs space-y-1">' +
                                '<li>صفحه اشتراک چندزبانه با حالت تاریک/روشن</li>' +
                                '<li>پشتیبانی NAT64 و نودهای اختصاصی کاربر</li>' +
                                '<li>کانفیگ‌های مستقیم و بروزرسانی خودکار</li>' +
                                '<li>مدیریت کامل دروازه از ربات تلگرام</li>' +
                                '</ul>' +
                                '<p class="font-bold mt-2">⚡ بهبود یافته:</p>' +
                                '<ul class="list-disc list-inside text-xs space-y-1">' +
                                '<li>عملکرد داشبورد و سرعت اسکرول</li>' +
                                '<li>بازنویسی کامل تولید کانفیگ‌ها</li>' +
                                '<li>نام‌گذاری هوشمند با تگ‌های جدید</li>' +
                                '</ul>' +
                                '<p class="font-bold mt-2">🔧 رفع شده:</p>' +
                                '<ul class="list-disc list-inside text-xs space-y-1">' +
                                '<li>ترجمه‌های فارسی معیوب</li>' +
                                '<li>خطای صفحه اشتراک</li>' +
                                '</ul></div>'
                              : '<div class="space-y-2">' +
                                '<p class="font-bold">✨ Added:</p>' +
                                '<ul class="list-disc list-inside text-xs space-y-1">' +
                                '<li>Bilingual subscription page with dark/light mode</li>' +
                                '<li>NAT64 support and per-user custom nodes</li>' +
                                '<li>Direct configs and auto update</li>' +
                                '<li>Full gateway management via Telegram bot</li>' +
                                '</ul>' +
                                '<p class="font-bold mt-2">⚡ Improved:</p>' +
                                '<ul class="list-disc list-inside text-xs space-y-1">' +
                                '<li>Dashboard performance and scroll speed</li>' +
                                '<li>Complete rewrite of all config generators</li>' +
                                '<li>Smart config naming with new tags</li>' +
                                '</ul>' +
                                '<p class="font-bold mt-2">🔧 Fixed:</p>' +
                                '<ul class="list-disc list-inside text-xs space-y-1">' +
                                '<li>Garbled Persian translations</li>' +
                                '<li>Subscription page display error</li>' +
                                '</ul></div>';
                      }
                  } catch(err) {
                      changelogContent.innerHTML = lang === 'fa'
                          ? '<p class="text-rose-500">خطا در دریافت گزارش تغییرات.</p>'
                          : '<p class="text-rose-500">Failed to load changelog.</p>';
                  }
              }
          }
          //DateTime Function
            const _dtFormatter = new Intl.DateTimeFormat('fa-IR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
            function updatePersianDateTime() {
    const now = new Date();
    const parts = _dtFormatter.formatToParts(now);

    const map = {};
    parts.forEach(p => {
        map[p.type] = p.value;
    });



        const custom = \`\${map.day} \${map.month} \${map.year} \${map.hour}:\${map.minute}:\${map.second}\`;

    document.getElementById("net-datetime").innerText = custom;

}

                updatePersianDateTime();
                setInterval(updatePersianDateTime, 1000);



          function dismissUpdate() {
              const b = document.getElementById('update-alert-banner');
              if (b) {
                  b.classList.remove('flex');
                  b.classList.add('hidden');
              }
          }

  window.addHelperIpToTextarea = function(ipId, nameId, targetId) {
      const ipInput = document.getElementById(ipId);
      const nameInput = document.getElementById(nameId);
      if (!ipInput || !nameInput) return;
      const ip = ipInput.value.trim();
      const name = nameInput.value.trim();
      if (!ip) return;
      
      const textarea = document.getElementById(targetId);
      if (!textarea) return;
      
      let val = textarea.value;
      if (val && !val.endsWith('\\n')) val += '\\n';
      val += name ? \`\${ip}#\${name}\` : ip;
      
      textarea.value = val;
      
      ipInput.value = '';
      nameInput.value = '';
      
      textarea.dispatchEvent(new Event('input', { bubbles: true }));
      textarea.dispatchEvent(new Event('change', { bubbles: true }));
  };

  window.changeThemeVariant = function(val) {
      document.documentElement.setAttribute('data-theme', val);
      localStorage.setItem('theme_variant', val);
  };

  document.addEventListener('DOMContentLoaded', () => {
      const savedVariant = localStorage.getItem('theme_variant') || 'system';
      document.documentElement.setAttribute('data-theme', savedVariant);
      const sel = document.getElementById('theme-selector');
      if(sel) sel.value = savedVariant;

      const strategyInput = document.getElementById('cfg-name-strategy');
      const suggestionsBox = document.getElementById('cfg-strategy-suggestions');
      if (strategyInput && suggestionsBox) {
          strategyInput.addEventListener('focus', () => {
              suggestionsBox.classList.remove('hidden');
          });

          document.addEventListener('click', (e) => {
              if (!strategyInput.contains(e.target) && !suggestionsBox.contains(e.target)) {
                  suggestionsBox.classList.add('hidden');
              }
          });

          const tagBtns = suggestionsBox.querySelectorAll('.tag-btn');
          tagBtns.forEach(btn => {
              btn.addEventListener('click', () => {
                  const tag = btn.textContent;
                  const startPos = strategyInput.selectionStart;
                  const endPos = strategyInput.selectionEnd;
                  const text = strategyInput.value;
                  strategyInput.value = text.substring(0, startPos) + tag + text.substring(endPos);
                  strategyInput.focus();
                  const newPos = startPos + tag.length;
                  strategyInput.setSelectionRange(newPos, newPos);
              });
          });
      }
  });
</script>
<script>
const REM_F=[['پیش‌فرض','10-20,10-20'],['متعادل','100-200,10-20'],['سریع','100-200,1-1'],['ایرانسل','200-300,15-30']];
function remBox(x){const t=document.getElementById(x+'-user-tls-mask');if(!t)return;const d=document.createElement('div');d.className='rem-box';
d.innerHTML='<b>فرگمنت آماده</b><div>'+REM_F.map(f=>'<button type="button" data-v="'+f[1]+'">'+f[0]+'</button>').join('')+'</div><label><input type="checkbox" id="'+x+'-rem-direct"> کانفیگ مستقیم (بدون پروکسی IP)</label><label><input type="checkbox" id="'+x+'-rem-ech"> ECH</label><b>اسم کانفیگ‌ها (هر خط یکی؛ اول مستقیم)</b><textarea rows="4" id="'+x+'-rem-names"></textarea>';
t.parentElement.after(d);d.querySelectorAll('button').forEach(b=>b.onclick=()=>{document.getElementById(x+'-user-seg-mode').value='manual';document.getElementById(x+'-user-seg-manual').value=b.dataset.v+',tlshello';toggleSegMode(x);d.querySelectorAll('button').forEach(o=>o.classList.toggle('on',o===b));});}
remBox('add');remBox('edit');
function remRead(x){return{cfgNames:document.getElementById(x+'-rem-names').value,userDirect:document.getElementById(x+'-rem-direct').checked,userEch:document.getElementById(x+'-rem-ech').checked}}
function remFill(u){document.getElementById('edit-rem-names').value=u.cfgNames||'';document.getElementById('edit-rem-direct').checked=!!u.userDirect;document.getElementById('edit-rem-ech').checked=!!u.userEch;}
document.querySelectorAll('.rem-form').forEach(f=>{let k;while(f.children.length===1&&(k=f.firstElementChild).children.length>1){f.append(...k.children);k.remove();}});
['add','edit'].forEach(x=>{const c=document.getElementById(x+'-seg-content'),n=document.getElementById(x+'-user-name');if(!c||!n)return;const f=n.closest('.rem-form'),sec=c.parentElement;if(f&&!f.contains(sec)){sec.style.gridColumn='1/-1';f.append(sec);}});
</script></body>
</html>
`;

// subscription.html
var subscription_default = `<!DOCTYPE html>
<html lang="en" dir="ltr" class="dark">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>__USER_NAME__ - Subscriber Portal</title>
    <!-- Dithered Design System Typography: Space Grotesk (display), Open Sans (body), IBM Plex Mono (code/mono), Vazirmatn (fa) -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600;700&family=Open+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&family=Space+Grotesk:wght@500;600;700&family=Vazirmatn:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
    <script src="https://cdn.tailwindcss.com/3.4.17"></script>
    <script>
        tailwind.config = {
            darkMode: 'class',
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['"Open Sans"', '"Vazirmatn"', 'sans-serif'],
                        display: ['"Space Grotesk"', 'sans-serif'],
                        mono: ['"IBM Plex Mono"', 'monospace'],
                        fa: ['"Vazirmatn"', 'sans-serif'],
                        en: ['"Open Sans"', 'sans-serif'],
                    },
                    colors: {
                        primary: '#3B82F6',
                        secondary: '#8B5CF6',
                        success: '#16A34A',
                        warning: '#D97706',
                        danger: '#DC2626',
                        surface: '#FFFFFF',
                        darkbg: '#0F172A',
                        darkcard: '#1E293B',
                        darkborder: '#334155',
                    },
                    borderRadius: {
                        sm: '4px',
                        md: '8px',
                        DEFAULT: '4px',
                        lg: '8px',
                        xl: '8px',
                        '2xl': '8px',
                        '3xl': '8px',
                    }
                }
            }
        }
    </script>
    <style>
        :root {
            /* Dithered Design System Tokens from DESIGN.md */
            --color-primary: #3B82F6;
            --color-primary-hover: #2563EB;
            --color-secondary: #8B5CF6;
            --color-success: #16A34A;
            --color-warning: #D97706;
            --color-danger: #DC2626;
            --color-surface: #FFFFFF;
            --color-text: #111827;
            --color-neutral: #FFFFFF;

            --bg-primary: #F8FAFC;
            --bg-card: #FFFFFF;
            --bg-card-inner: #F1F5F9;
            --bg-input: #FFFFFF;
            --border-card: #E2E8F0;
            --border-inner: #CBD5E1;
            --text-primary: #111827;
            --text-secondary: #475569;
            --text-muted: #64748B;
            --accent: #3B82F6;
            --accent-light: rgba(59, 130, 246, 0.08);
            --accent-border: #93C5FD;
            --accent-hover: #2563EB;

            --green-bg: #DCFCE7;
            --green-border: #86EFAC;
            --green-text: #16A34A;
            --amber-bg: #FEF3C7;
            --amber-border: #FCD34D;
            --amber-text: #D97706;
            --red-bg: #FEE2E2;
            --red-border: #FCA5A5;
            --red-text: #DC2626;

            --progress-bg: #E2E8F0;
            --shadow-card: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1);
            --btn-primary-bg: #3B82F6;
            --btn-primary-hover: #2563EB;
            --btn-secondary-bg: #F1F5F9;
            --btn-secondary-hover: #E2E8F0;
            --modal-bg: rgba(15, 23, 42, 0.65);
            --modal-card: #FFFFFF;

            --dither-dot-color: rgba(59, 130, 246, 0.12);
            --dither-grid-size: 8px;
        }

        .dark {
            --bg-primary: #0B0F19;
            --bg-card: #111827;
            --bg-card-inner: #1F2937;
            --bg-input: #0F172A;
            --border-card: #1F2937;
            --border-inner: #374151;
            --text-primary: #F9FAFB;
            --text-secondary: #9CA3AF;
            --text-muted: #6B7280;
            --accent: #3B82F6;
            --accent-light: rgba(59, 130, 246, 0.12);
            --accent-border: rgba(59, 130, 246, 0.35);
            --accent-hover: #2563EB;

            --green-bg: rgba(22, 163, 74, 0.15);
            --green-border: rgba(22, 163, 74, 0.35);
            --green-text: #22C55E;
            --amber-bg: rgba(217, 119, 6, 0.15);
            --amber-border: rgba(217, 119, 6, 0.35);
            --amber-text: #FBBF24;
            --red-bg: rgba(220, 38, 38, 0.15);
            --red-border: rgba(220, 38, 38, 0.35);
            --red-text: #F87171;

            --progress-bg: #1F2937;
            --shadow-card: 0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -2px rgba(0, 0, 0, 0.2);
            --btn-primary-bg: #3B82F6;
            --btn-primary-hover: #2563EB;
            --btn-secondary-bg: #1F2937;
            --btn-secondary-hover: #374151;
            --modal-bg: rgba(0, 0, 0, 0.82);
            --modal-card: #111827;

            --dither-dot-color: rgba(59, 130, 246, 0.18);
        }

        body {
            font-family: 'Open Sans', 'Vazirmatn', sans-serif;
            background: var(--bg-primary);
            color: var(--text-primary);
            transition: background 0.2s ease, color 0.2s ease;
            -webkit-font-smoothing: antialiased;
        }

        h1, h2, h3, h4, .font-display {
            font-family: 'Space Grotesk', sans-serif;
            font-weight: 700;
        }

        .font-mono, input.font-mono, #client-ip, #qr-text {
            font-family: 'IBM Plex Mono', monospace;
        }

        [lang="fa"] body {
            font-family: 'Vazirmatn', sans-serif;
        }

        /* Dithered Dot Matrix Patterns */
        .dither-bg {
            background-image: radial-gradient(circle, var(--dither-dot-color) 1.2px, transparent 1.2px);
            background-size: var(--dither-grid-size) var(--dither-grid-size);
        }

        .dither-header {
            position: relative;
        }
        .dither-header::after {
            content: "";
            position: absolute;
            inset: 0;
            background-image: radial-gradient(circle, var(--dither-dot-color) 1.5px, transparent 1.5px);
            background-size: 6px 6px;
            pointer-events: none;
            opacity: 0.65;
            mask-image: linear-gradient(to bottom, rgba(0,0,0,1) 0%, transparent 100%);
            -webkit-mask-image: linear-gradient(to bottom, rgba(0,0,0,1) 0%, transparent 100%);
        }

        .dither-border-accent {
            border: 1px solid var(--accent-border);
            position: relative;
        }

        /* Dithered progress bar styling */
        .progress-bar-bg {
            background: var(--progress-bg);
            border-radius: 4px;
            overflow: hidden;
            height: 10px;
            border: 1px solid var(--border-inner);
        }
        .progress-bar-bg > div {
            border-radius: 2px;
            background-image: radial-gradient(circle, rgba(255, 255, 255, 0.3) 1px, transparent 1px);
            background-size: 4px 4px;
        }

        /* High-contrast cards with 8px radius from DESIGN.md */
        .bento-card {
            background: var(--bg-card);
            border: 1px solid var(--border-card);
            box-shadow: var(--shadow-card);
            border-radius: 8px;
            transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .bento-card:hover {
            border-color: var(--accent-border);
        }

        .bento-inner {
            background: var(--bg-card-inner);
            border: 1px solid var(--border-inner);
            border-radius: 4px;
            transition: all 0.2s;
        }

        .input-field {
            background: var(--bg-input);
            border: 1px solid var(--border-inner);
            color: var(--text-primary);
            border-radius: 4px;
            transition: border-color 0.2s, box-shadow 0.2s;
        }
        .input-field:focus {
            border-color: var(--accent);
            box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.25);
            outline: none;
        }

        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-thumb { background: var(--border-inner); border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: var(--accent); }

        /* Buttons with 4px/8px radii and active tactile states */
        .btn-primary {
            background: var(--btn-primary-bg);
            color: #FFFFFF;
            border-radius: 4px;
            border: 1px solid #2563EB;
            font-family: 'Space Grotesk', sans-serif;
            font-weight: 600;
            transition: background 0.15s, transform 0.1s;
        }
        .btn-primary:hover {
            background: var(--btn-primary-hover);
        }
        .btn-primary:active {
            transform: translateY(1px);
        }

        .btn-secondary {
            background: var(--btn-secondary-bg);
            color: var(--text-primary);
            border: 1px solid var(--border-inner);
            border-radius: 4px;
            font-family: 'Space Grotesk', sans-serif;
            font-weight: 600;
            transition: background 0.15s, border-color 0.15s, transform 0.1s;
        }
        .btn-secondary:hover {
            background: var(--btn-secondary-hover);
            border-color: var(--accent);
        }
        .btn-secondary:active {
            transform: translateY(1px);
        }

        .app-btn {
            background: var(--bg-card-inner);
            border: 1px solid var(--border-inner);
            color: var(--text-primary);
            border-radius: 4px;
            font-family: 'Space Grotesk', sans-serif;
            font-weight: 600;
            transition: all 0.15s ease;
        }
        .app-btn:hover {
            border-color: var(--accent);
            color: var(--accent);
            background: var(--bg-card);
        }
        .app-btn:focus-visible {
            outline: 2px solid var(--accent);
            outline-offset: 2px;
        }

        .text-secondary { color: var(--text-secondary); }
        .text-muted { color: var(--text-muted); }

        .modal-overlay { background: var(--modal-bg); backdrop-filter: blur(4px); }
        .modal-card {
            background: var(--modal-card);
            border: 1px solid var(--border-card);
            border-radius: 8px;
        }

        /* Focus rings for WCAG 2.2 AA accessibility */
        a:focus-visible, button:focus-visible, input:focus-visible {
            outline: 2px solid var(--color-primary);
            outline-offset: 2px;
        }
    </style>
<style>html,body{background:#0b0d12!important;color:#d6d9e0}
.dark [class*="bg-white"],.dark [class*="bg-slate-8"]{background-color:#141821!important}
.tabular-nums,.font-mono,[id*="stat"],[id*="count"],[id*="usage"]{color:#5ef2c2!important}
input[type=number]{color:#ffd166!important}</style></head>
<body class="min-h-screen py-8 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-start relative overflow-x-hidden dither-bg">

    <!-- Top Bar: Brand & Language/Theme Controls -->
    <header class="w-full max-w-6xl flex justify-between items-center mb-6 z-10 relative">
        <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-[4px] bg-primary text-white flex items-center justify-center font-display font-bold text-lg shadow-sm">
                N
            </div>
            <div>
                <span class="font-display font-bold text-base tracking-tight" style="color: var(--text-primary);">NAHAN</span>
                <span class="ms-2 px-2 py-0.5 rounded-[4px] text-[10px] font-mono font-semibold" style="background: var(--accent-light); border: 1px solid var(--accent-border); color: var(--accent);">SUBSCRIBER</span>
            </div>
        </div>

        <div class="flex gap-2">
            <button onclick="toggleTheme()" id="theme-toggle" class="btn-secondary px-3 py-1.5 text-xs font-bold transition-all flex items-center gap-1.5" title="Toggle Theme" aria-label="Toggle Theme">
                <span id="theme-icon">☀️</span>
                <span id="theme-label" class="hidden sm:inline">Theme</span>
            </button>
            <button onclick="toggleLang()" id="lang-toggle" class="btn-secondary px-3 py-1.5 text-xs font-bold transition-all flex items-center gap-1.5" title="Toggle Language" aria-label="Toggle Language">
                <span id="lang-icon">🇺🇸</span>
                <span id="lang-label">EN</span>
            </button>
        </div>
    </header>

    <!-- Bento Grid Container -->
    <main class="w-full max-w-6xl grid grid-cols-1 md:grid-cols-12 gap-6 z-10 relative">
        
        <!-- Left Column: Profile, Status & Connection Info (Col span 4) -->
        <aside class="md:col-span-4 flex flex-col gap-6">
            <!-- Profile Card with Dither Header Texture -->
            <div class="bento-card p-6 flex flex-col items-center text-center relative overflow-hidden">
                <div class="dither-header absolute top-0 inset-x-0 h-20" style="background: linear-gradient(180deg, var(--accent-light) 0%, transparent 100%);"></div>
                
                <div class="w-16 h-16 rounded-[4px] flex items-center justify-center mb-3 z-10 relative" style="background: var(--bg-card); border: 2px solid var(--accent); color: var(--accent);">
                    <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                </div>
                <h1 class="text-xl font-display font-bold tracking-tight z-10 mb-1" style="color: var(--text-primary);">__USER_NAME__</h1>
                <p class="text-xs font-mono z-10 mb-4 px-2 py-0.5 rounded-[4px]" style="color: var(--text-muted); background: var(--bg-card-inner); border: 1px solid var(--border-inner);">__USER_ID__</p>
                <div class="z-10 w-full">
                    <span id="status-badge" class="px-4 py-1.5 rounded-[4px] text-xs font-mono font-bold inline-block w-full uppercase tracking-wider text-center">Active</span>
                </div>
            </div>

            <!-- Expiry & Connection Info -->
            <div class="bento-card p-6">
                <h2 class="text-xs font-display font-bold uppercase tracking-widest text-secondary mb-4 flex items-center gap-2">
                    <svg class="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                    <span data-i18n="expDate">Expiration Date</span>
                </h2>
                <div class="flex flex-col gap-1">
                    <span class="text-xl font-display font-bold" style="color: var(--text-primary);">__EXPIRY_DATE__</span>
                    <p class="text-xs text-muted font-medium" data-i18n="calendarLocal">Calendar Local Time</p>
                </div>
                <div class="mt-5 pt-4 border-t" style="border-color: var(--border-inner);">
                    <div class="flex justify-between items-center">
                        <span class="text-xs font-bold text-secondary">Connection IP</span>
                        <span class="text-xs font-mono font-semibold px-2 py-0.5 rounded-[4px]" style="background: var(--bg-card-inner); border: 1px solid var(--border-inner); color: var(--text-primary);" id="client-ip">Detecting...</span>
                    </div>
                </div>
            </div>

            <!-- Support / Help -->
            <div class="bento-card p-6 relative overflow-hidden" style="background: linear-gradient(135deg, var(--bg-card) 0%, var(--accent-light) 100%);">
                <h3 class="text-sm font-display font-bold flex items-center gap-2 mb-2" style="color: var(--text-primary);">
                    <svg class="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
                    Help & Support
                </h3>
                <p class="text-xs text-secondary mb-4 leading-relaxed">Having trouble connecting? Keep your clients updated or contact support for assistance.</p>
                <a href="https://t.me/+mx5EmkbHzm41Y2Q5" target="_blank" rel="noopener noreferrer" class="btn-primary w-full py-2.5 text-xs font-bold flex items-center justify-center gap-2">
                    <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.19-.08-.05-.19-.02-.27 0-.12.03-1.98 1.26-5.59 3.7-.53.36-1.01.54-1.44.53-.47-.01-1.38-.27-2.05-.49-.83-.27-1.49-.42-1.44-.88.03-.24.36-.48.98-.74 3.84-1.67 6.4-2.78 7.68-3.32 3.64-1.52 4.4-1.79 4.9-1.8.11 0 .36.03.49.14.11.09.14.22.15.34-.01.07-.01.16-.02.26z"/></svg>
                    Telegram Support
                </a>
            </div>
        </aside>

        <!-- Right Column: Metrics & Links (Col span 8) -->
        <section class="md:col-span-8 flex flex-col gap-6">
            
            <!-- Usage Metrics Row -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <!-- Total Usage Card -->
                <div class="bento-card p-6 relative overflow-hidden">
                    <div class="flex justify-between items-start mb-3">
                        <p class="text-xs font-display font-bold uppercase tracking-wider text-secondary" data-i18n="totalUsage">Total Usage</p>
                        <span class="p-1.5 rounded-[4px]" style="background: var(--bg-card-inner); border: 1px solid var(--border-inner);">
                            <svg class="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"></path></svg>
                        </span>
                    </div>
                    <div class="flex items-baseline gap-1.5 mb-3">
                        <span class="text-2xl font-display font-bold" style="color: var(--text-primary);">__TOTAL_GB__</span>
                        <span class="text-xs font-mono font-medium text-secondary">/ __LIMIT_TOTAL_GB__ GB</span>
                    </div>
                    __TOTAL_PROGRESS__
                </div>

                <!-- Daily Usage Card -->
                <div class="bento-card p-6 relative overflow-hidden">
                    <div class="flex justify-between items-start mb-3">
                        <p class="text-xs font-display font-bold uppercase tracking-wider text-secondary" data-i18n="dailyUsage">Daily Usage</p>
                        <span class="p-1.5 rounded-[4px]" style="background: var(--bg-card-inner); border: 1px solid var(--border-inner);">
                            <svg class="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        </span>
                    </div>
                    <div class="flex items-baseline gap-1.5 mb-3">
                        <span class="text-2xl font-display font-bold" style="color: var(--text-primary);">__DAILY_GB__</span>
                        <span class="text-xs font-mono font-medium text-secondary">/ __LIMIT_DAILY_GB__ GB</span>
                    </div>
                    __DAILY_PROGRESS__
                </div>
            </div>

            <!-- Universal Link Setup -->
            <div class="bento-card p-6 sm:p-8">
                <div class="flex justify-between items-end mb-6">
                    <div>
                        <h2 class="text-lg font-display font-bold flex items-center gap-2 mb-1" style="color: var(--text-primary);">
                            <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"></path></svg>
                            <span data-i18n="integrationTitle">Integration Connections</span>
                        </h2>
                        <p class="text-xs text-secondary" data-i18n="integrationDesc">Add your preferred configuration link.</p>
                    </div>
                </div>

                <!-- Universal Auto-Detect Link Box -->
                <div class="bento-inner p-5 sm:p-6 border dither-border-accent relative overflow-hidden">
                    <div class="relative z-10">
                        <h3 class="text-sm font-display font-bold mb-2 flex items-center gap-2" style="color: var(--text-primary);">
                            <span data-i18n="universalLink">Universal Auto-Detecting Link</span>
                            <span class="px-2 py-0.5 rounded-[4px] text-[9px] font-mono uppercase tracking-wider font-bold" style="background: var(--color-primary); color: white;">Recommended</span>
                        </h3>
                        <p class="text-xs text-secondary mb-4 leading-relaxed" data-i18n="universalDesc">This URL automatically detects your client and delivers the optimal format.</p>
                        
                        <div class="flex flex-col sm:flex-row gap-2 w-full" dir="ltr">
                            <input type="text" id="link-normal" value="__SYNC_NORMAL__" readonly class="input-field flex-1 px-3 py-2.5 text-xs font-mono w-full" aria-label="Universal subscription link">
                            <div class="flex gap-2">
                                <button onclick="copyLink('link-normal')" class="btn-primary px-4 py-2.5 text-xs font-bold shrink-0 flex justify-center items-center gap-1.5">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"></path></svg>
                                    <span data-i18n="copy">Copy</span>
                                </button>
                                <button onclick="showQRModal('__SYNC_NORMAL__')" class="btn-secondary px-3 py-2.5 text-xs font-bold shrink-0 flex items-center justify-center" title="Show QR Code" aria-label="Show QR Code">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm14 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"></path></svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Available Subscription Formats -->
                <div class="mt-6 bento-inner p-5 sm:p-6 border dither-border-accent relative overflow-hidden">
                    <div class="relative z-10 space-y-4">
                        <h3 class="text-sm font-display font-bold flex items-center gap-2" style="color: var(--text-primary);">
                            <span data-i18n="availableFormats">Available Subscription Formats</span>
                        </h3>
                        <p class="text-xs text-secondary leading-relaxed" data-i18n="formatsDesc">Use these links to explicitly request specific configuration formats.</p>
                        
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <!-- Raw -->
                            <div class="p-3 rounded-[4px] border border-inner space-y-2 bg-black/[0.02] dark:bg-white/[0.02]">
                                <div class="flex justify-between items-center" dir="ltr">
                                    <span class="text-xs font-bold text-left" dir="ltr" style="color: var(--text-primary);">Raw Configs (Text/URI)</span>
                                    <span class="text-[9px] font-mono uppercase tracking-wider font-bold px-1.5 py-0.5 rounded-[4px]" style="background: rgba(59, 130, 246, 0.15); color: #3B82F6;">RAW</span>
                                </div>
                                <div class="flex gap-1.5" dir="ltr">
                                    <input type="text" id="link-raw-fmt" readonly class="input-field flex-1 px-2.5 py-1.5 text-xs font-mono w-full outline-none" aria-label="Raw config subscription link">
                                    <button onclick="copyLink('link-raw-fmt')" class="px-2.5 py-1.5 rounded-[4px] text-xs font-bold bg-primary text-white flex items-center gap-1 hover:bg-blue-600 transition-colors">
                                        <span data-i18n="copy">Copy</span>
                                    </button>
                                    <button onclick="showQRModal(document.getElementById('link-raw-fmt').value)" class="p-1.5 rounded-[4px] border border-inner hover:bg-black/5 dark:hover:bg-white/5 flex items-center justify-center" aria-label="Show QR">
                                        <svg class="w-3.5 h-3.5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm14 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"></path></svg>
                                    </button>
                                </div>
                            </div>

                            <!-- Base64 -->
                            <div class="p-3 rounded-[4px] border border-inner space-y-2 bg-black/[0.02] dark:bg-white/[0.02]">
                                <div class="flex justify-between items-center" dir="ltr">
                                    <span class="text-xs font-bold text-left" dir="ltr" style="color: var(--text-primary);">Base64 Sub (V2Ray / Shadowrocket)</span>
                                    <span class="text-[9px] font-mono uppercase tracking-wider font-bold px-1.5 py-0.5 rounded-[4px]" style="background: rgba(22, 163, 74, 0.15); color: #16A34A;">BASE64</span>
                                </div>
                                <div class="flex gap-1.5" dir="ltr">
                                    <input type="text" id="link-base64-fmt" readonly class="input-field flex-1 px-2.5 py-1.5 text-xs font-mono w-full outline-none" aria-label="Base64 subscription link">
                                    <button onclick="copyLink('link-base64-fmt')" class="px-2.5 py-1.5 rounded-[4px] text-xs font-bold bg-success text-white flex items-center gap-1 hover:bg-green-700 transition-colors">
                                        <span data-i18n="copy">Copy</span>
                                    </button>
                                    <button onclick="showQRModal(document.getElementById('link-base64-fmt').value)" class="p-1.5 rounded-[4px] border border-inner hover:bg-black/5 dark:hover:bg-white/5 flex items-center justify-center" aria-label="Show QR">
                                        <svg class="w-3.5 h-3.5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm14 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"></path></svg>
                                    </button>
                                </div>
                            </div>

                            <!-- Singbox -->
                            <div class="p-3 rounded-[4px] border border-inner space-y-2 bg-black/[0.02] dark:bg-white/[0.02]">
                                <div class="flex justify-between items-center" dir="ltr">
                                    <span class="text-xs font-bold text-left" dir="ltr" style="color: var(--text-primary);">Sing-box Subscription (JSON)</span>
                                    <span class="text-[9px] font-mono uppercase tracking-wider font-bold px-1.5 py-0.5 rounded-[4px]" style="background: rgba(217, 119, 6, 0.15); color: #D97706;">SINGBOX</span>
                                </div>
                                <div class="flex gap-1.5" dir="ltr">
                                    <input type="text" id="link-singbox-fmt" readonly class="input-field flex-1 px-2.5 py-1.5 text-xs font-mono w-full outline-none" aria-label="Sing-box subscription link">
                                    <button onclick="copyLink('link-singbox-fmt')" class="px-2.5 py-1.5 rounded-[4px] text-xs font-bold bg-warning text-white flex items-center gap-1 hover:bg-amber-700 transition-colors">
                                        <span data-i18n="copy">Copy</span>
                                    </button>
                                    <button onclick="showQRModal(document.getElementById('link-singbox-fmt').value)" class="p-1.5 rounded-[4px] border border-inner hover:bg-black/5 dark:hover:bg-white/5 flex items-center justify-center" aria-label="Show QR">
                                        <svg class="w-3.5 h-3.5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm14 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"></path></svg>
                                    </button>
                                </div>
                            </div>

                            <!-- Clash -->
                            <div class="p-3 rounded-[4px] border border-inner space-y-2 bg-black/[0.02] dark:bg-white/[0.02]">
                                <div class="flex justify-between items-center" dir="ltr">
                                    <span class="text-xs font-bold text-left" dir="ltr" style="color: var(--text-primary);">Clash Subscription (YAML)</span>
                                    <span class="text-[9px] font-mono uppercase tracking-wider font-bold px-1.5 py-0.5 rounded-[4px]" style="background: rgba(139, 92, 246, 0.15); color: #8B5CF6;">CLASH</span>
                                </div>
                                <div class="flex gap-1.5" dir="ltr">
                                    <input type="text" id="link-clash-fmt" readonly class="input-field flex-1 px-2.5 py-1.5 text-xs font-mono w-full outline-none" aria-label="Clash subscription link">
                                    <button onclick="copyLink('link-clash-fmt')" class="px-2.5 py-1.5 rounded-[4px] text-xs font-bold bg-secondary text-white flex items-center gap-1 hover:bg-purple-700 transition-colors">
                                        <span data-i18n="copy">Copy</span>
                                    </button>
                                    <button onclick="showQRModal(document.getElementById('link-clash-fmt').value)" class="p-1.5 rounded-[4px] border border-inner hover:bg-black/5 dark:hover:bg-white/5 flex items-center justify-center" aria-label="Show QR">
                                        <svg class="w-3.5 h-3.5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm14 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"></path></svg>
                                    </button>
                                </div>
                            </div>

                            <!-- v2rayN JSON -->
                            <div class="p-3 rounded-[4px] border border-inner space-y-2 bg-black/[0.02] dark:bg-white/[0.02] md:col-span-2">
                                <div class="flex justify-between items-center" dir="ltr">
                                    <span class="text-xs font-bold text-left" dir="ltr" style="color: var(--text-primary);">v2rayN Subscription (JSON)</span>
                                    <span class="text-[9px] font-mono uppercase tracking-wider font-bold px-1.5 py-0.5 rounded-[4px]" style="background: rgba(59, 130, 246, 0.15); color: #3B82F6;">V2RAYN</span>
                                </div>
                                <div class="flex gap-1.5" dir="ltr">
                                    <input type="text" id="link-v2rayn-fmt" readonly class="input-field flex-1 px-2.5 py-1.5 text-xs font-mono w-full outline-none" aria-label="v2rayN JSON subscription link">
                                    <button onclick="copyLink('link-v2rayn-fmt')" class="px-2.5 py-1.5 rounded-[4px] text-xs font-bold bg-primary text-white flex items-center gap-1 hover:bg-blue-600 transition-colors">
                                        <span data-i18n="copy">Copy</span>
                                    </button>
                                    <button onclick="showQRModal(document.getElementById('link-v2rayn-fmt').value)" class="p-1.5 rounded-[4px] border border-inner hover:bg-black/5 dark:hover:bg-white/5 flex items-center justify-center" aria-label="Show QR">
                                        <svg class="w-3.5 h-3.5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm14 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"></path></svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- One-Click Import -->
                <div class="mt-6">
                    <h4 class="text-xs font-display font-bold uppercase tracking-wider text-secondary mb-3 flex items-center gap-2">
                        <svg class="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                        <span data-i18n="oneClickImport">One-Click Import</span>
                    </h4>
                    <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        <a id="v2rayng-link" href="v2rayng://install-sub?url=__SYNC_NORMAL__&name=__USER_NAME__" class="app-btn p-2.5 flex items-center justify-center gap-1.5 text-xs">
                            <span>v2rayNG</span>
                            <svg class="w-3.5 h-3.5 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                        </a>
                        <a href="v2rayn://install-sub?url=__SYNC_NORMAL__&name=__USER_NAME__" class="app-btn p-2.5 flex items-center justify-center gap-1.5 text-xs">
                            <span>v2rayN</span>
                            <svg class="w-3.5 h-3.5 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                        </a>
                        <a href="shadowrocket://add/sub://__SYNC_NORMAL_BASE64__?title=__USER_NAME__" class="app-btn p-2.5 flex items-center justify-center gap-1.5 text-xs">
                            <span>Shadowrocket</span>
                            <svg class="w-3.5 h-3.5 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                        </a>
                        <a href="streisand://import/__SYNC_NORMAL__" class="app-btn p-2.5 flex items-center justify-center gap-1.5 text-xs">
                            <span>Streisand</span>
                            <svg class="w-3.5 h-3.5 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                        </a>
                    </div>
                </div>

                <!-- Raw Content Retrieval -->
                <div class="mt-6 pt-4 border-t border-inner flex flex-col sm:flex-row justify-between items-center gap-3">
                    <div class="text-xs text-secondary">
                        Advanced users can retrieve raw config blocks manually.
                    </div>
                    <div class="flex gap-2 w-full sm:w-auto">
                        <button onclick="fetchDecodedRawContent()" class="btn-secondary w-full sm:w-auto px-4 py-2 text-xs font-bold flex justify-center items-center gap-1.5">
                            <svg class="w-3.5 h-3.5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>
                            <span data-i18n="parsedContent">Retrieve Raw Content</span>
                        </button>
                        <input type="text" id="link-raw" value="__SYNC_RAW__" class="hidden">
                    </div>
                </div>
            </div>
        </section>
    </main>

    <!-- QR Modal -->
    <div id="qr-modal" class="fixed inset-0 modal-overlay z-50 hidden items-center justify-center p-4 transition-opacity duration-200 opacity-0" role="dialog" aria-modal="true" aria-labelledby="qr-title">
        <div class="modal-card max-w-sm w-full p-6 relative shadow-xl transform scale-95 transition-transform duration-200">
            <button onclick="closeQRModal()" class="absolute top-4 right-4 p-1.5 rounded-[4px] hover:bg-black/5 dark:hover:bg-white/5 transition-colors" aria-label="Close modal">
                <svg class="w-5 h-5 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
            <h3 class="text-base font-display font-bold mb-4 text-center" style="color: var(--text-primary);" id="qr-title">Scan QR Code</h3>
            <div class="bg-white p-3 rounded-[4px] border border-inner mb-4 mx-auto w-fit">
                <img id="qr-img" src="" alt="QR Code" class="w-48 h-48 sm:w-52 sm:h-52">
            </div>
            <p id="qr-text" class="text-xs text-center text-secondary font-mono break-all mb-4 px-2 bg-black/5 dark:bg-white/5 py-2 rounded-[4px] border border-inner"></p>
            <button onclick="closeQRModal()" class="btn-primary w-full py-2.5 font-bold" data-i18n="close">Close</button>
        </div>
    </div>

    <!-- Toast Notification -->
    <div id="toast" class="fixed top-8 left-1/2 -translate-x-1/2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-4 py-2 rounded-[4px] border border-slate-700 dark:border-slate-300 shadow-lg font-bold text-xs z-50 transition-all transform -translate-y-4 opacity-0 pointer-events-none flex items-center gap-2">
        <svg class="w-4 h-4 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
        <span>Notification</span>
    </div>

    <script>
        const I18N = {
            en: {
                totalUsage: 'Total Usage',
                dailyUsage: 'Daily Usage',
                expDate: 'Expiration Date',
                calendarLocal: 'Calendar Local',
                unlimitedPlan: 'Unlimited Plan',
                noDailyLimit: 'No Daily Limit',
                integrationTitle: 'Integration Connections',
                integrationDesc: 'Add the correct configuration link based on your preferred format below.',
                universalLink: 'Universal Auto-Detecting Link',
                universalDesc: 'This URL automatically detects your client and delivers the optimal format.',
                oneClickImport: 'One-Click Import',
                copy: 'Copy',
                copyRaw: 'Copy Raw URL',
                qr: 'QR',
                parsedContent: 'Retrieve Raw Content',
                close: 'Close',
                qrTitle: 'Scan QR Code',
                copied: 'Copied to clipboard!',
                decodedCopied: 'Decoded links copied!',
                decodedError: 'Error fetching content',
                used: '% Used',
                active: 'Active',
                paused: 'Paused',
                expired: 'Expired',
                limitExceeded: 'Limit Exceeded',
                dailyLimitExceeded: 'Daily Limit Exceeded',
                availableFormats: 'Available Subscription Formats',
                formatsDesc: 'Use these links to explicitly request specific configuration formats.'
            },
            fa: {
                totalUsage: 'مصرف کل',
                dailyUsage: 'مصرف روزانه',
                expDate: 'تاریخ انقضا',
                calendarLocal: 'زمان محلی',
                unlimitedPlan: 'طرح نامحدود',
                noDailyLimit: 'بدون محدودیت روزانه',
                integrationTitle: 'لینک‌های اتصال',
                integrationDesc: 'لینک پیکربندی مورد نظر خود را اضافه کنید.',
                universalLink: 'لینک خودکار',
                universalDesc: 'این لینک کلاینت شما را شناسایی و بهترین فرمت را ارسال می‌کند.',
                oneClickImport: 'وارد کردن با یک کلیک',
                copy: 'کپی',
                copyRaw: 'کپی لینک خام',
                qr: 'QR',
                parsedContent: 'دریافت متن خام',
                close: 'بستن',
                qrTitle: 'اسکن کد QR',
                copied: 'کپی شد!',
                decodedCopied: 'لینک‌ها کپی شد!',
                decodedError: 'خطا در دریافت',
                used: '% مصرف',
                active: 'فعال',
                paused: 'متوقف',
                expired: 'منقضی',
                limitExceeded: 'از حد مجاز رد شده',
                dailyLimitExceeded: 'از حد روزانه رد شده',
                availableFormats: 'فرمت‌های اشتراک در دسترس',
                formatsDesc: 'از این لینک‌ها برای درخواست مستقیم فرمت‌های خاص پیکربندی استفاده کنید.'
            }
        };

        let currentLang = 'en';
        let isDark = true;

        function applyTheme() {
            const root = document.documentElement;
            const themeLabel = document.getElementById('theme-label');
            if (isDark) {
                root.classList.add('dark');
                document.getElementById('theme-icon').textContent = '☀️';
                if (themeLabel) themeLabel.textContent = currentLang === 'fa' ? 'روشن' : 'Light';
            } else {
                root.classList.remove('dark');
                document.getElementById('theme-icon').textContent = '🌙';
                if (themeLabel) themeLabel.textContent = currentLang === 'fa' ? 'تاریک' : 'Dark';
            }
            try { localStorage.setItem('sub-theme', isDark ? 'dark' : 'light'); } catch(e) {}
        }

        function applyLang() {
            const t = I18N[currentLang];
            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                if (t[key]) el.textContent = t[key];
            });
            if (currentLang === 'fa') {
                document.documentElement.setAttribute('dir', 'rtl');
                document.documentElement.setAttribute('lang', 'fa');
                document.getElementById('lang-icon').textContent = '🇮🇷';
                document.getElementById('lang-label').textContent = 'FA';
            } else {
                document.documentElement.setAttribute('dir', 'ltr');
                document.documentElement.setAttribute('lang', 'en');
                document.getElementById('lang-icon').textContent = '🇺🇸';
                document.getElementById('lang-label').textContent = 'EN';
            }
            initStatusBadge();
            try { localStorage.setItem('sub-lang', currentLang); } catch(e) {}
        }

        function toggleTheme() {
            isDark = !isDark;
            applyTheme();
        }

        function toggleLang() {
            currentLang = currentLang === 'en' ? 'fa' : 'en';
            applyLang();
            applyTheme();
        }

        function initStatusBadge() {
            const badge = document.getElementById('status-badge');
            if (!badge) return;
            const t = I18N[currentLang];
            const map = {
                active: { label: t.active || 'Active', bg: 'var(--green-bg)', border: 'var(--green-border)', color: 'var(--green-text)' },
                paused: { label: t.paused || 'Paused', bg: 'var(--amber-bg)', border: 'var(--amber-border)', color: 'var(--amber-text)' },
                expired: { label: t.expired || 'Expired', bg: 'var(--red-bg)', border: 'var(--red-border)', color: 'var(--red-text)' },
                limit: { label: t.limitExceeded || 'Limit Exceeded', bg: 'var(--red-bg)', border: 'var(--red-border)', color: 'var(--red-text)' },
                dailyLimit: { label: t.dailyLimitExceeded || 'Daily Limit Exceeded', bg: 'var(--red-bg)', border: 'var(--red-border)', color: 'var(--red-text)' }
            };
            const s = map['__STATUS_CODE__'] || map.active;
            badge.textContent = s.label;
            badge.style.background = s.bg;
            badge.style.borderColor = s.border;
            badge.style.color = s.color;
            badge.style.border = '1px solid ' + s.border;
        }

        function safeBtoa(str) {
            try {
                return btoa(unescape(encodeURIComponent(str)));
            } catch(e) {
                try { return btoa(str); } catch(_) { return ''; }
            }
        }

        function safeAtob(str) {
            try {
                return decodeURIComponent(escape(atob(str)));
            } catch(e) {
                try { return atob(str); } catch(_) { return str; }
            }
        }

        function copyLink(id) {
            const el = document.getElementById(id);
            if (!el) return;
            el.select();
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(el.value).then(() => {
                    showToast(I18N[currentLang].copied);
                }).catch(() => {
                    document.execCommand('copy');
                    showToast(I18N[currentLang].copied);
                });
            } else {
                document.execCommand('copy');
                showToast(I18N[currentLang].copied);
            }
        }

        function resolveSubscriptionUrl() {
            let normalLink = '__SYNC_NORMAL__';
            if (!normalLink || normalLink.includes('__SYNC_') || normalLink.includes('__')) {
                const currentUrl = new URL(window.location.href);
                const reserved = ['sync', 'sub', 'subscription', 'dash', 'api', 'tg', 'deploy', 'docs', 'wiki', 'help', 'index', 'dashboard'];
                const subParam = currentUrl.searchParams.get('sub') || currentUrl.searchParams.get('user') || currentUrl.searchParams.get('token') || currentUrl.searchParams.get('id');
                let pathClean = currentUrl.pathname;
                if (pathClean.endsWith('.html')) pathClean = pathClean.slice(0, -5);

                if (subParam && !reserved.includes(subParam.toLowerCase().trim())) {
                    normalLink = currentUrl.origin + '/sync?sub=' + encodeURIComponent(subParam);
                } else if (pathClean.startsWith('/sub/')) {
                    const subName = pathClean.slice(5);
                    normalLink = subName && !reserved.includes(subName.toLowerCase().trim())
                        ? currentUrl.origin + '/sync?sub=' + encodeURIComponent(subName)
                        : currentUrl.origin + '/sync';
                } else if (pathClean.startsWith('/subscription/')) {
                    const subName = pathClean.slice(14);
                    normalLink = subName && !reserved.includes(subName.toLowerCase().trim())
                        ? currentUrl.origin + '/sync?sub=' + encodeURIComponent(subName)
                        : currentUrl.origin + '/sync';
                } else if (pathClean !== '/' && pathClean !== '/subscription' && pathClean !== '/sub' && pathClean !== '/sync') {
                    const subName = pathClean.slice(1);
                    normalLink = subName && !reserved.includes(subName.toLowerCase().trim())
                        ? currentUrl.origin + '/sync?sub=' + encodeURIComponent(subName)
                        : currentUrl.origin + '/sync';
                } else {
                    normalLink = currentUrl.origin + '/sync';
                }
            }
            return normalLink;
        }

        async function fetchDecodedRawContent() {
            try {
                const rawInput = document.getElementById('link-raw');
                let rawUrl = rawInput ? rawInput.value : '';
                if (!rawUrl || rawUrl.includes('__SYNC_') || rawUrl.includes('__')) {
                    const normalLink = resolveSubscriptionUrl();
                    rawUrl = normalLink + (normalLink.includes('?') ? '&flag=raw' : '?flag=raw');
                }
                const res = await fetch(rawUrl);
                if(!res.ok) throw new Error('Status ' + res.status);
                const textVal = await res.text();
                let decodedText = textVal;
                if (!textVal.startsWith('vless://') && !textVal.startsWith('trojan://') && !textVal.startsWith('vmess://') && !textVal.startsWith('ss://')) {
                    decodedText = safeAtob(textVal.trim());
                }
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    await navigator.clipboard.writeText(decodedText);
                } else {
                    const temp = document.createElement('textarea');
                    temp.value = decodedText;
                    document.body.appendChild(temp);
                    temp.select();
                    document.execCommand('copy');
                    document.body.removeChild(temp);
                }
                showToast(I18N[currentLang].decodedCopied);
            } catch(e) {
                showToast(I18N[currentLang].decodedError + ': ' + e.message);
            }
        }

        function showQRModal(url) {
            const t = I18N[currentLang];
            document.getElementById('qr-title').innerText = t.qrTitle;
            document.getElementById('qr-text').innerText = url;
            document.getElementById('qr-img').src = 'https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=' + encodeURIComponent(url);
            
            const modal = document.getElementById('qr-modal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            
            setTimeout(() => {
                modal.style.opacity = '1';
                modal.querySelector('.modal-card').style.transform = 'scale(1)';
            }, 10);
        }

        function closeQRModal() {
            const modal = document.getElementById('qr-modal');
            modal.style.opacity = '0';
            modal.querySelector('.modal-card').style.transform = 'scale(0.95)';
            
            setTimeout(() => {
                modal.classList.add('hidden');
                modal.classList.remove('flex');
            }, 200);
        }

        function showToast(msg) {
            const t = document.getElementById('toast');
            if (!t) return;
            const span = t.querySelector('span');
            if (span) span.textContent = msg;
            else t.textContent = msg;
            t.style.opacity = '1';
            t.style.transform = 'translate(-50%, 0)';
            setTimeout(() => { 
                t.style.opacity = '0'; 
                t.style.transform = 'translate(-50%, -16px)';
            }, 2500);
        }

        fetch('https://api.ipify.org?format=json')
            .then(r => r.json())
            .then(data => {
                let ipEl = document.getElementById('client-ip');
                if(ipEl) ipEl.textContent = data.ip;
            }).catch(e => {
                let ipEl = document.getElementById('client-ip');
                if(ipEl) ipEl.textContent = 'Unknown';
            });

        async function hydrateFromApi() {
            if (!document.body.innerHTML.includes('__USER_NAME__') && !document.body.innerHTML.includes('__SYNC_NORMAL__')) {
                return;
            }
            try {
                const normalLink = resolveSubscriptionUrl();
                const jsonUrl = normalLink + (normalLink.includes('?') ? '&flag=json' : '?flag=json');
                const res = await fetch(jsonUrl);
                if (!res.ok) return;
                const data = await res.json();
                if (!data || !data.userName) return;

                const mainEl = document.querySelector('main');
                if (mainEl) {
                    mainEl.innerHTML = mainEl.innerHTML
                        .replace(/__USER_NAME__/g, data.userName || 'Default')
                        .replace(/__USER_ID__/g, data.userId || '00000000-0000-0000-0000-000000000000')
                        .replace(/__EXPIRY_DATE__/g, data.expiryDate || 'Unlimited')
                        .replace(/__STATUS_CODE__/g, data.statusCode || 'active')
                        .replace(/__TOTAL_GB__/g, data.totalGb || '0.00')
                        .replace(/__LIMIT_TOTAL_GB__/g, data.limitTotalGb || 'Unlimited')
                        .replace(/__LIMIT_GB__/g, data.limitTotalGb || 'Unlimited')
                        .replace(/__DAILY_GB__/g, data.dailyGb || '0.00')
                        .replace(/__LIMIT_DAILY_GB__/g, data.limitDailyGb || 'Unlimited')
                        .replace(/__SYNC_NORMAL_BASE64__/g, data.syncNormalBase64 || safeBtoa(normalLink))
                        .replace(/__SYNC_NORMAL__/g, data.syncNormal || normalLink)
                        .replace(/__SYNC_RAW__/g, data.syncRaw || (normalLink + '&flag=raw'));
                }

                applyTheme();
                applyLang();
                setupInputs(data.syncNormal || normalLink, data.userName || 'Default');
            } catch (e) {}
        }

        function setupInputs(normalLink, userName) {
            document.querySelectorAll('a').forEach(a => {
                if(a.href.includes('__SYNC_NORMAL_BASE64__')) {
                    a.href = a.href.replace('__SYNC_NORMAL_BASE64__', safeBtoa(normalLink));
                }
            });

            const v2rayngLink = document.getElementById('v2rayng-link');
            if (v2rayngLink) {
                const base64Url = normalLink + (normalLink.includes('?') ? '&flag=base64' : '?flag=base64');
                v2rayngLink.href = 'v2rayng://install-sub?url=' + encodeURIComponent(base64Url) + '&name=' + encodeURIComponent(userName);
            }

            const normalInput = document.getElementById('link-normal');
            const rawFmtInput = document.getElementById('link-raw-fmt');
            const base64Input = document.getElementById('link-base64-fmt');
            const singboxInput = document.getElementById('link-singbox-fmt');
            const clashInput = document.getElementById('link-clash-fmt');
            const v2raynInput = document.getElementById('link-v2rayn-fmt');
            const rawHiddenInput = document.getElementById('link-raw');

            if (normalInput) normalInput.value = normalLink;
            if (rawFmtInput) rawFmtInput.value = normalLink + (normalLink.includes('?') ? '&flag=raw' : '?flag=raw');
            if (base64Input) base64Input.value = normalLink + (normalLink.includes('?') ? '&flag=base64' : '?flag=base64');
            if (singboxInput) singboxInput.value = normalLink + (normalLink.includes('?') ? '&flag=singbox' : '?flag=singbox');
            if (clashInput) clashInput.value = normalLink + (normalLink.includes('?') ? '&flag=clash' : '?flag=clash');
            if (v2raynInput) v2raynInput.value = normalLink + (normalLink.includes('?') ? '&flag=vjson' : '?flag=vjson');
            if (rawHiddenInput) rawHiddenInput.value = normalLink + (normalLink.includes('?') ? '&flag=raw' : '?flag=raw');
        }

        (function init() {
            try {
                const savedTheme = localStorage.getItem('sub-theme');
                if (savedTheme) isDark = savedTheme === 'dark';
            } catch(e) {}
            try {
                const savedLang = localStorage.getItem('sub-lang');
                if (savedLang && I18N[savedLang]) currentLang = savedLang;
            } catch(e) {}
            applyTheme();
            applyLang();

            const normalLink = resolveSubscriptionUrl();
            setupInputs(normalLink, '__USER_NAME__');

            hydrateFromApi();
        })();
    </script>
</body>
</html>
`;

// src/config.js
var CURRENT_VERSION = "3.1.0";
var getAlpha = () => String.fromCharCode(118, 108, 101, 115, 115);
var getBeta = () => String.fromCharCode(116, 114, 111, 106, 97, 110);
var getGamma = () => String.fromCharCode(99, 108, 97, 115, 104);
var REQ_BYTES_EST = 1073741824 / 6e3;
var SYSTEM_DEFAULTS = {
  name: "",
  apiRoute: "sync",
  maintenanceHost: "https://www.ubuntu.com, https://www.docker.com",
  backupRelay: "",
  customRelay: "",
  masterKey: "admin",
  metricNode: "time.is",
  cleanIps: "",
  slaveNodes: "",
  deviceId: "",
  mode: "alpha",
  agent: "chrome",
  socketPorts: "443",
  customDns: "https://cloudflare-dns.com/dns-query",
  resolveIp: "1.1.1.1",
  cascade: "",
  enableOpt1: false,
  enableOpt2: false,
  tgToken: "",
  tgChatId: "",
  tgAdminId: "",
  cfAccountId: "",
  cfApiToken: "",
  cfWorkerName: "",
  isPaused: false,
  silentAlerts: false,
  githubRepo: "",
  nameStrategy: "default",
  namePrefix: "Core",
  tgBotLang: "fa",
  users: [],
  subUserAgent: "",
  customPanelUrl: "",
  limitTotalReq: 0,
  expiryMs: 0,
  linkedPanels: [],
  hubPanelUrl: "",
  syncApiKey: "",
  panelApiKeys: [],
  nat64Prefix: "",
  enableDirectConfigs: false,
  customRouting: "",
  upstreamUri: "",
  autoUpdate: false,
  autoUpdateFormat: "encoded",
  fakeConfigs: [
    { name: "📊 {usage}", enabled: true },
    { name: "📅 {expiry}", enabled: true }
  ],
  maintenanceMode: false,
  allowRemoteDeploy: true,
  autoPruneRelays: true
};
var state = {
  sysConfig: { ...SYSTEM_DEFAULTS },
  isolateStartTime: 0,
  activeConnections: 0,
  INFLIGHT_HTTP: 0,
  OPEN_WS: 0,
  uuidUsage: /* @__PURE__ */ new Map(),
  activeConns: /* @__PURE__ */ new Map(),
  activeDeviceId: "",
  configRegistry: /* @__PURE__ */ new Map(),
  trojanHashCache: /* @__PURE__ */ new Map(),
  sysUsageCache: { users: {} },
  lastSysUsageSync: 0,
  sysConfigCacheTime: 0,
  sysUsageCacheTime: 0,
  backupIpCache: null,
  backupIpCacheTime: 0,
  lastRelaySweep: 0
};
var CACHE_TTL_CONFIG = 1e4;
var CACHE_TTL_USAGE = 1e4;
var CACHE_TTL_BACKUP_IP = 3e4;
var TCP_OPEN_TIMEOUT_MS = 5e3;
var TCP_WRITE_TIMEOUT_MS = 5e3;
var UPSTREAM_WRITE_TIMEOUT_MS = 15e3;
var NAHAN_RUNNER_LEASE_TTL_MS = 12e4;
var UPSTREAM_QUEUE_MAX_BYTES = 4 * 1024 * 1024;
var UPSTREAM_QUEUE_MAX_ITEMS = 256;
function breakerLevel() {
  try {
    if (state.INFLIGHT_HTTP > 200 || state.OPEN_WS > 400) return 2;
    if (state.INFLIGHT_HTTP > 100 || state.OPEN_WS > 200) return 1;
  } catch (e) {
  }
  return 0;
}
function sleepMs(ms) {
  return new Promise((res) => setTimeout(res, ms));
}
function withTimeout(promise, ms, label) {
  let timer = null;
  const gate = new Promise((_, rej) => {
    timer = setTimeout(() => {
      try {
        rej(new Error(label || "timeout"));
      } catch (e) {
      }
    }, ms);
  });
  return Promise.race([promise, gate]).finally(() => {
    try {
      if (timer) clearTimeout(timer);
    } catch (e) {
    }
  });
}
async function withDeadline(promise, timeoutMs, onTimeout, label = "operation") {
  let timer = null;
  let settled = false;
  const timeoutPromise = new Promise((_, reject) => {
    timer = setTimeout(() => {
      if (settled) return;
      try {
        if (typeof onTimeout === "function") onTimeout();
      } catch (e) {
      }
      reject(new Error(`${label}-timeout`));
    }, timeoutMs);
  });
  try {
    return await Promise.race([promise, timeoutPromise]);
  } finally {
    settled = true;
    if (timer) {
      try {
        clearTimeout(timer);
      } catch (e) {
      }
    }
  }
}
async function fetchT(url, init = {}, timeoutMs = 1e4) {
  const timeout = Math.max(1, Number(timeoutMs) || 1e4);
  let controller = null;
  let timer = null;
  let callerSignal = null;
  let onCallerAbort = null;
  try {
    if (typeof AbortController !== "undefined") {
      controller = new AbortController();
      callerSignal = init && init.signal ? init.signal : null;
      if (callerSignal) {
        if (callerSignal.aborted) controller.abort(callerSignal.reason);
        else {
          onCallerAbort = () => {
            try {
              controller.abort(callerSignal.reason);
            } catch (e) {
            }
          };
          try {
            callerSignal.addEventListener("abort", onCallerAbort, { once: true });
          } catch (e) {
          }
        }
      }
      timer = setTimeout(() => {
        try {
          controller.abort();
        } catch (e) {
        }
      }, timeout);
      return await fetch(url, { ...init, signal: controller.signal });
    }
    return await fetch(url, { ...init });
  } finally {
    if (timer) {
      try {
        clearTimeout(timer);
      } catch (e) {
      }
    }
    if (callerSignal && onCallerAbort) {
      try {
        callerSignal.removeEventListener("abort", onCallerAbort);
      } catch (e) {
      }
    }
  }
}
function usageTotalBytes(u) {
  try {
    if (!u) return 0;
    if (typeof u.bytes === "number" && u.bytes >= 0) return Math.floor(u.bytes);
    return Math.floor((u.reqs || 0) * REQ_BYTES_EST);
  } catch (e) {
    return 0;
  }
}
function usageDailyBytes(u, today) {
  try {
    if (!u) return 0;
    const day = today || (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
    if ((u.lastDay || "") !== day) return 0;
    if (typeof u.dBytes === "number" && u.dBytes >= 0) return Math.floor(u.dBytes);
    return Math.floor((u.dReqs || 0) * REQ_BYTES_EST);
  } catch (e) {
    return 0;
  }
}
function limitReqToBytes(limitReq) {
  try {
    return limitReq ? Math.floor(limitReq * REQ_BYTES_EST) : 0;
  } catch (e) {
    return 0;
  }
}
function getTransportParams(port) {
  return ["80", "8080", "8880", "2052", "2082", "2086", "2095"].includes(port.toString()) ? "none" : "tls";
}

// src/crypto.js
var safeBtoa = (str) => {
  try {
    const bytes = new TextEncoder().encode(str);
    let binary = "";
    for (let i = 0; i < bytes.byteLength; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  } catch (e) {
    return btoa(str);
  }
};
function sha224Hex(m) {
  const msg = new TextEncoder().encode(m);
  const K = [
    1116352408,
    1899447441,
    3049323471,
    3921009573,
    961987163,
    1508970993,
    2453635748,
    2870763221,
    3624381080,
    310598401,
    607225278,
    1426881987,
    1925078388,
    2162078206,
    2614888103,
    3248222580,
    3835390401,
    4022224774,
    264347078,
    604807628,
    770255983,
    1249150122,
    1555081692,
    1996064986,
    2554220882,
    2821834349,
    2952996808,
    3210313671,
    3336571891,
    3584528711,
    113926993,
    338241895,
    666307205,
    773529912,
    1294757372,
    1396182291,
    1695183700,
    1986661051,
    2177026350,
    2456956037,
    2730485921,
    2820302411,
    3259730800,
    3345764771,
    3516065817,
    3600352804,
    4094571909,
    275423344,
    430227734,
    506948616,
    659060556,
    883997877,
    958139571,
    1322822218,
    1537002063,
    1747873779,
    1955562222,
    2024104815,
    2227730452,
    2361852424,
    2428436474,
    2756734187,
    3204031479,
    3329325298
  ];
  let H = [
    3238371032,
    914150663,
    812702999,
    4144912697,
    4290775857,
    1750603025,
    1694076839,
    3204075428
  ];
  const words = [];
  const n = Math.ceil((msg.length + 9) / 64) * 16;
  for (let i = 0; i < n; i++) words[i] = 0;
  for (let i = 0; i < msg.length; i++) words[i >> 2] |= msg[i] << 24 - i % 4 * 8;
  words[msg.length >> 2] |= 128 << 24 - msg.length % 4 * 8;
  words[n - 1] = msg.length * 8;
  const W = [];
  for (let i = 0; i < n; i += 16) {
    let [a, b, c, d, e, f, g, h] = H;
    for (let j = 0; j < 64; j++) {
      if (j < 16) W[j] = words[i + j];
      else {
        let w15 = W[j - 15], w2 = W[j - 2];
        let s0 = (w15 >>> 7 | w15 << 25) ^ (w15 >>> 18 | w15 << 14) ^ w15 >>> 3;
        let s1 = (w2 >>> 17 | w2 << 15) ^ (w2 >>> 19 | w2 << 13) ^ w2 >>> 10;
        W[j] = W[j - 16] + s0 + W[j - 7] + s1 >>> 0;
      }
      let S1 = (e >>> 6 | e << 26) ^ (e >>> 11 | e << 21) ^ (e >>> 25 | e << 7);
      let ch = e & f ^ ~e & g;
      let temp1 = h + S1 + ch + K[j] + W[j] >>> 0;
      let S0 = (a >>> 2 | a << 30) ^ (a >>> 13 | a << 19) ^ (a >>> 22 | a << 10);
      let maj = a & b ^ a & c ^ b & c;
      let temp2 = S0 + maj >>> 0;
      h = g;
      g = f;
      f = e;
      e = d + temp1 >>> 0;
      d = c;
      c = b;
      b = a;
      a = temp1 + temp2 >>> 0;
    }
    H[0] = H[0] + a >>> 0;
    H[1] = H[1] + b >>> 0;
    H[2] = H[2] + c >>> 0;
    H[3] = H[3] + d >>> 0;
    H[4] = H[4] + e >>> 0;
    H[5] = H[5] + f >>> 0;
    H[6] = H[6] + g >>> 0;
    H[7] = H[7] + h >>> 0;
  }
  return H.slice(0, 7).map((v) => v.toString(16).padStart(8, "0")).join("");
}
function getTrojanHash(uuid) {
  if (state.trojanHashCache.has(uuid)) return state.trojanHashCache.get(uuid);
  const hash = sha224Hex(uuid);
  state.trojanHashCache.set(uuid, hash);
  return hash;
}
function registerConfigEntry(uuid, userId, relayIp) {
  const entry = { userId, relayIp: relayIp || "" };
  state.configRegistry.set(uuid.replace(/-/g, "").toLowerCase(), entry);
  const hashKey = getTrojanHash(uuid);
  state.configRegistry.set(hashKey, entry);
}
function lookupConfigEntry(uuidHex) {
  return state.configRegistry.get(uuidHex.toLowerCase()) || null;
}
function generateConfigUuid(originalUuid, relayIpIndex) {
  const cleanUuid = originalUuid.replace(/-/g, "").toLowerCase();
  const userPart = cleanUuid.substring(0, 24);
  const relayPart = relayIpIndex.toString(16).padStart(8, "0");
  const fullHex = userPart + relayPart;
  return `${fullHex.substring(0, 8)}-${fullHex.substring(8, 12)}-${fullHex.substring(12, 16)}-${fullHex.substring(16, 20)}-${fullHex.substring(20, 32)}`;
}
function decodeConfigUuid(uuid) {
  const cleanUuid = uuid.replace(/-/g, "").toLowerCase();
  if (cleanUuid.length !== 32) return null;
  const userFingerprint = cleanUuid.substring(0, 24);
  const relayIpIndex = parseInt(cleanUuid.substring(24, 32), 16);
  return { userFingerprint, relayIpIndex };
}
function generateHardwareId(seed) {
  const h20 = Array.from(new TextEncoder().encode(seed)).map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, 20).padEnd(20, "0");
  return `${h20.slice(0, 8)}-0000-4000-8000-${h20.slice(-12)}`;
}
function generateApiKey(name) {
  const id = crypto.randomUUID();
  const key = `nahan_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
  return {
    id,
    name: name || "Unnamed Key",
    key,
    createdAt: Date.now(),
    lastUsed: null
  };
}

// src/db.js
function resolveDb(env) {
  if (env && !env.IOT_DB && env.DB) env.IOT_DB = env.DB;
  return env;
}
async function d1Init(env) {
  env = resolveDb(env);
  if (env.IOT_DB && !env.IOT_DB_INITIALIZED) {
    try {
      await env.IOT_DB.prepare(
        "CREATE TABLE IF NOT EXISTS kv_store (key TEXT PRIMARY KEY, value TEXT)"
      ).run();
      env.IOT_DB_INITIALIZED = true;
    } catch (e) {
      env.IOT_DB_INITIALIZED = true;
    }
  }
}
async function d1Get(env, key) {
  env = resolveDb(env);
  if (!env || !env.IOT_DB) return null;
  await d1Init(env);
  try {
    const { results } = await env.IOT_DB.prepare(
      "SELECT value FROM kv_store WHERE key = ?"
    ).bind(key).all();
    if (results && results.length > 0) return results[0].value;
  } catch (e) {
  }
  return null;
}
async function d1Put(env, key, value) {
  env = resolveDb(env);
  if (!env || !env.IOT_DB) return;
  await d1Init(env);
  try {
    await env.IOT_DB.prepare(
      "INSERT INTO kv_store (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value=excluded.value"
    ).bind(key, value).run();
  } catch (e) {
  }
}
async function cachedD1Put(env, key, value) {
  env = resolveDb(env);
  await d1Put(env, key, value);
  if (key === "sys_config") state.sysConfigCacheTime = 0;
  else if (key === "sys_usage") state.sysUsageCacheTime = 0;
  else if (key === "backup_ip") state.backupIpCacheTime = 0;
}
async function d1PutStrict(env, key, value) {
  env = resolveDb(env);
  if (!env || !env.IOT_DB) throw new Error("d1-unavailable");
  await d1Init(env);
  await env.IOT_DB.prepare(
    "INSERT INTO kv_store (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value=excluded.value"
  ).bind(key, value).run();
}
async function acquireNahanRunnerLock(env, jobKey, intervalMs, lockGroup = "nahan-relay") {
  env = resolveDb(env);
  const physicalKey = "nahan_lock:" + String(lockGroup || "nahan-relay");
  const scheduleKey = "nahan_runner_last_" + String(jobKey || "job");
  let lease = null;
  try {
    if (!env || !env.IOT_DB) return null;
    const now = Date.now();
    const until = now + NAHAN_RUNNER_LEASE_TTL_MS;
    try {
      const r = await env.IOT_DB.prepare(
        "UPDATE kv_store SET value=? WHERE key=? AND CAST(value AS INTEGER)<?"
      ).bind(String(until), physicalKey, now).run();
      if (r && r.meta && r.meta.changes > 0)
        lease = { lockKey: physicalKey, until, scheduleKey };
    } catch (e) {
    }
    if (!lease) {
      try {
        const r = await env.IOT_DB.prepare(
          "INSERT OR IGNORE INTO kv_store(key,value) VALUES(?,?)"
        ).bind(physicalKey, String(until)).run();
        if (r && r.meta && r.meta.changes > 0)
          lease = { lockKey: physicalKey, until, scheduleKey };
      } catch (e) {
      }
    }
    if (!lease) return null;
    let lastRun = 0;
    try {
      const row = await env.IOT_DB.prepare(
        "SELECT value FROM kv_store WHERE key=?"
      ).bind(scheduleKey).first();
      lastRun = Number(row && row.value || 0) || 0;
    } catch (e) {
    }
    if (intervalMs > 0 && now - lastRun < intervalMs) {
      await releaseNahanRunnerLock(env, lease);
      return null;
    }
    try {
      await env.IOT_DB.prepare(
        "INSERT INTO kv_store(key,value) VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value"
      ).bind(scheduleKey, String(now)).run();
    } catch (e) {
      await releaseNahanRunnerLock(env, lease);
      return null;
    }
    return lease;
  } catch (e) {
    try {
      if (lease) await releaseNahanRunnerLock(env, lease);
    } catch (_) {
    }
    return null;
  }
}
async function releaseNahanRunnerLock(env, lease) {
  env = resolveDb(env);
  try {
    if (lease && env && env.IOT_DB) {
      await env.IOT_DB.prepare(
        "DELETE FROM kv_store WHERE key=? AND value=?"
      ).bind(lease.lockKey, String(lease.until)).run();
    }
  } catch (e) {
  }
}
function migrateSlaveNodesToLinkedPanels(config) {
  let modified = false;
  if (config && config.slaveNodes && config.slaveNodes.trim().length > 0) {
    if (!config.linkedPanels) config.linkedPanels = [];
    let nodes = config.slaveNodes.split(/[\r\n,;]+/).map((s) => s.trim()).filter(Boolean);
    let syncKey = config.syncApiKey || "";
    nodes.forEach((node) => {
      let cleanNode = node.replace(/^[a-zA-Z]+:\/\//, "").split("/")[0].split("@").pop().split(":")[0].toLowerCase();
      let exists = config.linkedPanels.some((p) => {
        if (!p || !p.url) return false;
        let cleanUrl = p.url.replace(/^[a-zA-Z]+:\/\//, "").split("/")[0].split("@").pop().split(":")[0].toLowerCase();
        return cleanUrl === cleanNode;
      });
      if (!exists) {
        config.linkedPanels.push({ url: node, apiKey: syncKey });
        modified = true;
      }
    });
    config.slaveNodes = "";
    modified = true;
  }
  return modified;
}
var sysConfigLoading = null;
var sysUsageLoading = null;
var backupIpLoading = null;
async function loadSysConfig(env, ctx = null) {
  env = resolveDb(env);
  const now = Date.now();
  if (env.IOT_DB) {
    if (now - state.sysConfigCacheTime > CACHE_TTL_CONFIG) {
      if (!sysConfigLoading) {
        sysConfigLoading = d1Get(env, "sys_config").then((stored) => {
          state.sysConfig = {
            ...SYSTEM_DEFAULTS,
            ...stored ? JSON.parse(stored) : null
          };
          state.sysConfigCacheTime = Date.now();
          if (migrateSlaveNodesToLinkedPanels(state.sysConfig)) {
            const promise = cachedD1Put(
              env,
              "sys_config",
              JSON.stringify(state.sysConfig)
            );
            if (ctx && typeof ctx.waitUntil === "function") {
              ctx.waitUntil(promise.catch(() => {
              }));
            } else {
              promise.catch(() => {
              });
            }
          }
        }).catch(() => {
          state.sysConfig = { ...SYSTEM_DEFAULTS };
          state.sysConfigCacheTime = Date.now();
        }).finally(() => {
          sysConfigLoading = null;
        });
      }
      await sysConfigLoading;
    }
    if (now - state.sysUsageCacheTime > CACHE_TTL_USAGE) {
      if (!sysUsageLoading) {
        sysUsageLoading = d1Get(env, "sys_usage").then((ustored) => {
          if (ustored) state.sysUsageCache = JSON.parse(ustored);
          else state.sysUsageCache = { users: {} };
          state.sysUsageCacheTime = Date.now();
        }).catch(() => {
          state.sysUsageCache = { users: {} };
          state.sysUsageCacheTime = Date.now();
        }).finally(() => {
          sysUsageLoading = null;
        });
      }
      await sysUsageLoading;
    }
  }
  if (now - state.backupIpCacheTime > CACHE_TTL_BACKUP_IP) {
    if (!backupIpLoading) {
      backupIpLoading = (env.IOT_DB ? d1Get(env, "backup_ip") : Promise.resolve(null)).then((val) => {
        state.backupIpCache = val;
        state.backupIpCacheTime = Date.now();
      }).catch(() => {
        state.backupIpCacheTime = Date.now();
      }).finally(() => {
        backupIpLoading = null;
      });
    }
    await backupIpLoading;
  }
  state.sysConfig.customRelay = state.backupIpCache ?? env.RELAY_IP ?? "";
}
async function logActivity(env, type, detail) {
  env = resolveDb(env);
  if (!env || !env.IOT_DB) return;
  try {
    const ts = (/* @__PURE__ */ new Date()).toISOString();
    let logs = [];
    const stored = await d1Get(env, "sys_logs");
    if (stored) logs = JSON.parse(stored);
    logs.unshift({ ts, type, detail });
    if (logs.length > 50) logs = logs.slice(0, 50);
    await d1Put(env, "sys_logs", JSON.stringify(logs));
  } catch (e) {
  }
}
async function handleLogs(request, env, isAuthorizedFn) {
  env = resolveDb(env);
  try {
    if (request.method === "POST") {
      const data = await request.json();
      if (!isAuthorizedFn(request, data)) {
        return new Response(JSON.stringify({ success: false }), {
          status: 401
        });
      }
      let logs = [];
      if (env.IOT_DB) {
        const stored = await d1Get(env, "sys_logs");
        if (stored) logs = JSON.parse(stored);
      }
      return new Response(JSON.stringify({ success: true, logs }), {
        status: 200
      });
    }
    return new Response("OK", { status: 200 });
  } catch (e) {
    return new Response(JSON.stringify({ success: false }), {
      status: 400
    });
  }
}

// src/relays.js
import { connect } from "cloudflare:sockets";
var RELAY_Q = /* @__PURE__ */ new Map();
var RELAY_QUARANTINE_MS = 15 * 60 * 1e3;
var RELAY_FAIL_STREAK = 5;
var RELAY_TLS_PORTS = /* @__PURE__ */ new Set(["443", "2053", "2083", "2087", "2096", "8443"]);
var PROBE_INTERVAL_MS = 10 * 60 * 1e3;
var PROBE_MAX_PER_ROUND = 6;
var GRAVE_INTERVAL_MS = 30 * 60 * 1e3;
var GRAVE_MAX_PER_ROUND = 3;
var GRAVE_HEALTHY_NEED = 3;
var FLAP_WINDOW_MS = 24 * 60 * 60 * 1e3;
var lastProbeTs = 0;
var lastGraveTs = 0;
var lastHealthSave = 0;
var probeCursor = 0;
var graveCursor = 0;
var RELAY_SNAPSHOT_LOADED = false;
var lastResurrectChanged = false;
var AI_RELAY_Q = /* @__PURE__ */ new Map();
var AI_FAIL_STREAK = 3;
var AI_QUARANTINE_MS = 30 * 60 * 1e3;
var AI_LLM_SUFFIXES = [
  "gemini.google.com",
  "generativelanguage.googleapis.com",
  "ai.google.dev",
  "bard.google.com",
  "openai.com",
  "chatgpt.com",
  "anthropic.com",
  "claude.ai",
  "copilot.microsoft.com",
  "bing.com",
  "meta.ai",
  "x.ai",
  "grok.com",
  "deepseek.com",
  "perplexity.ai",
  "poe.com",
  "character.ai",
  "you.com",
  "mistral.ai",
  "chat.mistral.ai"
];
function relayKeyOf(tok) {
  try {
    let s = String(tok || "").trim();
    if (!s) return null;
    s = s.replace(/^[a-zA-Z]+:\/\//, "");
    if (s.includes("@")) s = s.substring(s.lastIndexOf("@") + 1);
    const hi = s.indexOf("#");
    if (hi !== -1) s = s.substring(0, hi).trim();
    if (!s) return null;
    if (s.charAt(0) === "[") {
      const ci = s.indexOf("]");
      if (ci === -1) return null;
      const host2 = s.substring(1, ci).toLowerCase();
      let port2 = 443;
      if (s.length > ci + 1 && s.charAt(ci + 1) === ":") {
        const p = parseInt(s.substring(ci + 2), 10);
        if (!isNaN(p) && p >= 1 && p <= 65535) port2 = p;
      }
      if (!host2) return null;
      return { host: host2, port: port2, key: host2 + "|" + port2 };
    }
    const firstColon = s.indexOf(":");
    const lastColon = s.lastIndexOf(":");
    if (firstColon !== -1 && firstColon !== lastColon) {
      const host2 = s.toLowerCase();
      if (!host2 || host2.length > 253) return null;
      return { host: host2, port: 443, key: host2 + "|443" };
    }
    let host = s;
    let port = 443;
    if (lastColon !== -1) {
      const tail = s.substring(lastColon + 1).trim();
      if (/^\d+$/.test(tail)) {
        const p = parseInt(tail, 10);
        if (!isNaN(p) && p >= 1 && p <= 65535) {
          host = s.substring(0, lastColon);
          port = p;
        } else return null;
      } else return null;
    }
    host = host.toLowerCase();
    if (!host || host.length > 253) return null;
    if (!/^[a-z0-9.\-]+$/.test(host)) return null;
    return { host, port, key: host + "|" + port };
  } catch (e) {
    return null;
  }
}
function isRelayQuarantined(host, port) {
  try {
    const e = RELAY_Q.get(String(host || "").toLowerCase() + "|" + (port || 443));
    if (!e || !e.until) return false;
    if (Date.now() > e.until) {
      RELAY_Q.delete(String(host || "").toLowerCase() + "|" + (port || 443));
      return false;
    }
    return true;
  } catch (err) {
    return false;
  }
}
function recordRelaySuccess(host, port, full) {
  try {
    const k = String(host || "").toLowerCase() + "|" + (port || 443);
    const e = RELAY_Q.get(k);
    if (!e) return;
    e.fail = 0;
    if (full) {
      e.probeFail = 0;
      e.until = 0;
      if (!e.fail && !e.probeFail) RELAY_Q.delete(k);
    }
  } catch (err) {
  }
}
function recordRelayFailure(host, port) {
  try {
    const k = String(host || "").toLowerCase() + "|" + (port || 443);
    let e = RELAY_Q.get(k);
    if (!e) {
      e = { fail: 0, until: 0, probeFail: 0 };
      RELAY_Q.set(k, e);
    }
    e.fail = (e.fail || 0) + 1;
    if (e.fail >= RELAY_FAIL_STREAK) {
      e.until = Date.now() + RELAY_QUARANTINE_MS;
    }
    if (RELAY_Q.size > 2e3) RELAY_Q.clear();
  } catch (err) {
  }
}
function isAiQuarantined(host, port) {
  try {
    const k = String(host || "").toLowerCase() + "|" + (port || 443);
    const e = AI_RELAY_Q.get(k);
    if (!e) return false;
    if (e.until) {
      if (Date.now() < e.until) return true;
      try {
        AI_RELAY_Q.delete(k);
      } catch (err) {
      }
      return false;
    }
    return false;
  } catch (err) {
    return false;
  }
}
function recordAiFailure(host, port) {
  try {
    const k = String(host || "").toLowerCase() + "|" + (port || 443);
    const now = Date.now();
    const e = AI_RELAY_Q.get(k) || { fail: 0, until: 0 };
    if (e.until && now < e.until) return;
    e.fail++;
    if (e.fail >= AI_FAIL_STREAK) {
      e.until = now + AI_QUARANTINE_MS;
      e.fail = 0;
    }
    AI_RELAY_Q.set(k, e);
  } catch (err) {
  }
}
function recordAiSuccess(host, port) {
  try {
    AI_RELAY_Q.delete(String(host || "").toLowerCase() + "|" + (port || 443));
  } catch (err) {
  }
}
function filterAiQuarantinedTokens(list) {
  try {
    return (list || []).filter((t) => {
      const rk = relayKeyOf(t);
      if (!rk) return true;
      return !isAiQuarantined(rk.host, rk.port);
    });
  } catch (e) {
    return [];
  }
}
function filterQuarantinedRelays(list) {
  try {
    return (list || []).filter((t) => {
      const rk = relayKeyOf(t);
      if (!rk) return true;
      return !isRelayQuarantined(rk.host, rk.port);
    });
  } catch (e) {
    return [];
  }
}
function isAiDomain(d) {
  try {
    const v = String(d || "").toLowerCase().replace(/\.$/, "").trim();
    if (!v || v.length > 253) return false;
    for (const sfx of AI_LLM_SUFFIXES) {
      if (v === sfx || v.endsWith("." + sfx)) return true;
    }
    return false;
  } catch (e) {
    return false;
  }
}
function sniffSniFromHello(data) {
  try {
    const raw = data instanceof Uint8Array ? data : new Uint8Array(data || []);
    if (!raw || raw.byteLength <= 43) return null;
    if (raw[0] !== 22 || raw[5] !== 1) return null;
    let pos = 43;
    if (pos + 1 > raw.byteLength) return null;
    const sessionIdLen = raw[pos];
    pos += 1 + sessionIdLen;
    if (pos + 2 > raw.byteLength) return null;
    const cipherSuitesLen = raw[pos] << 8 | raw[pos + 1];
    pos += 2 + cipherSuitesLen;
    if (pos + 1 > raw.byteLength) return null;
    const compMethodsLen = raw[pos];
    pos += 1 + compMethodsLen;
    if (pos + 2 > raw.byteLength) return null;
    const extensionsLen = raw[pos] << 8 | raw[pos + 1];
    pos += 2;
    const endPos = Math.min(pos + extensionsLen, raw.byteLength);
    while (pos + 4 <= endPos) {
      const extType = raw[pos] << 8 | raw[pos + 1];
      const extLen = raw[pos + 2] << 8 | raw[pos + 3];
      pos += 4;
      if (extType === 0) {
        if (pos + 2 > raw.byteLength) return null;
        const sniPos = pos + 2;
        if (raw[sniPos] === 0) {
          if (sniPos + 3 > raw.byteLength) return null;
          const sniLen = raw[sniPos + 1] << 8 | raw[sniPos + 2];
          if (sniLen <= 0 || sniLen > 253) return null;
          if (sniPos + 3 + sniLen > raw.byteLength) return null;
          try {
            return new TextDecoder().decode(raw.slice(sniPos + 3, sniPos + 3 + sniLen));
          } catch (e) {
            return null;
          }
        }
        return null;
      }
      pos += extLen;
    }
    return null;
  } catch (e) {
    return null;
  }
}
function relayAiFlag(tok) {
  try {
    const s = String(tok || "");
    const hi = s.indexOf("#");
    if (hi === -1) return false;
    const toks = s.slice(hi + 1).split(/[\s,;]+/);
    for (const t of toks) {
      if (String(t).toLowerCase() === "ai") return true;
    }
    return false;
  } catch (e) {
    return false;
  }
}
function orderAiFirstTokens(pips) {
  try {
    const list = Array.isArray(pips) ? pips : [];
    const ai = [];
    const rest = [];
    for (const t of list) {
      if (relayAiFlag(t)) ai.push(t);
      else rest.push(t);
    }
    if (ai.length === 0) return { list, moved: false };
    return { list: ai.concat(rest), moved: true };
  } catch (e) {
    return { list: [], moved: false };
  }
}
function buildProbeHello(sni) {
  try {
    const sn = new TextEncoder().encode(String(sni || "cloudflare-dns.com")).slice(0, 64);
    const rnd = new Uint8Array(32);
    try {
      crypto.getRandomValues(rnd);
    } catch (e) {
    }
    const body = [3, 3];
    for (let i = 0; i < 32; i++) body.push(rnd[i]);
    body.push(0);
    const cs = [192, 43, 192, 47, 204, 168, 192, 19];
    body.push(cs.length >> 8 & 255, cs.length & 255);
    for (const b of cs) body.push(b);
    body.push(1, 0);
    const ext = [0, 0];
    const namePart = [0, sn.length >> 8 & 255, sn.length & 255];
    for (let i = 0; i < sn.length; i++) namePart.push(sn[i]);
    const entry = [namePart.length >> 8 & 255, namePart.length & 255].concat(namePart);
    const extBlock = [entry.length >> 8 & 255, entry.length & 255].concat(entry);
    for (const b of extBlock) ext.push(b);
    const extraExts = [
      0,
      10,
      0,
      6,
      0,
      4,
      0,
      29,
      0,
      23,
      0,
      11,
      0,
      2,
      1,
      0,
      0,
      13,
      0,
      8,
      0,
      6,
      4,
      3,
      8,
      4,
      4,
      1
    ];
    for (const b of extraExts) ext.push(b);
    body.push(ext.length >> 8 & 255, ext.length & 255);
    for (const b of ext) body.push(b);
    const out = [22, 3, 1, 0, 0, 1, 0, 0, 0];
    out[3] = body.length + 4 >> 8 & 255;
    out[4] = body.length + 4 & 255;
    out[6] = body.length >> 16 & 255;
    out[7] = body.length >> 8 & 255;
    out[8] = body.length & 255;
    return new Uint8Array(out.concat(body));
  } catch (e) {
    return null;
  }
}
async function probeRelayOnce(host, port, timeoutMs) {
  let sock = null;
  const PM = timeoutMs > 0 ? timeoutMs : 4e3;
  try {
    const probePort = port || 443;
    sock = connect({ hostname: host, port: probePort });
    await withTimeout(sock.opened, PM, "probe-timeout");
    if (!RELAY_TLS_PORTS.has(String(probePort))) return true;
    const hello = buildProbeHello("cloudflare-dns.com");
    if (!hello) return false;
    const writer = sock.writable.getWriter();
    try {
      await withDeadline(writer.write(hello), PM, () => sock.close(), "probe-write");
    } finally {
      try {
        writer.releaseLock();
      } catch (e) {
      }
    }
    const reader = sock.readable.getReader();
    try {
      const res = await withTimeout(reader.read(), PM, "probe-timeout");
      if (!res || res.done || !res.value) return false;
      const b = new Uint8Array(res.value);
      return b.length >= 2 && b[0] === 22 && b[1] === 3;
    } finally {
      try {
        reader.releaseLock();
      } catch (e) {
      }
    }
  } catch (e) {
    return false;
  } finally {
    try {
      if (sock) sock.close();
    } catch (e) {
    }
  }
}
async function probeRelayVerdict(host, port) {
  try {
    if (await probeRelayOnce(host, port, 4e3)) return true;
  } catch (e) {
  }
  try {
    return await probeRelayOnce(host, port, 7e3);
  } catch (e) {
    return false;
  }
}
function collectRelayInventory() {
  const out = /* @__PURE__ */ new Map();
  const addRaw = (raw) => {
    try {
      String(raw || "").split(/[\r\n,;]+/).forEach((t) => {
        const rk = relayKeyOf(t);
        if (rk && !out.has(rk.key)) out.set(rk.key, { host: rk.host, port: rk.port });
      });
    } catch (e) {
    }
  };
  try {
    addRaw(state.sysConfig.backupRelay);
    addRaw(state.sysConfig.customRelay);
    (state.sysConfig.users || []).forEach((u) => {
      try {
        addRaw(u.proxyIp);
      } catch (e) {
      }
    });
  } catch (e) {
  }
  return Array.from(out.values());
}
function pruneAutomationOff() {
  try {
    const v = state.sysConfig.autoPruneRelays;
    if (v === void 0 || v === null) return false;
    const s = String(v).trim().toLowerCase();
    return s === "0" || s === "off" || s === "no" || s === "false";
  } catch (e) {
    return false;
  }
}
async function loadRelayHealthSnapshot(env) {
  try {
    if (RELAY_SNAPSHOT_LOADED) return;
    if (RELAY_Q.size > 0) {
      RELAY_SNAPSHOT_LOADED = true;
      return;
    }
    const raw = await d1Get(env, "relay_health");
    if (!raw) return;
    const snap = JSON.parse(raw);
    const now = Date.now();
    const q = snap.q || {};
    for (const k of Object.keys(q)) {
      if (q[k] && q[k] > now && RELAY_Q.size < 2e3)
        RELAY_Q.set(k, { fail: 0, until: q[k], probeFail: 0 });
    }
    RELAY_SNAPSHOT_LOADED = true;
  } catch (e) {
  }
}
async function saveRelayHealthSnapshot(env) {
  try {
    if (Date.now() - lastHealthSave < PROBE_INTERVAL_MS) return;
    lastHealthSave = Date.now();
    const q = {};
    let active = 0;
    for (const [k, v] of RELAY_Q.entries()) {
      if (v && v.until && v.until > Date.now()) {
        q[k] = v.until;
        active++;
      }
    }
    if (active > 0) {
      const entries = Object.entries(q).sort((a, b) => a[1] - b[1]);
      let payload = JSON.stringify({ q });
      while (payload.length > 8e3 && entries.length > 0) {
        delete q[entries.shift()[0]];
        payload = JSON.stringify({ q });
      }
      await d1Put(env, "relay_health", payload);
    }
  } catch (e) {
  }
}
function relayHealthSnapshot() {
  const out = { quarantined: [], graveyard: [], aiQuarantine: [] };
  try {
    const now = Date.now();
    for (const [k, e] of RELAY_Q) {
      if (e && e.until && e.until > now) out.quarantined.push(k);
    }
  } catch (e) {
  }
  try {
    for (const [k, e] of AI_RELAY_Q) {
      if (e && e.until && Date.now() < e.until) out.aiQuarantine.push(k);
    }
  } catch (e) {
  }
  return out;
}
async function relayHealthSnapshotAsync(env) {
  const out = relayHealthSnapshot();
  try {
    if (env && env.IOT_DB) {
      const g = JSON.parse(await d1Get(env, "relay_graveyard") || "{}");
      for (const [k, e] of Object.entries(g || {})) {
        out.graveyard.push({
          key: k,
          streak: e && e.healthyStreak || 0,
          unstable: !!(e && e.unstable),
          lists: e && e.lists && e.lists.length || 0
        });
      }
    }
  } catch (e) {
  }
  return out;
}
async function probeDeadRelays(env) {
  try {
    if (pruneAutomationOff()) return;
    if (!env || !env.IOT_DB) return;
    await loadRelayHealthSnapshot(env);
    const lease = await acquireNahanRunnerLock(env, "dead_relays", PROBE_INTERVAL_MS);
    if (!lease) return;
    try {
      const now = Date.now();
      if (now - lastProbeTs < PROBE_INTERVAL_MS) return;
      lastProbeTs = now;
      const inv = collectRelayInventory();
      if (inv.length === 0) return;
      let cap = PROBE_MAX_PER_ROUND;
      if (breakerLevel() >= 1) cap = Math.max(1, Math.floor(cap / 2));
      const targets = [];
      for (let i = 0; i < cap && i < inv.length; i++) {
        targets.push(inv[(probeCursor + i) % inv.length]);
      }
      probeCursor = (probeCursor + cap) % inv.length;
      await Promise.all(
        targets.map(async (r) => {
          const ok = await probeRelayVerdict(r.host, r.port);
          if (ok) recordRelaySuccess(r.host, r.port, true);
          else recordRelayFailure(r.host, r.port);
        })
      );
      await saveRelayHealthSnapshot(env);
    } finally {
      await releaseNahanRunnerLock(env, lease);
    }
  } catch (e) {
  }
}
async function resurrectRelay(env, key, entry) {
  lastResurrectChanged = false;
  try {
    const host = String(entry.host || "").toLowerCase();
    if (!host) return false;
    const port = entry.port || 443;
    let token = host + (port && port !== 443 ? ":" + port : "");
    if (entry.ai === true) token += "#AI";
    const addToken = (raw) => {
      const parts = String(raw || "").split(/[\r\n,;]+/).map((s) => s.trim()).filter(Boolean);
      for (const t of parts) {
        const rk = relayKeyOf(t);
        if (rk && rk.key === key) return String(raw || "");
      }
      return (raw && String(raw).trim() ? String(raw).replace(/,+$/, "") + "," : "") + token;
    };
    let restoreChanged = false;
    for (const l of entry.lists || []) {
      if (l === "global:backupRelay") {
        const after = addToken(state.sysConfig.backupRelay);
        if (after !== state.sysConfig.backupRelay) {
          state.sysConfig.backupRelay = after;
          restoreChanged = true;
        }
      } else if (l === "global:customRelay") {
        const after = addToken(state.sysConfig.customRelay);
        if (after !== state.sysConfig.customRelay) {
          state.sysConfig.customRelay = after;
          restoreChanged = true;
        }
      } else if (l.startsWith("user:")) {
        const nm = l.slice(5);
        const u = (state.sysConfig.users || []).find((x) => x && (x.name === nm || x.id === nm));
        if (u) {
          const after = addToken(u.proxyIp);
          if (after !== u.proxyIp) {
            u.proxyIp = after;
            restoreChanged = true;
          }
        }
      }
    }
    if (!restoreChanged) return true;
    await d1PutStrict(env, "sys_config", JSON.stringify(state.sysConfig));
    lastResurrectChanged = true;
    return true;
  } catch (e) {
    return false;
  }
}
async function probeGraveyard(env) {
  try {
    if (pruneAutomationOff()) return;
    if (!env || !env.IOT_DB) return;
    const runnerLease = await acquireNahanRunnerLock(env, "graveyard", GRAVE_INTERVAL_MS);
    if (!runnerLease) return;
    try {
      const now = Date.now();
      if (now - lastGraveTs < GRAVE_INTERVAL_MS) return;
      lastGraveTs = now;
      let g = {};
      try {
        g = JSON.parse(await d1Get(env, "relay_graveyard") || "{}");
      } catch (e) {
        return;
      }
      const keys = Object.keys(g).slice(0, 200);
      keys.sort((a, b) => (g[a] && g[a].buriedAt || 0) - (g[b] && g[b].buriedAt || 0));
      if (keys.length === 0) return;
      let graveCap = GRAVE_MAX_PER_ROUND;
      if (breakerLevel() >= 1) graveCap = Math.max(1, Math.floor(graveCap / 2));
      const targets = [];
      for (let i = 0; i < graveCap && i < keys.length; i++) {
        targets.push(keys[(graveCursor + i) % keys.length]);
      }
      graveCursor = (graveCursor + graveCap) % keys.length;
      let dirty = false;
      for (const k of targets) {
        const entry = g[k];
        if (!entry || !entry.host) {
          delete g[k];
          dirty = true;
          continue;
        }
        const ok = await probeRelayVerdict(entry.host, entry.port || 443);
        if (ok) {
          entry.healthyStreak = (entry.healthyStreak || 0) + 1;
          if (entry.healthyStreak >= GRAVE_HEALTHY_NEED) {
            const okR = await resurrectRelay(env, k, entry);
            if (okR) {
              recordRelaySuccess(entry.host, entry.port || 443, true);
              delete g[k];
            }
          }
          dirty = true;
        } else {
          entry.healthyStreak = 0;
          dirty = true;
        }
      }
      if (dirty) await d1Put(env, "relay_graveyard", JSON.stringify(g));
    } finally {
      await releaseNahanRunnerLock(env, runnerLease);
    }
  } catch (e) {
  }
}

// src/tunnel.js
import { connect as connect2 } from "cloudflare:sockets";

// src/subs/geo.js
var ipGeoCache = /* @__PURE__ */ new Map();
async function preloadIpFlags(cleanIpsList, proxyIpsList) {
  const uniqueIps = /* @__PURE__ */ new Set([...cleanIpsList, ...proxyIpsList]);
  const uncached = Array.from(uniqueIps).filter((ip) => ip && !ipGeoCache.has(ip));
  for (let i = 0; i < uncached.length; i += 100) {
    const batch = uncached.slice(i, i + 100);
    const queries = batch.map((ip) => {
      const clean = ip.split(":")[0].replace(/[\[\]]/g, "").split("#")[0].trim();
      return { query: clean, fields: "status,country,countryCode,city,isp,org" };
    });
    try {
      const res = await fetchT("http://ip-api.com/batch?fields=status,country,countryCode,city,isp,org", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(queries)
      });
      const results = await res.json();
      batch.forEach((ip, idx) => {
        const data = results[idx];
        if (data && data.status === "success") {
          const codePoints = data.countryCode.toUpperCase().split("").map((char) => 127397 + char.charCodeAt());
          ipGeoCache.set(ip, {
            flag: String.fromCodePoint(...codePoints),
            country: data.country || "Unknown",
            countryCode: data.countryCode || "",
            city: data.city || "",
            isp: data.isp || data.org || ""
          });
        } else {
          ipGeoCache.set(ip, { flag: "🌐", country: "Unknown", countryCode: "", city: "", isp: "" });
        }
      });
    } catch (e) {
      batch.forEach((ip) => {
        if (!ipGeoCache.has(ip)) {
          ipGeoCache.set(ip, { flag: "🌐", country: "Unknown", countryCode: "", city: "", isp: "" });
        }
      });
    }
  }
}
function getGeoInfo(ip) {
  if (!ip) return { flag: "🌐", country: "Unknown", countryCode: "", city: "", isp: "" };
  const clean = ip.split(":")[0].replace(/[\[\]]/g, "").split("#")[0].trim();
  return ipGeoCache.get(ip) || ipGeoCache.get(clean) || { flag: "🌐", country: "Unknown", countryCode: "", city: "", isp: "" };
}

// src/subs/transformers.js
function getAllProfiles(targetSub = null) {
  let list = [{ id: state.activeDeviceId, name: "Default" }];
  if (state.sysConfig.users && state.sysConfig.users.length > 0) {
    const now = Date.now();
    state.sysConfig.users.forEach((u) => {
      let skip = false;
      if (u.expiryMs && now > u.expiryMs) skip = true;
      if (u.isPaused) skip = true;
      const uIdClean = u.id.replace(/-/g, "").toLowerCase();
      const sysU = state.sysUsageCache?.users?.[uIdClean];
      if (u.limitTotalReq && sysU && sysU.reqs >= u.limitTotalReq) skip = true;
      if (u.limitDailyReq && sysU && sysU.lastDay === (/* @__PURE__ */ new Date()).toISOString().split("T")[0] && sysU.dReqs >= u.limitDailyReq) {
        skip = true;
      }
      if (!skip) {
        list.push({
          id: u.id,
          name: u.name,
          proxyIp: u.proxyIp,
          cleanIp: u.cleanIp || null,
          userMode: u.userMode || null,
          userPorts: u.userPorts || null,
          maxConfigs: u.maxConfigs || null,
          proxyIpGeo: u.proxyIpGeo || null,
          userNodes: u.userNodes || null,
          nat64: u.nat64 || null,
          connLimit: u.connLimit || null,
          userPanelUrl: u.userPanelUrl || null,
          segMode: u.segMode,
          segPackets: u.segPackets,
          segLengths: u.segLengths,
          segDelays: u.segDelays,
          segMaxSplit: u.segMaxSplit,
          segManual: u.segManual,
          tlsMask: u.tlsMask,
          cfgNames: u.cfgNames,
          userDirect: u.userDirect,
          userEch: u.userEch
        });
        registerConfigEntry(u.id, u.id, u.proxyIp || "");
      }
    });
  }
  if (targetSub) {
    const filtered = list.filter((p) => p.name.toLowerCase() === targetSub.toLowerCase() || p.id === targetSub);
    if (filtered.length > 0) return filtered;
  }
  return list;
}
function getSubscriptionStats(targetSub = null) {
  let name = "Default";
  let id = state.activeDeviceId;
  let limitTotalReq = 0;
  let expiryMs = 0;
  const hasMultiUser = state.sysConfig.users && state.sysConfig.users.length > 0;
  if (hasMultiUser && targetSub) {
    const user = state.sysConfig.users.find(
      (u) => u.name.toLowerCase() === targetSub.toLowerCase() || u.id === targetSub
    );
    if (user) {
      name = user.name;
      id = user.id;
      limitTotalReq = user.limitTotalReq || 0;
      expiryMs = user.expiryMs || 0;
    }
  } else if (!hasMultiUser) {
    limitTotalReq = state.sysConfig.limitTotalReq || 0;
    expiryMs = state.sysConfig.expiryMs || 0;
  }
  const idClean = id.replace(/-/g, "").toLowerCase();
  const sysU = state.sysUsageCache?.users?.[idClean] || { reqs: 0, dReqs: 0 };
  const totalBytesUsed = usageTotalBytes(sysU);
  const totalGb = (totalBytesUsed / 1073741824).toFixed(2);
  const limitTotalGb = limitTotalReq ? (limitReqToBytes(limitTotalReq) / 1073741824).toFixed(2) : "Unlimited";
  let expiryDateTxt = "Never Expire";
  let remDaysTxt = "Never Expire";
  if (expiryMs) {
    expiryDateTxt = new Date(expiryMs).toISOString().split("T")[0];
    const remDays = Math.ceil((expiryMs - Date.now()) / (1e3 * 60 * 60 * 24));
    remDaysTxt = remDays >= 0 ? `${remDays} Days Left` : "Expired";
  }
  return {
    usedStr: `Used: ${totalGb} GB / ${limitTotalGb} GB`,
    expiryStr: `Expiry: ${expiryDateTxt} (${remDaysTxt})`
  };
}
function getFakeConfigNames(targetSub = null) {
  const stats = getSubscriptionStats(targetSub);
  const configs = state.sysConfig.fakeConfigs || [
    { name: "📊 {usage}", enabled: true },
    { name: "📅 {expiry}", enabled: true }
  ];
  return configs.filter((f) => f && f.enabled && f.name).map((f) => f.name.replace(/\{usage\}/g, stats.usedStr).replace(/\{expiry\}/g, stats.expiryStr));
}
function getCleanIps(hostName, userCleanIps = null) {
  const rawIps = userCleanIps || state.sysConfig.cleanIps;
  let ips = rawIps ? rawIps.split(/[\r\n,;]+/).map((s) => s.trim().split("#")[0].trim()).filter(Boolean) : [];
  if (ips.length === 0) ips = [hostName.endsWith(".pages.dev") ? state.sysConfig.metricNode : hostName];
  return ips;
}
function getCleanIpsWithNames(hostName, userCleanIps = null) {
  const rawIps = userCleanIps || state.sysConfig.cleanIps;
  let entries = rawIps ? rawIps.split(/[\r\n,;]+/).map((s) => {
    const t = s.trim();
    if (!t) return null;
    const parts = t.split("#");
    const ip = parts[0].trim();
    const name = (parts[1] || "").trim();
    return ip ? { ip, name } : null;
  }).filter(Boolean) : [];
  if (entries.length === 0) {
    entries = [{ ip: hostName.endsWith(".pages.dev") ? state.sysConfig.metricNode : hostName, name: "" }];
  }
  return entries;
}
function linkedPanelHost(p) {
  let raw = p && typeof p === "object" ? p.url || "" : p || "";
  raw = String(raw).trim().replace(/^[a-zA-Z]+:\/\//, "").split("/")[0].split("@").pop();
  if (raw.startsWith("[")) return raw.slice(0, raw.indexOf("]") + 1);
  return raw.split(":")[0];
}
function getGlobalNodeHosts() {
  const hosts = [];
  if (state.sysConfig.slaveNodes) {
    hosts.push(...state.sysConfig.slaveNodes.split(/[\r\n,;]+/).map((s) => s.trim()).filter(Boolean));
  }
  if (Array.isArray(state.sysConfig.linkedPanels)) {
    hosts.push(...state.sysConfig.linkedPanels.map(linkedPanelHost).filter(Boolean));
  }
  return [...new Set(hosts)];
}
function getProfileHostNames(hostName, profile) {
  const primaryHost = profile && profile.userPanelUrl ? profile.userPanelUrl : hostName;
  const names = [];
  if (profile && profile.userNodes && profile.userNodes.trim()) {
    names.push(
      ...profile.userNodes.split(/[\r\n,;]+/).map((s) => linkedPanelHost(s.trim())).filter(Boolean)
    );
  } else {
    names.push(linkedPanelHost(primaryHost));
    names.push(...getGlobalNodeHosts());
  }
  return [...new Set(names)];
}
function getProxyIpsArray(proxyIpString) {
  if (!proxyIpString) return [];
  return proxyIpString.split(/[\r\n,;]+/).map((s) => {
    const trimmed = s.trim();
    if (!trimmed) return "";
    const hostPort = trimmed.split("#")[0].split("@")[0];
    if (hostPort.includes(":") && !hostPort.includes("]")) return hostPort.split(":")[0];
    if (hostPort.startsWith("[") && hostPort.includes("]")) return hostPort.split("]")[0].replace("[", "");
    return hostPort;
  }).filter(Boolean);
}
function ipv4ToNat64(ipv4, prefix) {
  if (!prefix || !ipv4) return null;
  const parts = ipv4.split(".");
  if (parts.length !== 4 || parts.some((p) => isNaN(parseInt(p)))) return null;
  const hex = parts.map((p) => parseInt(p).toString(16).padStart(2, "0")).join("");
  const suffix = hex.match(/.{1,4}/g).join(":");
  return prefix.replace(/\/\d+$/, "").replace(/:$/, "") + "::" + suffix;
}
function getProxyIpsWithNat64(proxyIpString, nat64Prefix) {
  let ips = getProxyIpsArray(proxyIpString);
  if (nat64Prefix) {
    const prefixes = nat64Prefix.split(/[\r\n,;]+/).map((s) => s.trim()).filter(Boolean);
    const nat64Ips = [];
    prefixes.forEach((prefix) => {
      ips.forEach((ip) => {
        if (/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(ip)) {
          const nat64 = ipv4ToNat64(ip, prefix);
          if (nat64) nat64Ips.push(nat64);
        }
      });
    });
    ips = ips.concat(nat64Ips);
  }
  return ips;
}
function getEffectiveNat64(userNat64) {
  const parts = [];
  if (userNat64) parts.push(...userNat64.split(/[\r\n,;]+/).map((s) => s.trim()).filter(Boolean));
  if (state.sysConfig.nat64Prefix) parts.push(...state.sysConfig.nat64Prefix.split(/[\r\n,;]+/).map((s) => s.trim()).filter(Boolean));
  return [...new Set(parts)].join(",") || null;
}
function getEffectivePips(p) {
  const effectiveNat64 = getEffectiveNat64(p.nat64);
  let pips = getProxyIpsWithNat64(p.proxyIp, effectiveNat64);
  if (pips.length === 0 && state.sysConfig.backupRelay) {
    pips = getProxyIpsWithNat64(state.sysConfig.backupRelay, effectiveNat64);
  }
  if (pips.length === 0 && state.sysConfig.customRelay) {
    pips = getProxyIpsWithNat64(state.sysConfig.customRelay, effectiveNat64);
  }
  return pips;
}
function calcEffectiveIps(ips, maxCfg, effectiveMode, effectivePorts, pipsCount = 1) {
  if (!maxCfg) return ips;
  const protoCount = effectiveMode === "both" ? 2 : 1;
  const portCount = effectivePorts.length;
  const directMultiplier = state.sysConfig.enableDirectConfigs ? 2 : 1;
  const multiplier = protoCount * portCount * directMultiplier * Math.max(1, pipsCount);
  const neededIps = Math.max(1, Math.floor(maxCfg / multiplier));
  return ips.slice(0, neededIps);
}
function getConfigName(type, profileName, port, hostName, ip, proxyIp = null, configIndex = 0, ipName = "", isDirect = false) {
  const prefix = state.sysConfig.namePrefix || "Core";
  const strategy = state.sysConfig.nameStrategy || "default";
  const cleanName = profileName === "Default" ? "" : `-${profileName}`;
  const typeLab = type === "alpha" ? "V" : "T";
  if (strategy.includes("{") && strategy.includes("}")) {
    const lookupIp = proxyIp || ip;
    const geoInfo = getGeoInfo(lookupIp);
    const protoLab = type === "alpha" ? "VLESS" : "Trojan";
    const now = /* @__PURE__ */ new Date();
    const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    const workerName = state.sysConfig.cfWorkerName || state.sysConfig.name || hostName || "";
    const flagToUse = isDirect ? "☁️" : geoInfo.flag;
    return strategy.replace(/{FLAG}/g, flagToUse).replace(/{COUNTRY}/g, geoInfo.country).replace(/{CITY}/g, geoInfo.city).replace(/{ISP}/g, geoInfo.isp).replace(/{PROTOCOL}/g, protoLab).replace(/{USER}/g, profileName).replace(/{PORT}/g, port).replace(/{PREFIX}/g, prefix).replace(/{IP}/g, ip || "").replace(/{IP_NAME}/g, ipName || "").replace(/{HOST}/g, hostName || "").replace(/{DATE}/g, dateStr).replace(/{INDEX}/g, String(configIndex)).replace(/{WORKER}/g, workerName);
  }
  if (strategy === "type-user-port") return `${type === "alpha" ? "vless" : "trojan"}-${profileName}-${port}`;
  if (strategy === "user-port") return `${profileName}-${port}`;
  if (strategy === "host-port-user") return `${hostName}-${port}${cleanName}`;
  if (strategy === "prefix-user-port") return `${prefix}${cleanName}-${port}`;
  if (strategy === "ip") return ip || "unknown";
  return `${typeLab}-Core-${port}${cleanName}`;
}
function parseSegRangeList(s, maxItems) {
  try {
    const items = String(s || "").split(",").map((x) => x.trim()).filter(Boolean).slice(0, maxItems);
    if (!items.length) return null;
    for (const it of items) if (!/^\d{1,5}(-\d{1,5})?$/.test(it)) return null;
    return items;
  } catch (e) {
    return null;
  }
}
function resolveSegFragment(p) {
  try {
    if (!p) return null;
    const mode = String(p.segMode || "off").toLowerCase();
    if (mode === "builder") {
      const packets = String(p.segPackets || "").trim().slice(0, 32);
      if (!packets || packets !== "tlshello" && !/^\d{1,3}-\d{1,3}$/.test(packets)) return null;
      const lengths = parseSegRangeList(p.segLengths, 8);
      const delays = parseSegRangeList(p.segDelays, 8);
      const maxSplit = String(p.segMaxSplit ?? "").trim();
      if (!lengths || !delays || !/^\d{1,6}$/.test(maxSplit)) return null;
      return { kind: "fm", value: { tcp: [{ type: "fragment", settings: { packets, lengths, delays, maxSplit } }] } };
    }
    if (mode === "manual") {
      const raw = String(p.segManual || "").trim().slice(0, 4e3);
      if (!raw) return null;
      if (raw.charAt(0) === "{") {
        const obj = JSON.parse(raw);
        if (!obj || typeof obj !== "object" || !Array.isArray(obj.tcp) || obj.tcp.length === 0) return null;
        return { kind: "fm", value: { tcp: obj.tcp } };
      }
      if (/^\d{1,5}-\d{1,5},\d{1,5}-\d{1,5},(tlshello|\d{1,3}-\d{1,3})$/.test(raw)) {
        return { kind: "classic", value: raw };
      }
    }
    return null;
  } catch (e) {
    return null;
  }
}
function buildSegFragmentParam(p) {
  try {
    const r = resolveSegFragment(p);
    if (!r) return "";
    if (r.kind === "fm") return "&fm=" + encodeURIComponent(JSON.stringify(r.value));
    return "&fragment=" + encodeURIComponent(String(r.value));
  } catch (e) {
    return "";
  }
}
function getSegStreamExtra(p) {
  try {
    const r = resolveSegFragment(p);
    if (!r) return {};
    if (r.kind === "fm") return { finalmask: r.value };
    const m = String(r.value).split(",");
    return { fragment: { packets: m[2], length: m[0], interval: m[1] } };
  } catch (e) {
    return {};
  }
}
function buildTlsMaskParam(p) {
  try {
    if (!p || !p.tlsMask) return "";
    const v = String(p.tlsMask).trim().slice(0, 2e3);
    if (!/^(TLS_[A-Za-z0-9_]+)(:TLS_[A-Za-z0-9_]+)*$/.test(v)) return "";
    return "&cs=" + encodeURIComponent(v);
  } catch (e) {
    return "";
  }
}
function parseVlessUri(uri) {
  if (!uri || typeof uri !== "string" || !uri.trim().startsWith("vless://")) return null;
  try {
    let rest = uri.trim().slice(8);
    let fragment = "";
    const hashIdx = rest.indexOf("#");
    if (hashIdx !== -1) {
      fragment = decodeURIComponent(rest.slice(hashIdx + 1));
      rest = rest.slice(0, hashIdx);
    }
    let queryStr = "";
    const qIdx = rest.indexOf("?");
    if (qIdx !== -1) {
      queryStr = rest.slice(qIdx + 1);
      rest = rest.slice(0, qIdx);
    }
    const params = {};
    if (queryStr) {
      queryStr.split("&").forEach((pair) => {
        const [k, v] = pair.split("=");
        if (k) params[decodeURIComponent(k)] = decodeURIComponent(v || "");
      });
    }
    const atIdx = rest.indexOf("@");
    if (atIdx === -1) return null;
    const uuid = rest.slice(0, atIdx);
    const hostPort = rest.slice(atIdx + 1);
    let server, port;
    if (hostPort.startsWith("[")) {
      const bracketEnd = hostPort.indexOf("]");
      server = hostPort.slice(1, bracketEnd);
      port = parseInt(hostPort.slice(bracketEnd + 2)) || 443;
    } else {
      const colonIdx = hostPort.lastIndexOf(":");
      server = hostPort.slice(0, colonIdx);
      port = parseInt(hostPort.slice(colonIdx + 1)) || 443;
    }
    return {
      uuid,
      server,
      port,
      name: fragment || "Upstream",
      security: params.security || "tls",
      sni: params.sni || params.servername || server,
      host: params.host || server,
      path: params.path || "/",
      type: params.type || "ws",
      fp: params.fp || params["client-fingerprint"] || "random",
      allowInsecure: params.allowInsecure === "1" || params.allowInsecure === "true",
      pbk: params.pbk || "",
      sid: params.sid || "",
      flow: params.flow || "",
      encryption: params.encryption || "none",
      alpn: params.alpn || "",
      raw: uri
    };
  } catch (e) {
    return null;
  }
}
function upstreamToSingboxOb(parsed) {
  if (!parsed) return null;
  const ob = {
    type: "vless",
    tag: "🔗 " + parsed.name,
    server: parsed.server,
    server_port: parsed.port,
    uuid: parsed.uuid,
    packet_encoding: "xudp",
    network: parsed.type || "ws",
    tls: {
      enabled: parsed.security === "tls" || parsed.security === "reality",
      server_name: parsed.sni,
      insecure: parsed.allowInsecure,
      utls: { enabled: true, fingerprint: parsed.fp || "randomized" }
    },
    transport: {
      type: parsed.type || "ws",
      path: parsed.path || "/",
      headers: { Host: parsed.host || parsed.sni }
    }
  };
  if (parsed.flow) ob.flow = parsed.flow;
  if (parsed.pbk) {
    ob.tls.reality = { enabled: true, public_key: parsed.pbk, short_id: parsed.sid || "" };
  }
  if (parsed.alpn) ob.tls.alpn = parsed.alpn.split(",");
  return ob;
}
function upstreamToClashProxy(parsed) {
  if (!parsed) return null;
  const proxy = {
    name: parsed.name,
    type: "vless",
    server: parsed.server,
    port: parsed.port,
    uuid: parsed.uuid,
    udp: true,
    tls: parsed.security === "tls" || parsed.security === "reality",
    servername: parsed.sni,
    "client-fingerprint": parsed.fp || "random",
    "skip-cert-verify": parsed.allowInsecure,
    network: parsed.type || "ws",
    "ws-opts": { path: parsed.path || "/", headers: { Host: parsed.host || parsed.sni } }
  };
  if (parsed.flow) proxy.flow = parsed.flow;
  if (parsed.pbk) {
    proxy["reality-opts"] = { "public-key": parsed.pbk, "short-id": parsed.sid || "" };
  }
  if (parsed.alpn) proxy.alpn = parsed.alpn.split(",");
  return proxy;
}
function upstreamToV2RayOb(parsed) {
  if (!parsed) return null;
  return {
    tag: "🔗 " + parsed.name,
    protocol: "vless",
    settings: {
      vnext: [
        {
          address: parsed.server,
          port: parsed.port,
          users: [{ id: parsed.uuid, encryption: parsed.encryption || "none", flow: parsed.flow || "" }]
        }
      ]
    },
    streamSettings: {
      network: parsed.type || "ws",
      security: parsed.security === "tls" || parsed.security === "reality" ? "tls" : "none",
      tlsSettings: parsed.security === "tls" ? { serverName: parsed.sni, allowInsecure: parsed.allowInsecure, fingerprint: parsed.fp || "random" } : void 0,
      realitySettings: parsed.security === "reality" ? { serverName: parsed.sni, publicKey: parsed.pbk || "", shortId: parsed.sid || "", fingerprint: parsed.fp || "random" } : void 0,
      wsSettings: { path: parsed.path || "/", headers: { Host: parsed.host || parsed.sni } }
    }
  };
}
async function generateUnifiedProxies(hostName, targetSub = null, allowInsecure = false) {
  const ports = state.sysConfig.socketPorts ? state.sysConfig.socketPorts.split(",").map((s) => s.trim()).filter(Boolean) : ["443"];
  const profiles = getAllProfiles(targetSub);
  const allHostNames = [...new Set(profiles.flatMap((p) => getProfileHostNames(hostName, p)))];
  const cleanIpsList = [];
  const proxyIpsList = [];
  profiles.forEach((p) => {
    allHostNames.forEach((h) => cleanIpsList.push(...getCleanIps(h, p.cleanIp)));
    if (p.proxyIp) proxyIpsList.push(...getProxyIpsArray(p.proxyIp));
  });
  if (state.sysConfig.backupRelay) proxyIpsList.push(...getProxyIpsArray(state.sysConfig.backupRelay));
  if (state.sysConfig.customRelay) proxyIpsList.push(...getProxyIpsArray(state.sysConfig.customRelay));
  await preloadIpFlags(cleanIpsList, proxyIpsList);
  const proxies = [];
  const nameCounts = {};
  const getUniqueName = (base) => {
    if (!nameCounts[base]) {
      nameCounts[base] = 1;
      return base;
    }
    const c = nameCounts[base];
    nameCounts[base] = c + 1;
    return `${base}-${c}`;
  };
  let configIndex = 0;
  profiles.forEach((p) => {
    const pips = getEffectivePips(p);
    const myNames = String(p.cfgNames || "").split("\n").map((s) => s.trim());
    let nameIdx = 0;
    const effectiveMode = p.userMode || state.sysConfig.mode;
    const effectivePorts = p.userPorts ? p.userPorts.split(",").map((s) => s.trim()).filter(Boolean) : ports;
    const maxCfg = p.maxConfigs || null;
    const profileHostNames = getProfileHostNames(hostName, p);
    profileHostNames.forEach((hName) => {
      const ipEntries = getCleanIpsWithNames(hName, p.cleanIp);
      const allIps = ipEntries.map((e) => e.ip);
      const ips = calcEffectiveIps(allIps, maxCfg, effectiveMode, effectivePorts, pips.length);
      const ipNameMap = {};
      ipEntries.forEach((e) => {
        ipNameMap[e.ip] = e.name;
      });
      effectivePorts.forEach((port) => {
        const sec = getTransportParams(port) === "tls";
        ips.forEach((ip) => {
          const _pips = pips.length > 0 ? pips : [null];
          _pips.forEach((selectedProxyIp) => {
            const ipName = ipNameMap[ip] || "";
            const isVless = effectiveMode === "alpha" || effectiveMode === "both";
            const isTrojan = effectiveMode === "beta" || effectiveMode === "both";
            const makeEntry = (proto, isDirect = false) => {
              const mine = myNames[nameIdx++];
              const flag = String(state.sysConfig.nameStrategy || "").includes("{FLAG}") ? getGeoInfo(isDirect ? ip : selectedProxyIp || ip).flag + " " : "";
              const tagStr = getUniqueName(
                mine ? flag + mine : getConfigName(proto === "vless" ? "alpha" : "beta", p.name, port, hName, ip, isDirect ? null : selectedProxyIp, configIndex, ipName, isDirect)
              );
              const configUuid = generateConfigUuid(p.id, configIndex);
              if (proto === "vless") {
                registerConfigEntry(configUuid, p.id, isDirect ? "" : selectedProxyIp || "");
              }
              const randomJunk = Array.from(
                { length: 11 },
                () => "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"[Math.floor(Math.random() * 62)]
              ).join("");
              const payload = {
                junk: randomJunk,
                protocol: proto === "vless" ? "vl" : "tr",
                mode: "proxyip",
                panelIPs: [],
                relayIdx: configIndex
              };
              const pathStr = "/" + btoa(JSON.stringify(payload));
              const geo = getGeoInfo(isDirect ? ip : selectedProxyIp || ip);
              return {
                proto,
                tag: tagStr,
                server: ip,
                port: parseInt(port),
                uuid: configUuid,
                password: p.id,
                tls: sec,
                servername: hName,
                path: pathStr,
                geo,
                isDirect,
                profile: p
              };
            };
            if ((state.sysConfig.enableDirectConfigs || p.userDirect) && pips.length > 0 && selectedProxyIp === pips[0]) {
              if (isVless) proxies.push(makeEntry("vless", true));
              if (isTrojan) proxies.push(makeEntry("trojan", true));
              configIndex++;
            }
            if (isVless) proxies.push(makeEntry("vless"));
            if (isTrojan) proxies.push(makeEntry("trojan"));
            configIndex++;
          });
        });
      });
    });
  });
  return proxies;
}

// src/tunnel.js
var WS_RATE = /* @__PURE__ */ new Map();
function wsRateCheck(ip) {
  try {
    const now = Date.now();
    let r = WS_RATE.get(ip);
    if (!r || now - r.ts > 6e4) {
      r = { n: 0, ts: now };
      WS_RATE.set(ip, r);
    }
    r.n++;
    if (WS_RATE.size > 1e4) WS_RATE.clear();
    if (r.n > 400) return "refuse";
    if (r.n > 120) return "tarpit";
    return "ok";
  } catch (e) {
    return "ok";
  }
}
function closeTcpSocketQuietly(socket) {
  try {
    if (socket && typeof socket.close === "function") socket.close();
  } catch (e) {
  }
}
function releaseWriterQuietly(writer) {
  try {
    if (writer && typeof writer.releaseLock === "function") writer.releaseLock();
  } catch (e) {
  }
}
async function writeSocketWithTimeout(socket, writer, data, timeoutMs = TCP_WRITE_TIMEOUT_MS) {
  if (!writer || typeof writer.write !== "function") throw new Error("socket-writer-unavailable");
  return await withDeadline(
    writer.write(data),
    timeoutMs,
    () => closeTcpSocketQuietly(socket),
    "socket-write"
  );
}
function trackUsage(uuid, bytes, env, ctx) {
  if (!state.sysUsageCache) state.sysUsageCache = { users: {} };
  if (!state.sysUsageCache.users) state.sysUsageCache.users = {};
  if (!state.sysUsageCache.users[uuid]) {
    state.sysUsageCache.users[uuid] = {
      reqs: 0,
      dReqs: 0,
      bytes: 0,
      dBytes: 0,
      lastDay: (/* @__PURE__ */ new Date()).toISOString().split("T")[0]
    };
  }
  let u = state.sysUsageCache.users[uuid];
  let today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
  if (u.lastDay !== today) {
    u.dReqs = 0;
    u.dBytes = 0;
    u.lastDay = today;
  }
  if (u.reqs === void 0) u.reqs = 0;
  if (u.dReqs === void 0) u.dReqs = 0;
  if (typeof u.bytes !== "number" || u.bytes < 0) u.bytes = Math.floor((u.reqs || 0) * REQ_BYTES_EST);
  if (typeof u.dBytes !== "number" || u.dBytes < 0) {
    u.dBytes = u.lastDay === today ? Math.floor((u.dReqs || 0) * REQ_BYTES_EST) : 0;
  }
  if (bytes === 0) {
    u.reqs += 1;
    u.dReqs += 1;
  } else if (typeof bytes === "number" && bytes > 0) {
    u.bytes += Math.floor(bytes);
    u.dBytes += Math.floor(bytes);
  }
  const now = Date.now();
  if (now - state.lastSysUsageSync > 3e4) {
    state.lastSysUsageSync = now;
    if (env && env.IOT_DB) {
      let changedConfig = false;
      if (state.sysConfig.users && state.sysConfig.users.length > 0) {
        state.sysConfig.users.forEach((usr) => {
          let uId = usr.id.replace(/-/g, "").toLowerCase();
          let sysU = state.sysUsageCache.users[uId];
          if (!usr.isPaused) {
            let reason = null;
            if (usr.expiryMs && Date.now() > usr.expiryMs) {
              reason = `Expiration date reached (${new Date(usr.expiryMs).toLocaleDateString()})`;
            } else if (sysU && usr.limitTotalReq && usageTotalBytes(sysU) >= limitReqToBytes(usr.limitTotalReq)) {
              let usedGB = (usageTotalBytes(sysU) / 1073741824).toFixed(2);
              let limitGB = (limitReqToBytes(usr.limitTotalReq) / 1073741824).toFixed(2);
              reason = `Traffic limit exceeded (${usedGB}GB / ${limitGB}GB)`;
            }
            if (reason) {
              usr.isPaused = true;
              usr.disabledReason = reason;
              usr.disabledAt = Date.now();
              changedConfig = true;
              ctx?.waitUntil(
                logActivity(
                  env,
                  "User Auto-Disabled",
                  `User "${usr.name}" (${usr.id}) disabled: ${reason}`
                ).catch(() => {
                })
              );
              if (state.sysConfig.tgToken && (state.sysConfig.tgAdminId || state.sysConfig.tgChatId)) {
                const tgMsg = `⚠️ <b>User Auto-Disabled</b>

👤 <b>User:</b> ${usr.name}
🆔 <b>ID:</b> <code>${usr.id}</code>
📝 <b>Reason:</b> ${reason}`;
                const notifyChatId = state.sysConfig.tgAdminId || state.sysConfig.tgChatId;
                ctx?.waitUntil(
                  fetchT(`https://api.telegram.org/bot${state.sysConfig.tgToken}/sendMessage`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ chat_id: notifyChatId, text: tgMsg, parse_mode: "HTML" })
                  }).catch(() => {
                  })
                );
              }
            }
          }
        });
      }
      if (changedConfig) {
        ctx?.waitUntil(cachedD1Put(env, "sys_config", JSON.stringify(state.sysConfig)).catch(() => {
        }));
      }
      ctx?.waitUntil(cachedD1Put(env, "sys_usage", JSON.stringify(state.sysUsageCache)).catch(() => {
      }));
    }
  }
}
async function processTelemetryStream(env, ctx, wsRelayIdx) {
  const [client, webSocket] = Object.values(new WebSocketPair());
  webSocket.accept();
  webSocket.binaryType = "arraybuffer";
  startDataPipe(webSocket, env, ctx, wsRelayIdx);
  return new Response(null, { status: 101, webSocket: client });
}
async function startDataPipe(webSocket, env, ctx, wsRelayIdx) {
  state.activeConnections++;
  state.OPEN_WS++;
  let connBytesUp = 0;
  let connBytesDown = 0;
  let activeRelay = null;
  let relayConfirmed = false;
  let pendingUpBytes = 0;
  let pendingUpItems = 0;
  let activeClientHash = null;
  webSocket.addEventListener("close", () => {
    state.activeConnections--;
    state.OPEN_WS = Math.max(0, state.OPEN_WS - 1);
    if (activeClientHash) {
      let cur = state.activeConns.get(activeClientHash) || 0;
      if (cur > 0) state.activeConns.set(activeClientHash, cur - 1);
    }
    try {
      const totalConnBytes = connBytesUp + connBytesDown;
      if (activeClientHash && totalConnBytes > 0) {
        trackUsage(activeClientHash, totalConnBytes, env, ctx);
      }
    } catch (e) {
    }
  });
  webSocket.addEventListener("error", () => {
  });
  let remoteSocket, dataWriter, isInit = true, queue = Promise.resolve();
  webSocket.addEventListener("message", (event) => {
    const size = event.data?.byteLength || 0;
    pendingUpBytes += size;
    pendingUpItems++;
    if (pendingUpBytes > UPSTREAM_QUEUE_MAX_BYTES || pendingUpItems > UPSTREAM_QUEUE_MAX_ITEMS) {
      try {
        webSocket.close();
      } catch (e) {
      }
      return;
    }
    queue = queue.then(async () => {
      pendingUpBytes = Math.max(0, pendingUpBytes - size);
      pendingUpItems = Math.max(0, pendingUpItems - 1);
      try {
        if (isInit) {
          isInit = false;
          const isModeAlpha = await parseSensorData(event.data, wsRelayIdx);
          if (isModeAlpha) webSocket.send(new Uint8Array([0, 0]));
        } else if (dataWriter) {
          try {
            await writeSocketWithTimeout(
              remoteSocket,
              dataWriter,
              event.data,
              UPSTREAM_WRITE_TIMEOUT_MS
            );
          } catch (werr) {
            closeTcpSocketQuietly(remoteSocket);
            releaseWriterQuietly(dataWriter);
            dataWriter = null;
            try {
              webSocket.close();
            } catch (e) {
            }
            return;
          }
          connBytesUp += event.data?.byteLength || 0;
        }
      } catch (err) {
        webSocket.close();
      }
    });
  });
  async function parseSensorData(bufferData, wsRelayIdx2) {
    const view = new Uint8Array(bufferData);
    let targetAddr = "", targetPort = 0, offset = 0, isModeAlpha = false, activeProfile = null;
    if (view[0] === 0) {
      isModeAlpha = true;
      let clientHash = Array.from(view.slice(1, 17)).map((b) => b.toString(16).padStart(2, "0")).join("");
      let configEntry = lookupConfigEntry(clientHash);
      if (configEntry) {
        activeClientHash = configEntry.userId.replace(/-/g, "").toLowerCase();
        activeProfile = getAllProfiles().find(
          (p) => p.id.replace(/-/g, "").toLowerCase() === activeClientHash
        );
        if (!activeProfile) return false;
        if (configEntry.relayIp) activeProfile = { ...activeProfile, proxyIp: configEntry.relayIp };
      } else {
        let decoded = decodeConfigUuid(clientHash);
        if (decoded) {
          activeProfile = getAllProfiles().find(
            (p) => p.id.replace(/-/g, "").toLowerCase().startsWith(decoded.userFingerprint)
          );
          if (activeProfile && decoded.relayIpIndex >= 0) {
            const effectivePips = getEffectivePips(activeProfile);
            if (effectivePips.length > 0) {
              const idx = decoded.relayIpIndex % effectivePips.length;
              activeProfile = { ...activeProfile, proxyIp: effectivePips[idx] };
            }
          }
        }
        if (!activeProfile) {
          activeProfile = getAllProfiles().find(
            (p) => p.id.replace(/-/g, "").toLowerCase() === clientHash
          );
        }
        if (!activeProfile) return false;
        activeClientHash = activeProfile.id.replace(/-/g, "").toLowerCase();
      }
      trackUsage(activeClientHash, 0, env, ctx);
      let currentConns = state.activeConns.get(activeClientHash) || 0;
      if (activeProfile && activeProfile.connLimit && currentConns >= activeProfile.connLimit) {
        webSocket.close();
        return isModeAlpha;
      }
      state.activeConns.set(activeClientHash, currentConns + 1);
      let uTrack = state.uuidUsage.get(activeClientHash) || { connects: 0, last: 0 };
      uTrack.connects++;
      uTrack.last = Date.now();
      state.uuidUsage.set(activeClientHash, uTrack);
      const optLen = view[17];
      const pPos = 18 + optLen + 1;
      targetPort = new DataView(bufferData.slice(pPos, pPos + 2)).getUint16(0);
      const aType = view[pPos + 2];
      let vPos = pPos + 3, aLen = 0;
      if (aType === 1) {
        aLen = 4;
        targetAddr = view.slice(vPos, vPos + aLen).join(".");
      } else if (aType === 2) {
        aLen = view[vPos];
        vPos++;
        targetAddr = new TextDecoder().decode(view.slice(vPos, vPos + aLen));
      } else if (aType === 3) {
        aLen = 16;
        const dv = new DataView(bufferData.slice(vPos, vPos + aLen));
        targetAddr = Array.from({ length: 8 }, (_, i) => dv.getUint16(i * 2).toString(16)).join(":");
      }
      offset = vPos + aLen;
    } else {
      let ePos = bufferData.byteLength;
      for (let i = 0; i < bufferData.byteLength; i++) {
        if (view[i] === 13 && view[i + 1] === 10) {
          ePos = i;
          break;
        }
      }
      let clientHashHex = new TextDecoder().decode(view.slice(0, ePos));
      let configEntry = lookupConfigEntry(clientHashHex);
      if (configEntry) {
        activeClientHash = configEntry.userId.replace(/-/g, "").toLowerCase();
        activeProfile = getAllProfiles().find(
          (p) => p.id.replace(/-/g, "").toLowerCase() === activeClientHash
        );
        if (!activeProfile) return false;
        if (configEntry.relayIp) activeProfile = { ...activeProfile, proxyIp: configEntry.relayIp };
      } else {
        activeProfile = getAllProfiles().find((p) => getTrojanHash(p.id) === clientHashHex);
        if (!activeProfile) return false;
        activeClientHash = activeProfile.id.replace(/-/g, "").toLowerCase();
        if (wsRelayIdx2 >= 0) {
          const effectivePips = getEffectivePips(activeProfile);
          if (effectivePips.length > 0) {
            activeProfile = {
              ...activeProfile,
              proxyIp: effectivePips[wsRelayIdx2 % effectivePips.length]
            };
          }
        }
      }
      trackUsage(activeClientHash, 0, env, ctx);
      let currentConns = state.activeConns.get(activeClientHash) || 0;
      if (activeProfile && activeProfile.connLimit && currentConns >= activeProfile.connLimit) {
        webSocket.close();
        return isModeAlpha;
      }
      state.activeConns.set(activeClientHash, currentConns + 1);
      let uTrack = state.uuidUsage.get(activeClientHash) || { connects: 0, last: 0 };
      uTrack.connects++;
      uTrack.last = Date.now();
      state.uuidUsage.set(activeClientHash, uTrack);
      let hPos = ePos + 3;
      let aType = view[hPos];
      hPos++;
      let aLen = 0;
      if (aType === 1) {
        aLen = 4;
        targetAddr = view.slice(hPos, hPos + aLen).join(".");
      } else if (aType === 3) {
        aLen = view[hPos];
        hPos++;
        targetAddr = new TextDecoder().decode(view.slice(hPos, hPos + aLen));
      } else if (aType === 4) {
        aLen = 16;
        const dv = new DataView(bufferData.slice(hPos, hPos + aLen));
        targetAddr = Array.from({ length: 8 }, (_, i) => dv.getUint16(i * 2).toString(16)).join(":");
      }
      hPos += aLen;
      targetPort = new DataView(bufferData.slice(hPos, hPos + 2)).getUint16(0);
      offset = hPos + 4;
    }
    let isDomain = /^([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/.test(targetAddr) || /^[a-zA-Z0-9-]+$/.test(targetAddr);
    let connectAddr = targetAddr;
    let aiEgress = false;
    try {
      if (isDomain) aiEgress = isAiDomain(targetAddr);
      else if (targetPort === 443 && offset < bufferData.byteLength) {
        aiEgress = isAiDomain(sniffSniFromHello(bufferData.slice(offset)));
      }
    } catch (e) {
    }
    if (isDomain && state.sysConfig.customDns) {
      try {
        const dohUrl = new URL(state.sysConfig.customDns);
        dohUrl.searchParams.set("name", targetAddr);
        dohUrl.searchParams.set("type", "A");
        let dnsRes = await fetchT(dohUrl.toString(), { headers: { accept: "application/dns-json" } });
        let dnsJson = await dnsRes.json();
        if (dnsJson.Answer && dnsJson.Answer.length > 0) connectAddr = dnsJson.Answer[0].data;
      } catch (e) {
      }
    }
    try {
      remoteSocket = connect2({ hostname: connectAddr, port: targetPort });
      await withDeadline(remoteSocket.opened, TCP_OPEN_TIMEOUT_MS, () => closeTcpSocketQuietly(remoteSocket), "direct-open");
      activeRelay = null;
      relayConfirmed = false;
    } catch {
      let pips = [];
      if (activeProfile && activeProfile.proxyIp) {
        pips = activeProfile.proxyIp.split(/[\r\n,;]+/).map((s) => s.trim()).filter(Boolean);
      }
      if (pips.length === 0 && state.sysConfig.backupRelay) {
        pips = state.sysConfig.backupRelay.split(/[\r\n,;]+/).map((s) => s.trim()).filter(Boolean);
      }
      if (pips.length === 0 && state.sysConfig.customRelay) {
        pips = state.sysConfig.customRelay.split(/[\r\n,;]+/).map((s) => s.trim()).filter(Boolean);
      }
      let startIndex = 0;
      let aiPinned = false;
      try {
        if (aiEgress) {
          const ord = orderAiFirstTokens(pips);
          if (ord.moved) {
            pips = ord.list;
            aiPinned = true;
          }
        }
      } catch (e) {
      }
      if (pips.length > 1 && !aiPinned) {
        let hash = 0;
        let hashStr = activeProfile ? activeProfile.id : "";
        for (let i = 0; i < hashStr.length; i++) {
          hash = hashStr.charCodeAt(i) + ((hash << 5) - hash);
        }
        startIndex = Math.abs(hash) % pips.length;
      }
      let connected = false;
      let tryPips = filterQuarantinedRelays(pips);
      try {
        if (aiEgress && tryPips.length > 1) tryPips = filterAiQuarantinedTokens(tryPips);
      } catch (e) {
      }
      for (let attempt = 0; attempt < Math.min(tryPips.length, 3); attempt++) {
        let currentIndex = (startIndex + attempt) % tryPips.length;
        let currentProxy = tryPips[currentIndex];
        const rkFail = relayKeyOf(currentProxy);
        try {
          const [altIP0, altPortStr0] = currentProxy.split(":");
          const altPortClean = altPortStr0 ? altPortStr0.split("#")[0].trim() : altPortStr0;
          const altIP = rkFail && rkFail.host ? rkFail.host : altIP0;
          remoteSocket = connect2({
            hostname: altIP,
            port: altPortClean ? Number(altPortClean) : targetPort
          });
          await withDeadline(remoteSocket.opened, TCP_OPEN_TIMEOUT_MS, () => closeTcpSocketQuietly(remoteSocket), "relay-open");
          connected = true;
          relayConfirmed = false;
          activeRelay = rkFail ? { host: rkFail.host, port: rkFail.port, ai: aiEgress } : null;
          break;
        } catch (e) {
          if (rkFail) {
            try {
              if (aiEgress) recordAiFailure(rkFail.host, rkFail.port);
              else recordRelayFailure(rkFail.host, rkFail.port);
            } catch (ee) {
            }
          }
        }
      }
      if (!connected) {
        webSocket.close();
        return isModeAlpha;
      }
    }
    dataWriter = remoteSocket.writable.getWriter();
    if (offset < bufferData.byteLength) {
      let chunk = bufferData.slice(offset);
      try {
        await writeSocketWithTimeout(remoteSocket, dataWriter, chunk, TCP_WRITE_TIMEOUT_MS);
      } catch (e) {
        closeTcpSocketQuietly(remoteSocket);
        releaseWriterQuietly(dataWriter);
        dataWriter = null;
        try {
          webSocket.close();
        } catch (_) {
        }
        return isModeAlpha;
      }
      connBytesUp += chunk.byteLength || 0;
    }
    try {
      remoteSocket.readable.pipeTo(
        new WritableStream({
          write(chunk) {
            try {
              connBytesDown += chunk?.byteLength || 0;
              const n = chunk && chunk.byteLength || 0;
              if (n > 0 && activeRelay && !relayConfirmed) {
                relayConfirmed = true;
                try {
                  recordRelaySuccess(activeRelay.host, activeRelay.port, true);
                } catch (e) {
                }
                try {
                  if (activeRelay.ai) recordAiSuccess(activeRelay.host, activeRelay.port);
                } catch (e) {
                }
              }
            } catch (e) {
            }
            try {
              webSocket.send(chunk);
            } catch (e) {
            }
          },
          close() {
          },
          abort() {
          }
        })
      ).catch(() => {
      }).finally(() => {
        closeTcpSocketQuietly(remoteSocket);
        try {
          webSocket.close();
        } catch (e) {
        }
      });
    } catch (e) {
    }
    return isModeAlpha;
  }
}

// src/telegram/i18n.js
var botI18n = {
  en: {
    access_denied: "Access Denied!",
    main_menu_title: "Project Nahan - Management Bot",
    panel_local_lbl: "🏠 Local Panel",
    panel_remote_lbl: "🌐 Remote Panel",
    sub_management: "Subscriber Management",
    statistics: "Statistics",
    dashboard: "Dashboard",
    panel_info: "Panel Info",
    restart_isolate: "Restart Isolate",
    isolate_restarted: "Isolate session memory refreshed!",
    btn_pause: "Pause Panel",
    btn_resume: "Resume Panel",
    status_paused: "Paused",
    status_running: "Running",
    panic_button: "Panic (Rotate Path)",
    subs_list: "Subscribers List",
    sub_add: "Add Subscriber",
    sub_name: "Name",
    sub_uuid: "UUID",
    sub_usage: "Usage",
    sub_expiry: "Expiry",
    sub_status: "Status",
    status_active: "Active",
    status_disabled: "Disabled",
    status_expired: "Expired",
    btn_toggle: "Toggle Status",
    btn_del: "Delete",
    btn_confirm: "Confirm",
    btn_cancel: "Cancel",
    btn_edit_name: "Edit Name",
    btn_edit_limits: "Edit Limits",
    reset_traffic: "Reset Traffic",
    extend_expiry: "Extend (+30d)",
    notes: "Notes",
    device_limit: "Device Limit",
    msg_confirm_del: "Are you sure you want to delete this subscriber?",
    msg_confirm_panic: "🚨 WARNING: This will immediately randomize your Secret API Path and revoke all active links and panel sessions. Are you absolutely sure?",
    msg_panic: "🚨 PANIC EXECUTED! Panel path rotated.",
    msg_enter_name: "Please enter the subscriber's name:",
    msg_enter_limits: "Enter traffic limit in GB (or 0 for unlimited):",
    msg_enter_expiry: "Enter expiry days from now (or 0 for never):",
    msg_saved: "Saved successfully!",
    msg_deleted: "Deleted successfully!",
    msg_invalid: "Invalid input. Please try again.",
    msg_traffic_reset: "Traffic usage has been reset!",
    msg_expiry_extended: "Expiry extended by {days} days!",
    config_limit_updated: "Device limit updated!",
    count_active: "Active",
    count_paused: "Paused",
    count_disabled: "Auto-Disabled",
    dash_total: "Total Users",
    dash_active: "Active",
    dash_paused: "Paused",
    dash_expired: "Expired",
    dash_auto_disabled: "Auto-Disabled",
    btn_main_menu: "Main Menu",
    btn_back: "Back",
    btn_back_to_list: "Back to List",
    total_traffic: "Total Traffic",
    daily_traffic: "Daily Traffic",
    lbl_status: "Status",
    lbl_subscription: "Subscription Link",
    lbl_user_not_found: "⚠️ User not found",
    lbl_none: "None",
    lbl_page: "Page",
    select_panel: "🔌 Which panel would you like to manage?",
    current_panel: "Current Panel",
    switch_panel: "🔄 Switch Panel",
    panel_local: "🏠 This Panel",
    panel_remote: "🌐",
    msg_panel_selected: "Panel selected! ✅",
    msg_panel_error: "❌ Failed to connect to selected panel.",
    msg_panel_unreachable: "⚠️ Panel unreachable. Please check configuration.",
    btn_sub_link: "Subscription Link",
    sub_link_sent: "Subscription link sent!",
    btn_update_usage: "Update Usage",
    tg_settings: "Settings",
    tg_advanced: "Advanced",
    tg_logs: "Logs",
    tg_sys_settings: "System Settings",
    tg_adv_settings: "Advanced Settings",
    tg_logs_view: "View Logs",
    tg_logs_clear: "Clear Logs",
    tg_proto: "Protocol",
    tg_ports: "Ports",
    tg_uuid: "Device ID",
    tg_path: "API Path",
    tg_pass: "Master Key",
    tg_dns: "DNS",
    tg_relay: "Relay IP",
    tg_maintenance: "Camouflage Site",
    tg_tfo: "TCP Fast Open",
    tg_ech: "ECH",
    tg_silent: "Silent Alerts",
    tg_pause: "Pause Key",
    tg_auto_update: "Auto-Update",
    tg_direct: "Direct Config",
    tg_nat64: "NAT64",
    tg_clean_ips: "Clean IP",
    tg_nodes: "Nodes",
    tg_strategy: "Name Strategy",
    tg_prefix: "Prefix",
    tg_fake_entries: "Subscription Entries",
    tg_cf_settings: "Cloudflare Settings",
    tg_tg_settings: "Telegram Settings",
    tg_backup: "Backup",
    tg_restore: "Restore",
    tg_current_val: "Current Value",
    tg_new_val: "Send the new value:",
    tg_saved: "Saved!",
    tg_cancelled: "Cancelled",
    tg_log_entry: "",
    tg_log_empty: "No logs recorded",
    tg_u_custom_name: "Custom Name",
    tg_u_clean_ips: "Clean IPs",
    tg_u_proxy_ips: "Proxy IPs",
    tg_u_nodes: "Nodes",
    tg_u_nat64: "NAT64",
    tg_u_mode: "Protocol",
    tg_u_ports: "Ports",
    tg_u_conn_limit: "Connection Limit",
    tg_u_panel_url: "Panel URL",
    tg_u_max_cfg: "Max Configs",
    tg_u_all: "All Settings",
    tg_network: "Network",
    tg_uptime: "Uptime",
    tg_conns: "Active Conns",
    tg_version: "Version",
    tg_cf_usage: "Cloudflare Usage",
    dash: "Dashboard",
    msg_added: "Subscriber added successfully!"
  },
  fa: {
    access_denied: "دسترسی غیرمجاز!",
    main_menu_title: "پروژه نهان - ربات مدیریت",
    panel_local_lbl: "🏠 پنل محلی",
    panel_remote_lbl: "🌐 پنل ریموت",
    sub_management: "مدیریت مشترکین",
    statistics: "آمار و ارقام",
    dashboard: "داشبورد",
    panel_info: "اطلاعات پنل",
    restart_isolate: "راه‌اندازی مجدد حافظه",
    isolate_restarted: "حافظه موقت ایزولیت بازنشانی شد!",
    btn_pause: "توقف پنل",
    btn_resume: "فعال‌سازی پنل",
    status_paused: "متوقف",
    status_running: "فعال",
    panic_button: "کلید اضطراری (تغییر مسیر)",
    subs_list: "لیست مشترکین",
    sub_add: "افزودن مشترک",
    sub_name: "نام",
    sub_uuid: "شناسه",
    sub_usage: "مصرف",
    sub_expiry: "انقضا",
    sub_status: "وضعیت",
    status_active: "فعال",
    status_disabled: "غیرفعال",
    status_expired: "منقضی",
    btn_toggle: "تغییر وضعیت",
    btn_del: "حذف",
    btn_confirm: "تایید",
    btn_cancel: "لغو",
    btn_edit_name: "ویرایش نام",
    btn_edit_limits: "ویرایش محدودیت‌ها",
    reset_traffic: "صفر کردن ترافیک",
    extend_expiry: "تمدید (+۳۰ روز)",
    notes: "یادداشت‌ها",
    device_limit: "محدودیت دستگاه",
    msg_confirm_del: "آیا از حذف این مشترک مطمئن هستید؟",
    msg_confirm_panic: "🚨 هشدار: این کار بلافاصله مسیر مخفی شما را تصادفی کرده و تمام لینک‌ها و جلسات فعال را باطل می‌کند. مطمئنید؟",
    msg_panic: "🚨 کلید اضطراری اجرا شد! مسیر پنل تغییر یافت.",
    msg_enter_name: "لطفاً نام مشترک را وارد کنید:",
    msg_enter_limits: "محدودیت ترافیک را به گیگابایت وارد کنید (۰ برای نامحدود):",
    msg_enter_expiry: "تعداد روز اعتبار را وارد کنید (۰ برای نامحدود):",
    msg_saved: "با موفقیت ذخیره شد!",
    msg_deleted: "با موفقیت حذف شد!",
    msg_invalid: "ورودی نامعتبر است. لطفاً دوباره تلاش کنید.",
    msg_traffic_reset: "مصرف ترافیک صفر شد!",
    msg_expiry_extended: "تاریخ انقضا {days} روز تمدید شد!",
    config_limit_updated: "محدودیت کانفیگ به‌روز شد!",
    count_active: "فعال",
    count_paused: "متوقف",
    count_disabled: "غیرفعال خودکار",
    dash_total: "کل کاربران",
    dash_active: "فعال",
    dash_paused: "متوقف",
    dash_expired: "منقضی",
    dash_auto_disabled: "غیرفعال خودکار",
    btn_main_menu: "منوی اصلی",
    btn_back: "بازگشت",
    btn_back_to_list: "بازگشت به لیست",
    total_traffic: "ترافیک کل",
    daily_traffic: "ترافیک روزانه",
    lbl_status: "وضعیت",
    lbl_subscription: "لینک اشتراک",
    lbl_user_not_found: "⚠️ کاربر یافت نشد",
    lbl_none: "ندارد",
    lbl_page: "صفحه",
    select_panel: "🔌 کدام پنل را می‌خواهید مدیریت کنید؟",
    current_panel: "پنل فعلی",
    switch_panel: "🔄 تغییر پنل",
    panel_local: "🏠 این پنل",
    panel_remote: "🌐",
    msg_panel_selected: "پنل انتخاب شد! ✅",
    msg_panel_error: "❌ اتصال به پنل انتخابی ناموفق بود.",
    msg_panel_unreachable: "⚠️ پنل در دسترس نیست. لطفاً پیکربندی را بررسی کنید.",
    btn_sub_link: "لینک اشتراک",
    sub_link_sent: "لینک اشتراک ارسال شد!",
    btn_update_usage: "بروزرسانی مصرف",
    tg_settings: "تنظیمات",
    tg_advanced: "پیشرفته",
    tg_logs: "گزارش‌ها",
    tg_sys_settings: "تنظیمات سیستم",
    tg_adv_settings: "تنظیمات پیشرفته",
    tg_logs_view: "مشاهده گزارش‌ها",
    tg_logs_clear: "پاک کردن گزارش‌ها",
    tg_proto: "پروتکل",
    tg_ports: "پورت‌ها",
    tg_uuid: "شناسه دستگاه",
    tg_path: "مسیر API",
    tg_pass: "کلید اصلی",
    tg_dns: "DNS",
    tg_relay: "آی‌پی رله",
    tg_maintenance: "سایت استتار",
    tg_tfo: "TCP Fast Open",
    tg_ech: "ECH",
    tg_silent: "هشدار خاموش",
    tg_pause: "کلید توقف",
    tg_auto_update: "بروزرسانی خودکار",
    tg_direct: "کانفیگ مستقیم",
    tg_nat64: "NAT64",
    tg_clean_ips: "آی‌پی تمیز",
    tg_nodes: "نودها",
    tg_strategy: "روش نام‌گذاری",
    tg_prefix: "پیشوند",
    tg_fake_entries: "ورودی‌های اشتراک",
    tg_cf_settings: "تنظیمات کلودفلر",
    tg_tg_settings: "تنظیمات تلگرام",
    tg_backup: "پشتیبان‌گیری",
    tg_restore: "بازیابی",
    tg_current_val: "مقدار فعلی",
    tg_new_val: "مقدار جدید را ارسال کنید:",
    tg_saved: "ذخیره شد!",
    tg_cancelled: "لغو شد",
    tg_log_entry: "",
    tg_log_empty: "گزارشی ثبت نشده",
    tg_u_custom_name: "نام سفارشی",
    tg_u_clean_ips: "آی‌پی تمیز",
    tg_u_proxy_ips: "آی‌پی پروکسی",
    tg_u_nodes: "نودها",
    tg_u_nat64: "NAT64",
    tg_u_mode: "پروتکل",
    tg_u_ports: "پورت‌ها",
    tg_u_conn_limit: "محدودیت اتصال",
    tg_u_panel_url: "آدرس پنل",
    tg_u_max_cfg: "حداکثر کانفیگ",
    tg_u_all: "همه تنظیمات",
    tg_network: "شبکه",
    tg_uptime: "زمان کارکرد",
    tg_conns: "اتصالات فعال",
    tg_version: "نسخه",
    tg_cf_usage: "مصرف کلودفلر",
    dash: "داشبورد",
    msg_added: "مشترک با موفقیت اضافه شد!"
  }
};

// src/telegram/bot.js
async function fetchCloudflareUsage(accountId, apiToken) {
  if (!accountId || !apiToken) return null;
  try {
    const d = /* @__PURE__ */ new Date();
    const currentDate = d.toISOString().split("T")[0] + "T00:00:00Z";
    const query = `query GetDailyUsage($accountId: String!, $start: ISO8601DateTime!) { viewer { accounts(filter: {accountTag: $accountId}) { workersInvocationsAdaptive(limit: 1, filter: { datetime_geq: $start }) { sum { requests } } } } }`;
    const variables = { accountId, start: currentDate };
    const res = await fetchT("https://api.cloudflare.com/client/v4/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiToken}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ query, variables })
    });
    const json = await res.json();
    const reqs = json?.data?.viewer?.accounts?.[0]?.workersInvocationsAdaptive?.[0]?.sum?.requests;
    return typeof reqs === "number" ? reqs : null;
  } catch (e) {
    return null;
  }
}
async function sendTelegramMessage(request, type, hostName) {
  if (!state.sysConfig.tgToken || !(state.sysConfig.tgAdminId || state.sysConfig.tgChatId)) return;
  const escMd = (s) => String(s).replace(/[_*()[`[]/g, "\\$&");
  let usageStr = "Unknown (0.00%)";
  if (state.sysConfig.cfAccountId && state.sysConfig.cfApiToken) {
    const reqs = await fetchCloudflareUsage(state.sysConfig.cfAccountId, state.sysConfig.cfApiToken);
    if (reqs !== null) {
      const limit = 1e5;
      const pct = (reqs / limit * 100).toFixed(2);
      usageStr = `${reqs}/${limit} ${pct}%`;
    }
  }
  const ip = request.headers.get("cf-connecting-ip") || "Unknown";
  const cf = request.cf || {};
  const country = cf.country || "Unknown";
  const city = cf.city || "Unknown";
  const asn = cf.asn || "Unknown";
  const asOrg = cf.asOrganization || "Unknown";
  const domain = request.headers.get("Host") || new URL(request.url).hostname;
  const path = new URL(request.url).pathname;
  const ua = request.headers.get("User-Agent") || "Unknown UA";
  const d = /* @__PURE__ */ new Date();
  const timeStr = d.toISOString();
  const text = `📌 Type: ${escMd(type)}
🌐 IP: ${escMd(ip)}
📍 Location: ${escMd(country)} ${escMd(city)}
🏢 ASN: AS${escMd(asn)} ${escMd(asOrg)}
🔗 Domain: ${escMd(domain)}
🔍 Path: ${escMd(path)}
🤖 UA: ${escMd(ua)}
📅 Time: ${escMd(timeStr)}
📊 Usage: ${usageStr}`;
  const h = hostName || domain;
  const langCode = state.sysConfig.tgBotLang || "fa";
  const locT = (key) => botI18n[langCode]?.[key] || botI18n["en"]?.[key] || key;
  const isPaused = state.sysConfig.isPaused || false;
  const panelUrl = `https://${h}/${encodeURI(state.sysConfig.apiRoute)}/dash`;
  const inline_keyboard = [
    [
      { text: `📊 ${locT("dashboard")}`, callback_data: "sys_dashboard" },
      { text: `📈 ${locT("statistics")}`, callback_data: "sys_stats" }
    ],
    [
      { text: `🌐 ${langCode === "fa" ? "English 🇺🇸" : "فارسی 🇮🇷"}`, callback_data: "sys_lang" },
      { text: isPaused ? `▶️ ${locT("btn_resume")}` : `⏸️ ${locT("btn_pause")}`, callback_data: "sys_toggle_status" }
    ],
    [{ text: `🔑 ${locT("dash")}`, web_app: { url: panelUrl } }]
  ];
  const tgUrl = `https://api.telegram.org/bot${state.sysConfig.tgToken}/sendMessage`;
  const notifyChatId = state.sysConfig.tgAdminId || state.sysConfig.tgChatId;
  try {
    await fetchT(tgUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: notifyChatId, text, parse_mode: "Markdown", reply_markup: { inline_keyboard } })
    });
  } catch (e) {
  }
}
async function handleTelegramWebhook(request, env, hostName, ctx) {
  try {
    const update = await request.json();
    const tgApi = `https://api.telegram.org/bot${state.sysConfig.tgToken}`;
    const langCode = state.sysConfig.tgBotLang || "fa";
    const t = (key) => botI18n[langCode]?.[key] || botI18n["en"]?.[key] || key;
    const callerId = update.callback_query?.from?.id?.toString() || update.message?.from?.id?.toString();
    const adminId = state.sysConfig.tgAdminId || state.sysConfig.tgChatId;
    const isAuthorized2 = adminId && callerId === adminId.toString();
    let tgState = {};
    try {
      const rawState = await d1Get(env, "tg_bot_state");
      if (rawState) tgState = JSON.parse(rawState);
    } catch (e) {
    }
    const sendOrEdit = async (chatId, text, kb = null, messageId = null) => {
      const body = { chat_id: chatId, text, parse_mode: "HTML" };
      if (kb) body.reply_markup = kb;
      const endpoint = messageId ? `${tgApi}/editMessageText` : `${tgApi}/sendMessage`;
      if (messageId) body.message_id = messageId;
      return await fetchT(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
    };
    const getMainMenu = () => {
      const text = `⚙️ <b>${t("main_menu_title")}</b>

📌 <b>Node:</b> <code>${state.sysConfig.name || hostName}</code>
🔋 <b>Status:</b> ${state.sysConfig.isPaused ? "⏸️ " + t("status_paused") : "▶️ " + t("status_running")}`;
      const kb = {
        inline_keyboard: [
          [
            { text: `👥 ${t("sub_management")}`, callback_data: "subs_list:0" },
            { text: `➕ ${t("sub_add")}`, callback_data: "sub_add_init" }
          ],
          [
            { text: `📊 ${t("dashboard")}`, callback_data: "sys_dashboard" },
            { text: `📈 ${t("statistics")}`, callback_data: "sys_stats" }
          ],
          [
            { text: `🌐 ${langCode === "fa" ? "English 🇺🇸" : "فارسی 🇮🇷"}`, callback_data: "sys_lang" },
            { text: state.sysConfig.isPaused ? `▶️ ${t("btn_resume")}` : `⏸️ ${t("btn_pause")}`, callback_data: "sys_toggle_status" }
          ],
          [{ text: `🚨 ${t("panic_button")}`, callback_data: "sys_panic_init" }]
        ]
      };
      return { text, kb };
    };
    const getSubDetail = (uuid, userList = null) => {
      const users = userList || state.sysConfig.users || [];
      const u = users.find((usr) => usr.id === uuid);
      if (!u) return { text: t("lbl_user_not_found"), kb: { inline_keyboard: [[{ text: t("btn_back_to_list"), callback_data: "subs_list:0" }]] } };
      const idClean = u.id.replace(/-/g, "").toLowerCase();
      const sysU = state.sysUsageCache?.users?.[idClean] || { reqs: 0 };
      const usedBytes = usageTotalBytes(sysU);
      const limitBytes = limitReqToBytes(u.limitTotalReq);
      const totalGb = (usedBytes / 1073741824).toFixed(2);
      const limitGb = u.limitTotalReq ? (limitBytes / 1073741824).toFixed(2) : "Unlimited";
      const isExpired = u.expiryMs && Date.now() > u.expiryMs;
      let statusStr = "🟢 " + t("status_active");
      if (u.isPaused) statusStr = "🔴 " + t("status_disabled");
      else if (isExpired) statusStr = "⏰ " + t("status_expired");
      const subUrl = `https://${hostName}/${state.sysConfig.apiRoute}?sub=${encodeURIComponent(u.name)}`;
      const text = `👤 <b>${u.name}</b>

🆔 <code>${u.id}</code>
📊 <b>${t("sub_usage")}:</b> ${totalGb} / ${limitGb} GB
📅 <b>${t("sub_expiry")}:</b> ${u.expiryMs ? new Date(u.expiryMs).toLocaleDateString() : t("lbl_none")}
🔋 <b>${t("sub_status")}:</b> ${statusStr}
🔗 <b>${t("lbl_subscription")}:</b>
<code>${subUrl}</code>`;
      const kb = {
        inline_keyboard: [
          [
            { text: u.isPaused ? `▶️ ${t("btn_resume")}` : `⏸️ ${t("btn_pause")}`, callback_data: `sub_toggle:${u.id}` },
            { text: `🗑️ ${t("btn_del")}`, callback_data: `sub_del_init:${u.id}` }
          ],
          [
            { text: `🔄 ${t("reset_traffic")}`, callback_data: `sub_reset_traffic:${u.id}` },
            { text: `📅 ${t("extend_expiry")}`, callback_data: `sub_extend_init:${u.id}` }
          ],
          [{ text: t("btn_back_to_list"), callback_data: "subs_list:0" }]
        ]
      };
      return { text, kb };
    };
    if (update.callback_query) {
      const cb = update.callback_query;
      const chatId = cb.message?.chat?.id;
      const messageId = cb.message?.message_id;
      const data = cb.data;
      if (chatId) {
        if (!isAuthorized2) {
          await fetchT(`${tgApi}/answerCallbackQuery`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ callback_query_id: cb.id, text: t("access_denied"), show_alert: true })
          });
          return new Response("OK", { status: 200 });
        }
        tgState[chatId] = null;
        ctx?.waitUntil(d1Put(env, "tg_bot_state", JSON.stringify(tgState)).catch(() => {
        }));
        if (data === "main_menu") {
          const menu = getMainMenu();
          await sendOrEdit(chatId, menu.text, menu.kb, messageId);
        } else if (data === "sys_lang") {
          state.sysConfig.tgBotLang = langCode === "fa" ? "en" : "fa";
          await cachedD1Put(env, "sys_config", JSON.stringify(state.sysConfig));
          const menu = getMainMenu();
          await sendOrEdit(chatId, menu.text, menu.kb, messageId);
        } else if (data === "sys_toggle_status") {
          state.sysConfig.isPaused = !state.sysConfig.isPaused;
          await cachedD1Put(env, "sys_config", JSON.stringify(state.sysConfig));
          const menu = getMainMenu();
          await sendOrEdit(chatId, menu.text, menu.kb, messageId);
        } else if (data.startsWith("subs_list:")) {
          const page = parseInt(data.replace("subs_list:", "")) || 0;
          const users = state.sysConfig.users || [];
          const pageSize = 5;
          const totalPages = Math.ceil(users.length / pageSize) || 1;
          const curUsers = users.slice(page * pageSize, (page + 1) * pageSize);
          const rows = curUsers.map((u) => [
            { text: `${u.isPaused ? "🔴" : "🟢"} ${u.name}`, callback_data: `sub_detail:${u.id}` }
          ]);
          const nav = [];
          if (page > 0) nav.push({ text: "◀️ Prev", callback_data: `subs_list:${page - 1}` });
          nav.push({ text: `${page + 1}/${totalPages}`, callback_data: "noop" });
          if (page + 1 < totalPages) nav.push({ text: "Next ▶️", callback_data: `subs_list:${page + 1}` });
          rows.push(nav);
          rows.push([{ text: `➕ ${t("sub_add")}`, callback_data: "sub_add_init" }, { text: t("btn_main_menu"), callback_data: "main_menu" }]);
          await sendOrEdit(chatId, `👥 <b>${t("subs_list")}</b> (${users.length})`, { inline_keyboard: rows }, messageId);
        } else if (data.startsWith("sub_detail:")) {
          const uuid = data.replace("sub_detail:", "");
          const detail = getSubDetail(uuid);
          await sendOrEdit(chatId, detail.text, detail.kb, messageId);
        } else if (data.startsWith("sub_toggle:")) {
          const uuid = data.replace("sub_toggle:", "");
          const u = (state.sysConfig.users || []).find((usr) => usr.id === uuid);
          if (u) {
            u.isPaused = !u.isPaused;
            if (!u.isPaused) {
              u.disabledReason = null;
              u.disabledAt = null;
            }
            await cachedD1Put(env, "sys_config", JSON.stringify(state.sysConfig));
          }
          const detail = getSubDetail(uuid);
          await sendOrEdit(chatId, detail.text, detail.kb, messageId);
        } else if (data.startsWith("sub_reset_traffic:")) {
          const uuid = data.replace("sub_reset_traffic:", "");
          const uId = uuid.replace(/-/g, "").toLowerCase();
          if (state.sysUsageCache.users?.[uId]) {
            state.sysUsageCache.users[uId].reqs = 0;
            state.sysUsageCache.users[uId].dReqs = 0;
            await cachedD1Put(env, "sys_usage", JSON.stringify(state.sysUsageCache));
          }
          const detail = getSubDetail(uuid);
          await sendOrEdit(chatId, `✅ ${t("msg_traffic_reset")}

${detail.text}`, detail.kb, messageId);
        } else if (data.startsWith("sub_del_init:")) {
          const uuid = data.replace("sub_del_init:", "");
          const u = (state.sysConfig.users || []).find((usr) => usr.id === uuid);
          const name = u ? u.name : "";
          const text = `${t("msg_confirm_del")}

👤 <b>${name}</b>`;
          const kb = {
            inline_keyboard: [
              [
                { text: `✅ ${t("btn_confirm")}`, callback_data: `sub_del_confirm:${uuid}` },
                { text: `❌ ${t("btn_cancel")}`, callback_data: `sub_detail:${uuid}` }
              ]
            ]
          };
          await sendOrEdit(chatId, text, kb, messageId);
        } else if (data.startsWith("sub_del_confirm:")) {
          const uuid = data.replace("sub_del_confirm:", "");
          state.sysConfig.users = (state.sysConfig.users || []).filter((usr) => usr.id !== uuid);
          await cachedD1Put(env, "sys_config", JSON.stringify(state.sysConfig));
          await sendOrEdit(chatId, `✅ ${t("msg_deleted")}`, {
            inline_keyboard: [[{ text: t("btn_back_to_list"), callback_data: "subs_list:0" }]]
          }, messageId);
        } else if (data === "sub_add_init") {
          tgState[chatId] = { step: "sub_add_name" };
          ctx?.waitUntil(d1Put(env, "tg_bot_state", JSON.stringify(tgState)).catch(() => {
          }));
          await sendOrEdit(chatId, `➕ ${t("msg_enter_name")}`, {
            inline_keyboard: [[{ text: `❌ ${t("btn_cancel")}`, callback_data: "subs_list:0" }]]
          }, messageId);
        } else if (data === "sys_panic_init") {
          await sendOrEdit(chatId, `${t("msg_confirm_panic")}`, {
            inline_keyboard: [
              [
                { text: `🚨 YES PANIC 🚨`, callback_data: "sys_panic_confirm" },
                { text: `❌ Cancel`, callback_data: "main_menu" }
              ]
            ]
          }, messageId);
        } else if (data === "sys_panic_confirm") {
          state.sysConfig.apiRoute = Array.from(crypto.getRandomValues(new Uint8Array(8))).map((b) => b.toString(16).padStart(2, "0")).join("");
          state.sysConfig.isPaused = true;
          await cachedD1Put(env, "sys_config", JSON.stringify(state.sysConfig));
          await sendOrEdit(chatId, `${t("msg_panic")}

🔑 New Secret Path: <code>${state.sysConfig.apiRoute}</code>`, {
            inline_keyboard: [[{ text: t("btn_main_menu"), callback_data: "main_menu" }]]
          }, messageId);
        } else if (data === "sys_dashboard" || data === "sys_stats") {
          const users = state.sysConfig.users || [];
          const activeCount = users.filter((u) => !u.isPaused && (!u.expiryMs || Date.now() <= u.expiryMs)).length;
          const pausedCount = users.filter((u) => u.isPaused).length;
          const text = `📊 <b>${t("dashboard")}</b>

👥 <b>Total Users:</b> ${users.length}
🟢 <b>Active:</b> ${activeCount}
⏸️ <b>Paused:</b> ${pausedCount}
🔌 <b>Conns:</b> ${state.activeConnections}
📦 <b>Version:</b> ${state.sysConfig.version || "3.0.4"}`;
          await sendOrEdit(chatId, text, { inline_keyboard: [[{ text: t("btn_main_menu"), callback_data: "main_menu" }]] }, messageId);
        }
      }
    } else if (update.message) {
      const msg = update.message;
      const chatId = msg.chat?.id;
      const text = (msg.text || "").trim();
      if (chatId && isAuthorized2) {
        const stateObj = tgState[chatId];
        if (stateObj && stateObj.step === "sub_add_name") {
          const newUuid = crypto.randomUUID();
          if (!state.sysConfig.users) state.sysConfig.users = [];
          state.sysConfig.users.push({
            id: newUuid,
            name: text,
            limitTotalReq: null,
            limitDailyReq: null,
            expiryMs: null,
            createdAt: Date.now()
          });
          await cachedD1Put(env, "sys_config", JSON.stringify(state.sysConfig));
          tgState[chatId] = null;
          ctx?.waitUntil(d1Put(env, "tg_bot_state", JSON.stringify(tgState)).catch(() => {
          }));
          const detail = getSubDetail(newUuid);
          await sendOrEdit(chatId, `✅ ${t("msg_added")}

${detail.text}`, detail.kb);
          return new Response("OK", { status: 200 });
        }
        if (text === "/start" || text === "/menu") {
          const menu2 = getMainMenu();
          await sendOrEdit(chatId, menu2.text, menu2.kb);
          return new Response("OK", { status: 200 });
        }
        const menu = getMainMenu();
        await sendOrEdit(chatId, menu.text, menu.kb);
      } else if (chatId) {
        const lookupId = text.replace(/^https?:\/\//, "").replace(/\/.*$/, "").trim();
        const matchedUser = (state.sysConfig.users || []).find(
          (u) => u.id === lookupId || u.name.toLowerCase() === lookupId.toLowerCase()
        );
        if (matchedUser) {
          const detail = getSubDetail(matchedUser.id);
          await sendOrEdit(chatId, detail.text, detail.kb);
        } else {
          await sendOrEdit(chatId, langCode === "fa" ? "کاربری با این شناسه یافت نشد." : "No user found with this ID.");
        }
      }
    }
    return new Response("OK", { status: 200 });
  } catch (e) {
    return new Response("OK", { status: 200 });
  }
}

// src/api.js
var LOGIN_ATTEMPTS = /* @__PURE__ */ new Map();
var LOGIN_FAIL_LIMIT = 15;
var LOGIN_WINDOW_MS = 15 * 60 * 1e3;
function authBlocked(ip) {
  try {
    const r = LOGIN_ATTEMPTS.get(ip);
    if (!r) return false;
    if (Date.now() - r.first > LOGIN_WINDOW_MS) {
      LOGIN_ATTEMPTS.delete(ip);
      return false;
    }
    return r.n >= LOGIN_FAIL_LIMIT;
  } catch (e) {
    return false;
  }
}
function authFail(ip) {
  try {
    const now = Date.now();
    let r = LOGIN_ATTEMPTS.get(ip);
    if (!r || now - r.first > LOGIN_WINDOW_MS) r = { n: 0, first: now };
    r.n++;
    LOGIN_ATTEMPTS.set(ip, r);
    if (LOGIN_ATTEMPTS.size > 1e4) LOGIN_ATTEMPTS.clear();
  } catch (e) {
  }
}
function authClear(ip) {
  try {
    LOGIN_ATTEMPTS.delete(ip);
  } catch (e) {
  }
}
function isPanelApiKey(key) {
  if (!key || !state.sysConfig.panelApiKeys || !Array.isArray(state.sysConfig.panelApiKeys)) return false;
  return state.sysConfig.panelApiKeys.some((k) => k.key === key);
}
function extractAuthKey(request, data) {
  const authHeader = request.headers.get("Authorization") || "";
  const authKey = authHeader.replace("Bearer ", "") || "";
  let bodyKey = "";
  if (data && typeof data === "object") bodyKey = data.key || "";
  return authKey || bodyKey;
}
function isAuthorized(request, data) {
  try {
    const ip = request?.headers?.get("cf-connecting-ip") || "Unknown";
    if (authBlocked(ip)) return false;
    const key = extractAuthKey(request, data);
    const ok = key === state.sysConfig.masterKey || isPanelApiKey(key);
    if (!ok) authFail(ip);
    return ok;
  } catch (e) {
    return false;
  }
}
async function handleAuth(request, hostName, ctx, env) {
  try {
    const data = await request.json();
    const ip = request.headers.get("cf-connecting-ip") || "Unknown";
    if (authBlocked(ip)) {
      return new Response(JSON.stringify({ success: false, error: "Too many attempts" }), { status: 429 });
    }
    const loginKey = extractAuthKey(request, data);
    if (loginKey === state.sysConfig.masterKey || isPanelApiKey(loginKey)) {
      authClear(ip);
      ctx?.waitUntil(logActivity(env, "Auth Success", `Successful login from ${ip}`));
      let usageData = {};
      for (let [k, v] of state.uuidUsage.entries()) {
        usageData[k] = { ...v, connects: state.activeConns.get(k) || 0 };
      }
      return new Response(
        JSON.stringify({
          success: true,
          config: isPanelApiKey(loginKey) ? {
            ...state.sysConfig,
            masterKey: "[PROTECTED]",
            panelApiKeys: "[PROTECTED]",
            cfApiToken: "[PROTECTED]",
            cfAccountId: "[PROTECTED]",
            cfWorkerName: "[PROTECTED]",
            tgToken: "[PROTECTED]",
            tgChatId: "[PROTECTED]",
            tgAdminId: "[PROTECTED]",
            syncApiKey: "[PROTECTED]"
          } : state.sysConfig,
          deviceId: state.activeDeviceId,
          network: { ip, colo: request.cf?.colo || "Unknown" },
          usage: usageData,
          sysUsage: state.sysUsageCache?.users || {},
          version: CURRENT_VERSION,
          profiles: getAllProfiles().map((p) => ({
            name: p.name,
            id: p.id,
            sync: `https://${hostName}/${state.sysConfig.apiRoute}${p.name === "Default" ? "" : "?sub=" + encodeURIComponent(p.name)}`
          }))
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }
    ctx?.waitUntil(logActivity(env, "Auth Failed", `Failed login attempt from ${ip}`));
    authFail(ip);
    if (ctx) ctx.waitUntil(sendTelegramMessage(request, "Failed login attempt", hostName));
    return new Response(JSON.stringify({ success: false }), { status: 401 });
  } catch (e) {
    return new Response(JSON.stringify({ success: false }), { status: 400 });
  }
}
async function handleConfigSync(request, env, ctx) {
  try {
    const data = await request.json();
    const syncGateIp = request.headers.get("cf-connecting-ip") || "Unknown";
    if (authBlocked(syncGateIp)) {
      return new Response(JSON.stringify({ success: false, error: "Too many attempts" }), { status: 429 });
    }
    const isAuthSync = data.key === state.sysConfig.masterKey || data.oldKey && data.oldKey === state.sysConfig.masterKey || isPanelApiKey(data.key) || isPanelApiKey(data.oldKey);
    if (!isAuthSync) {
      authFail(syncGateIp);
      return new Response(JSON.stringify({ success: false, error: "Unauthorized" }), { status: 401 });
    }
    authClear(syncGateIp);
    if (data.config) {
      state.sysConfig = { ...state.sysConfig, ...data.config };
      await cachedD1Put(env, "sys_config", JSON.stringify(state.sysConfig));
      ctx?.waitUntil(logActivity(env, "Config Synced", "System configuration synced via API"));
    }
    return new Response(JSON.stringify({ success: true, config: state.sysConfig }), {
      headers: { "Content-Type": "application/json" }
    });
  } catch (e) {
    return new Response(JSON.stringify({ success: false, error: e.message }), { status: 500 });
  }
}
async function handleUsersApi(request, env, ctx) {
  try {
    const url = new URL(request.url);
    const method = request.method;
    const userId = url.searchParams.get("id");
    const action = url.searchParams.get("action");
    const gateIp = request.headers.get("cf-connecting-ip") || "Unknown";
    if (authBlocked(gateIp)) {
      return new Response(JSON.stringify({ success: false, error: "Too many attempts" }), { status: 429 });
    }
    const authKey = extractAuthKey(request, null);
    if (authKey !== state.sysConfig.masterKey && !isPanelApiKey(authKey)) {
      authFail(gateIp);
      return new Response(JSON.stringify({ success: false, error: "Unauthorized" }), { status: 401 });
    }
    authClear(gateIp);
    if (method === "GET" && !userId) {
      const enriched = (state.sysConfig.users || []).map((u) => {
        const idClean = u.id.replace(/-/g, "").toLowerCase();
        const sysU = state.sysUsageCache?.users?.[idClean] || { reqs: 0, dReqs: 0 };
        return {
          ...u,
          usage: {
            total: usageTotalBytes(sysU),
            limit: limitReqToBytes(u.limitTotalReq),
            daily: sysU.dReqs || 0
          }
        };
      });
      return new Response(JSON.stringify({ success: true, users: enriched }), {
        headers: { "Content-Type": "application/json" }
      });
    }
    if (method === "POST" && !userId) {
      const body = await request.json();
      const newId = crypto.randomUUID();
      const newUser = {
        id: newId,
        name: body.name || "Subscriber",
        limitTotalReq: body.trafficLimit ? Math.floor(parseFloat(body.trafficLimit) * 6e3) : null,
        expiryMs: body.expiryDays ? Date.now() + parseInt(body.expiryDays) * 864e5 : null,
        notes: body.notes || "",
        createdAt: Date.now()
      };
      if (!state.sysConfig.users) state.sysConfig.users = [];
      state.sysConfig.users.push(newUser);
      await cachedD1Put(env, "sys_config", JSON.stringify(state.sysConfig));
      return new Response(JSON.stringify({ success: true, user: newUser }), { status: 201 });
    }
    if (method === "DELETE" && userId) {
      const idx = (state.sysConfig.users || []).findIndex((u) => u.id === userId);
      if (idx === -1) return new Response(JSON.stringify({ success: false, error: "Not found" }), { status: 404 });
      const deleted = state.sysConfig.users.splice(idx, 1)[0];
      await cachedD1Put(env, "sys_config", JSON.stringify(state.sysConfig));
      return new Response(JSON.stringify({ success: true, deleted: deleted.id }));
    }
    if (method === "POST" && userId && action === "toggle") {
      const u = (state.sysConfig.users || []).find((usr) => usr.id === userId);
      if (!u) return new Response(JSON.stringify({ success: false, error: "Not found" }), { status: 404 });
      u.isPaused = !u.isPaused;
      await cachedD1Put(env, "sys_config", JSON.stringify(state.sysConfig));
      return new Response(JSON.stringify({ success: true, user: u }));
    }
    if (method === "POST" && userId && action === "reset") {
      const uIdClean = userId.replace(/-/g, "").toLowerCase();
      if (state.sysUsageCache.users?.[uIdClean]) {
        state.sysUsageCache.users[uIdClean].reqs = 0;
        state.sysUsageCache.users[uIdClean].dReqs = 0;
        await cachedD1Put(env, "sys_usage", JSON.stringify(state.sysUsageCache));
      }
      return new Response(JSON.stringify({ success: true, message: "Traffic reset" }));
    }
    return new Response(JSON.stringify({ success: false, error: "Invalid action" }), { status: 400 });
  } catch (e) {
    return new Response(JSON.stringify({ success: false, error: e.message }), { status: 500 });
  }
}
async function handleStatsApi(request, env) {
  try {
    const users = state.sysConfig.users || [];
    const activeUsers = users.filter((u) => !u.isPaused).length;
    const upSeconds = Math.floor((Date.now() - state.isolateStartTime) / 1e3);
    return new Response(
      JSON.stringify({
        success: true,
        stats: {
          users: { total: users.length, active: activeUsers },
          system: { uptimeSeconds: upSeconds, activeConnections: state.activeConnections, version: CURRENT_VERSION },
          relays: await relayHealthSnapshotAsync(env)
        }
      }),
      { headers: { "Content-Type": "application/json" } }
    );
  } catch (e) {
    return new Response(JSON.stringify({ success: false, error: e.message }), { status: 500 });
  }
}
function cmpVersions(a, b) {
  const strip = (v) => String(v).replace(/^v/, "").trim();
  const pa = strip(a).split(".").map(Number);
  const pb = strip(b).split(".").map(Number);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const na = pa[i] || 0, nb = pb[i] || 0;
    if (na > nb) return 1;
    if (nb > na) return -1;
  }
  return 0;
}
async function handleUpdateApi(request, env, ctx) {
  try {
    return new Response(JSON.stringify({ success: true, currentVersion: CURRENT_VERSION, remoteVersion: CURRENT_VERSION, hasUpdate: false }), { headers: { "Content-Type": "application/json" } });
    const data = await request.json();
    const repo = (state.sysConfig.githubRepo || "itsyebekhe/nahan").replace(/https?:\/\/github\.com\//, "").trim();
    if (data.action === "check") {
      const res = await fetchT(`https://raw.githubusercontent.com/${repo}/main/version`);
      const remoteVer = res.ok ? (await res.text()).trim() : null;
      return new Response(JSON.stringify({
        success: true,
        currentVersion: CURRENT_VERSION,
        remoteVersion: remoteVer,
        hasUpdate: remoteVer ? cmpVersions(CURRENT_VERSION, remoteVer) < 0 : false
      }), { headers: { "Content-Type": "application/json" } });
    }
    return new Response(JSON.stringify({ success: false, error: "Action not supported" }), { status: 400 });
  } catch (e) {
    return new Response(JSON.stringify({ success: false, error: e.message }), { status: 500 });
  }
}
async function handleApiKeys(request, env, ctx) {
  try {
    const method = request.method;
    if (method === "GET") {
      const keys = (state.sysConfig.panelApiKeys || []).map((k) => ({
        id: k.id,
        name: k.name,
        keyPreview: k.key.slice(0, 8) + "..." + k.key.slice(-4)
      }));
      return new Response(JSON.stringify({ success: true, keys }), { headers: { "Content-Type": "application/json" } });
    }
    if (method === "POST") {
      const body = await request.json();
      if (body.action === "create") {
        const newKey = generateApiKey(body.name);
        if (!state.sysConfig.panelApiKeys) state.sysConfig.panelApiKeys = [];
        state.sysConfig.panelApiKeys.push(newKey);
        await cachedD1Put(env, "sys_config", JSON.stringify(state.sysConfig));
        return new Response(JSON.stringify({ success: true, key: newKey }), { status: 201 });
      }
    }
    return new Response(JSON.stringify({ success: false, error: "Invalid request" }), { status: 400 });
  } catch (e) {
    return new Response(JSON.stringify({ success: false, error: e.message }), { status: 500 });
  }
}
async function handleSyncPanel(request, env, ctx) {
  try {
    const payload = await request.json();
    return new Response(JSON.stringify({ success: true, received: payload }), { status: 200 });
  } catch (e) {
    return new Response(JSON.stringify({ success: false }), { status: 400 });
  }
}

// src/subs/generators.js
var DEFAULT_SINGBOX_TEMPLATE = {
  log: { level: "info", timestamp: true },
  dns: {
    servers: [
      { tag: "google", type: "tls", server: "8.8.8.8", detour: "select" },
      { tag: "local", type: "udp", server: "223.5.5.5", detour: "direct" }
    ],
    final: "google",
    strategy: "prefer_ipv4",
    optimistic: true,
    reverse_mapping: true
  },
  inbounds: [{ type: "mixed", tag: "mixed-in", listen: "127.0.0.1", listen_port: 2080, set_system_proxy: false }],
  outbounds: ["__OUTBOUNDS__"],
  route: {
    rules: [
      { ip_is_private: true, outbound: "direct" },
      { protocol: "dns", action: "hijack-dns" },
      { action: "route", outbound: "select" }
    ],
    final: "select",
    auto_detect_interface: true,
    default_domain_resolver: "local"
  },
  experimental: {
    cache_file: { enabled: true, path: "cache.db", store_dns: true },
    clash_api: { external_controller: "127.0.0.1:9090", access_control_allow_origin: ["*"], access_control_allow_private_network: true }
  }
};
var DEFAULT_V_TEMPLATE = {
  log: { loglevel: "warning" },
  inbounds: [
    { tag: "socks-in", port: 10808, listen: "127.0.0.1", protocol: "socks", settings: { auth: "noauth", udp: true }, sniffing: { enabled: true, destOverride: ["http", "tls", "quic"] } },
    { tag: "http-in", port: 10809, listen: "127.0.0.1", protocol: "http", settings: { auth: "noauth" }, sniffing: { enabled: true, destOverride: ["http", "tls", "quic"] } }
  ],
  outbounds: ["__OUTBOUNDS__"],
  routing: {
    domainStrategy: "AsIs",
    rules: [
      { type: "field", outboundTag: "block", protocol: ["bittorrent"] },
      { type: "field", outboundTag: "direct", ip: ["geoip:private", "geoip:cn"], domain: ["geosite:cn"] }
    ],
    strategy: "rules"
  }
};
var clashTemplate = null;
var singboxTemplate = DEFAULT_SINGBOX_TEMPLATE;
var VTemplate = DEFAULT_V_TEMPLATE;
async function fetchTemplates() {
  const repo = state.sysConfig.githubRepo || "itsyebekhe/nahan";
  if (!clashTemplate) {
    try {
      const res = await fetchT(`https://raw.githubusercontent.com/${repo}/main/clash.yml`);
      if (res.ok) clashTemplate = await res.text();
    } catch (e) {
    }
  }
  try {
    const res = await fetchT(`https://raw.githubusercontent.com/${repo}/main/singbox.json`);
    if (res.ok) singboxTemplate = await res.json();
  } catch (e) {
  }
  try {
    const res = await fetchT(`https://raw.githubusercontent.com/${repo}/main/v.json`);
    if (res.ok) VTemplate = await res.json();
  } catch (e) {
  }
}
function getCustomRouting() {
  const cr = state.sysConfig.customRouting || "";
  const lines = cr.split("\n").map((l) => l.trim()).filter(Boolean);
  const domains = [];
  const ips = [];
  const geoips = [];
  const geosites = [];
  for (const l of lines) {
    const low = l.toLowerCase();
    if (low.startsWith("geoip:")) geoips.push(l.substring(6).trim().toUpperCase());
    else if (low.startsWith("geosite:")) geosites.push(l.substring(8).trim().toLowerCase());
    else if (l.match(/^[0-9\.\/:]+$/)) ips.push(l);
    else domains.push(l);
  }
  return { domains, ips, geoips, geosites };
}
async function buildUriProfile(hostName, targetSub = null, allowInsecure = false) {
  const lines = [];
  const fakeNames = getFakeConfigNames(targetSub);
  fakeNames.forEach((name) => {
    lines.push(`trojan://00000000-0000-0000-0000-000000000000@127.0.0.1:1080?security=none#${encodeURIComponent(name)}`);
  });
  const unified = await generateUnifiedProxies(hostName, targetSub, allowInsecure);
  const reqPath = encodeURI(`/${state.sysConfig.apiRoute}`);
  unified.forEach((p) => {
    let ext = `security=${p.tls ? "tls" : "none"}&sni=${p.servername}&fp=${state.sysConfig.agent}&type=ws&host=${p.servername}&path=${reqPath}`;
    if (state.sysConfig.enableOpt2 || p.profile?.userEch) ext += "&ech=" + encodeURIComponent("cloudflare-ech.com+https://dns.google/dns-query");
    ext += `&allowInsecure=${allowInsecure ? "1" : "0"}`;
    ext += buildSegFragmentParam(p.profile);
    ext += buildTlsMaskParam(p.profile);
    if (p.proto === "vless") {
      lines.push(`${getAlpha()}://${p.uuid}@${p.server}:${p.port}?encryption=none&${ext}#${p.tag}`);
    } else {
      const trExt = `security=${p.tls ? "tls" : "none"}&sni=${p.servername}&fp=${state.sysConfig.agent}&type=ws&host=${p.servername}&path=${encodeURIComponent(p.path)}&allowInsecure=${allowInsecure ? "1" : "0"}${state.sysConfig.enableOpt2 || p.profile?.userEch ? "&ech=" + encodeURIComponent("cloudflare-ech.com+https://dns.google/dns-query") : ""}${buildSegFragmentParam(p.profile)}${buildTlsMaskParam(p.profile)}`;
      lines.push(`${getBeta()}://${p.password}@${p.server}:${p.port}?${trExt}#${p.tag}`);
    }
  });
  const parsedUpstream = parseVlessUri(state.sysConfig.upstreamUri);
  if (parsedUpstream) lines.unshift(parsedUpstream.raw);
  return lines.join("\n");
}
async function buildYamlProfile(hostName, targetSub = null, allowInsecure = false) {
  const proxies = [];
  const proxyNames = [];
  const fakeNames = getFakeConfigNames(targetSub);
  fakeNames.forEach((name) => {
    proxies.push(
      `- name: "${name}"
  type: ${getBeta()}
  server: 127.0.0.1
  port: 80
  password: "${state.activeDeviceId}"
  udp: true
  tls: false`
    );
  });
  const unified = await generateUnifiedProxies(hostName, targetSub, allowInsecure);
  const countryGroups = /* @__PURE__ */ new Map();
  unified.forEach((p) => {
    proxyNames.push(`"${p.tag}"`);
    const cKey = p.geo.country || "Unknown";
    if (!countryGroups.has(cKey)) countryGroups.set(cKey, { flag: p.geo.flag || "🌐", proxies: [] });
    countryGroups.get(cKey).proxies.push(p.tag);
    if (p.proto === "vless") {
      proxies.push(
        `- name: "${p.tag.replace(/"/g, '""')}"
  type: ${getAlpha()}
  server: ${p.server}
  port: ${p.port}
  uuid: ${p.uuid}
  udp: true
  tls: ${p.tls}
  servername: ${p.servername}
  client-fingerprint: ${state.sysConfig.agent || "random"}
  network: ws
  ws-opts:
    path: "${p.path}"
    headers:
      Host: ${p.servername}
  skip-cert-verify: ${allowInsecure}
${state.sysConfig.enableOpt1 ? "  tfo: true" : ""}`
      );
    } else {
      proxies.push(
        `- name: "${p.tag.replace(/"/g, '""')}"
  type: ${getBeta()}
  server: ${p.server}
  port: ${p.port}
  password: "${p.password}"
  udp: true
  tls: ${p.tls}
  sni: ${p.servername}
  client-fingerprint: ${state.sysConfig.agent || "random"}
  network: ws
  ws-opts:
    path: "${p.path}"
    headers:
      Host: ${p.servername}
  skip-cert-verify: ${allowInsecure}
${state.sysConfig.enableOpt1 ? "  tfo: true" : ""}`
      );
    }
  });
  const parsedUpstreamYaml = parseVlessUri(state.sysConfig.upstreamUri);
  if (parsedUpstreamYaml) {
    const upProxy = upstreamToClashProxy(parsedUpstreamYaml);
    const upYaml = `- name: "${upProxy.name.replace(/"/g, '""')}"
  type: ${getAlpha()}
  server: ${upProxy.server}
  port: ${upProxy.port}
  uuid: ${upProxy.uuid}
  udp: true
  tls: ${upProxy.tls}
  servername: ${upProxy.servername}
  client-fingerprint: ${upProxy["client-fingerprint"] || "random"}
  skip-cert-verify: ${upProxy["skip-cert-verify"]}
  network: ${upProxy.network}
  ws-opts:
    path: "${upProxy["ws-opts"]?.path || "/"}"
    headers:
      Host: ${upProxy["ws-opts"]?.headers?.Host || upProxy.servername}`;
    proxies.unshift(upYaml);
    proxyNames.unshift(`"${upProxy.name}"`);
  }
  const sortedCountries = Array.from(countryGroups.entries()).sort((a, b) => a[0].localeCompare(b[0]));
  let groupsYaml = 'proxy-groups:\n  - name: "✅ Selector"\n    type: select\n    proxies:\n      - "⚡ Fastest"\n      - "🖐 Manual"\n';
  sortedCountries.forEach(([country, info]) => {
    groupsYaml += `      - "${info.flag} ${country}"
`;
  });
  groupsYaml += '\n  - name: "⚡ Fastest"\n    type: url-test\n    url: "https://www.gstatic.com/generate_204"\n    interval: 30\n    tolerance: 50\n    proxies:\n';
  proxyNames.forEach((n) => {
    groupsYaml += `      - ${n}
`;
  });
  groupsYaml += '\n  - name: "🖐 Manual"\n    type: select\n    proxies:\n';
  proxyNames.forEach((n) => {
    groupsYaml += `      - ${n}
`;
  });
  sortedCountries.forEach(([country, info]) => {
    groupsYaml += `
  - name: "${info.flag} ${country}"
    type: url-test
    url: "https://www.gstatic.com/generate_204"
    interval: 30
    tolerance: 50
    proxies:
`;
    info.proxies.forEach((name) => {
      groupsYaml += `      - "${name}"
`;
    });
  });
  const cr = getCustomRouting();
  const customRules = [];
  cr.domains.forEach((d) => {
    customRules.push(`  - DOMAIN,${d},DIRECT`);
    customRules.push(`  - DOMAIN-SUFFIX,${d},DIRECT`);
  });
  cr.ips.forEach((ip) => customRules.push(`  - IP-CIDR,${ip},DIRECT`));
  cr.geoips.forEach((g) => customRules.push(`  - GEOIP,${g},DIRECT`));
  cr.geosites.forEach((g) => customRules.push(`  - GEOSITE,${g},DIRECT`));
  const rulesOutput = customRules.length > 0 ? customRules.join("\n") : `  - DOMAIN-SUFFIX,ir,DIRECT
  - DOMAIN-KEYWORD,gov.ir,DIRECT
  - DOMAIN-SUFFIX,fa,DIRECT
  - GEOIP,IR,DIRECT`;
  return `mixed-port: 7890
ipv6: true
allow-lan: false
mode: rule
log-level: warning
proxies:
${proxies.join("\n")}

${groupsYaml}
rules:
${rulesOutput}
  - MATCH,✅ Selector
`;
}
async function buildClashJsonProfile(hostName, targetSub = null, allowInsecure = false) {
  const proxiesArr = [];
  const dynamicTags = [];
  const fakeNames = getFakeConfigNames(targetSub);
  fakeNames.forEach((name) => {
    proxiesArr.push({ name, type: "trojan", server: "127.0.0.1", port: 80, password: state.activeDeviceId, tls: false, udp: true });
  });
  const unified = await generateUnifiedProxies(hostName, targetSub, allowInsecure);
  const countryGroups = /* @__PURE__ */ new Map();
  unified.forEach((p) => {
    dynamicTags.push(p.tag);
    const cKey = p.geo.country || "Unknown";
    if (!countryGroups.has(cKey)) countryGroups.set(cKey, { flag: p.geo.flag || "🌐", proxies: [] });
    countryGroups.get(cKey).proxies.push(p.tag);
    if (p.proto === "vless") {
      proxiesArr.push({
        name: p.tag,
        type: "vless",
        server: p.server,
        port: p.port,
        uuid: p.uuid,
        udp: true,
        tls: p.tls,
        servername: p.servername,
        "client-fingerprint": state.sysConfig.agent || "random",
        "skip-cert-verify": allowInsecure,
        network: "ws",
        "ws-opts": { path: p.path, headers: { Host: p.servername } }
      });
    } else {
      proxiesArr.push({
        name: p.tag,
        type: "trojan",
        server: p.server,
        port: p.port,
        password: p.password,
        udp: true,
        tls: p.tls,
        sni: p.servername,
        "client-fingerprint": state.sysConfig.agent || "random",
        "skip-cert-verify": allowInsecure,
        network: "ws",
        "ws-opts": { path: p.path, headers: { Host: p.servername } }
      });
    }
  });
  const parsedUpstream = parseVlessUri(state.sysConfig.upstreamUri);
  if (parsedUpstream) {
    const upProxy = upstreamToClashProxy(parsedUpstream);
    proxiesArr.unshift(upProxy);
    dynamicTags.unshift(upProxy.name);
  }
  const groupsJson = [
    { name: "✅ Selector", type: "select", proxies: ["⚡ Fastest", "🖐 Manual"] },
    { name: "⚡ Fastest", type: "url-test", url: "https://www.gstatic.com/generate_204", interval: 30, proxies: [...dynamicTags] },
    { name: "🖐 Manual", type: "select", proxies: [...dynamicTags] }
  ];
  countryGroups.forEach((info, country) => {
    const groupName = `${info.flag} ${country}`;
    groupsJson[0].proxies.push(groupName);
    groupsJson.push({ name: groupName, type: "url-test", url: "https://www.gstatic.com/generate_204", interval: 30, proxies: info.proxies });
  });
  return {
    "mixed-port": 7890,
    ipv6: true,
    mode: "rule",
    proxies: proxiesArr,
    "proxy-groups": groupsJson,
    rules: ["MATCH,✅ Selector"]
  };
}
async function buildSingBoxJsonProfile(hostName, targetSub = null, allowInsecure = false) {
  const outboundsArr = [];
  const dynamicTags = [];
  const fakeNames = getFakeConfigNames(targetSub);
  fakeNames.forEach((name) => {
    outboundsArr.push({ type: "direct", tag: name });
  });
  const unified = await generateUnifiedProxies(hostName, targetSub, allowInsecure);
  unified.forEach((p) => {
    dynamicTags.push(p.tag);
    if (p.proto === "vless") {
      outboundsArr.push({
        type: "vless",
        tag: p.tag,
        server: p.server,
        server_port: p.port,
        uuid: p.uuid,
        network: "tcp",
        tls: { enabled: p.tls, server_name: p.servername, insecure: allowInsecure, utls: { enabled: true, fingerprint: "randomized" } },
        transport: { type: "ws", path: p.path, headers: { Host: p.servername } }
      });
    } else {
      outboundsArr.push({
        type: "trojan",
        tag: p.tag,
        server: p.server,
        server_port: p.port,
        password: p.password,
        network: "tcp",
        tls: { enabled: p.tls, server_name: p.servername, insecure: allowInsecure, utls: { enabled: true, fingerprint: "randomized" } },
        transport: { type: "ws", path: p.path, headers: { Host: p.servername } }
      });
    }
  });
  const parsedUpstream = parseVlessUri(state.sysConfig.upstreamUri);
  if (parsedUpstream) {
    const upstreamOb = upstreamToSingboxOb(parsedUpstream);
    outboundsArr.forEach((ob) => {
      if (ob.type !== "direct") ob.detour = upstreamOb.tag;
    });
    outboundsArr.unshift(upstreamOb);
  }
  await fetchTemplates();
  if (singboxTemplate) {
    const tpl = JSON.parse(JSON.stringify(singboxTemplate));
    const newOutbounds = [];
    const allProxies = outboundsArr.map((o) => o.tag);
    for (const ob of tpl.outbounds || []) {
      if (ob === "__OUTBOUNDS__") newOutbounds.push(...outboundsArr);
      else if (ob.outbounds && ob.outbounds.includes("{all_proxies}")) {
        const obCpy = { ...ob, outbounds: ob.outbounds.flatMap((t) => t === "{all_proxies}" ? allProxies : [t]) };
        newOutbounds.push(obCpy);
      } else {
        newOutbounds.push(ob);
      }
    }
    tpl.outbounds = newOutbounds;
    return tpl;
  }
  return { log: { disabled: false, level: "warn" }, inbounds: [], outbounds: outboundsArr, route: { rules: [] } };
}
async function buildVJsonProfile(hostName, targetSub = null, allowInsecure = false) {
  const outboundsArr = [];
  const unified = await generateUnifiedProxies(hostName, targetSub, allowInsecure);
  unified.forEach((p) => {
    if (p.proto === "vless") {
      outboundsArr.push({
        tag: p.tag,
        protocol: "vless",
        settings: { vnext: [{ address: p.server, port: p.port, users: [{ id: p.uuid, encryption: "none" }] }] },
        streamSettings: {
          network: "ws",
          security: p.tls ? "tls" : "none",
          tlsSettings: p.tls ? { serverName: p.servername, allowInsecure } : void 0,
          wsSettings: { path: p.path, headers: { Host: p.servername } },
          ...getSegStreamExtra(p.profile)
        }
      });
    } else {
      outboundsArr.push({
        tag: p.tag,
        protocol: "trojan",
        settings: { servers: [{ address: p.server, port: p.port, password: p.password }] },
        streamSettings: {
          network: "ws",
          security: p.tls ? "tls" : "none",
          tlsSettings: p.tls ? { serverName: p.servername, allowInsecure } : void 0,
          wsSettings: { path: p.path, headers: { Host: p.servername } },
          ...getSegStreamExtra(p.profile)
        }
      });
    }
  });
  const parsedUpstream = parseVlessUri(state.sysConfig.upstreamUri);
  if (parsedUpstream) {
    const upstreamOb = upstreamToV2RayOb(parsedUpstream);
    outboundsArr.forEach((ob) => {
      ob.proxySettings = { tag: upstreamOb.tag };
    });
    outboundsArr.unshift(upstreamOb);
  }
  await fetchTemplates();
  if (VTemplate) {
    const tpl = JSON.parse(JSON.stringify(VTemplate));
    tpl.outbounds = tpl.outbounds?.flatMap((ob) => ob === "__OUTBOUNDS__" ? outboundsArr : [ob]) || outboundsArr;
    return tpl;
  }
  return { outbounds: outboundsArr };
}

// worker.js
function resolveSubscriptionTarget(reqPath, routeBase, url, sysConfig) {
  let targetSub = url.searchParams.get("sub") || url.searchParams.get("user") || url.searchParams.get("token") || url.searchParams.get("id");
  const reservedNames = ["sync", "sub", "subscription", "dash", "api", "tg", "deploy", "docs", "wiki", "help", "index", "dashboard"];
  if (targetSub && reservedNames.includes(targetSub.toLowerCase().trim())) {
    targetSub = null;
  }
  const cleanPath = reqPath.endsWith(".html") ? reqPath.slice(0, -5) : reqPath;
  const isSubPath = reqPath === routeBase || cleanPath === "/sub" || cleanPath === "/subscription" || cleanPath === `${routeBase}/sub` || cleanPath.startsWith("/sub/") || cleanPath.startsWith("/subscription/") || cleanPath.startsWith(`${routeBase}/sub/`);
  if (!targetSub) {
    if (cleanPath.startsWith(`${routeBase}/sub/`)) {
      targetSub = decodeURIComponent(cleanPath.slice(`${routeBase}/sub/`.length));
    } else if (cleanPath.startsWith("/sub/")) {
      targetSub = decodeURIComponent(cleanPath.slice(5));
    } else if (cleanPath.startsWith("/subscription/")) {
      targetSub = decodeURIComponent(cleanPath.slice(14));
    } else if (cleanPath.startsWith(`${routeBase}/`)) {
      const remainder = decodeURIComponent(cleanPath.slice(routeBase.length + 1));
      if (!remainder.startsWith("dash") && !remainder.startsWith("api") && !remainder.startsWith("tg")) {
        targetSub = remainder;
      }
    } else if (cleanPath.length > 1 && cleanPath !== "/" && !cleanPath.includes(".")) {
      const remainder = decodeURIComponent(cleanPath.slice(1));
      if (Array.isArray(sysConfig.users)) {
        const match = sysConfig.users.find(
          (u) => u.name.toLowerCase() === remainder.toLowerCase() || u.id.toLowerCase() === remainder.toLowerCase() || u.id.replace(/-/g, "").toLowerCase() === remainder.replace(/-/g, "").toLowerCase()
        );
        if (match) targetSub = match.name;
      }
    }
  }
  if (targetSub && reservedNames.includes(targetSub.toLowerCase().trim())) {
    targetSub = null;
  }
  return { isSubRoute: isSubPath || Boolean(targetSub), targetSub };
}
async function renderSubscriberPortal(request, url, targetUser, clientHost, env) {
  let html = "";
  if (env.SUBSCRIPTION_URL) {
    try {
      const resp = await fetchT(env.SUBSCRIPTION_URL, {}, 4e3);
      if (resp.ok) html = await resp.text();
    } catch (e) {
    }
  }
  if (!html) {
    try {
      html = subscription_default;
    } catch (e) {
    }
  }
  if (!html && env.ASSETS) {
    try {
      const assetResp = await env.ASSETS.fetch(new Request(new URL("/subscription.html", url)));
      if (assetResp.status < 400) html = await assetResp.text();
    } catch (e) {
    }
  }
  const userName = targetUser.name || "Default";
  const userId = targetUser.id || state.activeDeviceId || "00000000-0000-0000-0000-000000000000";
  const idClean = userId.replace(/-/g, "").toLowerCase();
  const sysU = state.sysUsageCache?.users?.[idClean] || { reqs: 0, dReqs: 0, lastDay: "" };
  const todayStr = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
  const totalBytesUsed = usageTotalBytes(sysU);
  const dailyBytesUsed = usageDailyBytes(sysU, todayStr);
  const limitTotalBytes = limitReqToBytes(targetUser.limitTotalReq || 0);
  const limitDailyBytes = limitReqToBytes(targetUser.limitDailyReq || 0);
  const totalGbStr = (totalBytesUsed / 1073741824).toFixed(2);
  const limitTotalGbStr = targetUser.limitTotalReq ? (limitTotalBytes / 1073741824).toFixed(2) : "Unlimited";
  const dailyGbStr = (dailyBytesUsed / 1073741824).toFixed(2);
  const limitDailyGbStr = targetUser.limitDailyReq ? (limitDailyBytes / 1073741824).toFixed(2) : "Unlimited";
  let expiryDateStr = "Unlimited";
  let isExpired = false;
  if (targetUser.expiryMs) {
    const expDate = new Date(targetUser.expiryMs);
    expiryDateStr = expDate.toISOString().split("T")[0] + " " + expDate.toTimeString().split(" ")[0].slice(0, 5);
    if (Date.now() > targetUser.expiryMs) {
      isExpired = true;
    }
  }
  let statusCode = "active";
  if (targetUser.isPaused && targetUser.disabledReason) {
    const r = targetUser.disabledReason.toLowerCase();
    if (r.includes("daily")) statusCode = "dailyLimit";
    else if (r.includes("traffic") || r.includes("quota") || r.includes("limit")) statusCode = "limit";
    else if (r.includes("expir")) statusCode = "expired";
    else statusCode = "paused";
  } else if (targetUser.isPaused) {
    statusCode = "paused";
  } else if (isExpired) {
    statusCode = "expired";
  } else if (targetUser.limitTotalReq && totalBytesUsed >= limitTotalBytes) {
    statusCode = "limit";
  } else if (targetUser.limitDailyReq && dailyBytesUsed >= limitDailyBytes) {
    statusCode = "dailyLimit";
  }
  let totalProgressHtml = "";
  if (targetUser.limitTotalReq && limitTotalBytes > 0) {
    const totalPercent = Math.min(100, Math.max(0, totalBytesUsed / limitTotalBytes * 100));
    const totalColor = totalPercent > 90 ? "var(--color-danger)" : totalPercent > 75 ? "var(--color-warning)" : "var(--color-primary)";
    const remainingTotalGb = (Math.max(0, limitTotalBytes - totalBytesUsed) / 1073741824).toFixed(2);
    totalProgressHtml = `
            <div class="progress-bar-bg w-full">
                <div class="h-full transition-all duration-300" style="width: ${totalPercent.toFixed(1)}%; background: ${totalColor};"></div>
            </div>
            <div class="flex justify-between items-center text-[10px] text-muted font-mono mt-1.5">
                <span>${totalPercent.toFixed(1)}% Used</span>
                <span>${remainingTotalGb} GB left</span>
            </div>`;
  } else {
    totalProgressHtml = `
            <div class="progress-bar-bg w-full">
                <div class="h-full" style="width: 100%; background: var(--color-primary);"></div>
            </div>
            <div class="flex justify-between items-center text-[10px] text-muted font-mono mt-1.5">
                <span data-i18n="unlimitedPlan">Unlimited Plan</span>
                <span>0.00 / ∞ GB</span>
            </div>`;
  }
  let dailyProgressHtml = "";
  if (targetUser.limitDailyReq && limitDailyBytes > 0) {
    const dailyPercent = Math.min(100, Math.max(0, dailyBytesUsed / limitDailyBytes * 100));
    const dailyColor = dailyPercent > 90 ? "var(--color-danger)" : dailyPercent > 75 ? "var(--color-warning)" : "var(--color-success)";
    const remainingDailyGb = (Math.max(0, limitDailyBytes - dailyBytesUsed) / 1073741824).toFixed(2);
    dailyProgressHtml = `
            <div class="progress-bar-bg w-full">
                <div class="h-full transition-all duration-300" style="width: ${dailyPercent.toFixed(1)}%; background: ${dailyColor};"></div>
            </div>
            <div class="flex justify-between items-center text-[10px] text-muted font-mono mt-1.5">
                <span>${dailyPercent.toFixed(1)}% Today</span>
                <span>${remainingDailyGb} GB left</span>
            </div>`;
  } else {
    dailyProgressHtml = `
            <div class="progress-bar-bg w-full">
                <div class="h-full" style="width: 100%; background: var(--color-success);"></div>
            </div>
            <div class="flex justify-between items-center text-[10px] text-muted font-mono mt-1.5">
                <span data-i18n="noDailyLimit">No Daily Limit</span>
                <span>Active Today</span>
            </div>`;
  }
  const proto = url.protocol || "https:";
  const syncBase = `${proto}//${clientHost}/${encodeURI(state.sysConfig.apiRoute)}`;
  const hasUsers = Array.isArray(state.sysConfig.users) && state.sysConfig.users.length > 0;
  const syncNormal = targetUser.name === "Default" && !hasUsers ? syncBase : `${syncBase}?sub=${encodeURIComponent(targetUser.name || targetUser.id)}`;
  const syncNormalBase64 = safeBtoa(syncNormal);
  const syncRaw = `${syncNormal}${syncNormal.includes("?") ? "&" : "?"}flag=raw`;
  const rendered = html.replace(/__USER_NAME__/g, userName).replace(/__USER_ID__/g, userId).replace(/__EXPIRY_DATE__/g, expiryDateStr).replace(/__STATUS_CODE__/g, statusCode).replace(/__TOTAL_GB__/g, totalGbStr).replace(/__LIMIT_TOTAL_GB__/g, limitTotalGbStr).replace(/__LIMIT_GB__/g, limitTotalGbStr).replace(/__TOTAL_PROGRESS__/g, totalProgressHtml).replace(/__DAILY_GB__/g, dailyGbStr).replace(/__LIMIT_DAILY_GB__/g, limitDailyGbStr).replace(/__DAILY_PROGRESS__/g, dailyProgressHtml).replace(/__SYNC_NORMAL_BASE64__/g, syncNormalBase64).replace(/__SYNC_NORMAL__/g, syncNormal).replace(/__SYNC_RAW__/g, syncRaw);
  return new Response(rendered, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store, no-cache, must-revalidate"
    }
  });
}
async function serveMaintenancePage(request, url) {
  if (breakerLevel() >= 1) return new Response("Not Found", { status: 404 });
  const fakeList = state.sysConfig.maintenanceHost ? state.sysConfig.maintenanceHost.split(",").map((s) => s.trim()).filter(Boolean) : ["https://www.ubuntu.com"];
  const clientIP = request.headers.get("cf-connecting-ip") || "0.0.0.0";
  const ipHash = Array.from(clientIP).reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const targetStr = fakeList[ipHash % fakeList.length].startsWith("http") ? fakeList[ipHash % fakeList.length] : `https://${fakeList[ipHash % fakeList.length]}`;
  try {
    const targetUrl = new URL(targetStr);
    if (url.pathname !== "/") targetUrl.pathname = url.pathname;
    targetUrl.search = url.search;
    const cleanHeaders = new Headers(request.headers);
    cleanHeaders.set("Host", targetUrl.hostname);
    cleanHeaders.delete("cf-connecting-ip");
    cleanHeaders.delete("x-forwarded-for");
    const fetchInit = { method: request.method, headers: cleanHeaders, redirect: "follow" };
    if (request.method !== "GET" && request.method !== "HEAD") fetchInit.body = request.body;
    return await fetchT(new Request(targetUrl.toString(), fetchInit));
  } catch (e) {
    return new Response("Not Found", { status: 404 });
  }
}
var worker_default = {
  async fetch(request, env, ctx) {
    try {
      if (!state.isolateStartTime) state.isolateStartTime = Date.now();
      state.INFLIGHT_HTTP++;
      if (state.configRegistry.size > 1e4) {
        state.configRegistry.clear();
        state.trojanHashCache.clear();
      }
      await loadSysConfig(env, ctx);
      const nowRs = Date.now();
      if (nowRs - state.lastRelaySweep > 6e4) {
        state.lastRelaySweep = nowRs;
        if (ctx?.waitUntil) {
          ctx.waitUntil(
            (async () => {
              try {
                await probeDeadRelays(env);
              } catch (e) {
              }
              try {
                await probeGraveyard(env);
              } catch (e) {
              }
            })()
          );
        }
      }
      state.activeDeviceId = state.sysConfig.deviceId || generateHardwareId(state.sysConfig.apiRoute);
      const url = new URL(request.url);
      const upgradeHeader = request.headers.get("Upgrade");
      const isTelemetryStream = upgradeHeader && upgradeHeader.toLowerCase() === "websocket";
      let reqPath = url.pathname;
      if (reqPath.endsWith("/") && reqPath.length > 1) reqPath = reqPath.slice(0, -1);
      const routeBase = `/${encodeURI(state.sysConfig.apiRoute)}`;
      const { isSubRoute, targetSub } = resolveSubscriptionTarget(reqPath, routeBase, url, state.sysConfig);
      const isAuthorizedRoute = isSubRoute || reqPath === `${routeBase}/dash` || reqPath === `${routeBase}/api/auth` || reqPath === `${routeBase}/api/sync` || reqPath === `${routeBase}/tg` || reqPath === `${routeBase}/tg/sync_panel` || reqPath === `${routeBase}/api/logs` || reqPath.endsWith("/api/sync") || reqPath.endsWith("/api/users") || reqPath.endsWith("/api/stats") || reqPath.endsWith("/api/update") || reqPath.endsWith("/api/keys");
      const isPortalRoute = reqPath === "/" || reqPath === "/index.html" || reqPath === "/deploy" || reqPath === "/docs" || reqPath === "/wiki" || reqPath === "/help";
      if (isPortalRoute && !isTelemetryStream) {
        if (env.ASSETS) {
          try {
            const assetResp = await env.ASSETS.fetch(request);
            if (assetResp.status < 400) return assetResp;
          } catch (e) {
          }
        }
        return new Response(null, { status: 404 });
      }
      if (!isTelemetryStream && !isAuthorizedRoute) {
        return serveMaintenancePage(request, url);
      }
      if (state.sysConfig.maintenanceMode && (isTelemetryStream || reqPath === routeBase)) {
        if (isTelemetryStream) return new Response(null, { status: 503 });
        return new Response("Maintenance in progress, retry later", {
          status: 503,
          headers: { "Retry-After": "120" }
        });
      }
      if (!isTelemetryStream) {
        if (reqPath === `${routeBase}/dash`) {
          let html = dashboard_default;
          if (html) {
            html = html.replace(/__CURRENT_VERSION__/g, CURRENT_VERSION);
            html = html.replace("__HAS_DB_WARNING__", env.IOT_DB !== void 0 ? "" : `<div class="mb-5 p-4 rounded-2xl flex items-start gap-3" style="background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.2);"><span style="color:#f87171;">⚠️</span><span class="text-sm" style="color:#fca5a5;">Database not connected. Settings won't be saved.</span></div>`);
            return new Response(html, { headers: { "Content-Type": "text/html;charset=utf-8" } });
          }
          return new Response("Failed to load dashboard", { status: 502 });
        }
        if (reqPath === `${routeBase}/api/auth`) return await handleAuth(request, url.hostname, ctx, env);
        if (reqPath === `${routeBase}/api/sync` || reqPath.endsWith("/api/sync")) {
          if (request.method === "OPTIONS") {
            return new Response(null, {
              status: 204,
              headers: {
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Methods": "POST, OPTIONS",
                "Access-Control-Allow-Headers": "Content-Type, Authorization"
              }
            });
          }
          if (request.method !== "POST") return new Response("405", { status: 405 });
          const syncRes = await handleConfigSync(request, env, ctx);
          syncRes.headers.set("Access-Control-Allow-Origin", "*");
          return syncRes;
        }
        if (reqPath === `${routeBase}/api/logs`) return await handleLogs(request, env, isAuthorized);
        if (reqPath.endsWith("/api/users")) return await handleUsersApi(request, env, ctx);
        if (reqPath.endsWith("/api/stats")) return await handleStatsApi(request, env);
        if (reqPath.endsWith("/api/update")) return await handleUpdateApi(request, env, ctx);
        if (reqPath.endsWith("/api/keys")) return await handleApiKeys(request, env, ctx);
        if (reqPath === `${routeBase}/tg/sync_panel`) return await handleSyncPanel(request, env, ctx);
        if (reqPath === `${routeBase}/tg`) return await handleTelegramWebhook(request, env, url.hostname, ctx);
        if (isSubRoute) {
          const ua = (request.headers.get("User-Agent") || "").toLowerCase();
          const clientHost = request.headers.get("Host") || url.hostname;
          const hasMultiUser = Array.isArray(state.sysConfig.users) && state.sysConfig.users.length > 0;
          let targetUser = null;
          let isValidUser = false;
          if (hasMultiUser) {
            if (targetSub) {
              const cleanSub = targetSub.trim();
              targetUser = state.sysConfig.users.find(
                (u) => u.name.toLowerCase() === cleanSub.toLowerCase() || u.id.toLowerCase() === cleanSub.toLowerCase() || u.id.replace(/-/g, "").toLowerCase() === cleanSub.replace(/-/g, "").toLowerCase()
              );
              if (targetUser) isValidUser = true;
            }
            if (!targetUser && state.sysConfig.users.length > 0) {
              targetUser = state.sysConfig.users[0];
              isValidUser = true;
            }
          } else {
            isValidUser = true;
            targetUser = { id: state.activeDeviceId, name: "Default" };
          }
          const flag = (url.searchParams.get("flag") || url.searchParams.get("format") || "").toLowerCase();
          const acceptHeader = (request.headers.get("Accept") || "").toLowerCase();
          const secFetchDest = (request.headers.get("Sec-Fetch-Dest") || "").toLowerCase();
          const isExplicitFormat = Boolean(flag);
          const isClientAgent = ua.includes("clash") || ua.includes("sing-box") || ua.includes("singbox") || ua.includes("hiddify") || ua.includes("v2ray") || ua.includes("shadowrocket") || ua.includes("streisand") || ua.includes("meta") || ua.includes("mihomo") || ua.includes(getGamma());
          const isRealBrowser = !isExplicitFormat && !isClientAgent && (secFetchDest === "document" || acceptHeader.includes("text/html") || ua.includes("mozilla") || ua.includes("chrome") || ua.includes("safari"));
          if (isRealBrowser || flag === "html" || url.searchParams.get("view") === "html") {
            if (isValidUser || hasMultiUser && !targetUser) {
              const effectiveUser = targetUser || state.sysConfig.users[0];
              return await renderSubscriberPortal(request, url, effectiveUser, clientHost, env);
            }
            return serveMaintenancePage(request, url);
          }
          if (hasMultiUser && !isValidUser) {
            return new Response("Forbidden", { status: 403 });
          }
          const allowInsecure = url.searchParams.get("insecure") === "true";
          const resHeaders = new Headers();
          resHeaders.set("Cache-Control", "no-store");
          resHeaders.set("Access-Control-Allow-Origin", "*");
          if (flag === "json" || flag === "info") {
            const userName = targetUser?.name || "Default";
            const userId = targetUser?.id || state.activeDeviceId || "00000000-0000-0000-0000-000000000000";
            const idClean = userId.replace(/-/g, "").toLowerCase();
            const sysU = state.sysUsageCache?.users?.[idClean] || { reqs: 0, dReqs: 0, lastDay: "" };
            const todayStr = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
            const totalBytesUsed = usageTotalBytes(sysU);
            const dailyBytesUsed = usageDailyBytes(sysU, todayStr);
            const limitTotalBytes = limitReqToBytes(targetUser?.limitTotalReq || 0);
            const limitDailyBytes = limitReqToBytes(targetUser?.limitDailyReq || 0);
            const proto = url.protocol || "https:";
            const syncBase = `${proto}//${clientHost}/${encodeURI(state.sysConfig.apiRoute)}`;
            const hasUsers = Array.isArray(state.sysConfig.users) && state.sysConfig.users.length > 0;
            const syncNormal = targetUser?.name === "Default" && !hasUsers ? syncBase : `${syncBase}?sub=${encodeURIComponent(targetUser?.name || targetUser?.id || "")}`;
            const syncRaw = `${syncNormal}${syncNormal.includes("?") ? "&" : "?"}flag=raw`;
            let expiryDateStr = "Unlimited";
            if (targetUser?.expiryMs) {
              const expDate = new Date(targetUser.expiryMs);
              expiryDateStr = expDate.toISOString().split("T")[0] + " " + expDate.toTimeString().split(" ")[0].slice(0, 5);
            }
            return new Response(JSON.stringify({
              userName,
              userId,
              totalGb: (totalBytesUsed / 1073741824).toFixed(2),
              limitTotalGb: targetUser?.limitTotalReq ? (limitTotalBytes / 1073741824).toFixed(2) : "Unlimited",
              dailyGb: (dailyBytesUsed / 1073741824).toFixed(2),
              limitDailyGb: targetUser?.limitDailyReq ? (limitDailyBytes / 1073741824).toFixed(2) : "Unlimited",
              expiryDate: expiryDateStr,
              statusCode: targetUser?.isPaused ? "paused" : "active",
              syncNormal,
              syncRaw,
              syncNormalBase64: safeBtoa(syncNormal)
            }), { headers: { "Content-Type": "application/json; charset=utf-8", "Access-Control-Allow-Origin": "*" } });
          }
          let isClashYaml = flag === "clash" || flag === "yaml" || flag === "meta";
          let isSingboxJson = flag === "sing" || flag === "singbox" || flag === "sing-box" || flag === "sb";
          let isClashJson = flag === "clash-json" || flag === "b";
          let isVJson = flag === "vjson" || flag === "v";
          let isRaw = flag === "raw" || flag === "text" || flag === "uri";
          if (!isClashYaml && !isSingboxJson && !isClashJson && !isVJson && !isRaw) {
            if (ua.includes(getGamma()) || ua.includes("meta") || ua.includes("mihomo")) isClashYaml = true;
            else if (ua.includes("sing-box") || ua.includes("singbox") || ua.includes("hiddify")) isSingboxJson = true;
          }
          const subParam = targetUser?.name || targetSub;
          if (isClashYaml) {
            resHeaders.set("Content-Type", "text/yaml; charset=utf-8");
            return new Response(await buildYamlProfile(clientHost, subParam, allowInsecure), { headers: resHeaders });
          } else if (isSingboxJson) {
            resHeaders.set("Content-Type", "application/json; charset=utf-8");
            return new Response(JSON.stringify(await buildSingBoxJsonProfile(clientHost, subParam, allowInsecure), null, 2), { headers: resHeaders });
          } else if (isClashJson) {
            resHeaders.set("Content-Type", "application/json; charset=utf-8");
            return new Response(JSON.stringify(await buildClashJsonProfile(clientHost, subParam, allowInsecure), null, 2), { headers: resHeaders });
          } else if (isVJson) {
            resHeaders.set("Content-Type", "application/json; charset=utf-8");
            return new Response(JSON.stringify(await buildVJsonProfile(clientHost, subParam, allowInsecure), null, 2), { headers: resHeaders });
          } else if (isRaw) {
            resHeaders.set("Content-Type", "text/plain; charset=utf-8");
            return new Response(await buildUriProfile(clientHost, subParam, allowInsecure), { headers: resHeaders });
          } else {
            resHeaders.set("Content-Type", "text/plain; charset=utf-8");
            return new Response(safeBtoa(await buildUriProfile(clientHost, subParam, allowInsecure)), { headers: resHeaders });
          }
        }
      }
      if (isTelemetryStream) {
        if (state.sysConfig.isPaused) return new Response(null, { status: 503 });
        const wip = request.headers.get("cf-connecting-ip") || "unknown";
        const wr = wsRateCheck(wip);
        if (wr === "refuse") return new Response("Too many requests", { status: 429 });
        if (wr === "tarpit") await sleepMs(1500);
        let wsRelayIdx = -1;
        const riParam = url.searchParams.get("ri");
        if (riParam !== null) wsRelayIdx = parseInt(riParam, 10);
        return await processTelemetryStream(env, ctx, wsRelayIdx);
      }
      return new Response(null, { status: 404 });
    } catch (err) {
      return new Response(null, { status: 404 });
    } finally {
      state.INFLIGHT_HTTP = Math.max(0, state.INFLIGHT_HTTP - 1);
    }
  },
  async scheduled(event, env, ctx) {
    try {
      await loadSysConfig(env, ctx);
      if (false) {
      }
    } catch (e) {
    }
  }
};
export {
  worker_default as default
};
