import { useEffect, useRef, useState, type PointerEvent } from 'react'

const container = 'mx-auto box-content max-w-[1200px] px-5'
const heading = 'font-display text-[40px] font-semibold'
const cta = 'rounded-full bg-blue font-semibold text-[#06121C]'
const centered = 'flex items-center justify-center'
const grid = 'grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))]'

const timelineClips = [
  { label: 'Intro', width: 3, color: 'bg-blue' },
  { label: 'B-roll', width: 2, color: 'bg-purple' },
  { label: 'Outro', width: 4, color: 'bg-blue' },
] as const

const rulerTicks = Array.from({ length: 25 }, (_, index) => index)
const waveform = [2, 4, 6, 3, 5, 2, 4, 6, 5, 3, 2, 4, 3, 5, 7, 5, 3, 4, 6, 5, 3, 2, 4, 5, 3, 6, 7, 4, 5, 2, 3, 5, 6, 4, 2, 3]

function HeroTimeline() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute right-[20%] bottom-[min(4%,calc(22%_-_66px))] left-[20%] h-[66px] rounded-xl border border-line bg-[#111118] px-3.5 pt-1 [transform:translateZ(180px)]">
      <div className="flex h-[14px] items-center gap-2 text-xs leading-none font-medium tabular-nums text-ink">
        <svg viewBox="0 0 12 12" className="size-3 fill-current">
          <path d="M3 1.5 10 6 3 10.5Z" />
        </svg>
        <span>00:00:12:08</span>
      </div>
      <div className="relative mt-0.5 grid grid-rows-[6px_14px_14px] gap-[3px] overflow-hidden">
        <div className="flex items-end justify-between border-b border-line">
          {rulerTicks.map((index) => (
            <span key={index} className={`w-px ${index % 4 === 0 ? 'h-full bg-muted' : 'h-[3px] bg-[#666674]'}`} />
          ))}
        </div>
        <div className="flex min-w-0 gap-1">
          {timelineClips.map(({ label, width, color }) => (
            <div key={label} style={{ flex: width }} className={`min-w-0 overflow-hidden rounded-sm px-1 text-left text-xs leading-[14px] font-semibold whitespace-nowrap text-page ${color}`}>
              <span className="hidden sm:inline">{label}</span>
            </div>
          ))}
        </div>
        <div className="rounded-sm bg-[#2B5F8F] px-2 py-px">
          <svg viewBox="0 0 144 16" preserveAspectRatio="none" className="block h-full w-full stroke-[#B8DEFF]">
            <path d="M0 8H144" strokeOpacity=".45" vectorEffect="non-scaling-stroke" />
            {waveform.map((height, index) => (
              <path key={index} d={`M${index * 4 + 2} ${8 - height}v${height * 2}`} vectorEffect="non-scaling-stroke" />
            ))}
          </svg>
        </div>
        <div className="absolute inset-0 translate-x-[32%] motion-safe:animate-timeline-playhead">
          <div className="absolute inset-y-0 left-0 w-px bg-white" />
          <div className="absolute top-0 -left-[3px] h-[6px] w-[7px] bg-white [clip-path:polygon(0_0,100%_0,100%_48%,50%_100%,0_48%)]" />
        </div>
      </div>
    </div>
  )
}

function Showreel({ label, fallback }: { label: string; fallback: string }) {
  const [unavailable, setUnavailable] = useState(false)

  if (unavailable) return fallback

  return (
    <video
      aria-label={label}
      className="absolute inset-0 h-full w-full rounded-[inherit] bg-page object-contain focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
      src={`${import.meta.env.BASE_URL}media/hero-showreel.mp4`}
      poster={`${import.meta.env.BASE_URL}media/hero-showreel.webp`}
      controls
      playsInline
      preload="none"
      onError={() => setUnavailable(true)}
    >
      {fallback}
    </video>
  )
}

function Hero() {
  const stage = useRef<HTMLDivElement>(null)

  function resetTilt() {
    if (stage.current) stage.current.style.removeProperty('transform')
  }

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    motion.addEventListener('change', resetTilt)
    return () => motion.removeEventListener('change', resetTilt)
  }, [])

  function tilt(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !stage.current) return
    if (event.target instanceof HTMLVideoElement && event.clientY >= event.target.getBoundingClientRect().bottom - 56) return
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
    const x = Math.min(1, Math.max(0, (event.clientX - left) / width)) - .5
    const y = Math.min(1, Math.max(0, (event.clientY - top) / height)) - .5
    stage.current.style.transform = `rotateX(${-y * 18}deg) rotateY(${x * 24}deg)`
  }

  function releaseTilt(event: PointerEvent<HTMLDivElement>) {
    if (event.isPrimary && event.pointerType !== 'mouse') resetTilt()
  }

  return (
    <section id="top" className={`${container} flex flex-col items-center gap-6 pt-16 pb-20 text-center`}>
      <p className="text-[15px] font-medium text-[#B3A0FF]">Video editing and thumbnail design</p>
      <h1 className="max-w-[900px] font-display text-[clamp(42px,7vw,84px)] leading-[1.04] font-semibold tracking-[-0.03em]">
        Ideas, edited to hold attention.
      </h1>
      <p className="max-w-[520px] text-[18px] text-muted">Helping creators turn ideas into engaging content.</p>
      <a href="#work" className={`${cta} px-7 py-3.5`}>See the work</a>
      <div
        id="wrap"
        onPointerMove={tilt}
        onPointerLeave={resetTilt}
        onPointerUp={releaseTilt}
        onPointerCancel={resetTilt}
        className="mt-8 w-full py-10 [touch-action:pan-y_pinch-zoom] [perspective:1400px]"
      >
        <div id="stage" ref={stage} className="relative aspect-[16/10] w-full [transform:rotateX(8deg)_rotateY(-8deg)] [transform-style:preserve-3d] transition-transform duration-200 ease-out motion-reduce:transition-none">
          <div data-picture-slot="" className={`${centered} absolute top-[10%] left-[12%] box-content h-[68%] w-[76%] rounded-[16px] border border-line bg-panel text-muted shadow-[0_60px_100px_rgba(139,108,255,.25)]`}>
            <Showreel label="Showreel" fallback="Showreel cover" />
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute top-0 left-0 aspect-video w-[28%] [transform:translateZ(110px)_rotateY(18deg)] [transform-style:preserve-3d]">
            <div className={`${centered} h-full w-full animate-float rounded-xl bg-purple font-semibold text-page max-[360px]:text-[14px] motion-reduce:animate-none`}>Thumbnail</div>
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute top-[26%] right-0 aspect-[4/3] w-[26%] [transform:translateZ(140px)_rotateY(-20deg)] [transform-style:preserve-3d]">
            <div className={`${centered} h-full w-full animate-float rounded-xl bg-paper font-display text-[clamp(14px,2.4vw,30px)] leading-[normal] font-semibold text-dark [animation-delay:-3s] motion-reduce:animate-none`}>
              Introducing
            </div>
          </div>
          <HeroTimeline />
        </div>
      </div>
    </section>
  )
}

const groups = [
  {
    category: 'Motion',
    tiles: [
      { cover: 'Introducing', title: 'SaaS motion exploration', showreel: true, style: 'bg-paper text-dark font-display text-[40px] leading-[normal] font-semibold' },
      { cover: '[Motion project]', title: '[Project name]', style: 'bg-[#1B1830] text-[#C9BCFF]' },
    ],
  },
  {
    category: 'Video',
    tiles: [
      { cover: '[Long-form video]', title: '[Project name]', style: 'bg-[#101D2A] text-[#9BD2FF]' },
      { cover: '[Short-form video]', title: '[Project name]', style: 'bg-panel text-muted' },
    ],
  },
  {
    category: 'Thumbnails',
    tiles: [
      { cover: '[Thumbnail 1]', title: 'Thumbnail', style: 'bg-[#1B1830] text-[#C9BCFF]' },
      { cover: '[Thumbnail 2]', title: 'Thumbnail', style: 'bg-[#101D2A] text-[#9BD2FF]' },
      { cover: '[Thumbnail 3]', title: 'Thumbnail', style: 'bg-panel text-muted' },
    ],
  },
] as const

const filters = ['All', ...groups.map(({ category }) => category)] as const

function Work() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')

  return (
    <section id="work" className={`${container} flex flex-col gap-8 pt-12 pb-24`}>
      <div className="flex flex-wrap items-end justify-between gap-5">
        <h2 className={heading}>Selected work</h2>
        <div className="flex flex-wrap gap-2">
          {filters.map((option) => (
            <button key={option} type="button" aria-pressed={option === filter} onClick={() => setFilter(option)}
              className="min-h-11 cursor-pointer rounded-full border border-line px-[18px] text-sm leading-[normal] font-medium aria-pressed:bg-ink aria-pressed:text-page">
              {option}
            </button>
          ))}
        </div>
      </div>
      {groups.map(({ category, tiles }) => {
        const thumbnails = category === 'Thumbnails'
        const visible = filter === 'All' || filter === category
        return (
          <div key={category} hidden={!visible}>
            <div className={`gap-6 ${thumbnails ? grid : 'grid grid-cols-[repeat(auto-fit,minmax(min(100%,440px),1fr))]'}`}>
              {tiles.map((tile) => (
                <figure key={tile.cover} className="group [perspective:900px]">
                  <div className={`${centered} relative aspect-video rounded-xl transition-[transform,box-shadow] duration-[350ms] ease-[ease] group-hover:shadow-[24px_30px_50px_rgba(56,168,255,.18)] motion-safe:group-hover:[transform:rotateX(8deg)_rotateY(-10deg)_translateY(-8px)] motion-reduce:transition-none ${tile.style}`}>
                    {'showreel' in tile && visible ? <Showreel label={tile.title} fallback={tile.cover} /> : tile.cover}
                  </div>
                  <figcaption className={`pt-3 ${thumbnails ? 'text-muted' : ''}`}>
                    {tile.title}{!thumbnails && <> <span className="text-muted">· {category}</span></>}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )
      })}
    </section>
  )
}

const services = [
  ['Video editing', 'Clear pacing, clean cuts and sound that keeps people watching.'],
  ['Motion design', 'Refined animation for product launches and SaaS explainers.'],
  ['Thumbnail design', 'Simple, readable frames that earn the click.'],
] as const

const steps = [
  ['Brief', 'Send your footage, references and goal.'],
  ['Edit', 'Review a first cut and share your notes.'],
  ['Deliver', 'Get final files sized for your platform.'],
] as const

export default function App() {
  return (
    <>
      <header className={`${container} flex flex-wrap items-center justify-between gap-4 py-5`}>
        <a href="#top" className="flex min-h-11 items-center font-display text-[20px] font-bold">Zainee<span className="text-blue">Visuals</span></a>
        <nav className="flex flex-wrap items-center gap-6 text-[15px]">
          <a href="#work" className="py-3">Work</a>
          <a href="#services" className="py-3">Services</a>
          <a href="#contact" className="rounded-full border border-line px-5 py-3">Start a project</a>
        </nav>
      </header>
      <main>
        <Hero />
        <Work />
        <section id="services" className="bg-paper text-dark">
          <div className={`${container} flex flex-col gap-12 py-24`}>
            <h2 className={heading}>What I do</h2>
            <div className={`${grid} gap-10`}>
              {services.map(([title, description], index) => (
                <div key={title}>
                  <p className="font-semibold text-[#5B3FD6]">0{index + 1}</p>
                  <h3 className="mt-3 mb-2 text-[24px] font-bold">{title}</h3>
                  <p className="text-[#4A4A52]">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className={`${container} flex flex-col gap-10 py-24`}>
          <h2 className={heading}>How it works</h2>
          <div className={`${grid} gap-6`}>
            {steps.map(([title, description]) => (
              <div key={title} className="border-t border-line pt-5">
                <h3 className="mb-2 text-[20px] font-bold">{title}</h3>
                <p className="text-muted">{description}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <footer id="contact" className="flex flex-col items-center gap-7 border-t border-[#22222A] px-5 py-24 text-center">
        <h2 className="font-display text-[clamp(36px,5vw,56px)] font-semibold">Got footage?</h2>
        <a href="https://x.com/Zaineeedits" className={`${cta} px-8 py-4`}>Message me on X</a>
        <p className="text-[14px] text-muted">ZaineeVisuals</p>
      </footer>
    </>
  )
}
