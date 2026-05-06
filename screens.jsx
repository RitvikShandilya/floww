// All 17 screens for the Match Day grocery flow.
// Generic grocery brand "FRESH" — red/white, clean Apple-style.

const BRAND = {
  red: '#cc0814',
  redDark: '#a8050f',
  redSoft: '#fff0f0',
  ink: '#0e0e10',
  ink2: '#3a3a3f',
  muted: '#6e6e73',
  line: '#e5e5ea',
  bg: '#f2f2f7',
  card: '#ffffff',
  green: '#1d8a4d',
  greenSoft: '#e8f5ec',
  amber: '#c97a14',
  amberSoft: '#fff4e0',
};

const TEAM = 'FC Rheinstadt';

// ── Atoms ────────────────────────────────────────────────────────
const Pill = ({ children, bg = BRAND.redSoft, fg = BRAND.red, style = {} }) => (
  <span style={{
    display: 'inline-flex', alignItems: 'center', gap: 4,
    padding: '4px 9px', borderRadius: 999, background: bg, color: fg,
    fontSize: 11, fontWeight: 600, letterSpacing: 0.1, ...style,
  }}>{children}</span>
);

const Btn = ({ children, onClick, kind = 'primary', style = {}, full = true }) => {
  const s = {
    primary: { bg: BRAND.ink, fg: '#fff' },
    accent: { bg: BRAND.red, fg: '#fff' },
    secondary: { bg: 'transparent', fg: BRAND.ink, border: `1px solid ${BRAND.line}` },
    ghost: { bg: 'transparent', fg: BRAND.ink },
  }[kind];
  return (
    <button onClick={onClick} style={{
      width: full ? '100%' : 'auto',
      height: 52, borderRadius: 14, border: s.border || 'none',
      background: s.bg, color: s.fg,
      fontFamily: 'inherit', fontSize: 16, fontWeight: 600, letterSpacing: -0.2,
      cursor: 'pointer', ...style,
    }}>{children}</button>
  );
};

// Status bar ── compact inline version for non-IOSDevice screens
const StatusBar = ({ dark = false }) => {
  const c = dark ? '#fff' : '#000';
  return (
    <div style={{
      height: 54, padding: '18px 28px 0', display: 'flex',
      alignItems: 'flex-start', justifyContent: 'space-between', flexShrink: 0,
    }}>
      <span style={{ fontWeight: 600, fontSize: 16, color: c }}>9:41</span>
      <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
        <svg width="17" height="11" viewBox="0 0 17 11"><rect x="0" y="6" width="3" height="4" rx="0.6" fill={c}/><rect x="4.5" y="4" width="3" height="6" rx="0.6" fill={c}/><rect x="9" y="2" width="3" height="8" rx="0.6" fill={c}/><rect x="13.5" y="0" width="3" height="10" rx="0.6" fill={c}/></svg>
        <svg width="24" height="11" viewBox="0 0 24 11"><rect x="0.5" y="0.5" width="20" height="10" rx="3" stroke={c} strokeOpacity="0.4" fill="none"/><rect x="2" y="2" width="17" height="7" rx="1.5" fill={c}/></svg>
      </div>
    </div>
  );
};

// Nav header — compact (not the giant iOS large title)
const Nav = ({ title, onBack, right, dark = false, transparent = false }) => {
  const c = dark ? '#fff' : BRAND.ink;
  return (
    <div style={{
      height: 44, padding: '0 8px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      background: transparent ? 'transparent' : (dark ? '#000' : '#fff'),
      borderBottom: transparent ? 'none' : `0.5px solid ${dark ? 'rgba(255,255,255,0.1)' : BRAND.line}`,
      flexShrink: 0, position: 'relative', zIndex: 5,
    }}>
      <button onClick={onBack} style={{
        width: 44, height: 44, border: 'none', background: 'transparent',
        cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {onBack ? (
          <svg width="11" height="18" viewBox="0 0 11 18"><path d="M9 1L1 9l8 8" stroke={BRAND.red} strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
        ) : null}
      </button>
      <div style={{ fontSize: 16, fontWeight: 600, color: c, letterSpacing: -0.3 }}>{title}</div>
      <div style={{ width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', color: BRAND.red, fontSize: 15, fontWeight: 500 }}>
        {right}
      </div>
    </div>
  );
};

// Bottom tab bar
const TabBar = ({ active = 'home', onNav }) => {
  const items = [
    { id: 'home', label: 'Home', icon: <path d="M3 11L12 3l9 8v10a1 1 0 01-1 1h-5v-7h-6v7H4a1 1 0 01-1-1V11z" /> },
    { id: 'offers', label: 'Offers', icon: <path d="M3 12l9-9 9 9-9 9-9-9zm9-3l-3 3 3 3 3-3-3-3z" /> },
    { id: 'list', label: 'List', icon: <path d="M4 6h16M4 12h16M4 18h10" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round"/> },
    { id: 'store', label: 'Store', icon: <path d="M3 9l1.5-5h15L21 9v2a3 3 0 01-6 0 3 3 0 01-6 0 3 3 0 01-6 0V9zm1 4v8h16v-8" strokeWidth="1.6" stroke="currentColor" fill="none" strokeLinejoin="round"/> },
    { id: 'profile', label: 'Profile', icon: <path d="M12 12a4 4 0 100-8 4 4 0 000 8zm-7 9a7 7 0 0114 0" strokeWidth="1.8" stroke="currentColor" fill="none" strokeLinecap="round"/> },
  ];
  return (
    <div style={{
      height: 84, paddingBottom: 24, paddingTop: 6,
      borderTop: `0.5px solid ${BRAND.line}`, background: 'rgba(255,255,255,0.92)',
      backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-around',
      flexShrink: 0, position: 'relative', zIndex: 10,
    }}>
      {items.map(it => {
        const on = active === it.id;
        const usesStroke = ['list', 'store', 'profile'].includes(it.id);
        return (
          <button key={it.id} onClick={() => onNav && onNav(it.id)} style={{
            border: 'none', background: 'transparent', padding: 4, cursor: 'pointer',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
            color: on ? BRAND.red : BRAND.muted,
          }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill={usesStroke ? 'none' : 'currentColor'}>
              {it.icon}
            </svg>
            <span style={{ fontSize: 10, fontWeight: 500, letterSpacing: 0.1 }}>{it.label}</span>
          </button>
        );
      })}
    </div>
  );
};

// "FRESH" wordmark
const Wordmark = ({ size = 22, color = BRAND.red }) => (
  <span style={{
    fontFamily: '"SF Pro Display", -apple-system, system-ui',
    fontSize: size, fontWeight: 800, letterSpacing: -0.6, color,
  }}>fresh<span style={{ color: BRAND.ink }}>.</span></span>
);

// Product image placeholder
const ProdImg = ({ size = 56, hue = 0, label = '' }) => (
  <div style={{
    width: size, height: size, borderRadius: 12, flexShrink: 0,
    background: `linear-gradient(135deg, hsl(${hue}, 45%, 92%), hsl(${hue}, 30%, 84%))`,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: 18, color: `hsl(${hue}, 35%, 38%)`, fontWeight: 600,
    border: `0.5px solid rgba(0,0,0,0.06)`,
  }}>{label}</div>
);

// Phone shell — wraps any screen content with status bar + home indicator
function PhoneShell({ children, dark = false, onTap, statusDark }) {
  const sd = statusDark !== undefined ? statusDark : dark;
  return (
    <div onClick={onTap} style={{
      width: 390, height: 844, borderRadius: 48, overflow: 'hidden',
      position: 'relative', background: dark ? '#000' : BRAND.bg,
      boxShadow: '0 30px 80px rgba(0,0,0,0.18), 0 0 0 1px rgba(0,0,0,0.10)',
      fontFamily: '-apple-system, "SF Pro Text", system-ui, sans-serif',
      WebkitFontSmoothing: 'antialiased', display: 'flex', flexDirection: 'column',
      cursor: onTap ? 'pointer' : 'default',
    }}>
      {/* dynamic island */}
      <div style={{
        position: 'absolute', top: 11, left: '50%', transform: 'translateX(-50%)',
        width: 122, height: 36, borderRadius: 22, background: '#000', zIndex: 100,
      }} />
      <StatusBar dark={sd} />
      <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        {children}
      </div>
      {/* home indicator */}
      <div style={{
        position: 'absolute', bottom: 8, left: '50%', transform: 'translateX(-50%)',
        width: 134, height: 5, borderRadius: 100, zIndex: 60,
        background: dark ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.3)',
      }} />
    </div>
  );
}

// Make atoms global
Object.assign(window, { BRAND, TEAM, Pill, Btn, StatusBar, Nav, TabBar, Wordmark, ProdImg, PhoneShell });
