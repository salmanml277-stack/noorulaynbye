import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import type { CSSProperties, FormEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowDown, ArrowLeft, ArrowRight, BookHeart, Check, ChevronDown, Download,
  Flower2, Heart, LockKeyhole, Menu, Plus, ShieldCheck, Sparkles,
  X,
} from 'lucide-react'
import { chapters, closingLines, galleryImages, letter, memoryGallery, memoryVideo, neverSaidGallery, supportNotes } from './data/story'
import { neverSaidLetters } from './data/letters'

type Milestone = { id: string; date: string; title: string; note: string }
type InstallPromptEvent = Event & {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>
}

const MILESTONES_KEY = 'project-noor-milestones-v1'
const HeartScene = lazy(() => import('./scenes/HeartScene'))

function readArray<T>(key: string, isValid: (value: unknown) => value is T): T[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(key) || '[]')
    return Array.isArray(parsed) ? parsed.filter(isValid) : []
  } catch {
    return []
  }
}

const isMilestone = (value: unknown): value is Milestone =>
  !!value && typeof value === 'object' && 'id' in value && 'date' in value &&
  'title' in value && 'note' in value && typeof value.id === 'string' &&
  typeof value.date === 'string' && typeof value.title === 'string' &&
  typeof value.note === 'string'

const navigation = [
  ['The story', '#story'],
  ['Memories', '#gallery'],
  ['Never said', '#never-said'],
  ['A note', '#letter'],
] as const

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const reduceMotion = useReducedMotion()
  const [menuOpen, setMenuOpen] = useState(false)
  const [letterOpen, setLetterOpen] = useState(false)
  const [selectedLetterId, setSelectedLetterId] = useState(neverSaidLetters[0].id)
  const [letterLanguage, setLetterLanguage] = useState<'en' | 'ta'>('en')
  const [milestones, setMilestones] = useState<Milestone[]>(() => readArray(MILESTONES_KEY, isMilestone))
  const [milestoneOpen, setMilestoneOpen] = useState(false)
  const [milestoneDate, setMilestoneDate] = useState('')
  const [milestoneTitle, setMilestoneTitle] = useState('')
  const [milestoneNote, setMilestoneNote] = useState('')
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null)
  const [notice, setNotice] = useState('')
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null)
  const [isOffline, setIsOffline] = useState(!navigator.onLine)
  const lightboxClose = useRef<HTMLButtonElement>(null)
  const activeLetter = neverSaidLetters.find(item => item.id === selectedLetterId) || neverSaidLetters[0]

  useEffect(() => {
    const context = gsap.context(() => {
      if (reduceMotion) return
      gsap.utils.toArray<HTMLElement>('.reveal').forEach(element => {
        gsap.fromTo(element, { opacity: 0, y: 25 }, {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: 'power2.out',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true },
        })
      })
    })
    return () => context.revert()
  }, [reduceMotion])

  useEffect(() => {
    try {
      localStorage.setItem(MILESTONES_KEY, JSON.stringify(milestones))
    } catch {
      setNotice('This browser could not save. Check available storage and try again.')
    }
  }, [milestones])

  useEffect(() => {
    const updateConnection = () => setIsOffline(!navigator.onLine)
    const offerInstall = (event: Event) => {
      event.preventDefault()
      setInstallPrompt(event as InstallPromptEvent)
    }
    const installed = () => setInstallPrompt(null)
    window.addEventListener('online', updateConnection)
    window.addEventListener('offline', updateConnection)
    window.addEventListener('beforeinstallprompt', offerInstall)
    window.addEventListener('appinstalled', installed)
    return () => {
      window.removeEventListener('online', updateConnection)
      window.removeEventListener('offline', updateConnection)
      window.removeEventListener('beforeinstallprompt', offerInstall)
      window.removeEventListener('appinstalled', installed)
    }
  }, [])

  useEffect(() => {
    if (!lightbox) return
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    lightboxClose.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightbox(null)
      if (event.key === 'Tab') {
        event.preventDefault()
        lightboxClose.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      previousFocus?.focus()
    }
  }, [lightbox])

  function saveMilestone(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!milestoneTitle.trim()) return
    setMilestones(current => [...current, {
      id: crypto.randomUUID(),
      date: milestoneDate.trim(),
      title: milestoneTitle.trim(),
      note: milestoneNote.trim(),
    }])
    setMilestoneDate('')
    setMilestoneTitle('')
    setMilestoneNote('')
    setMilestoneOpen(false)
    setNotice('Your timeline was updated in this browser.')
  }

  async function installApp() {
    if (!installPrompt) return
    try {
      await installPrompt.prompt()
      await installPrompt.userChoice
    } finally {
      setInstallPrompt(null)
    }
  }

  return (
    <>
      <a className="skip-link" href="#main">Skip to story</a>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Noorul Ayn, beginning">
          <span className="brand-mark"><Heart size={15} strokeWidth={1.4}/></span>
          <span>NOORUL <b>AYN</b></span>
        </a>
        <button className="menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={20}/> : <Menu size={20}/>}
        </button>
        <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Main navigation">
          {navigation.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
          {installPrompt && <button className="nav-install" type="button" onClick={() => void installApp()}><Download size={14}/> Install app</button>}
          <a className="nav-cta" href="#gallery" onClick={() => setMenuOpen(false)}>Held in memory <ArrowRight size={14}/></a>
        </nav>
      </header>

      {isOffline && <div className="offline-banner" role="status"><span aria-hidden="true"/> Offline mode · saved pages remain available</div>}

      <main id="main">
        <section className="hero" id="top">
          <div className="hero-backdrop" aria-hidden="true"/>
          <div className="hero-inner wrap">
            <div className="hero-copy">
              <motion.p className="eyebrow" initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                <span className="pulse-dot"/> A STORY IN SEVEN CHAPTERS
              </motion.p>
              <motion.h1 initial={reduceMotion ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.1 }}>
                Noorul<br/><em>Ayn.</em>
              </motion.h1>
              <motion.p className="hero-subtitle" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.4 }}>
                Broken, but beautiful.
              </motion.p>
              <p className="hero-lede">A story written in silence—of memories that still ache, words left unsaid, and a heart learning how to let go.</p>
              <div className="hero-actions">
                <a className="button primary inline-flex items-center gap-2 sm:gap-3" href="#story">Enter the story <ArrowDown size={15}/></a>
                <a className="text-link" href="#ending">Find the quiet ending <ArrowRight size={15}/></a>
              </div>
              <p className="hero-note"><LockKeyhole size={13}/> No reply is expected. Your freedom and peace come first.</p>
            </div>
            <div className="hero-art" aria-label="A softly glowing, kintsugi-inspired heart floating in a midnight sky">
              <Suspense fallback={<div className="heart-fallback" aria-hidden="true"><Heart size={185} strokeWidth={0.75}/></div>}>
                <HeartScene/>
              </Suspense>
              <span className="art-caption">STILL HERE · STILL HEALING</span>
              <span className="art-index">01 <i/> 07</span>
            </div>
          </div>
          <a className="scroll-hint" href="#story"><span>SCROLL, AT YOUR OWN PACE</span><span className="scroll-line"/></a>
        </section>

        <section className="chapter-intro section wrap reveal" id="story">
          <p className="section-label"><span>01</span> / THE BEGINNING</p>
          <div className="intro-grid">
            <h2>Some chapters<br/><em>stay with us.</em></h2>
            <div className="intro-copy">
              <p>Dear Noorul Ayn,</p>
              <p>There is something I never really knew how to explain. For a long time, I kept many feelings inside me. I smiled, continued working, studied, pursued my dreams and tried to move forward.</p>
              <p>This is not a request for anything. It is simply an honest account of a chapter that mattered to me, shared with care for your boundaries and your own path.</p>
            </div>
          </div>
          <div className="chapter-rail" aria-label="The story moves through seven broad chapters; no dates or events are implied">
            {chapters.map((chapter, index) => (
              <a className="rail-stop" key={chapter.title} href={chapter.href}>
                <span className="rail-dot">{String(index + 1).padStart(2, '0')}</span>
                <span>{chapter.title}</span>
              </a>
            ))}
          </div>
          <p className="rail-note"><ShieldCheck size={14}/> These are chapter names, not a dated account. No memories or events have been invented.</p>
        </section>

        <section className="memory-section section" id="memories">
          <div className="wrap">
            <p className="section-label reveal"><span>02</span> / BEAUTIFUL MEMORIES</p>
            <div className="section-heading reveal">
              <h2>What was beautiful<br/><em>can remain so.</em></h2>
              <p>Some moments are kept with tenderness, without turning them into promises or expectations.</p>
            </div>
            <div className="memory-grid">
              {galleryImages.map((image, index) => (
                <button className={`memory-card memory-${index + 1} reveal`} key={image.src} onClick={() => setLightbox({ src: image.src, alt: image.alt })} aria-label={`View image: ${image.alt}`}>
                  <img src={image.src} alt={image.alt} loading="lazy" decoding="async"/>
                  <span className="memory-vignette"/>
                  <span className="memory-caption"><span>{image.caption}</span><ArrowRight size={15}/></span>
                </button>
              ))}
            </div>
            <p className="image-note">Atmospheric art only; these images are not presented as documentary memories.</p>
            <div className="gallery-section" id="gallery">
              <div className="section-heading reveal"><h2>Memories belong<br/><em>to their keepers.</em></h2><p>Some days live on in a photograph, a line of handwriting, a passing moment. These are kept here with tenderness, not expectation.</p></div>
              <p className="memory-gallery-note"><ShieldCheck size={15}/> Shared with permission. The video is never played automatically.</p>
              <div className="memories-gallery" aria-label="Personal memories">
                {memoryGallery.map((image, index) => (
                  <motion.figure
                    className={`memory-card-3d memory-card-${index + 1}`}
                    key={image.src}
                    initial={reduceMotion ? false : { opacity: 0, y: 38, rotateY: index % 2 ? 9 : -9 }}
                    whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                    whileHover={reduceMotion ? undefined : { y: -8, rotateX: -3, rotateY: index % 2 ? 4 : -4, scale: 1.015 }}
                    viewport={{ once: true, amount: 0.18 }}
                    transition={{ duration: reduceMotion ? 0 : 0.75, delay: reduceMotion ? 0 : (index % 4) * 0.08, ease: 'easeOut' }}
                  >
                    <button className="memory-photo" onClick={() => setLightbox({ src: image.src, alt: image.alt })} aria-label={`Open memory ${index + 1}: ${image.alt}`}>
                      <img src={image.src} alt={image.alt} loading="lazy" decoding="async"/>
                      <span className="memory-photo-shade"/>
                      <span className="memory-photo-index">MEMORY · {String(index + 1).padStart(2, '0')}</span>
                    </button>
                    <figcaption>{image.caption}</figcaption>
                  </motion.figure>
                ))}
                <motion.figure
                  className="memory-card-3d memory-video-card"
                  initial={reduceMotion ? false : { opacity: 0, y: 38, rotateY: 7 }}
                  whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                  whileHover={reduceMotion ? undefined : { y: -8, rotateX: -3, rotateY: 3, scale: 1.015 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{ duration: reduceMotion ? 0 : 0.75, ease: 'easeOut' }}
                >
                  <video className="memory-video" controls playsInline preload="metadata" aria-label={memoryVideo.alt}>
                    {memoryVideo.sources.map(source => <source key={source.type} src={source.src} type={source.type}/>)}
                    Your browser does not support embedded video.
                  </video>
                  <a className="memory-video-link" href={memoryVideo.sources[0].src} download="noor-moment.mp4">Save a copy <ArrowRight size={12}/></a>
                  <figcaption>{memoryVideo.caption}<span>PLAY WHEN YOU CHOOSE</span></figcaption>
                </motion.figure>
              </div>
              <p className="memory-gallery-foot">A quiet collection of moments. No response or interpretation is asked for.</p>
            </div>
          </div>
        </section>

        <section className="support-section section" id="support">
          <div className="wrap">
            <p className="section-label reveal"><span>03</span> / THE SUPPORT</p>
            <div className="section-heading reveal">
              <h2>Your dreams were<br/><em>worth cheering for.</em></h2>
              <p>Every bit of encouragement came from a sincere place—not a ledger, and never a debt.</p>
            </div>
            <div className="support-grid">
              {supportNotes.map((note, index) => (
                <article className={`support-card reveal support-${index + 1}`} key={note.title}>
                  <span className="support-icon">{index === 0 ? <BookHeart/> : index === 1 ? <Heart/> : <Sparkles/>}</span>
                  <span className="card-kicker">A WISH, NEVER AN OBLIGATION</span>
                  <h3>{note.title}</h3>
                  <p>{note.body}</p>
                </article>
              ))}
            </div>
            <p className="support-footnote"><ShieldCheck size={15}/> Kindness is not a contract. You owe nothing in return.</p>
          </div>
        </section>

        <section className="night-section section" id="nights">
          <div className="night-image" style={{ backgroundImage: `url("${galleryImages[2].src}")` }} role="img" aria-label="A quiet silhouette by a rain-streaked window at night"/>
          <div className="night-overlay"/>
          <div className="wrap night-content reveal">
            <p className="section-label"><span>04</span> / SILENT NIGHTS</p>
            <p className="night-quote">“Sometimes I continued my days as if everything was normal. I worked, studied, smiled and pursued my dreams. But there were moments when my thoughts became difficult to carry.”</p>
            <p className="night-signature">A truth, written gently.</p>
            <a className="text-link" href="#letter">Read the words I left unsaid <ArrowRight size={15}/></a>
          </div>
          <div className="rain" aria-hidden="true"/>
        </section>

        <section className="timeline-section section" id="timeline">
          <div className="wrap">
            <p className="section-label reveal"><span>05</span> / A PERSONAL TIMELINE</p>
            <div className="section-heading reveal">
              <h2>Only the moments<br/><em>you know are true.</em></h2>
              <p>Start with your own recollections. Dates and details are left blank until you add them; these notes stay in this browser.</p>
            </div>
            <div className="timeline-box reveal">
              {milestones.length ? (
                <div className="timeline-list">
                  {milestones.map((item, index) => (
                    <article className="timeline-item" key={item.id}>
                      <span className="timeline-marker">{String(index + 1).padStart(2, '0')}</span>
                      <div>{item.date && <time className="timeline-date">{item.date}</time>}<h3>{item.title}</h3>{item.note && <p>{item.note}</p>}</div>
                      <button className="icon-button" aria-label={`Remove ${item.title}`} onClick={() => setMilestones(current => current.filter(entry => entry.id !== item.id))}><X size={16}/></button>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="timeline-empty"><span className="empty-symbol"><Sparkles size={19}/></span><h3>A timeline without assumptions.</h3><p>Add a real milestone when it feels right. No dates, shared moments or private details have been filled in.</p></div>
              )}
              {milestoneOpen ? (
                <form className="milestone-form" onSubmit={saveMilestone}>
                  <label>Date or chapter<input value={milestoneDate} onChange={event => setMilestoneDate(event.target.value)} maxLength={80} placeholder="Optional"/></label>
                  <label>What do you remember?<input required value={milestoneTitle} onChange={event => setMilestoneTitle(event.target.value)} maxLength={100} placeholder="Use your own words"/></label>
                  <label className="wide-field">A note, if you wish<textarea value={milestoneNote} onChange={event => setMilestoneNote(event.target.value)} maxLength={400} rows={2}/></label>
                  <div className="form-actions"><button className="button quiet" type="button" onClick={() => setMilestoneOpen(false)}>Cancel</button><button className="button primary" type="submit"><Check size={14}/> Save privately</button></div>
                </form>
              ) : <button className="add-milestone" onClick={() => setMilestoneOpen(true)}><Plus size={16}/> Add a real moment</button>}
            </div>
            <p className="live-notice" role="status" aria-live="polite">{notice}</p>
          </div>
        </section>

        <section className="healing-section section" id="healing">
          <div className="wrap healing-layout">
            <div className="healing-copy reveal">
              <p className="section-label"><span>06</span> / HEALING & ACCEPTANCE</p>
              <h2>Some things mend<br/><em>in their own time.</em></h2>
              <p>Healing is not forgetting, and it does not need an audience. It can be a quiet decision to care for your own life while wishing someone well from a respectful distance.</p>
              <p className="healing-affirmation"><Flower2 size={17}/> May your dedication lead you towards everything you dream of.</p>
              <p className="healing-affirmation"><Sparkles size={17}/> Keep learning. Keep growing. Believe in yourself.</p>
              <p className="healing-affirmation"><Heart size={17}/> Your future deserves all the effort you are putting into it.</p>
            </div>
            <button className="healing-image reveal" onClick={() => setLightbox({ src: galleryImages[1].src, alt: galleryImages[1].alt })} aria-label="View a white rose and falling petals">
              <img src={galleryImages[1].src} alt="A pale rose with petals falling softly against a dark background" loading="lazy" decoding="async"/>
              <span className="image-label">GENTLENESS CAN COEXIST WITH LETTING GO</span>
            </button>
          </div>
        </section>

        <section className="letter-section section" id="letter">
          <div className="wrap">
            <p className="section-label reveal"><span>07</span> / UNSPOKEN FEELINGS</p>
            <div className="letter-heading reveal"><h2>Words I couldn't<br/><em>say out loud.</em></h2><p>A letter shared without expectation. Open it only if you wish.</p></div>
            <div className={`envelope-wrap ${letterOpen ? 'is-open' : ''}`}>
              <button className="envelope" aria-expanded={letterOpen} aria-controls="letter-paper" onClick={() => setLetterOpen(open => !open)}>
                <span className="envelope-back"/><span className="envelope-paper"><span>For you, with honesty</span></span><span className="envelope-flap"/><span className="envelope-front"/><span className="envelope-seal"><Heart size={17}/></span>
              </button>
              <button className="letter-toggle" onClick={() => setLetterOpen(open => !open)} aria-expanded={letterOpen}>
                {letterOpen ? 'Fold this letter' : 'Open the letter'} <ChevronDown size={15}/>
              </button>
            </div>
            <AnimatePresence initial={false}>
              {letterOpen && (
                <motion.article id="letter-paper" className="letter-paper" initial={reduceMotion ? false : { opacity: 0, y: 22, height: 0 }} animate={{ opacity: 1, y: 0, height: 'auto' }} exit={reduceMotion ? undefined : { opacity: 0, y: 15, height: 0 }} transition={{ duration: reduceMotion ? 0 : 0.6, ease: 'easeOut' }}>
                  <div className="letter-paper-inner">
                    <p className="letter-to">{letter.greeting}</p>
                    {letter.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                    <p className="letter-signoff">{letter.signoff}<br/><span>— {letter.signature}</span></p>
                    <p className="letter-boundary"><LockKeyhole size={14}/> {letter.boundary}</p>
                  </div>
                </motion.article>
              )}
            </AnimatePresence>
          </div>
        </section>

        <section className="never-said-section section" id="never-said">
          <div className="wrap">
            <p className="section-label reveal"><span>08</span> / NEVER SAID</p>
            <div className="section-heading reveal">
              <h2>Some words found<br/><em>a page to rest on.</em></h2>
              <p>Five letters, kept here as editable words in English and Tamil. Read only what you choose; nothing asks for a reply.</p>
            </div>
            <div className="never-said-layout">
              <div className="never-said-letter-list" role="group" aria-label="Choose a letter">
                {neverSaidLetters.map(item => (
                  <button
                    className={item.id === activeLetter.id ? 'never-said-letter-option active' : 'never-said-letter-option'}
                    key={item.id}
                    type="button"
                    aria-pressed={item.id === activeLetter.id}
                    onClick={() => setSelectedLetterId(item.id)}
                  >
                    <span>LETTER {item.number}</span>
                    <strong>{item.title[letterLanguage]}</strong>
                    <small>{item.subtitle[letterLanguage]}</small>
                  </button>
                ))}
              </div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.article
                  className="never-said-letter"
                  key={activeLetter.id}
                  lang={letterLanguage === 'ta' ? 'ta' : 'en'}
                  aria-live="polite"
                  initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: reduceMotion ? 0 : 0.35 }}
                >
                  <div className="never-said-letter-top">
                    <span><i style={{ color: activeLetter.sealColor }}>✦</i> {activeLetter.number} · UNSENT WORDS</span>
                    <div className="language-toggle" role="group" aria-label="Letter language">
                      <button type="button" aria-pressed={letterLanguage === 'en'} onClick={() => setLetterLanguage('en')}>English</button>
                      <button type="button" lang="ta" aria-pressed={letterLanguage === 'ta'} onClick={() => setLetterLanguage('ta')}>தமிழ்</button>
                    </div>
                  </div>
                  <h3>{activeLetter.title[letterLanguage]}</h3>
                  <p className="never-said-subtitle">{activeLetter.subtitle[letterLanguage]}</p>
                  <p className="letter-to">{activeLetter.salutation[letterLanguage]}</p>
                  {activeLetter.paragraphs.map((paragraph, index) => <p key={`${activeLetter.id}-${index}`}>{paragraph[letterLanguage]}</p>)}
                  <p className="never-said-closing">{activeLetter.closing[letterLanguage]}<br/><em>{activeLetter.signature[letterLanguage]}</em></p>
                </motion.article>
              </AnimatePresence>
            </div>

            <div className="section-heading never-said-memory-heading reveal">
              <h2>Fragments from<br/><em>the same chapter.</em></h2>
              <p>Personal images shared with the participants’ consent, held without pressure or expectation.</p>
            </div>
            <div className="memories-gallery never-said-gallery" aria-label="Never Said memory collection">
              {neverSaidGallery.map((image, index) => (
                <motion.figure
                  className="memory-card-3d never-said-card"
                  key={image.src}
                  initial={reduceMotion ? false : { opacity: 0, y: 32, rotateY: index % 2 ? 8 : -8 }}
                  whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                  whileHover={reduceMotion ? undefined : { y: -7, rotateX: -3, rotateY: index % 2 ? 3 : -3, scale: 1.012 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : (index % 4) * 0.06, ease: 'easeOut' }}
                >
                  <button className="memory-photo" onClick={() => setLightbox({ src: image.src, alt: image.alt })} aria-label={`Open Never Said memory ${index + 1}: ${image.alt}`}>
                    <img src={image.src} alt={image.alt} loading="lazy" decoding="async"/>
                    <span className="memory-photo-shade"/>
                    <span className="memory-photo-index">NEVER SAID · {String(index + 1).padStart(2, '0')}</span>
                  </button>
                  <figcaption>{image.caption}</figcaption>
                </motion.figure>
              ))}
            </div>
            <p className="memory-gallery-foot">A quiet collection shared with consent. No response is expected.</p>
          </div>
        </section>

        <section className="closing-section" id="ending">
          <div className="sunrise-image" style={{ backgroundImage: `url("${galleryImages[0].src}")` }} role="img" aria-label="A quiet ocean beneath a soft golden sunset"/>
          <div className="sunrise-shade"/>
          <div className="petals" aria-hidden="true">{Array.from({ length: 16 }, (_, index) => <span key={index} style={{ '--i': index } as CSSProperties}/>)}</div>
          <div className="closing-copy wrap reveal">
            <span className="closing-sun"><Sparkles size={19}/></span>
            <p className="section-label">THE LAST PAGE · A NEW MORNING</p>
            <h2>Some hearts carry stories<br/>that words cannot fully explain.</h2>
            <div className="closing-lines">{closingLines.map(line => <p key={line}>{line}</p>)}</div>
            <a className="button closing-button" href="#top">Begin again, gently <ArrowLeft size={15}/></a>
            <span className="closing-signature">With care, Salman</span>
          </div>
        </section>
      </main>

      <footer className="footer wrap"><a className="brand" href="#top"><span className="brand-mark"><Heart size={14}/></span><span>NOORUL <b>AYN</b></span></a><span>MADE WITH CARE · {new Date().getFullYear()}</span><a href="#gallery"><Heart size={13}/> MEMORIES, HELD GENTLY</a></footer>

      <AnimatePresence>
        {lightbox && (
          <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label="Image preview" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setLightbox(null)}>
            <button ref={lightboxClose} className="lightbox-close" onClick={() => setLightbox(null)} aria-label="Close image preview"><X size={21}/></button>
            <img src={lightbox.src} alt={lightbox.alt} onClick={event => event.stopPropagation()}/>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
