// Screens 7-12: Store availability, mode picker, smart route, item collection, checkout, scan & pay

// ── Screen 7: Store availability + directions ───────────────────
function S7_Store({ onContinue, onBack }) {
  return (
    <PhoneShell>
      <Nav title="Your FRESH Store" onBack={onBack} />
      <div style={{ flex: 1, overflow: 'auto', background: BRAND.bg }}>
        {/* Map preview */}
        <div style={{
          height: 180, position: 'relative', overflow: 'hidden',
          background: `linear-gradient(180deg, #e8eef1 0%, #d9e2e8 100%)`,
        }}>
          {/* roads */}
          <svg width="100%" height="100%" viewBox="0 0 390 180" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0 }}>
            <path d="M0 90 L160 90 L180 60 L390 60" stroke="#fff" strokeWidth="14" fill="none" strokeLinejoin="round"/>
            <path d="M180 0 L180 60 M180 60 L180 180" stroke="#fff" strokeWidth="10" fill="none"/>
            <path d="M40 30 L120 30 L120 130 L300 130" stroke="#fff" strokeWidth="6" fill="none" strokeLinejoin="round" opacity="0.7"/>
            <rect x="20" y="100" width="50" height="32" rx="3" fill="#cfd9df"/>
            <rect x="200" y="20" width="60" height="28" rx="3" fill="#cfd9df"/>
            <rect x="220" y="100" width="50" height="20" rx="3" fill="#cfd9df"/>
            <rect x="300" y="80" width="60" height="40" rx="3" fill="#cfd9df"/>
            {/* user dot */}
            <circle cx="60" cy="120" r="8" fill="#0a84ff" opacity="0.25"/>
            <circle cx="60" cy="120" r="4" fill="#0a84ff" stroke="#fff" strokeWidth="1.5"/>
            {/* store pin */}
            <path d="M260 65 a14 14 0 1 0 -28 0 c0 10 14 24 14 24 s14 -14 14 -24z" fill={BRAND.red}/>
            <circle cx="246" cy="65" r="5" fill="#fff"/>
          </svg>
        </div>

        <div style={{ padding: '16px 16px 0' }}>
          <div style={{ fontSize: 24, fontWeight: 700, color: BRAND.ink, letterSpacing: -0.5 }}>Your basket is available here</div>

          <div style={{
            marginTop: 14, padding: 16, background: '#fff', borderRadius: 16,
            border: `0.5px solid ${BRAND.line}`,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 44, height: 44, borderRadius: 11, background: BRAND.redSoft, color: BRAND.red, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, fontWeight: 700 }}>F</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 16, fontWeight: 700, color: BRAND.ink }}>FRESH Marktstraße</div>
                <div style={{ fontSize: 12, color: BRAND.muted, marginTop: 1 }}>Marktstraße 14, Rheinstadt</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
              <Pill bg={BRAND.greenSoft} fg={BRAND.green}>Open until 22:00</Pill>
              <Pill bg={BRAND.bg} fg={BRAND.ink2}>8 min away</Pill>
            </div>
          </div>

          {/* Availability status */}
          <div style={{ marginTop: 14, padding: 16, background: '#fff', borderRadius: 16, border: `0.5px solid ${BRAND.line}` }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: BRAND.ink }}>Basket availability</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 12 }}>
              <div style={{ flex: 1, height: 8, borderRadius: 4, background: BRAND.bg, overflow: 'hidden' }}>
                <div style={{ width: '88%', height: '100%', background: BRAND.green }} />
              </div>
              <div style={{ fontSize: 13, fontWeight: 600, color: BRAND.ink }}>14 / 16</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 12 }}>
              <div style={{ fontSize: 13, color: BRAND.ink2, display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ color: BRAND.green, fontSize: 14 }}>✓</span> 14 items available
              </div>
              <div style={{ fontSize: 13, color: BRAND.ink2, display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ color: BRAND.amber, fontSize: 14 }}>!</span> 2 items need replacement
              </div>
              <div style={{ fontSize: 13, color: BRAND.ink2, display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ color: BRAND.red, fontSize: 14 }}>★</span> All deals still active today
              </div>
            </div>
          </div>

          {/* Replacement hint */}
          <div style={{
            marginTop: 14, padding: 14, background: BRAND.amberSoft, borderRadius: 14,
          }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: BRAND.amber, letterSpacing: 0.2 }}>NEEDS REPLACEMENT</div>
            <div style={{ fontSize: 14, fontWeight: 600, color: BRAND.ink, marginTop: 4 }}>Tortilla chips unavailable</div>
            <div style={{ fontSize: 12, color: BRAND.ink2, marginTop: 4, lineHeight: 1.4 }}>
              We found a similar deal at this store: Nacho chips 300g — same price.
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
              <button style={{ padding: '7px 12px', borderRadius: 999, border: `1px solid ${BRAND.amber}`, background: '#fff', color: BRAND.amber, fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>Replace</button>
              <button style={{ padding: '7px 12px', borderRadius: 999, border: 'none', background: 'transparent', color: BRAND.ink2, fontSize: 12, fontWeight: 500, cursor: 'pointer' }}>Find at another store</button>
            </div>
          </div>
        </div>
        <div style={{ height: 16 }} />
      </div>

      <div style={{ padding: '12px 16px 28px', background: '#fff', borderTop: `0.5px solid ${BRAND.line}` }}>
        <Btn kind="accent" onClick={onContinue}>Start smart shopping route</Btn>
        <button style={{
          marginTop: 8, width: '100%', height: 44, border: 'none', background: 'transparent',
          color: BRAND.red, fontSize: 15, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit',
        }}>Open in Maps</button>
      </div>
    </PhoneShell>
  );
}

// ── Screen 8: Choose shopping mode ──────────────────────────────
function S8_Mode({ onContinue, onBack, mode, setMode }) {
  return (
    <PhoneShell>
      <Nav title="In-store shopping" onBack={onBack} />
      <div style={{ flex: 1, overflow: 'auto', background: BRAND.bg, padding: '16px' }}>
        <div style={{ padding: '4px 4px 16px' }}>
          <div style={{ fontSize: 26, fontWeight: 700, color: BRAND.ink, letterSpacing: -0.6 }}>How do you want to shop today?</div>
          <div style={{ fontSize: 14, color: BRAND.muted, marginTop: 6 }}>You can switch modes any time.</div>
        </div>

        {[
          {
            id: 'efficiency', title: 'Efficiency', emoji: '→',
            desc: 'Smart route through the store. Items grouped by the fastest path.',
            meta: '~12 min · 5 stops · zero backtracking',
            badge: { text: 'Recommended · Fastest', bg: BRAND.greenSoft, fg: BRAND.green },
            grad: 'linear-gradient(135deg, #f0f4f8, #d9e2e8)',
          },
          {
            id: 'explore', title: 'Explore mode', emoji: '✦',
            desc: 'Wander through the store and discover small match-day surprises.',
            meta: '~20 min · easter eggs · hidden coupons',
            badge: { text: '★ Includes easter eggs', bg: BRAND.amberSoft, fg: BRAND.amber },
            grad: `linear-gradient(135deg, ${BRAND.amberSoft}, #f8e8c8)`,
          },
        ].map(m => {
          const sel = mode === m.id;
          return (
            <button key={m.id} onClick={() => setMode(m.id)} style={{
              display: 'block', width: '100%', textAlign: 'left',
              background: '#fff', border: 'none', cursor: 'pointer',
              borderRadius: 20, padding: 0, marginBottom: 14, fontFamily: 'inherit', overflow: 'hidden',
              boxShadow: sel ? `0 0 0 2px ${BRAND.red}, 0 8px 24px rgba(0,0,0,0.06)` : `0 0 0 0.5px ${BRAND.line}`,
            }}>
              <div style={{ height: 96, background: m.grad, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ fontSize: 56, color: BRAND.ink, opacity: 0.85, fontWeight: 200 }}>{m.emoji}</div>
                {/* schematic */}
                {m.id === 'efficiency' && (
                  <svg width="100%" height="100%" viewBox="0 0 300 96" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, opacity: 0.35 }}>
                    <path d="M20 76 L80 76 L80 30 L160 30 L160 70 L240 70 L240 24 L280 24" stroke={BRAND.ink} strokeWidth="2" fill="none" strokeDasharray="4 4"/>
                    <circle cx="20" cy="76" r="5" fill={BRAND.red}/>
                    <circle cx="80" cy="30" r="4" fill={BRAND.ink}/>
                    <circle cx="160" cy="70" r="4" fill={BRAND.ink}/>
                    <circle cx="240" cy="24" r="4" fill={BRAND.ink}/>
                    <circle cx="280" cy="24" r="5" fill={BRAND.green}/>
                  </svg>
                )}
                {m.id === 'explore' && (
                  <svg width="100%" height="100%" viewBox="0 0 300 96" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, opacity: 0.4 }}>
                    {[...Array(8)].map((_, i) => (
                      <text key={i} x={20 + i * 36} y={20 + (i % 3) * 30} fontSize={i % 2 ? 12 : 16} fill={BRAND.amber}>✦</text>
                    ))}
                  </svg>
                )}
              </div>

              <div style={{ padding: 18 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ fontSize: 19, fontWeight: 700, color: BRAND.ink, letterSpacing: -0.4 }}>{m.title}</div>
                  <div style={{
                    width: 22, height: 22, borderRadius: '50%',
                    border: `1.5px solid ${sel ? BRAND.red : BRAND.line}`,
                    background: sel ? BRAND.red : 'transparent',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    {sel && <svg width="12" height="9" viewBox="0 0 12 9"><path d="M1 4l4 4 6-7" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                  </div>
                </div>
                <div style={{ fontSize: 13.5, color: BRAND.muted, marginTop: 6, lineHeight: 1.4 }}>{m.desc}</div>
                <div style={{ display: 'flex', gap: 6, marginTop: 12 }}>
                  <Pill bg={m.badge.bg} fg={m.badge.fg}>{m.badge.text}</Pill>
                </div>
                <div style={{ fontSize: 12, color: BRAND.muted, marginTop: 10 }}>{m.meta}</div>
              </div>
            </button>
          );
        })}
      </div>

      <div style={{ padding: '12px 16px 28px', background: '#fff', borderTop: `0.5px solid ${BRAND.line}` }}>
        <Btn kind="accent" onClick={() => onContinue(mode)}>Start shopping</Btn>
      </div>
    </PhoneShell>
  );
}

// ── Screen 9: Smart route through store ─────────────────────────
function S9_Route({ onContinue, onBack, mode = 'efficiency' }) {
  const stops = [
    { n: 1, aisle: 3, name: 'Drinks', items: 4, dur: '3 min', hue: 200 },
    { n: 2, aisle: 5, name: 'Snacks', items: 4, dur: '2 min', hue: 35 },
    { n: 3, aisle: 8, name: 'Frozen / easy meals', items: 3, dur: '3 min', hue: 220 },
    { n: 4, aisle: 10, name: 'Extras', items: 3, dur: '2 min', hue: 280 },
    { n: 5, aisle: '—', name: 'Scan & Pay', items: 0, dur: '2 min', hue: 0, finish: true },
  ];
  return (
    <PhoneShell>
      <Nav title="Smart Route" onBack={onBack} right="Map" />
      <div style={{ flex: 1, overflow: 'auto', background: BRAND.bg }}>
        {/* Top status */}
        <div style={{ padding: '14px 16px 0' }}>
          <div style={{
            background: '#fff', borderRadius: 16, padding: 16, border: `0.5px solid ${BRAND.line}`,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ fontSize: 11, color: BRAND.muted, textTransform: 'uppercase', letterSpacing: 0.4, fontWeight: 600 }}>Now</div>
                <div style={{ fontSize: 18, fontWeight: 700, color: BRAND.ink, marginTop: 2 }}>Start at entrance</div>
              </div>
              {mode === 'explore' && <Pill bg={BRAND.amberSoft} fg={BRAND.amber}>✦ Explore</Pill>}
            </div>
            <div style={{ display: 'flex', gap: 18, marginTop: 16 }}>
              <div>
                <div style={{ fontSize: 11, color: BRAND.muted, textTransform: 'uppercase', letterSpacing: 0.4 }}>Items</div>
                <div style={{ fontSize: 22, fontWeight: 700, color: BRAND.ink, letterSpacing: -0.5 }}>0 / 14</div>
              </div>
              <div style={{ width: 0.5, background: BRAND.line }} />
              <div>
                <div style={{ fontSize: 11, color: BRAND.muted, textTransform: 'uppercase', letterSpacing: 0.4 }}>Estimated time</div>
                <div style={{ fontSize: 22, fontWeight: 700, color: BRAND.ink, letterSpacing: -0.5 }}>~12 min</div>
              </div>
            </div>
            <div style={{ marginTop: 14, height: 6, borderRadius: 3, background: BRAND.bg, overflow: 'hidden' }}>
              <div style={{ width: '0%', height: '100%', background: BRAND.red }} />
            </div>
          </div>
        </div>

        {/* Map sketch */}
        <div style={{ padding: '14px 16px 0' }}>
          <div style={{
            background: '#fff', borderRadius: 16, padding: 14, border: `0.5px solid ${BRAND.line}`, height: 170, position: 'relative', overflow: 'hidden',
          }}>
            <svg width="100%" height="100%" viewBox="0 0 350 140" style={{ position: 'absolute', inset: 14 }}>
              {/* aisles */}
              {[0, 1, 2, 3, 4].map(i => (
                <rect key={i} x={20 + i * 60} y={20} width="36" height="100" rx="3" fill={BRAND.bg}/>
              ))}
              {/* labels */}
              {['A1', 'A3', 'A5', 'A8', 'A10'].map((a, i) => (
                <text key={a} x={38 + i * 60} y={75} textAnchor="middle" fontSize="10" fill={BRAND.muted} fontWeight="600">{a}</text>
              ))}
              {/* path */}
              <path d="M10 130 L78 130 L78 100 L138 100 L138 80 L198 80 L198 60 L258 60 L258 40 L318 40 L318 20"
                stroke={BRAND.red} strokeWidth="2.5" fill="none" strokeDasharray="5 4" strokeLinecap="round"/>
              {/* dots */}
              {[[10, 130, 'Start'], [78, 100, '1'], [138, 80, '2'], [198, 60, '3'], [258, 40, '4'], [318, 20, '✓']].map(([x, y, l], i) => (
                <g key={i}>
                  <circle cx={x} cy={y} r="9" fill={i === 0 ? BRAND.green : i === 5 ? BRAND.ink : BRAND.red}/>
                  <text x={x} y={y + 3} textAnchor="middle" fontSize="9" fill="#fff" fontWeight="700">{l}</text>
                </g>
              ))}
            </svg>
          </div>
        </div>

        {/* Stop list */}
        <div style={{ padding: '14px 16px 16px' }}>
          <div style={{ fontSize: 13, color: BRAND.muted, fontWeight: 600, padding: '0 4px 8px', textTransform: 'uppercase', letterSpacing: 0.4 }}>Route stops</div>
          <div style={{ background: '#fff', borderRadius: 16, border: `0.5px solid ${BRAND.line}`, overflow: 'hidden' }}>
            {stops.map((s, i, a) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '14px 14px',
                borderBottom: i < a.length - 1 ? `0.5px solid ${BRAND.line}` : 'none',
              }}>
                <div style={{
                  width: 32, height: 32, borderRadius: '50%',
                  background: s.finish ? BRAND.ink : BRAND.redSoft,
                  color: s.finish ? '#fff' : BRAND.red,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 14, fontWeight: 700, flexShrink: 0,
                }}>{s.finish ? '✓' : s.n}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 15, fontWeight: 600, color: BRAND.ink }}>{s.name}</div>
                  <div style={{ fontSize: 12, color: BRAND.muted, marginTop: 1 }}>
                    {s.finish ? 'Checkout' : `Aisle ${s.aisle} · ${s.items} items · ${s.dur}`}
                  </div>
                </div>
                {!s.finish && <div style={{ width: 8, height: 8, borderRadius: '50%', background: `hsl(${s.hue}, 60%, 55%)` }} />}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ padding: '12px 16px 28px', background: '#fff', borderTop: `0.5px solid ${BRAND.line}` }}>
        <Btn kind="accent" onClick={onContinue}>Start route</Btn>
      </div>
    </PhoneShell>
  );
}

// ── Screen 10: Item collection ──────────────────────────────────
function S10_Collect({ onContinue, onBack }) {
  const [items, setItems] = React.useState([
    { name: 'Pilsner 6-pack', loc: 'Aisle 3 · Shelf B', price: '€5.99', deal: 'Match deal −€1', hue: 35, status: 'done' },
    { name: 'Sparkling water 1.5L', loc: 'Aisle 3 · Shelf D', price: '€0.79', hue: 200, status: 'done' },
    { name: 'Cola classic 1.5L', loc: 'Aisle 3 · Shelf D', price: '€1.49', deal: '−€0.50', hue: 0, status: 'done' },
    { name: 'Apple spritzer 1L', loc: 'Aisle 3 · Shelf E', price: '€1.29', hue: 60, status: 'current' },
  ]);
  const handleAdd = (i) => {
    setItems(p => p.map((x, j) => j === i ? { ...x, status: 'done' } : x));
  };
  return (
    <PhoneShell>
      <Nav title="Aisle 3 · Drinks" onBack={onBack} right="List" />
      <div style={{ flex: 1, overflow: 'auto', background: BRAND.bg }}>
        {/* Sticky progress */}
        <div style={{ padding: '12px 16px 0', position: 'sticky', top: 0, background: BRAND.bg, zIndex: 5 }}>
          <div style={{ background: '#fff', borderRadius: 14, padding: '12px 14px', border: `0.5px solid ${BRAND.line}`, display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 44, height: 44, borderRadius: '50%',
              background: `conic-gradient(${BRAND.red} 0 ${(3/14)*360}deg, ${BRAND.line} 0)`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: BRAND.ink }}>3/14</div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: BRAND.ink }}>Stop 1 of 5 · Drinks</div>
              <div style={{ fontSize: 12, color: BRAND.muted, marginTop: 1 }}>Next: Snacks (Aisle 5)</div>
            </div>
            <div style={{ padding: '6px 10px', borderRadius: 999, background: BRAND.bg, fontSize: 11, fontWeight: 600, color: BRAND.ink2 }}>~9 min left</div>
          </div>
        </div>

        <div style={{ padding: '16px 16px 16px' }}>
          {items.map((p, i) => {
            const done = p.status === 'done';
            const cur = p.status === 'current';
            return (
              <div key={i} style={{
                background: '#fff', borderRadius: 16, padding: 14,
                marginBottom: 10, border: `0.5px solid ${BRAND.line}`,
                opacity: done ? 0.55 : 1, position: 'relative',
                boxShadow: cur ? `0 0 0 2px ${BRAND.red}, 0 8px 24px rgba(204,8,20,0.10)` : 'none',
              }}>
                <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <ProdImg size={56} hue={p.hue} />
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div style={{ fontSize: 14, fontWeight: 700, color: BRAND.ink, textDecoration: done ? 'line-through' : 'none' }}>{p.name}</div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: BRAND.ink }}>{p.price}</div>
                    </div>
                    <div style={{ fontSize: 12, color: BRAND.muted, marginTop: 2, display: 'flex', alignItems: 'center', gap: 4 }}>
                      <svg width="10" height="13" viewBox="0 0 10 13"><path d="M5 0a5 5 0 015 5c0 4-5 8-5 8S0 9 0 5a5 5 0 015-5z" fill={BRAND.muted}/></svg>
                      {p.loc}
                    </div>
                    {p.deal && <div style={{ marginTop: 6 }}><Pill bg={BRAND.redSoft} fg={BRAND.red} style={{ fontSize: 10 }}>★ {p.deal}</Pill></div>}
                  </div>
                </div>
                {cur && (
                  <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                    <button onClick={() => handleAdd(i)} style={{
                      flex: 1, height: 42, borderRadius: 10, border: 'none', background: BRAND.red, color: '#fff',
                      fontSize: 14, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                    }}>
                      <svg width="14" height="14" viewBox="0 0 14 14"><path d="M7 1v12M1 7h12" stroke="#fff" strokeWidth="2" strokeLinecap="round"/></svg>
                      Add to basket
                    </button>
                    <button style={{
                      width: 42, height: 42, borderRadius: 10, border: `1px solid ${BRAND.line}`, background: '#fff',
                      color: BRAND.ink2, cursor: 'pointer',
                    }}>
                      <svg width="18" height="18" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3" stroke="currentColor" strokeWidth="1.6" fill="none"/><path d="M9 12l3 3 5-6" stroke="currentColor" strokeWidth="1.6" fill="none"/></svg>
                    </button>
                    <button style={{
                      width: 42, height: 42, borderRadius: 10, border: `1px solid ${BRAND.line}`, background: '#fff',
                      color: BRAND.ink2, cursor: 'pointer', fontSize: 16,
                    }}>↻</button>
                  </div>
                )}
                {done && (
                  <div style={{ position: 'absolute', top: 10, right: 10, width: 24, height: 24, borderRadius: '50%', background: BRAND.green, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="12" height="9" viewBox="0 0 12 9"><path d="M1 4l4 4 6-7" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                )}
              </div>
            );
          })}

          {/* Inline replacement card */}
          <div style={{ background: BRAND.amberSoft, borderRadius: 16, padding: 14, marginTop: 4 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: BRAND.amber, letterSpacing: 0.4 }}>NOT AVAILABLE</div>
            <div style={{ display: 'flex', gap: 12, marginTop: 8, alignItems: 'flex-start' }}>
              <ProdImg size={48} hue={40} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: BRAND.ink }}>Tortilla chips → Nacho chips</div>
                <div style={{ fontSize: 12, color: BRAND.ink2, marginTop: 3, lineHeight: 1.4 }}>
                  We found the next best option · same price · in stock at this aisle.
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
              <button style={{ flex: 1, padding: '8px 12px', borderRadius: 10, border: 'none', background: BRAND.amber, color: '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>Use replacement</button>
              <button style={{ padding: '8px 12px', borderRadius: 10, border: `1px solid ${BRAND.line}`, background: '#fff', color: BRAND.ink2, fontSize: 13, fontWeight: 500, cursor: 'pointer' }}>Skip</button>
            </div>
          </div>
        </div>
      </div>

      <div style={{ padding: '12px 16px 28px', background: '#fff', borderTop: `0.5px solid ${BRAND.line}` }}>
        <Btn kind="accent" onClick={onContinue}>Continue to checkout</Btn>
      </div>
    </PhoneShell>
  );
}

// ── Screen 11: Basket ready / Scan & Pay ────────────────────────
function S11_Checkout({ onContinue, onBack }) {
  return (
    <PhoneShell>
      <Nav title="Checkout" onBack={onBack} />
      <div style={{ flex: 1, overflow: 'auto', background: BRAND.bg, padding: '16px' }}>
        <div style={{ padding: '4px 4px 16px' }}>
          <div style={{ fontSize: 26, fontWeight: 700, color: BRAND.ink, letterSpacing: -0.6, lineHeight: 1.15 }}>Your match basket<br/>is complete.</div>
        </div>

        {/* Summary */}
        <div style={{ background: '#fff', borderRadius: 18, padding: 18, border: `0.5px solid ${BRAND.line}` }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: BRAND.ink2, marginBottom: 8 }}>
            <span>Items (14)</span>
            <span>€31.55</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: BRAND.green, fontWeight: 600, marginBottom: 8 }}>
            <span>★ Match-day deals</span>
            <span>−€3.50</span>
          </div>
          <div style={{ height: 0.5, background: BRAND.line, margin: '12px 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span style={{ fontSize: 17, fontWeight: 700, color: BRAND.ink }}>Total</span>
            <span style={{ fontSize: 28, fontWeight: 700, color: BRAND.ink, letterSpacing: -0.6 }}>€28.05</span>
          </div>
        </div>

        {/* Checklist */}
        <div style={{ marginTop: 14, background: '#fff', borderRadius: 16, padding: 14, border: `0.5px solid ${BRAND.line}` }}>
          {[
            'All 14 items collected',
            'Coupons applied',
            'Substitutions confirmed',
            'Basket ready for checkout',
          ].map((t, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '7px 0' }}>
              <div style={{ width: 22, height: 22, borderRadius: '50%', background: BRAND.greenSoft, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="11" height="9" viewBox="0 0 12 9"><path d="M1 4l4 4 6-7" stroke={BRAND.green} strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
              <span style={{ fontSize: 14, color: BRAND.ink2 }}>{t}</span>
            </div>
          ))}
        </div>

        {/* Payment method */}
        <div style={{ marginTop: 14, background: '#fff', borderRadius: 16, padding: 14, border: `0.5px solid ${BRAND.line}`, display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 44, height: 32, borderRadius: 6, background: BRAND.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 11, fontWeight: 700 }}>Pay</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: BRAND.ink }}>Apple Pay</div>
            <div style={{ fontSize: 12, color: BRAND.muted }}>Visa •• 4521</div>
          </div>
          <div style={{ fontSize: 14, color: BRAND.red, fontWeight: 500 }}>Change</div>
        </div>
      </div>

      <div style={{ padding: '12px 16px 28px', background: '#fff', borderTop: `0.5px solid ${BRAND.line}` }}>
        <Btn kind="accent" onClick={onContinue}>Check out with Scan & Pay</Btn>
        <button style={{
          marginTop: 8, width: '100%', height: 44, border: 'none', background: 'transparent',
          color: BRAND.muted, fontSize: 15, fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit',
        }}>Review basket</button>
      </div>
    </PhoneShell>
  );
}

// ── Screen 12: Scan & Pay (camera) ──────────────────────────────
function S12_Scan({ onContinue, onBack }) {
  const [paying, setPaying] = React.useState(false);
  const [done, setDone] = React.useState(false);

  const startPay = () => {
    setPaying(true);
    setTimeout(() => setDone(true), 1500);
    setTimeout(() => onContinue(), 3200);
  };

  if (done) {
    return (
      <PhoneShell dark={true} statusDark={true}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 24, background: 'linear-gradient(180deg, #0a0a12 0%, #1a1d2e 100%)', position: 'relative' }}>
          {/* confetti */}
          {[...Array(12)].map((_, i) => (
            <div key={i} style={{
              position: 'absolute',
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 100}%`,
              width: 6, height: 14, borderRadius: 1,
              background: ['#cc0814', '#ffcb47', '#1d8a4d', '#4f8df7'][i % 4],
              transform: `rotate(${i * 30}deg)`,
              animation: `confetti 1.4s ease-out`,
              animationDelay: `${i * 0.05}s`,
              opacity: 0.85,
            }}/>
          ))}
          <div style={{ width: 96, height: 96, borderRadius: '50%', background: BRAND.green, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="56" height="42" viewBox="0 0 36 28"><path d="M2 14l10 10L34 4" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, color: '#fff', letterSpacing: -0.5, marginTop: 24, textAlign: 'center' }}>You're ready for match day ⚽</div>
          <div style={{ fontSize: 15, color: 'rgba(255,255,255,0.7)', marginTop: 8, textAlign: 'center' }}>Receipt saved · €28.05 paid</div>
          <style>{`@keyframes confetti{0%{transform:translateY(-100px) rotate(0)}100%{transform:translateY(400px) rotate(720deg)}}`}</style>
        </div>
      </PhoneShell>
    );
  }

  return (
    <PhoneShell dark={true} statusDark={true}>
      <Nav title="Scan & Pay" dark={true} transparent={true} onBack={onBack} />
      {/* Camera viewfinder */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#000', position: 'relative' }}>
        <div style={{ flex: 1, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {/* fake camera background */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'radial-gradient(ellipse at center, #2a2d3a 0%, #0a0a14 80%)',
          }} />
          {/* shelf hint */}
          <svg width="100%" height="100%" viewBox="0 0 390 500" preserveAspectRatio="xMidYMid slice" style={{ position: 'absolute', inset: 0, opacity: 0.35 }}>
            <rect x="40" y="100" width="80" height="120" rx="4" fill="#3a3d4a"/>
            <rect x="140" y="120" width="60" height="100" rx="4" fill="#3a3d4a"/>
            <rect x="220" y="90" width="80" height="130" rx="4" fill="#3a3d4a"/>
            <rect x="60" y="280" width="280" height="6" fill="#2a2d3a"/>
          </svg>

          {/* viewfinder corners */}
          <div style={{ position: 'relative', width: 240, height: 240 }}>
            {[[0,0,'tl'],[1,0,'tr'],[0,1,'bl'],[1,1,'br']].map(([x,y,k]) => (
              <div key={k} style={{
                position: 'absolute',
                left: x ? 'auto' : 0, right: x ? 0 : 'auto',
                top: y ? 'auto' : 0, bottom: y ? 0 : 'auto',
                width: 36, height: 36,
                borderTop: y ? 'none' : '3px solid #fff',
                borderBottom: y ? '3px solid #fff' : 'none',
                borderLeft: x ? 'none' : '3px solid #fff',
                borderRight: x ? '3px solid #fff' : 'none',
                borderRadius: x === 0 && y === 0 ? '8px 0 0 0' : x === 1 && y === 0 ? '0 8px 0 0' : x === 0 && y === 1 ? '0 0 0 8px' : '0 0 8px 0',
              }}/>
            ))}
            {/* scanning line */}
            <div style={{
              position: 'absolute', left: 8, right: 8, height: 2,
              background: 'linear-gradient(90deg, transparent, #ff3b3b, transparent)',
              boxShadow: '0 0 12px #ff3b3b',
              animation: 'scanLine 2.4s ease-in-out infinite',
              top: '50%',
            }}/>
            <style>{`@keyframes scanLine{0%,100%{top:8%}50%{top:88%}}`}</style>
          </div>

          <div style={{ position: 'absolute', bottom: 20, left: 0, right: 0, textAlign: 'center', color: '#fff', fontSize: 13, fontWeight: 500, letterSpacing: 0.3 }}>
            Point camera at shelf to verify items
          </div>
        </div>

        {/* Bottom payment sheet */}
        <div style={{
          background: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24,
          padding: '20px 18px 28px',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 4 }}>
            <span style={{ fontSize: 14, color: BRAND.muted }}>14 items · 32 PointsBoost</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span style={{ fontSize: 17, fontWeight: 700, color: BRAND.ink }}>Total</span>
            <span style={{ fontSize: 32, fontWeight: 700, color: BRAND.ink, letterSpacing: -0.6 }}>€28.05</span>
          </div>

          <button onClick={startPay} disabled={paying} style={{
            width: '100%', height: 54, borderRadius: 14, border: 'none',
            background: '#000', color: '#fff', cursor: paying ? 'default' : 'pointer',
            fontSize: 17, fontWeight: 600, fontFamily: 'inherit', marginTop: 14,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            position: 'relative', overflow: 'hidden',
          }}>
            {paying ? (
              <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ width: 18, height: 18, borderRadius: '50%', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', animation: 'spin 0.7s linear infinite' }}/>
                Authenticating with Face ID
              </span>
            ) : (
              <>
                <svg width="20" height="24" viewBox="0 0 20 24" fill="#fff"><path d="M14 2c0 2-2 4-4 4s-4-2-4 4 2 6 4 6 4-4 4-6V2zM4 14c0 4 4 8 6 8s6-4 6-8H4z"/></svg>
                <span>Pay with Apple Pay</span>
              </>
            )}
          </button>
          <button style={{
            marginTop: 8, width: '100%', height: 36, border: 'none', background: 'transparent',
            color: BRAND.muted, fontSize: 14, fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit',
          }}>Change payment method</button>
          <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
        </div>
      </div>
    </PhoneShell>
  );
}

Object.assign(window, { S7_Store, S8_Mode, S9_Route, S10_Collect, S11_Checkout, S12_Scan });
