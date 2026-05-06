// Screens 1-6: Lock screen, Home, Setup, Basket, List, Fulfillment

// ── Screen 1: Lock screen with push notification ────────────────
function S1_Lock({ onTap }) {
  const time = '21:47';
  return (
    <PhoneShell dark={true} statusDark={true} onTap={onTap}>
      {/* Wallpaper */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at 30% 20%, #2a3a55 0%, #0d1220 60%, #050810 100%)',
      }} />

      <div style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '20px 16px 0' }}>
        {/* lock icon */}
        <svg width="14" height="18" viewBox="0 0 14 18" style={{ marginTop: 38, opacity: 0.85 }}>
          <path d="M3 8V5a4 4 0 018 0v3" stroke="#fff" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
          <rect x="1.5" y="8" width="11" height="9" rx="2" fill="#fff"/>
        </svg>

        {/* Time */}
        <div style={{
          color: '#fff', fontSize: 88, fontWeight: 200, letterSpacing: -2,
          marginTop: 8, lineHeight: 1, fontFamily: '-apple-system, system-ui',
        }}>9:41</div>
        <div style={{ color: '#fff', fontSize: 22, fontWeight: 500, marginTop: 2, opacity: 0.95 }}>
          Friday, October 24
        </div>

        {/* Notification */}
        <div style={{
          marginTop: 'auto', marginBottom: 100, width: '100%',
          background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(40px) saturate(180%)',
          WebkitBackdropFilter: 'blur(40px) saturate(180%)',
          borderRadius: 20, padding: '12px 14px', color: '#fff',
          border: '0.5px solid rgba(255,255,255,0.2)',
          animation: 'notifSlide 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) 0.4s both',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
            <div style={{
              width: 38, height: 38, borderRadius: 9, background: BRAND.red,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 800, fontSize: 18, color: '#fff', letterSpacing: -0.5,
            }}>F</div>
            <div style={{ flex: 1, fontSize: 13, fontWeight: 500, opacity: 0.95, letterSpacing: 0.2, textTransform: 'uppercase' }}>FRESH</div>
            <div style={{ fontSize: 13, opacity: 0.8 }}>now</div>
          </div>
          <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 2 }}>Match day tomorrow ⚽</div>
          <div style={{ fontSize: 15, lineHeight: 1.35, opacity: 0.95 }}>
            Tomorrow it's match day for your club {TEAM}. Let's prepare together.
          </div>

          <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
            <div style={{ flex: 1, height: 36, borderRadius: 10, background: 'rgba(255,255,255,0.22)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 600 }}>Plan basket</div>
            <div style={{ flex: 1, height: 36, borderRadius: 10, background: 'rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 500 }}>Remind me later</div>
          </div>
        </div>

        <div style={{ position: 'absolute', bottom: 40, color: '#fff', fontSize: 13, opacity: 0.8 }}>Tap notification to open</div>
      </div>

      <style>{`@keyframes notifSlide{0%{transform:translateY(-40px);opacity:0}100%{transform:translateY(0);opacity:1}}`}</style>
    </PhoneShell>
  );
}

// ── Screen 2: Home with Match Day hero ──────────────────────────
function S2_Home({ onContinue, onNav }) {
  return (
    <PhoneShell>
      {/* App header */}
      <div style={{ padding: '4px 20px 8px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#fff' }}>
        <Wordmark />
        <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
          <svg width="22" height="22" viewBox="0 0 24 24"><path d="M12 21s-7-4.5-7-11a4 4 0 017-2.5A4 4 0 0119 10c0 6.5-7 11-7 11z" stroke={BRAND.ink} strokeWidth="1.6" fill="none"/></svg>
          <svg width="22" height="22" viewBox="0 0 24 24"><path d="M18 9a6 6 0 10-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9z" stroke={BRAND.ink} strokeWidth="1.6" fill="none" strokeLinejoin="round"/></svg>
        </div>
      </div>

      <div style={{ flex: 1, overflow: 'auto', background: BRAND.bg }}>
        <div style={{ padding: '8px 16px 16px' }}>
          {/* Search */}
          <div style={{
            height: 40, borderRadius: 12, background: 'rgba(118,118,128,0.12)',
            display: 'flex', alignItems: 'center', padding: '0 12px', gap: 8,
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" stroke={BRAND.muted} strokeWidth="2" fill="none"/><path d="M21 21l-4.5-4.5" stroke={BRAND.muted} strokeWidth="2" strokeLinecap="round"/></svg>
            <span style={{ color: BRAND.muted, fontSize: 15 }}>Search products, recipes…</span>
          </div>
        </div>

        {/* Hero match day card */}
        <div style={{ padding: '0 16px' }}>
          <div style={{
            borderRadius: 22, overflow: 'hidden',
            background: `linear-gradient(155deg, ${BRAND.red} 0%, ${BRAND.redDark} 100%)`,
            color: '#fff', padding: '20px 20px 22px', position: 'relative',
            boxShadow: '0 8px 24px rgba(204,8,20,0.22)',
          }}>
            {/* deco circles */}
            <div style={{ position: 'absolute', right: -40, top: -40, width: 160, height: 160, borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }} />
            <div style={{ position: 'absolute', right: 30, bottom: -50, width: 110, height: 110, borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }} />

            <div style={{ position: 'relative' }}>
              <Pill bg="rgba(255,255,255,0.18)" fg="#fff">HIGHLIGHT</Pill>
              <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: -1, marginTop: 14, lineHeight: 1.05 }}>
                Match Day
              </div>
              <div style={{ fontSize: 16, fontWeight: 500, marginTop: 6, opacity: 0.95 }}>
                Get ready for {TEAM} tomorrow.
              </div>
              <div style={{ fontSize: 14, marginTop: 10, opacity: 0.85, lineHeight: 1.4 }}>
                Snacks, drinks and easy meals prepared for your match night.
              </div>

              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 14 }}>
                <Pill bg="rgba(255,255,255,0.18)" fg="#fff">★ Deals included</Pill>
                <Pill bg="rgba(255,255,255,0.18)" fg="#fff">⚡ Ready in 1 click</Pill>
                <Pill bg="rgba(255,255,255,0.18)" fg="#fff">Based on your shop</Pill>
              </div>

              <div style={{ display: 'flex', gap: 10, marginTop: 18 }}>
                <button onClick={(e) => { e.stopPropagation(); onContinue(); }} style={{
                  flex: 1, height: 46, borderRadius: 12, border: 'none', cursor: 'pointer',
                  background: '#fff', color: BRAND.red, fontWeight: 700, fontSize: 15, fontFamily: 'inherit',
                }}>Prepare my match day →</button>
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div style={{ display: 'flex', gap: 10, marginTop: 16, overflowX: 'auto' }}>
            {['Weekly deals', 'Recipes', 'Last order', 'Coupons'].map(t => (
              <div key={t} style={{
                flexShrink: 0, padding: '10px 14px', borderRadius: 12,
                background: '#fff', fontSize: 13, fontWeight: 500, color: BRAND.ink,
                border: `0.5px solid ${BRAND.line}`,
              }}>{t}</div>
            ))}
          </div>

          {/* Categories grid */}
          <div style={{ marginTop: 22, fontSize: 17, fontWeight: 700, color: BRAND.ink }}>Shop by category</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginTop: 10 }}>
            {[
              { name: 'Fresh', hue: 110 },
              { name: 'Drinks', hue: 200 },
              { name: 'Snacks', hue: 35 },
              { name: 'Frozen', hue: 220 },
              { name: 'Dairy', hue: 50 },
              { name: 'Bakery', hue: 25 },
            ].map((c, i) => (
              <div key={i} style={{
                background: '#fff', borderRadius: 14, padding: 12,
                border: `0.5px solid ${BRAND.line}`, height: 84,
                display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
              }}>
                <div style={{
                  width: 28, height: 28, borderRadius: 8,
                  background: `hsl(${c.hue}, 50%, 90%)`,
                }} />
                <div style={{ fontSize: 13, fontWeight: 600, color: BRAND.ink }}>{c.name}</div>
              </div>
            ))}
          </div>

          {/* Promo strip */}
          <div style={{
            marginTop: 18, padding: '14px 16px', borderRadius: 14,
            background: '#fff', border: `0.5px solid ${BRAND.line}`,
            display: 'flex', alignItems: 'center', gap: 12,
          }}>
            <div style={{ width: 44, height: 44, borderRadius: 10, background: BRAND.amberSoft, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>★</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: BRAND.ink }}>Member deals this week</div>
              <div style={{ fontSize: 12, color: BRAND.muted }}>32 offers available</div>
            </div>
            <svg width="8" height="14" viewBox="0 0 8 14"><path d="M1 1l6 6-6 6" stroke={BRAND.muted} strokeWidth="2" fill="none" strokeLinecap="round"/></svg>
          </div>
        </div>
        <div style={{ height: 16 }} />
      </div>

      <TabBar active="home" onNav={onNav} />
    </PhoneShell>
  );
}

// ── Screen 3: Match Day Setup (home or stadium) ─────────────────
function S3_Setup({ onContinue, choice, setChoice }) {
  return (
    <PhoneShell>
      <Nav title="Match Day" onBack={() => onContinue('back')} />
      <div style={{ flex: 1, overflow: 'auto', background: BRAND.bg, padding: '8px 16px 16px' }}>
        <div style={{ padding: '20px 4px 14px' }}>
          <div style={{ fontSize: 26, fontWeight: 700, color: BRAND.ink, letterSpacing: -0.6, lineHeight: 1.15 }}>
            How are you watching the match?
          </div>
          <div style={{ fontSize: 15, color: BRAND.muted, marginTop: 8, lineHeight: 1.4 }}>
            We'll prepare the right basket for your plan.
          </div>
        </div>

        {[
          {
            id: 'home', title: 'Watching at home',
            desc: 'Perfect for snacks, drinks and easy meals with friends.',
            badge: 'Best for group baskets',
            icon: (
              <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <rect x="6" y="14" width="36" height="22" rx="2"/>
                <path d="M19 36v6h10v-6"/>
                <circle cx="24" cy="25" r="3"/>
              </g>
            ),
          },
          {
            id: 'stadium', title: 'Going to the stadium',
            desc: 'Get quick pick-up options and items for the way.',
            badge: 'Best for on-the-go shopping',
            icon: (
              <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <ellipse cx="24" cy="26" rx="16" ry="8"/>
                <path d="M11 22c4-4 22-4 26 0M11 30c4 4 22 4 26 0"/>
                <circle cx="24" cy="26" r="2"/>
              </g>
            ),
          },
        ].map(card => {
          const sel = choice === card.id;
          return (
            <button key={card.id} onClick={() => setChoice(card.id)} style={{
              display: 'block', width: '100%', textAlign: 'left',
              background: '#fff', border: 'none', cursor: 'pointer',
              borderRadius: 18, padding: '18px 18px',
              marginBottom: 12, fontFamily: 'inherit',
              boxShadow: sel
                ? `0 0 0 2px ${BRAND.red}, 0 4px 12px rgba(204,8,20,0.12)`
                : `0 0 0 0.5px ${BRAND.line}`,
              transition: 'box-shadow 0.18s',
            }}>
              <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                <div style={{
                  width: 56, height: 56, borderRadius: 14, flexShrink: 0,
                  background: sel ? BRAND.redSoft : BRAND.bg,
                  color: sel ? BRAND.red : BRAND.ink2,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <svg width="32" height="32" viewBox="0 0 48 48">{card.icon}</svg>
                </div>
                <div style={{ flex: 1, paddingTop: 2 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ fontSize: 17, fontWeight: 700, color: BRAND.ink, letterSpacing: -0.3 }}>{card.title}</div>
                    <div style={{
                      width: 22, height: 22, borderRadius: '50%',
                      border: `1.5px solid ${sel ? BRAND.red : BRAND.line}`,
                      background: sel ? BRAND.red : 'transparent',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      {sel && <svg width="12" height="9" viewBox="0 0 12 9"><path d="M1 4l4 4 6-7" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                    </div>
                  </div>
                  <div style={{ fontSize: 13.5, color: BRAND.muted, marginTop: 4, lineHeight: 1.4 }}>{card.desc}</div>
                  <div style={{ marginTop: 10 }}>
                    <Pill bg={BRAND.greenSoft} fg={BRAND.green}>✓ {card.badge}</Pill>
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div style={{ padding: '12px 16px 28px', background: '#fff', borderTop: `0.5px solid ${BRAND.line}` }}>
        <Btn kind="accent" onClick={() => onContinue(choice)}>Continue</Btn>
        <button onClick={() => onContinue('skip')} style={{
          marginTop: 8, width: '100%', height: 44, border: 'none', background: 'transparent',
          color: BRAND.muted, fontSize: 15, fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit',
        }}>Skip</button>
      </div>
    </PhoneShell>
  );
}

// ── Screen 4: AI Match Basket Generated ─────────────────────────
const BASKET_DATA = [
  { cat: 'Drinks', hue: 200, items: [
    { name: 'Pilsner 6-pack', qty: '6 × 0.33L', price: '€5.99', deal: '−€1', hue: 35 },
    { name: 'Sparkling water', qty: '1.5L', price: '€0.79', hue: 200 },
    { name: 'Cola classic', qty: '1.5L', price: '€1.49', deal: '−€0.50', hue: 0 },
    { name: 'Apple spritzer', qty: '1L', price: '€1.29', hue: 60 },
  ]},
  { cat: 'Snacks', hue: 35, items: [
    { name: 'Tortilla chips', qty: '300g', price: '€2.49', deal: '2 for €4', hue: 45 },
    { name: 'Salsa dip', qty: '200g', price: '€1.89', hue: 10 },
    { name: 'Salted pretzels', qty: '250g', price: '€1.59', hue: 30 },
    { name: 'Mixed nuts', qty: '200g', price: '€3.29', hue: 25 },
  ]},
  { cat: 'Easy meals', hue: 220, items: [
    { name: 'Frozen pizza salami', qty: '350g', price: '€3.49', deal: '−€1', hue: 15 },
    { name: 'Chicken wraps', qty: '4 pcs', price: '€4.99', hue: 40 },
    { name: 'Quick pasta', qty: '500g', price: '€1.99', hue: 50 },
  ]},
  { cat: 'Extras', hue: 280, items: [
    { name: 'Napkins', qty: '50 pcs', price: '€1.29', hue: 280 },
    { name: 'Ice cubes', qty: '1kg', price: '€1.99', hue: 200 },
    { name: 'BBQ sauce', qty: '300ml', price: '€2.49', hue: 15 },
  ]},
];

function S4_Basket({ onContinue, onBack }) {
  const [expanded, setExpanded] = React.useState({ Drinks: true, Snacks: true, 'Easy meals': false, Extras: false });
  return (
    <PhoneShell>
      <Nav title="Match Basket" onBack={onBack} right="Edit" />
      <div style={{ flex: 1, overflow: 'auto', background: BRAND.bg }}>
        <div style={{ padding: '14px 16px 0' }}>
          <Pill bg={BRAND.ink} fg="#fff" style={{ padding: '5px 11px' }}>✨ AI BASKET GENERATED</Pill>
          <div style={{ fontSize: 26, fontWeight: 700, color: BRAND.ink, letterSpacing: -0.6, marginTop: 12, lineHeight: 1.15 }}>
            Your match basket<br/>is ready.
          </div>

          {/* Summary card */}
          <div style={{
            marginTop: 16, padding: 16, borderRadius: 18, background: '#fff',
            border: `0.5px solid ${BRAND.line}`,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontSize: 17, fontWeight: 700, color: BRAND.ink }}>Match Basket</div>
              <Pill bg={BRAND.greenSoft} fg={BRAND.green}>Deals applied</Pill>
            </div>
            <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
              {[
                { label: 'People', val: '4' },
                { label: 'Items', val: '14' },
                { label: 'Total', val: '€28.05' },
              ].map(s => (
                <div key={s.label} style={{ flex: 1 }}>
                  <div style={{ fontSize: 11, color: BRAND.muted, textTransform: 'uppercase', letterSpacing: 0.4 }}>{s.label}</div>
                  <div style={{ fontSize: 22, fontWeight: 700, color: BRAND.ink, marginTop: 2, letterSpacing: -0.5 }}>{s.val}</div>
                </div>
              ))}
            </div>
            <div style={{
              marginTop: 12, padding: '10px 12px', borderRadius: 12,
              background: BRAND.bg, fontSize: 12.5, color: BRAND.ink2, lineHeight: 1.4,
            }}>
              Adjusted to your past shopping behavior and current FRESH deals.
              <span style={{ display: 'block', marginTop: 4, color: BRAND.green, fontWeight: 600 }}>You save €3.50</span>
            </div>
          </div>
        </div>

        {/* Basket sections */}
        <div style={{ padding: '16px 16px 100px' }}>
          {BASKET_DATA.map(sec => {
            const open = expanded[sec.cat];
            return (
              <div key={sec.cat} style={{
                background: '#fff', borderRadius: 16, marginBottom: 12,
                border: `0.5px solid ${BRAND.line}`, overflow: 'hidden',
              }}>
                <button onClick={() => setExpanded(p => ({ ...p, [sec.cat]: !p[sec.cat] }))} style={{
                  width: '100%', padding: '14px 16px', border: 'none', background: 'transparent',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  cursor: 'pointer', fontFamily: 'inherit',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: `hsl(${sec.hue}, 60%, 55%)` }} />
                    <span style={{ fontSize: 16, fontWeight: 700, color: BRAND.ink }}>{sec.cat}</span>
                    <span style={{ fontSize: 13, color: BRAND.muted }}>{sec.items.length} items</span>
                  </div>
                  <svg width="14" height="9" viewBox="0 0 14 9" style={{ transform: open ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.18s' }}>
                    <path d="M1 1l6 6 6-6" stroke={BRAND.ink2} strokeWidth="2" fill="none" strokeLinecap="round"/>
                  </svg>
                </button>
                {open && (
                  <div>
                    {sec.items.map((p, i) => (
                      <div key={i} style={{
                        display: 'flex', alignItems: 'center', gap: 12, padding: '10px 16px',
                        borderTop: `0.5px solid ${BRAND.line}`,
                      }}>
                        <ProdImg size={48} hue={p.hue} />
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontSize: 14, fontWeight: 600, color: BRAND.ink }}>{p.name}</div>
                          <div style={{ fontSize: 12, color: BRAND.muted, marginTop: 2 }}>{p.qty}</div>
                          {p.deal && <div style={{ marginTop: 4 }}><Pill bg={BRAND.redSoft} fg={BRAND.red} style={{ fontSize: 10 }}>{p.deal}</Pill></div>}
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <div style={{ fontSize: 14, fontWeight: 700, color: BRAND.ink }}>{p.price}</div>
                          <div style={{
                            display: 'flex', gap: 0, marginTop: 6, alignItems: 'center',
                            background: BRAND.bg, borderRadius: 999, padding: '2px',
                          }}>
                            <button style={{ width: 24, height: 24, borderRadius: '50%', border: 'none', background: '#fff', color: BRAND.ink, fontWeight: 600, cursor: 'pointer' }}>−</button>
                            <span style={{ width: 24, textAlign: 'center', fontSize: 13, fontWeight: 600 }}>1</span>
                            <button style={{ width: 24, height: 24, borderRadius: '50%', border: 'none', background: BRAND.red, color: '#fff', fontWeight: 600, cursor: 'pointer' }}>+</button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ padding: '12px 16px 28px', background: '#fff', borderTop: `0.5px solid ${BRAND.line}` }}>
        <Btn kind="accent" onClick={onContinue}>Add all to shopping list</Btn>
        <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
          <Btn kind="secondary">Edit basket</Btn>
          <Btn kind="secondary">Share list</Btn>
        </div>
      </div>
    </PhoneShell>
  );
}

// ── Screen 5: Basket added to shopping list ─────────────────────
function S5_ListAdded({ onContinue, onBack }) {
  const [pulse, setPulse] = React.useState(true);
  React.useEffect(() => { const t = setTimeout(() => setPulse(false), 800); return () => clearTimeout(t); }, []);
  return (
    <PhoneShell>
      <Nav title="Shopping List" onBack={onBack} right="Done" />
      <div style={{ flex: 1, overflow: 'auto', background: BRAND.bg }}>
        <div style={{ padding: '20px 16px 0', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <div style={{
            width: 72, height: 72, borderRadius: '50%', background: BRAND.greenSoft,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transform: pulse ? 'scale(1.1)' : 'scale(1)', transition: 'transform 0.4s',
          }}>
            <svg width="36" height="28" viewBox="0 0 36 28"><path d="M2 14l10 10L34 4" stroke={BRAND.green} strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          <div style={{ fontSize: 24, fontWeight: 700, color: BRAND.ink, letterSpacing: -0.5, marginTop: 16 }}>Match basket added</div>
          <div style={{ fontSize: 15, color: BRAND.muted, marginTop: 6 }}>Your match day shopping list is ready.</div>
        </div>

        {/* List card */}
        <div style={{ padding: '20px 16px 8px' }}>
          <div style={{ background: '#fff', borderRadius: 18, padding: 18, border: `0.5px solid ${BRAND.line}` }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontSize: 18, fontWeight: 700, color: BRAND.ink }}>Match Basket</div>
                <div style={{ fontSize: 13, color: BRAND.muted, marginTop: 2 }}>4 people · 14 items · €28.05</div>
              </div>
              <Pill bg={BRAND.greenSoft} fg={BRAND.green}>★ Deals applied</Pill>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8, marginTop: 14 }}>
              {[{ n: 'Drinks', c: 4, h: 200 }, { n: 'Snacks', c: 4, h: 35 }, { n: 'Easy meals', c: 3, h: 220 }, { n: 'Extras', c: 3, h: 280 }].map(sec => (
                <div key={sec.n} style={{
                  background: BRAND.bg, borderRadius: 12, padding: '10px 12px',
                  display: 'flex', alignItems: 'center', gap: 8,
                }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: `hsl(${sec.h}, 60%, 55%)` }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: BRAND.ink }}>{sec.n}</div>
                    <div style={{ fontSize: 11, color: BRAND.muted }}>{sec.c} items</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Inline options */}
          <div style={{ marginTop: 14, background: '#fff', borderRadius: 16, border: `0.5px solid ${BRAND.line}`, overflow: 'hidden' }}>
            {[
              { ic: '👥', t: 'Share list with friends', s: 'Send to your match crew' },
              { ic: '↻', t: 'Replace unavailable items', s: 'Auto-suggest alternatives' },
              { ic: '⚙', t: 'Change number of people', s: 'Currently for 4' },
            ].map((row, i, a) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px',
                borderBottom: i < a.length - 1 ? `0.5px solid ${BRAND.line}` : 'none',
              }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: BRAND.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>{row.ic}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: BRAND.ink }}>{row.t}</div>
                  <div style={{ fontSize: 12, color: BRAND.muted, marginTop: 1 }}>{row.s}</div>
                </div>
                <svg width="7" height="12" viewBox="0 0 7 12"><path d="M1 1l5 5-5 5" stroke={BRAND.muted} strokeWidth="1.8" fill="none" strokeLinecap="round"/></svg>
              </div>
            ))}
          </div>
        </div>
        <div style={{ height: 16 }} />
      </div>

      <div style={{ padding: '12px 16px 28px', background: '#fff', borderTop: `0.5px solid ${BRAND.line}` }}>
        <Btn kind="accent" onClick={onContinue}>Choose delivery, pick-up or store</Btn>
        <button onClick={onBack} style={{
          marginTop: 8, width: '100%', height: 44, border: 'none', background: 'transparent',
          color: BRAND.muted, fontSize: 15, fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit',
        }}>Continue editing</button>
      </div>
    </PhoneShell>
  );
}

// ── Screen 6: Fulfillment choice ─────────────────────────────────
function S6_Fulfillment({ onContinue, onBack, choice, setChoice }) {
  const opts = [
    {
      id: 'delivery', title: 'Delivery', desc: 'Get everything delivered to your door.',
      meta: ['Earliest: Today, 18:00–19:00', 'Delivery fee €4.90', '8 min carbon score'],
      icon: <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M2 22h28v6H10l-3 4H2zM30 22h6l4 6v4h-10z"/><circle cx="12" cy="34" r="3"/><circle cx="34" cy="34" r="3"/></g>,
    },
    {
      id: 'pickup', title: 'Pick-up', desc: 'We prepare the basket. You collect at the store.',
      meta: ['Ready: Today, 17:30', 'FRESH Marktstraße', 'No fee'],
      icon: <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M6 14h28l-2 22H8z"/><path d="M14 14V8a6 6 0 0112 0v6"/></g>,
    },
    {
      id: 'store', title: 'Go to store', desc: 'Shop faster with a smart route through the store.',
      meta: ['FRESH Marktstraße · 8 min', '~12 min shopping', 'Smart route + bonus points'],
      icon: <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M20 4l16 8v18l-16 8-16-8V12z"/><path d="M14 18l6 4 6-4M20 22v12"/></g>,
    },
  ];
  return (
    <PhoneShell>
      <Nav title="Get your basket" onBack={onBack} />
      <div style={{ flex: 1, overflow: 'auto', background: BRAND.bg, padding: '16px 16px 16px' }}>
        <div style={{ padding: '4px 4px 12px' }}>
          <div style={{ fontSize: 26, fontWeight: 700, color: BRAND.ink, letterSpacing: -0.6 }}>How do you want to get it?</div>
        </div>

        {opts.map(o => {
          const sel = choice === o.id;
          return (
            <button key={o.id} onClick={() => setChoice(o.id)} style={{
              display: 'block', width: '100%', textAlign: 'left',
              background: '#fff', border: 'none', cursor: 'pointer',
              borderRadius: 18, padding: 18, marginBottom: 12, fontFamily: 'inherit',
              boxShadow: sel ? `0 0 0 2px ${BRAND.red}` : `0 0 0 0.5px ${BRAND.line}`,
            }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 12, flexShrink: 0,
                  background: sel ? BRAND.redSoft : BRAND.bg,
                  color: sel ? BRAND.red : BRAND.ink2,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <svg width="28" height="28" viewBox="0 0 40 40">{o.icon}</svg>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ fontSize: 17, fontWeight: 700, color: BRAND.ink }}>{o.title}</div>
                    <div style={{
                      width: 22, height: 22, borderRadius: '50%',
                      border: `1.5px solid ${sel ? BRAND.red : BRAND.line}`,
                      background: sel ? BRAND.red : 'transparent',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      {sel && <svg width="12" height="9" viewBox="0 0 12 9"><path d="M1 4l4 4 6-7" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                    </div>
                  </div>
                  <div style={{ fontSize: 13.5, color: BRAND.muted, marginTop: 4, lineHeight: 1.4 }}>{o.desc}</div>
                  <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 4 }}>
                    {o.meta.map((m, i) => (
                      <div key={i} style={{ fontSize: 12, color: BRAND.ink2, display: 'flex', alignItems: 'center', gap: 6 }}>
                        <div style={{ width: 4, height: 4, borderRadius: '50%', background: BRAND.muted }} />
                        {m}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div style={{ padding: '12px 16px 28px', background: '#fff', borderTop: `0.5px solid ${BRAND.line}` }}>
        <Btn kind="accent" onClick={() => onContinue(choice)}>Continue</Btn>
        <button style={{
          marginTop: 8, width: '100%', height: 44, border: 'none', background: 'transparent',
          color: BRAND.muted, fontSize: 15, fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit',
        }}>Change store</button>
      </div>
    </PhoneShell>
  );
}

Object.assign(window, { S1_Lock, S2_Home, S3_Setup, S4_Basket, S5_ListAdded, S6_Fulfillment });
