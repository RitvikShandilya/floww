// Screens 13-17: Post-match notification, surprise deal, recovery, fortune wheel, recovery list

// ── Screen 13: Post-match push notification ─────────────────────
function S13_PostMatch({ onTap, won = true }) {
  return (
    <PhoneShell dark={true} statusDark={true} onTap={onTap}>
      <div style={{
        position: 'absolute', inset: 0,
        background: won
          ? 'radial-gradient(ellipse at 70% 30%, #2a4f2a 0%, #0a1a0c 60%, #050a08 100%)'
          : 'radial-gradient(ellipse at 30% 30%, #2a3550 0%, #10131c 60%, #050610 100%)',
      }} />

      <div style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '24px 16px 0' }}>
        <div style={{ color: '#fff', fontSize: 88, fontWeight: 200, letterSpacing: -2, marginTop: 38, lineHeight: 1 }}>22:54</div>
        <div style={{ color: '#fff', fontSize: 22, fontWeight: 500, marginTop: 2, opacity: 0.95 }}>Friday, October 25</div>

        <div style={{
          marginTop: 'auto', marginBottom: 100, width: '100%',
          background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(40px)',
          WebkitBackdropFilter: 'blur(40px)',
          borderRadius: 20, padding: '12px 14px', color: '#fff',
          border: '0.5px solid rgba(255,255,255,0.2)',
          animation: 'notifSlide 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) 0.3s both',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
            <div style={{ width: 38, height: 38, borderRadius: 9, background: BRAND.red, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 18, color: '#fff', letterSpacing: -0.5 }}>F</div>
            <div style={{ flex: 1, fontSize: 13, fontWeight: 500, opacity: 0.95, letterSpacing: 0.2, textTransform: 'uppercase' }}>FRESH</div>
            <div style={{ fontSize: 13, opacity: 0.8 }}>now</div>
          </div>
          <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 2 }}>
            {won ? 'Your team won ⚽' : 'More luck next time'}
          </div>
          <div style={{ fontSize: 15, lineHeight: 1.35, opacity: 0.95 }}>
            {won
              ? "Let's celebrate together. Unlock a surprise deal."
              : 'Unlock a surprise deal for your next shopping trip.'}
          </div>
        </div>
        <div style={{ position: 'absolute', bottom: 40, color: '#fff', fontSize: 13, opacity: 0.8 }}>Tap notification to open</div>
      </div>
    </PhoneShell>
  );
}

// ── Screen 14: Surprise deal landing ────────────────────────────
function S14_Deal({ onContinue, onBack, won = true }) {
  return (
    <PhoneShell>
      <Nav title="Surprise Deal" onBack={onBack} />
      <div style={{ flex: 1, overflow: 'hidden', background: BRAND.bg, display: 'flex', flexDirection: 'column' }}>
        {/* Hero */}
        <div style={{
          margin: '16px 16px 0', borderRadius: 22, overflow: 'hidden', position: 'relative',
          background: won
            ? `linear-gradient(155deg, ${BRAND.red} 0%, ${BRAND.redDark} 100%)`
            : `linear-gradient(155deg, #3a4566 0%, #1c2238 100%)`,
          color: '#fff', padding: '28px 22px 32px', flex: 1, minHeight: 0,
        }}>
          {/* Confetti for win */}
          {won && [...Array(14)].map((_, i) => (
            <div key={i} style={{
              position: 'absolute',
              left: `${(i * 41) % 100}%`,
              top: `${(i * 67) % 80}%`,
              width: 5, height: 12, borderRadius: 1,
              background: ['#ffcb47', '#fff', '#ff8a3a', '#7ed957'][i % 4],
              transform: `rotate(${i * 27}deg)`,
              opacity: 0.85,
            }}/>
          ))}

          <div style={{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 13, fontWeight: 600, letterSpacing: 0.5, opacity: 0.9, textTransform: 'uppercase' }}>
              {won ? 'Congrats' : 'Tomorrow is a new day'}
            </div>

            {/* Football illustration */}
            <div style={{ display: 'flex', justifyContent: 'center', margin: '28px 0' }}>
              <div style={{
                width: 110, height: 110, borderRadius: '50%', background: '#fff', position: 'relative',
                boxShadow: '0 12px 40px rgba(0,0,0,0.25)',
              }}>
                <svg width="110" height="110" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="48" fill="#fff" stroke="#000" strokeWidth="0.5"/>
                  <polygon points="50,28 38,40 42,55 58,55 62,40" fill="#000"/>
                  <polygon points="28,42 24,58 32,68 38,55" fill="#000"/>
                  <polygon points="72,42 76,58 68,68 62,55" fill="#000"/>
                  <polygon points="38,72 50,80 62,72 58,65 42,65" fill="#000"/>
                </svg>
              </div>
            </div>

            <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: -0.6, lineHeight: 1.1, textAlign: 'center' }}>
              {won
                ? "Your team won, let's celebrate together!"
                : "More luck will come next time!"}
            </div>
            <div style={{ fontSize: 15, opacity: 0.85, marginTop: 10, textAlign: 'center' }}>
              Unlock a surprise deal.
            </div>

            {/* Coupon visual */}
            <div style={{
              marginTop: 'auto', background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)',
              borderRadius: 14, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 14,
              border: '1px dashed rgba(255,255,255,0.4)',
            }}>
              <div style={{ fontSize: 28 }}>🎁</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 700 }}>Mystery coupon</div>
                <div style={{ fontSize: 12, opacity: 0.85 }}>Spin the wheel to reveal it</div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ padding: '12px 16px 28px', background: '#fff', borderTop: `0.5px solid ${BRAND.line}`, marginTop: 16 }}>
          <Btn kind="accent" onClick={onContinue}>Unlock surprise deal</Btn>
          <button onClick={onBack} style={{
            marginTop: 8, width: '100%', height: 44, border: 'none', background: 'transparent',
            color: BRAND.muted, fontSize: 15, fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit',
          }}>Maybe later</button>
        </div>
      </div>
    </PhoneShell>
  );
}

// ── Screen 15: Recovery meal offer ──────────────────────────────
function S15_Recovery({ onContinue, onBack }) {
  return (
    <PhoneShell>
      <Nav title="Recovery Meal" onBack={onBack} />
      <div style={{ flex: 1, overflow: 'auto', background: BRAND.bg, padding: '8px 16px 16px' }}>
        <div style={{ padding: '12px 4px' }}>
          <div style={{ fontSize: 26, fontWeight: 700, color: BRAND.ink, letterSpacing: -0.6, lineHeight: 1.15 }}>
            That was a big night ⚽
          </div>
          <div style={{ fontSize: 15, color: BRAND.muted, marginTop: 6, lineHeight: 1.4 }}>
            Want a recovery meal? Easy, healthy and ready for tomorrow.
          </div>
        </div>

        {/* Hero card */}
        <div style={{
          background: `linear-gradient(155deg, #1d8a4d 0%, #0e6837 100%)`,
          borderRadius: 22, padding: 22, color: '#fff', position: 'relative', overflow: 'hidden',
          boxShadow: '0 8px 24px rgba(29,138,77,0.18)',
        }}>
          <div style={{ position: 'absolute', right: -30, top: -30, width: 140, height: 140, borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }} />
          <div style={{ position: 'relative' }}>
            <Pill bg="rgba(255,255,255,0.2)" fg="#fff">RECOVERY</Pill>
            <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: -0.5, marginTop: 12 }}>Healthy recovery groceries</div>
            <div style={{ fontSize: 14, opacity: 0.9, marginTop: 4, lineHeight: 1.4 }}>Balanced meals, drinks and snacks for tomorrow.</div>
          </div>
        </div>

        {/* Examples */}
        <div style={{ marginTop: 14, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
          {[
            { t: 'Fresh fruit', h: 30 },
            { t: 'Smoothies', h: 320 },
            { t: 'Salads', h: 110 },
            { t: 'Light meals', h: 50 },
            { t: 'Water', h: 200 },
            { t: 'Snacks', h: 80 },
          ].map(c => (
            <div key={c.t} style={{
              background: '#fff', borderRadius: 12, padding: 10,
              border: `0.5px solid ${BRAND.line}`,
              display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 8, height: 78,
            }}>
              <div style={{ width: 28, height: 28, borderRadius: 8, background: `hsl(${c.h}, 50%, 88%)` }} />
              <div style={{ fontSize: 12, fontWeight: 600, color: BRAND.ink }}>{c.t}</div>
            </div>
          ))}
        </div>

        {/* Special mechanic teaser */}
        <div style={{
          marginTop: 16, background: '#fff', borderRadius: 16, padding: 16,
          border: `0.5px solid ${BRAND.line}`,
          display: 'flex', alignItems: 'center', gap: 14,
        }}>
          <div style={{
            width: 56, height: 56, borderRadius: '50%',
            background: `conic-gradient(${BRAND.red} 0 90deg, ${BRAND.amber} 90deg 180deg, ${BRAND.green} 180deg 270deg, ${BRAND.ink2} 270deg 360deg)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <div style={{ width: 18, height: 18, borderRadius: '50%', background: '#fff' }} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: BRAND.ink }}>Spin the fortune wheel</div>
            <div style={{ fontSize: 12, color: BRAND.muted, marginTop: 2, lineHeight: 1.3 }}>Win a coupon on healthy groceries.</div>
          </div>
        </div>
      </div>

      <div style={{ padding: '12px 16px 28px', background: '#fff', borderTop: `0.5px solid ${BRAND.line}` }}>
        <Btn kind="accent" onClick={onContinue}>Spin for a coupon</Btn>
        <button style={{
          marginTop: 8, width: '100%', height: 44, border: 'none', background: 'transparent',
          color: BRAND.muted, fontSize: 15, fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit',
        }}>Build recovery list</button>
      </div>
    </PhoneShell>
  );
}

// ── Screen 16: Fortune wheel ────────────────────────────────────
function S16_Wheel({ onContinue, onBack }) {
  const [spinning, setSpinning] = React.useState(false);
  const [result, setResult] = React.useState(null);
  const segments = [
    { label: 'Fruit', color: '#ff6b6b' },
    { label: 'Salad', color: '#7ed957' },
    { label: 'Smoothie', color: '#ffa94d' },
    { label: 'Meals', color: '#4f8df7' },
    { label: 'Snacks', color: '#a974ff' },
    { label: 'Drinks', color: '#3bb9c4' },
  ];
  const [angle, setAngle] = React.useState(0);

  const spin = () => {
    if (spinning) return;
    setSpinning(true);
    const winner = 1; // salad wins
    const final = 360 * 5 + (360 - winner * 60 - 30);
    setAngle(final);
    setTimeout(() => {
      setResult(segments[winner]);
      setSpinning(false);
    }, 3200);
  };

  return (
    <PhoneShell>
      <Nav title="Fortune Wheel" onBack={onBack} />
      <div style={{ flex: 1, overflow: 'auto', background: 'linear-gradient(180deg, #fff 0%, #f6f0ea 100%)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '20px 16px 8px', textAlign: 'center' }}>
          <div style={{ fontSize: 24, fontWeight: 700, color: BRAND.ink, letterSpacing: -0.5 }}>Spin your surprise deal</div>
          <div style={{ fontSize: 14, color: BRAND.muted, marginTop: 4 }}>Tap the wheel to spin</div>
        </div>

        {/* Wheel */}
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', padding: 20 }}>
          {/* pointer */}
          <div style={{
            position: 'absolute', top: 12, left: '50%', transform: 'translateX(-50%)', zIndex: 4,
            width: 0, height: 0,
            borderLeft: '14px solid transparent', borderRight: '14px solid transparent',
            borderTop: `22px solid ${BRAND.ink}`,
            filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.2))',
          }} />

          <div style={{
            width: 300, height: 300, position: 'relative',
            transform: `rotate(${angle}deg)`,
            transition: spinning ? 'transform 3.2s cubic-bezier(0.2, 0.8, 0.2, 1)' : 'none',
          }}>
            <svg width="300" height="300" viewBox="0 0 300 300">
              {segments.map((s, i) => {
                const a1 = (i * 60 - 90) * Math.PI / 180;
                const a2 = ((i + 1) * 60 - 90) * Math.PI / 180;
                const x1 = 150 + 145 * Math.cos(a1);
                const y1 = 150 + 145 * Math.sin(a1);
                const x2 = 150 + 145 * Math.cos(a2);
                const y2 = 150 + 145 * Math.sin(a2);
                const tx = 150 + 95 * Math.cos((a1 + a2) / 2);
                const ty = 150 + 95 * Math.sin((a1 + a2) / 2);
                const tr = ((i * 60 + 30) - 90);
                return (
                  <g key={i}>
                    <path d={`M150,150 L${x1},${y1} A145,145 0 0,1 ${x2},${y2} Z`} fill={s.color}/>
                    <text x={tx} y={ty} fontSize="16" fontWeight="700" fill="#fff" textAnchor="middle"
                      transform={`rotate(${tr}, ${tx}, ${ty})`}>{s.label}</text>
                  </g>
                );
              })}
              <circle cx="150" cy="150" r="145" fill="none" stroke={BRAND.ink} strokeWidth="2"/>
              <circle cx="150" cy="150" r="22" fill={BRAND.ink}/>
              <circle cx="150" cy="150" r="14" fill="#fff"/>
            </svg>
          </div>
        </div>

        {/* Result */}
        {result && (
          <div style={{
            margin: '0 16px', padding: 16, borderRadius: 16,
            background: BRAND.greenSoft, border: `1px solid ${BRAND.green}40`,
            animation: 'pop 0.4s ease-out',
          }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: BRAND.green, letterSpacing: 0.4, textTransform: 'uppercase' }}>You unlocked</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: BRAND.ink, marginTop: 4 }}>15% off salad ingredients</div>
            <div style={{ fontSize: 13, color: BRAND.ink2, marginTop: 4 }}>We'll apply it to your recovery list automatically.</div>
            <style>{`@keyframes pop{0%{transform:scale(0.9);opacity:0}100%{transform:scale(1);opacity:1}}`}</style>
          </div>
        )}

        <div style={{ padding: '14px 16px 28px' }}>
          {!result ? (
            <Btn kind="accent" onClick={spin}>{spinning ? 'Spinning…' : 'Spin wheel'}</Btn>
          ) : (
            <Btn kind="accent" onClick={onContinue}>Add to new shopping list</Btn>
          )}
        </div>
      </div>
    </PhoneShell>
  );
}

// ── Screen 17: Healthy groceries new shopping list ──────────────
const RECOVERY_DATA = [
  { cat: 'Breakfast recovery', hue: 50, items: [
    { name: 'Greek yogurt', qty: '500g', price: '€2.79', hue: 50 },
    { name: 'Mixed berries', qty: '300g', price: '€3.49', deal: '15% off', hue: 340 },
    { name: 'Rolled oats', qty: '500g', price: '€1.89', hue: 35 },
  ]},
  { cat: 'Light lunch', hue: 110, items: [
    { name: 'Mixed greens', qty: '200g', price: '€2.49', deal: '15% off', hue: 110 },
    { name: 'Grilled chicken', qty: '300g', price: '€4.99', hue: 30 },
    { name: 'Cherry tomatoes', qty: '250g', price: '€1.99', hue: 0 },
  ]},
  { cat: 'Drinks', hue: 200, items: [
    { name: 'Mineral water 1.5L', qty: '6 pack', price: '€3.49', hue: 200 },
    { name: 'Fresh orange juice', qty: '1L', price: '€2.99', hue: 30 },
  ]},
  { cat: 'Healthy snacks', hue: 80, items: [
    { name: 'Almonds', qty: '200g', price: '€3.99', hue: 30 },
    { name: 'Banana (4 pcs)', qty: '~600g', price: '€1.29', hue: 50 },
  ]},
];

function S17_RecoveryList({ onBack, onRestart }) {
  return (
    <PhoneShell>
      <Nav title="New Shopping List" onBack={onBack} right="Done" />
      <div style={{ flex: 1, overflow: 'auto', background: BRAND.bg }}>
        <div style={{ padding: '14px 16px 0' }}>
          <Pill bg={BRAND.greenSoft} fg={BRAND.green}>★ COUPON APPLIED</Pill>
          <div style={{ fontSize: 26, fontWeight: 700, color: BRAND.ink, letterSpacing: -0.6, marginTop: 12, lineHeight: 1.15 }}>
            Healthy groceries added.
          </div>
          <div style={{ fontSize: 14, color: BRAND.muted, marginTop: 4 }}>Your recovery meal list is ready.</div>

          {/* Summary */}
          <div style={{ marginTop: 16, padding: 16, background: '#fff', borderRadius: 16, border: `0.5px solid ${BRAND.line}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontSize: 17, fontWeight: 700, color: BRAND.ink }}>Recovery Meal</div>
              <Pill bg={BRAND.greenSoft} fg={BRAND.green}>−15%</Pill>
            </div>
            <div style={{ fontSize: 12, color: BRAND.muted, marginTop: 2 }}>Easy + healthy · 10 items</div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 12 }}>
              <span style={{ fontSize: 13, color: BRAND.muted, textDecoration: 'line-through' }}>€29.40</span>
              <span style={{ fontSize: 24, fontWeight: 700, color: BRAND.ink, letterSpacing: -0.5 }}>€24.99</span>
            </div>
          </div>
        </div>

        <div style={{ padding: '16px 16px 16px' }}>
          {RECOVERY_DATA.map(sec => (
            <div key={sec.cat} style={{
              background: '#fff', borderRadius: 16, marginBottom: 10,
              border: `0.5px solid ${BRAND.line}`, overflow: 'hidden',
            }}>
              <div style={{ padding: '12px 16px 8px', display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: `hsl(${sec.hue}, 60%, 55%)` }} />
                <span style={{ fontSize: 14, fontWeight: 700, color: BRAND.ink }}>{sec.cat}</span>
                <span style={{ fontSize: 12, color: BRAND.muted, marginLeft: 'auto' }}>{sec.items.length} items</span>
              </div>
              {sec.items.map((p, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', gap: 12, padding: '10px 16px',
                  borderTop: `0.5px solid ${BRAND.line}`,
                }}>
                  <ProdImg size={44} hue={p.hue} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, color: BRAND.ink }}>{p.name}</div>
                    <div style={{ fontSize: 12, color: BRAND.muted }}>{p.qty}</div>
                    {p.deal && <div style={{ marginTop: 4 }}><Pill bg={BRAND.greenSoft} fg={BRAND.green} style={{ fontSize: 10 }}>★ {p.deal}</Pill></div>}
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: BRAND.ink }}>{p.price}</div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: '12px 16px 28px', background: '#fff', borderTop: `0.5px solid ${BRAND.line}` }}>
        <Btn kind="accent" onClick={onRestart}>Choose delivery, pick-up or store</Btn>
        <button onClick={onRestart} style={{
          marginTop: 8, width: '100%', height: 44, border: 'none', background: 'transparent',
          color: BRAND.muted, fontSize: 15, fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit',
        }}>Save for later · Restart demo ↻</button>
      </div>
    </PhoneShell>
  );
}

Object.assign(window, { S13_PostMatch, S14_Deal, S15_Recovery, S16_Wheel, S17_RecoveryList });
