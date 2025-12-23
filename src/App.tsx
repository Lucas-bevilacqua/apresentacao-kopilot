import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { slides } from './slidesData'

function App() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [direction, setDirection] = useState(0)

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setDirection(1)
      setCurrentSlide(s => s + 1)
    }
  }

  const prevSlide = () => {
    if (currentSlide > 0) {
      setDirection(-1)
      setCurrentSlide(s => s - 1)
    }
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') nextSlide()
      if (e.key === 'ArrowLeft') prevSlide()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [currentSlide])

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  }

  const slide = slides[currentSlide]

  return (
    <div className="presentation-container">
      {/* Navigation Bars */}
      <div style={{
        position: 'absolute',
        top: '2rem',
        left: '2rem',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        zIndex: 10
      }}>
        <div style={{
          width: '32px',
          height: '32px',
          background: 'var(--primary-gold)',
          borderRadius: '4px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 'bold',
          color: 'black'
        }}>K</div>
        <span style={{ fontWeight: 600, letterSpacing: '1px' }}>KOPILOT</span>
      </div>

      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={currentSlide}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 }
          }}
          className="slide"
        >
          {slide.type === 'hero' && (
            <div className="slide-content" style={{ maxWidth: '900px' }}>
              <motion.h1
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                {slide.title.split(' ').slice(0, -4).join(' ')}{' '}
                <span className="text-gold">{slide.title.split(' ').slice(-4).join(' ')}</span>
              </motion.h1>
              <motion.h2
                className="text-gold"
                style={{ fontSize: 'clamp(2rem, 8vh, 3.5rem)', fontWeight: 800 }}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                {slide.highlight}
              </motion.h2>
              <motion.p
                style={{ fontSize: 'clamp(1rem, 3vh, 1.5rem)', color: 'var(--text-gray)' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                {slide.subtitle}
              </motion.p>
            </div>
          )}

          {slide.type === 'definition' && (
            <div className="slide-content" style={{ maxWidth: '1000px' }}>
              <h2 className="text-gold">{slide.title}</h2>
              <p style={{ fontSize: 'clamp(1rem, 3vh, 1.4rem)', color: 'var(--text-gray)' }}>{slide.subtitle}</p>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '1.5rem',
                width: '100%'
              }}>
                {(slide as any).items?.map((item: any, i: number) => (
                  <motion.div
                    key={i}
                    className="glass-card"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: i * 0.1 }}
                    style={{ padding: '1rem' }}
                  >
                    <div style={{
                      width: '48px',
                      height: '48px',
                      background: 'rgba(255, 215, 0, 0.1)',
                      borderRadius: '0.8rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 1rem auto'
                    }}>
                      <item.icon size={24} color="var(--primary-gold)" />
                    </div>
                    <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{item.title}</h3>
                    <p style={{ color: 'var(--text-gray)', fontSize: '0.9rem' }}>{item.desc}</p>
                  </motion.div>
                ))}
              </div>
              <motion.p
                style={{ fontSize: 'clamp(1rem, 3vh, 1.4rem)', fontWeight: 600, fontStyle: 'italic', borderTop: '1px solid #333', paddingTop: '1.5rem' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                {slide.footer}
              </motion.p>
            </div>
          )}

          {slide.type === 'content' && (
            <div className="slide-content" style={{ maxWidth: '800px', textAlign: 'left', alignItems: 'flex-start' }}>
              <h2 className="text-gold">{slide.title}</h2>
              <p style={{ fontSize: 'clamp(1rem, 3vh, 1.3rem)' }}>{slide.description}</p>
              <div style={{ display: 'grid', gap: '0.8rem', width: '100%' }}>
                {(slide as any).points?.map((p: any, i: number) => (
                  <motion.div
                    key={i}
                    className="glass-card"
                    style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem' }}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <p.icon size={24} color="var(--primary-gold)" />
                    <span style={{ fontSize: '1.1rem' }}>{p.text}</span>
                  </motion.div>
                ))}
              </div>
              <motion.div
                style={{ fontStyle: 'italic', color: 'var(--primary-gold)', fontSize: '1.3rem', width: '100%', textAlign: 'center', paddingTop: '1rem' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                {slide.feeling}
              </motion.div>
            </div>
          )}

          {slide.type === 'grid' && (
            <div className="slide-content" style={{ maxWidth: '1200px' }}>
              <h2 className="text-gold">{slide.title}</h2>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '1.2rem',
                width: '100%'
              }}>
                {(slide as any).items?.map((item: any, i: number) => (
                  <motion.div
                    key={i}
                    className="glass-card"
                    style={{ textAlign: 'left', padding: '1.2rem' }}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <div style={{
                      width: '48px',
                      height: '48px',
                      background: 'rgba(255, 215, 0, 0.1)',
                      borderRadius: '0.8rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '1rem'
                    }}>
                      <item.icon size={24} color="var(--primary-gold)" />
                    </div>
                    <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{item.title}</h3>
                    <p style={{ color: 'var(--text-gray)', fontSize: '0.9rem' }}>{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {slide.type === 'comparison' && (
            <div className="slide-content" style={{ maxWidth: '1000px' }}>
              <h2 className="text-gold">{slide.title}</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', width: '100%' }}>
                <div style={{ textAlign: 'left' }}>
                  <h3 style={{ fontSize: '1.3rem', borderBottom: '2px solid #ff4444', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Antes da Kopilot</h3>
                  {slide.before?.map((t, i) => (
                    <div key={i} style={{ padding: '0.5rem 0', color: 'var(--text-gray)', borderBottom: '1px solid #333', fontSize: '1rem' }}>❌ {t}</div>
                  ))}
                </div>
                <div style={{ textAlign: 'left' }}>
                  <h3 style={{ fontSize: '1.3rem', borderBottom: '2px solid var(--accent-green)', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Depois da Kopilot</h3>
                  {slide.after?.map((t, i) => (
                    <motion.div
                      key={i}
                      style={{ padding: '0.5rem 0', fontWeight: 600, borderBottom: '1px solid #333', fontSize: '1rem' }}
                      initial={{ x: 10, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                    >
                      ✅ {t}
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {slide.type === 'pitch' && (
            <div className="slide-content" style={{ maxWidth: '900px' }}>
              <motion.div
                className="glass-card"
                style={{ padding: '2.5rem' }}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
              >
                <h2 style={{ fontSize: 'clamp(1.5rem, 5vh, 2.2rem)', fontStyle: 'italic', lineHeight: 1.3, margin: 0 }}>
                  "{slide.quote}"
                </h2>
              </motion.div>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap' }}>
                {slide.not?.map((n, i) => (
                  <span key={i} style={{ color: 'var(--text-gray)', textDecoration: 'line-through', fontSize: '1rem' }}>{n}</span>
                ))}
              </div>
              <motion.h3
                className="text-gold"
                style={{ fontSize: '2.2rem' }}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                {slide.is}
              </motion.h3>
            </div>
          )}

          {slide.type === 'anchoring' && (
            <div className="slide-content" style={{ maxWidth: '800px', textAlign: 'left', alignItems: 'flex-start' }}>
              <h2 className="text-gold">{slide.title}</h2>
              <p style={{ fontSize: 'clamp(1rem, 3vh, 1.4rem)', color: 'var(--text-gray)' }}>{slide.subtitle}</p>
              <div style={{ display: 'grid', gap: '1rem', width: '100%' }}>
                {(slide as any).points?.map((p: any, i: number) => (
                  <motion.div
                    key={i}
                    className="glass-card"
                    style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 1.5rem' }}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <span style={{ fontSize: '1.1rem' }}>{p.text}</span>
                    <span style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-gray)' }}>{p.value}</span>
                  </motion.div>
                ))}
              </div>
              <motion.div
                style={{
                  background: 'rgba(255, 68, 68, 0.1)',
                  padding: '1.5rem',
                  borderRadius: '1rem',
                  border: '1px solid #ff4444',
                  fontSize: 'clamp(1.2rem, 4vh, 1.8rem)',
                  fontWeight: 800,
                  textAlign: 'center',
                  width: '100%'
                }}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                {slide.total}
              </motion.div>
              <p style={{ fontSize: '1.1rem', fontStyle: 'italic', textAlign: 'center', width: '100%' }}>{slide.but}</p>
            </div>
          )}

          {slide.type === 'plans' && (
            <div className="slide-content" style={{ maxWidth: '1200px' }}>
              <h2 className="text-gold">{slide.title}</h2>
              <p style={{ color: 'var(--text-gray)', fontSize: '1rem' }}>{slide.subtitle}</p>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '1rem',
                alignItems: 'stretch',
                width: '100%'
              }}>
                {(slide as any).plans?.map((p: any, i: number) => (
                  <motion.div
                    key={i}
                    className="glass-card"
                    style={{
                      textAlign: 'left',
                      padding: '1.2rem',
                      border: p.highlight ? '2px solid var(--primary-gold)' : '1px solid rgba(255,255,255,0.1)',
                      position: 'relative',
                      display: 'flex',
                      flexDirection: 'column'
                    }}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    {p.tag && (
                      <div style={{
                        position: 'absolute',
                        top: '-10px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        background: 'var(--primary-gold)',
                        color: 'black',
                        padding: '0.1rem 0.6rem',
                        borderRadius: '1rem',
                        fontSize: '0.7rem',
                        fontWeight: 800
                      }}>
                        {p.tag}
                      </div>
                    )}
                    <h3 style={{ fontSize: '1.2rem', marginBottom: '0.3rem' }}>{p.name}</h3>
                    <p style={{ color: 'var(--text-gray)', fontSize: '0.75rem', marginBottom: '0.8rem', height: '2rem', overflow: 'hidden' }}>{p.desc}</p>
                    <div style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '0.8rem' }}>
                      {p.price}<span style={{ fontSize: '0.8rem', fontWeight: 400, color: 'var(--text-gray)' }}>/mês</span>
                    </div>
                    <div style={{ flexGrow: 1, marginBottom: '1rem' }}>
                      {p.features?.map((f: string, j: number) => (
                        <div key={j} style={{ display: 'flex', gap: '0.3rem', marginBottom: '0.2rem', fontSize: '0.75rem' }}>
                          <span style={{ color: 'var(--primary-gold)' }}>✓</span> {f}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {slide.type === 'implementation' && (
            <div className="slide-content" style={{ maxWidth: '800px' }}>
              <h2 className="text-gold">{slide.title}</h2>
              <p style={{ fontSize: 'clamp(1rem, 3vh, 1.3rem)', color: 'var(--text-gray)' }}>{slide.subtitle}</p>
              <motion.div
                className="glass-card"
                style={{ padding: '2rem', border: '1px solid var(--primary-gold)' }}
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
              >
                <h3 style={{ fontSize: '1.6rem', color: 'var(--primary-gold)', marginBottom: '0.5rem' }}>{slide.offer}</h3>
                <div style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '1.5rem', color: 'white' }}>
                  {slide.price}
                </div>
                <div style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
                  {(slide as any).items?.map((item: string, i: number) => (
                    <div key={i} style={{ display: 'flex', gap: '0.8rem', marginBottom: '0.6rem', fontSize: '1.1rem' }}>
                      <span style={{ color: 'var(--primary-gold)' }}>★</span> {item}
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Progress Bar */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        height: '4px',
        background: 'var(--primary-gold)',
        width: `${((currentSlide + 1) / slides.length) * 100}% `,
        transition: 'width 0.3s ease-out',
        zIndex: 10
      }} />
    </div>
  )
}

export default App
