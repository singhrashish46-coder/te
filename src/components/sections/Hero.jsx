/**
 * Hero — Award-level Black / White / Yellow
 * Split layout: copy left, mascot card right.
 * Headline: word-by-word reveal with spring easing.
 * CTA: magnetic button that tracks mouse.
 */

import { useRef, useCallback, useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

/* ── Rotating role badge ──────────────────────────────────────────────
   Cycles through the 3 crafts behind every project — a small, creative
   nod that this isn't "just" thumbnails: it's design + edit + motion. */
const ROLES = ['Thumbnail Design', 'Graphic Design', 'Video Editing']

const RotatingRole = () => {
  const [i, setI] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setI(n => (n + 1) % ROLES.length), 2200)
    return () => clearInterval(id)
  }, [])
  return (
    <span style={{
      position: 'relative', display: 'inline-flex', alignItems: 'center',
      minWidth: '17ch', height: '1.4em', verticalAlign: 'middle', overflow: 'visible',
    }}>
      <AnimatePresence mode="wait">
        <motion.span
          key={ROLES[i]}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -10, opacity: 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          style={{ position: 'absolute', left: 0, top: 0, whiteSpace: 'nowrap' }}
        >
          {ROLES[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

/* ── Word-reveal headline ────────────────────────────────────────────── */
const Reveal = ({ children, delay = 0 }) => (
  <div style={{ overflow: 'hidden', display: 'inline-block' }}>
    <motion.div
      initial={{ y: '110%', opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  </div>
)

/* ── Magnetic CTA ────────────────────────────────────────────────────── */
/* Max distance (px) the button is allowed to drift toward its neighbour.
   Keeps the "magnetic" feel without ever overlapping the next element. */
const MAGNETIC_MAX = 8
const clamp = (v, max) => Math.max(-max, Math.min(max, v))

const MagneticBtn = ({ href, children, variant = 'yellow' }) => {
  const ref = useRef(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })

  const onMove = useCallback(e => {
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    const rawX = (e.clientX - r.left - r.width  / 2) * 0.28
    const rawY = (e.clientY - r.top  - r.height / 2) * 0.28
    setPos({ x: clamp(rawX, MAGNETIC_MAX), y: clamp(rawY, MAGNETIC_MAX) })
  }, [])
  const onLeave = () => setPos({ x: 0, y: 0 })

  const isYellow = variant === 'yellow'

  return (
    <motion.a
      ref={ref}
      href={href}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 350, damping: 18, mass: 0.5 }}
      onMouseMove={onMove}
      whileTap={{ scale: 0.95 }}
      style={{
        display:        'inline-flex', alignItems: 'center', gap: '8px',
        fontFamily:     '"Inter", sans-serif',
        fontWeight:     700, fontSize: '15px', letterSpacing: '-0.01em',
        color:          isYellow ? '#000' : 'rgba(255,255,255,0.8)',
        background:     isYellow ? '#FFD400' : 'rgba(255,255,255,0.107)',
        border:         isYellow ? '1.5px solid #FFD400' : '1.5px solid rgba(255,255,255,0.209)',
        padding:        '13px 28px', borderRadius: '999px',
        textDecoration: 'none', cursor: 'pointer',
        boxShadow:      isYellow ? '0 0 0 0 rgba(255,212,0,0)' : 'none',
        backdropFilter: isYellow ? 'none' : 'blur(8px)',
        transition:     'background 0.2s, color 0.2s, border-color 0.2s, box-shadow 0.2s',
        WebkitTapHighlightColor: 'transparent',
      }}
      onMouseEnter={e => {
        if (isYellow) {
          e.currentTarget.style.background = '#FFE566'
          e.currentTarget.style.boxShadow  = '0 8px 32px rgba(255,212,0,0.5)'
        } else {
          e.currentTarget.style.background   = 'rgba(255,255,255,0.158)'
          e.currentTarget.style.borderColor  = 'rgba(255,255,255,0.35)'
          e.currentTarget.style.color        = '#fff'
        }
      }}
      onMouseLeave={e => {
        onLeave()
        if (isYellow) {
          e.currentTarget.style.background = '#FFD400'
          e.currentTarget.style.boxShadow  = '0 0 0 0 rgba(255,212,0,0)'
        } else {
          e.currentTarget.style.background   = 'rgba(255,255,255,0.107)'
          e.currentTarget.style.borderColor  = 'rgba(255,255,255,0.209)'
          e.currentTarget.style.color        = 'rgba(255,255,255,0.8)'
        }
      }}
    >
      {children}
    </motion.a>
  )
}

/* ── Section ─────────────────────────────────────────────────────────── */
export default function Hero() {
  const [upworkLogoFailed, setUpworkLogoFailed] = useState(false)

  return (
    <section
      id="top"
      style={{
        position: 'relative', minHeight: '100dvh',
        background: '#000',
        display: 'flex', alignItems: 'center',
        overflow: 'hidden',
        padding: 'clamp(90px, 12vw, 130px) 0 clamp(60px, 8vw, 100px)',
      }}
    >
      {/* Grid lines */}
      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.062) 1px,transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.062) 1px,transparent 1px)',
        backgroundSize: '80px 80px',
        maskImage: 'radial-gradient(ellipse 80% 70% at 50% 0%, #000 0%, transparent 100%)',
        WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 0%, #000 0%, transparent 100%)',
      }} />

      {/* Yellow glow — top right */}
      <div aria-hidden="true" style={{
        position: 'absolute', top: '-20%', right: '-10%',
        width: '60vw', height: '60vw', pointerEvents: 'none',
        background: 'radial-gradient(ellipse at center, rgba(255,212,0,0.10) 0%, transparent 68%)',
        filter: 'blur(60px)', borderRadius: '50%', transform: 'translateZ(0)',
      }} />

      <div style={{ maxWidth: 'var(--maxw)', margin: '0 auto', width: '100%', padding: '0 clamp(16px,4vw,32px)', position: 'relative', zIndex: 1 }}>
        <div className="hero-grid">

          {/* ── Copy ──────────────────────────────────────────────── */}
          <div className="hero-copy">

            {/* Upwork badge — uses the real Upwork logo, bundled locally
                as a static asset (not hotlinked from icons8 or similar),
                so it loads exactly like every other local asset here —
                it can never 404 or get blocked by a tracker/ad blocker.

                Root cause of the "invisible" Upwork logo: the source PNG
                is a solid-black glyph on a transparent background (by
                design, meant to sit on a light surface). Placed directly
                on this badge's black background, it was 100% invisible
                even though the file loaded successfully — not a broken
                asset, a contrast bug. Fix: give it the same white
                circular backing the footer mark already uses, so the
                black glyph has something to contrast against. */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22,1,0.36,1] }}
              style={{ marginBottom: '14px' }}
            >
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: '11px',
                padding: '7px 22px 7px 7px', borderRadius: '999px',
                background: '#000', border: '2px solid rgba(255,255,255,0.32)',
              }}>
                <span style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  width: '32px', height: '32px', borderRadius: '50%',
                  background: '#fff', flexShrink: 0, overflow: 'hidden',
                }}>
                  {upworkLogoFailed ? (
                    <span style={{
                      fontFamily: '"Syne", sans-serif', fontWeight: 800,
                      fontSize: '12px', letterSpacing: '-0.02em', color: '#000',
                    }} aria-hidden="true">Up</span>
                  ) : (
                    /* Glyph's own artwork fills its full square, so at
                       100% it butted right up against the white circle's
                       edge with zero ring visible — reads as a solid
                       black blob instead of a badge. A few px of inset
                       padding lets the white backing show through all
                       the way round, restoring the contrast the comment
                       above was going for. */
                    <img
                      src="/assets/upwork-logo.png"
                      alt="Upwork"
                      width="32"
                      height="32"
                      loading="eager"
                      decoding="async"
                      draggable="false"
                      onError={() => setUpworkLogoFailed(true)}
                      style={{ display: 'block', width: '76%', height: '76%', objectFit: 'contain' }}
                    />
                  )}
                </span>
                <span style={{
                  fontFamily: '"Inter", sans-serif', fontWeight: 700,
                  fontSize: '17px', letterSpacing: '-0.01em', color: '#fff',
                }}>
                  Upwork
                </span>
              </div>
            </motion.div>

            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22,1,0.36,1] }}
              style={{ marginBottom: '28px' }}
            >
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                fontFamily: '"Space Mono", monospace', fontSize: '11px',
                letterSpacing: '0.12em', textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.67)',
                background: 'rgba(255,255,255,0.094)',
                border: '1px solid rgba(255,255,255,0.158)',
                padding: '6px 16px', borderRadius: '999px',
              }}>
                <span style={{
                  width: '6px', height: '6px', borderRadius: '50%',
                  background: '#FFD400', flexShrink: 0,
                  boxShadow: '0 0 10px rgba(255,212,0,0.9)',
                }} />
                <RotatingRole /> · Top Rated Upwork
              </span>
            </motion.div>

            {/* Headline — word by word */}
            <h1
              style={{
                fontFamily:    '"Syne", sans-serif',
                fontWeight:    800,
                fontSize:      'clamp(44px, 6.8vw, 92px)',
                lineHeight:    0.95,
                letterSpacing: '-0.035em',
                marginBottom:  'clamp(20px, 2.5vw, 32px)',
                color:         '#fff',
              }}
            >
              <span style={{ display: 'block' }}>
                <Reveal delay={0.05}>You get</Reveal>{' '}
                <Reveal delay={0.13}>
                  <em style={{
                    fontStyle: 'normal', color: '#FFD400',
                    textShadow: '0 0 60px rgba(255,212,0,0.4)',
                  }}>0.3</em>
                </Reveal>
              </span>
              <span style={{ display: 'block' }}>
                <Reveal delay={0.2}>seconds.</Reveal>
              </span>
              <span style={{ display: 'block' }}>
                <Reveal delay={0.27}>I make them</Reveal>
              </span>
              <span style={{ position: 'relative', display: 'inline-block' }}>
                <Reveal delay={0.34}>count.</Reveal>
                {/* Animated underline */}
                <motion.span
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.9, ease: [0.22,1,0.36,1] }}
                  style={{
                    display: 'block', height: '4px', borderRadius: '4px',
                    background: 'linear-gradient(90deg, #FFD400, rgba(255,212,0,0.2))',
                    transformOrigin: 'left', marginTop: '2px',
                  }}
                />
              </span>
            </h1>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.62, ease: [0.22,1,0.36,1] }}
              style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: 'clamp(32px,4vw,48px)' }}
            >
              <MagneticBtn href="/#work" variant="yellow">
                See the work
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 7h10M7 2l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </MagneticBtn>
              <MagneticBtn href="/#contact" variant="ghost">
                Start a project
              </MagneticBtn>
            </motion.div>
          </div>

          {/* ── Mascot card ───────────────────────────────────────── */}
          <div className="hero-visual">
            <motion.div
              initial={{ opacity: 0, y: 32, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.35, ease: [0.22,1,0.36,1] }}
              style={{ position: 'relative' }}
            >
              {/* Outer glow ring */}
              <div style={{
                position: 'absolute', inset: '-2px', borderRadius: '24px',
                background: 'linear-gradient(135deg, rgba(255,212,0,0.55), rgba(255,212,0,0.08), rgba(255,255,255,0.107))',
                zIndex: 0, filter: 'blur(1px)',
              }} />

              {/* Card */}
              <div style={{
                position: 'relative', zIndex: 1,
                borderRadius: '22px', overflow: 'hidden',
                background: '#080808',
                boxShadow: '0 48px 120px rgba(0,0,0,0.85)',
              }}>
                {/* Badge */}
                <div style={{
                  position: 'absolute', top: '14px', right: '14px', zIndex: 10,
                  background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255,255,255,0.184)', borderRadius: '8px',
                  padding: '5px 12px',
                  fontFamily: '"Space Mono", monospace', fontSize: '9.5px',
                  letterSpacing: '0.12em', textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.75)',
                }}>
                  The Mascot
                </div>

                {/* Mascot image — floating animation */}
                <motion.img
                  src="/assets/mascot.png"
                  alt="Mr. Oops — Stupidesigner mascot"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  draggable="false"
                  style={{ width: '100%', height: 'auto', display: 'block', background: '#080808' }}
                />

                {/* Edge blends */}
                <div aria-hidden="true" style={{
                  position: 'absolute', inset: 0, pointerEvents: 'none',
                  background: 'linear-gradient(to bottom, #000 0%, transparent 12%, transparent 82%, #000 100%)',
                }} />

                {/* Stats chip */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1.0, ease: [0.22,1,0.36,1] }}
                  style={{
                    position: 'absolute', bottom: '18px', left: '50%',
                    transform: 'translateX(-50%)',
                    zIndex: 12, whiteSpace: 'nowrap',
                    display: 'flex', alignItems: 'center',
                    background: 'rgba(0,0,0,0.85)',
                    backdropFilter: 'blur(16px)',
                    border: '1px solid rgba(255,212,0,0.25)',
                    borderRadius: '14px', padding: '10px 20px', gap: '20px',
                  }}
                >
                  {[['100%','JSS'],['5+','Years']].map(([val, key]) => (
                    <div key={key} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px' }}>
                      <b style={{ fontFamily: '"Syne", sans-serif', fontWeight: 800, fontSize: '14px', color: '#FFD400', lineHeight: 1 }}>
                        {val}
                      </b>
                      <span style={{ fontFamily: '"Space Mono", monospace', fontSize: '8.5px', letterSpacing: '0.09em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.516)' }}>
                        {key}
                      </span>
                    </div>
                  ))}
                </motion.div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        style={{ position: 'absolute', bottom: '28px', left: '50%', transform: 'translateX(-50%)' }}
      >
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M5 8l5 5 5-5" stroke="rgba(255,255,255,0.312)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.div>
      </motion.div>
    </section>
  )
}
