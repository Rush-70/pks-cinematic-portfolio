
import { useEffect, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring
} from 'framer-motion'
import type { Variants } from 'framer-motion'
import Lenis from 'lenis'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Instagram,
  Mail,
  Menu,
  X,
  Sparkles
} from 'lucide-react'

import { journey, profile, projects, skillGroups } from './content'
import heroImage from './assets/hero-emblem.png'
import portrait from './assets/about-portrait.png'
import walkingVideo from './assets/hero-walk.mp4'

// Animation settings
const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 28
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1]
    }
  }
}

// Preloader
function Preloader({ done }: { done: () => void }) {
  useEffect(() => {
    const timer = window.setTimeout(done, 1700)
    return () => window.clearTimeout(timer)
  }, [done])

  return (
    <motion.div
      className="preloader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.7 } }}
    >
      <div className="preload-mark">
        PKS<span>.</span>
      </div>

      <div className="preload-line">
        <motion.i
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.25, ease: 'easeInOut' }}
        />
      </div>

      <p>CREATING DIGITAL EXPERIENCES</p>
    </motion.div>
  )
}

// Main App
function App() {
  const [loading, setLoading] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const [secret, setSecret] = useState('')
  const [unlocked, setUnlocked] = useState(false)

  const { scrollYProgress } = useScroll()

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 30,
    restDelta: 0.001
  })

  // Smooth scrolling
  useEffect(() => {
    const lenis = new Lenis({
      smoothWheel: true,
      lerp: 0.085
    })

    let raf = 0

    const tick = (time: number) => {
      lenis.raf(time)
      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
    }
  }, [])

  const nav = ['About', 'Projects', 'Skills', 'Journey', 'Contact']

  const goTo = (label: string) => {
    document
      .getElementById(label.toLowerCase())
      ?.scrollIntoView({ behavior: 'smooth' })

    setMenuOpen(false)
  }

  return (
    <>
      <AnimatePresence>
        {loading && <Preloader done={() => setLoading(false)} />}
      </AnimatePresence>

      <motion.div className="progress" style={{ scaleX }} />

      {/* Header */}
      <header className="topbar">
        <a className="logo" href="#home">
          PKS<span>.</span>
        </a>

        <nav className="desktop-nav">
          {nav.map((item, i) => (
            <button key={item} onClick={() => goTo(item)}>
              <span>0{i + 1}</span>
              {item}
            </button>
          ))}
        </nav>

        <a className="top-cta" href="#contact">
          LET'S TALK <ArrowUpRight size={14} />
        </a>

        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-nav"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
          >
            {nav.map((item) => (
              <button key={item} onClick={() => goTo(item)}>
                {item}
                <ArrowUpRight size={16} />
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* Hero */}
        <section
          className="hero"
          id="home"
          style={{
            backgroundImage: `linear-gradient(90deg, rgba(5,9,7,.92), rgba(5,9,7,.56) 48%, rgba(5,9,7,.25)), linear-gradient(0deg, #080b09 0%, transparent 35%), url(${heroImage})`
          }}
        >
          <div className="hero-grid" />

          <div className="hero-content">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="eyebrow"
            >
              <span className="live-dot" />
              AVAILABLE FOR OPPORTUNITIES
              <span className="eyebrow-rule" />
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{ delay: 0.1 }}
              className="hero-tags"
            >
              {profile.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </motion.div>

            <motion.h1
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{ delay: 0.18 }}
            >
              {profile.headline[0]}
              <br />
              <em>{profile.headline[1]}</em>
              <br />
              {profile.headline[2]}
              <b>.</b>
            </motion.h1>

            <motion.div
              className="hero-bottom"
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{ delay: 0.3 }}
            >
              <p>
                {profile.name}
                <span>{profile.role}</span>
              </p>

              <a href="#about" className="scroll-cue">
                <span>SCROLL TO EXPLORE</span>
                <ArrowDown size={17} />
              </a>
            </motion.div>
          </div>

          <div className="hero-video-wrap">
            <div className="video-label">
              <span className="live-dot" />
              MOTION STUDY / 001
            </div>

            <video
              className="hero-video"
              src={walkingVideo}
              autoPlay
              muted
              loop
              playsInline
            />
          </div>

          <div className="hero-index">01 — 05</div>
        </section>

        {/* About */}
        <section className="about section-pad" id="about">
          <div className="section-head">
            <span className="section-kicker">01 / THE PERSON</span>
            <span className="section-line" />
            <span className="section-note">A LITTLE ABOUT ME</span>
          </div>

          <div className="about-grid">
            <div className="about-image-frame">
              <img
                src={portrait}
                alt="Cinematic portrait of Pijush in a black suit"
              />
              <span className="image-corner">PKS / PORTRAIT</span>
              <span className="image-stamp">
                CREATIVE
                <br />
                MINDSET
              </span>
            </div>

            <div className="about-copy">
              <p className="micro-label">
                STUDENT. DEVELOPER. CREATOR.
              </p>

              <h2>
                Curious by nature.
                <br />
                <em>Creative by choice.</em>
              </h2>

              <p className="body-copy">{profile.about}</p>

              <div className="quote-block">
                <span>“</span>
                <p>{profile.quote}</p>
              </div>

              <div className="about-foot">
                <span>{profile.motto}</span>
                <span>BASED IN WEST BENGAL, INDIA</span>
              </div>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section className="projects section-pad" id="projects">
          <div className="section-head">
            <span className="section-kicker">02 / SELECTED WORK</span>
            <span className="section-line" />
            <span className="section-note">IDEAS INTO REALITY</span>
          </div>

          <div className="section-intro">
            <h2>
              Things I've
              <br />
              <em>put into motion.</em>
            </h2>

            <p>
              A selection of projects built to learn, solve problems and
              turn ideas into useful digital experiences.
            </p>
          </div>

          <div className="project-list">
            {projects.map((project) => (
              <motion.article
                className="project-card"
                key={project.number}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <div className="project-top">
                  <span>PROJECT / {project.number}</span>
                  <span>{project.status}</span>
                </div>

                <div className="project-body">
                  <div>
                    <p className="micro-label">{project.subtitle}</p>
                    <h3>{project.title}</h3>
                    <p className="project-description">
                      {project.description}
                    </p>

                    <div className="project-stack">
                      {project.stack.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </div>

                  <div className="project-symbol">
                    {project.number === '01' ? (
                      <Code2 size={58} strokeWidth={1} />
                    ) : (
                      <span className="blood-symbol">+</span>
                    )}
                    <span>PKS / WORK</span>
                  </div>
                </div>

                <div className="project-bottom">
                  <span>CONCEPT · DEVELOPMENT · LEARNING</span>
                  <span className="project-no">{project.number}</span>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section className="skills section-pad" id="skills">
          <div className="section-head">
            <span className="section-kicker">03 / THE TOOLKIT</span>
            <span className="section-line" />
            <span className="section-note">ALWAYS LEARNING</span>
          </div>

          <div className="section-intro">
            <h2>
              Skills in
              <br />
              <em>progress.</em>
            </h2>

            <p>
              Tools and technologies I use to explore ideas, build projects
              and keep growing.
            </p>
          </div>

          <div className="skill-grid">
            {skillGroups.map((group, i) => (
              <motion.article
                className="skill-card"
                key={group.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <div className="skill-card-top">
                  <span>{group.badge}</span>
                  <span className="skill-arrow">
                    <ArrowUpRight size={17} />
                  </span>
                </div>

                <h3>{group.title}</h3>

                <div className="skill-tools">
                  {group.tools.map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </div>

                <p>{group.note}</p>

                <div className="skill-status">
                  <i />
                  {group.status}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Journey */}
        <section className="journey section-pad" id="journey">
          <div className="section-head">
            <span className="section-kicker">04 / THE JOURNEY</span>
            <span className="section-line" />
            <span className="section-note">LEARNING NEVER STOPS</span>
          </div>

          <div className="section-intro">
            <h2>
              Every step
              <br />
              <em>shapes the story.</em>
            </h2>

            <p>
              Learning, training and experiences that are shaping my path
              in technology.
            </p>
          </div>

          <div className="timeline">
            {journey.map((item, i) => (
              <motion.div
                className="timeline-item"
                key={item.title + item.date}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <div className="timeline-date">{item.date}</div>
                <div className="timeline-dot" />

                <div className="timeline-content">
                  <span>{item.type}</span>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </div>

                <span className="timeline-index">0{i + 1}</span>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section className="contact section-pad" id="contact">
          <div className="section-head">
            <span className="section-kicker">05 / THE NEXT CHAPTER</span>
            <span className="section-line" />
            <span className="section-note">GET IN TOUCH</span>
          </div>

          <div className="contact-main">
            <p className="micro-label">HAVE A PROJECT IN MIND?</p>

            <h2>
              LET’S BUILD
              <br />
              <em>SOMETHING</em>
              <br />
              AMAZING<span>.</span>
            </h2>

            <p className="contact-line">{profile.contactLine}</p>

            <a className="email-link" href={`mailto:${profile.email}`}>
              <Mail size={18} />
              {profile.email}
              <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="contact-bottom">
            <div className="socials">
              <a
                href={profile.instagram}
                target="_blank"
                rel="noreferrer"
              >
                <Instagram size={17} />
                {profile.instagramHandle}
                <ArrowUpRight size={14} />
              </a>
            </div>

            <div className="secret-box">
              <label htmlFor="secret">
                P.S. THERE'S A SECRET HERE
              </label>

              <div className="secret-input">
                <input
                  id="secret"
                  value={secret}
                  onChange={(e) => {
                    setSecret(e.target.value)
                    setUnlocked(false)
                  }}
                  placeholder="ENTER SECRET WORD"
                />

                <button
                  onClick={() =>
                    setUnlocked(
                      secret.trim().toUpperCase() === profile.secretWord
                    )
                  }
                >
                  <ArrowRight size={17} />
                </button>
              </div>

              {unlocked && (
                <motion.p
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <Sparkles size={14} />
                  {profile.secretMessage}
                </motion.p>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer>
        <a className="logo" href="#home">
          PKS<span>.</span>
        </a>

        <span>
          © {new Date().getFullYear()} PIJUSH KANTA SARKAR
        </span>

        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </>
  )
}

export default App
