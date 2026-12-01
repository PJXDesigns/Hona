import { useState, useRef } from 'react'
import DeviceFrame from './DeviceFrame.jsx'

// Full-screen iOS captures. Two kinds of entry:
//   framed: true  The image already includes its device (Screeny renders in an
//                 iPhone 18 Pro, silver, transparent background, WebP). Shown
//                 as is.
//   otherwise     A raw 1206x2622 capture shown inside the coded DeviceFrame.
// The framed screens are the app's demo athlete (Alex) on Sun Nov 29, the same
// morning "A morning with Hona" tells, captured from Hona main with the
// simulator's clock set to each screen's time.
// Reorder by moving entries in this array; copy lives alongside each src.
const base = import.meta.env.BASE_URL
// Previous-UI screens (program, body, workout, season, coach) stay in
// /public/mockups but are no longer shown.
const screens = [
  {
    key: 'home',
    framed: true,
    src: `${base}mockups/morning/home.webp`,
    alt: 'Hona Home: Recovery 79, recovered, with last night’s HRV 63 ms, sleep 7:41, load rising and resting heart rate 48.',
    label: 'One clear read, every morning.',
    caption: 'Your Recovery score from last night’s HRV, sleep, and resting heart rate, set against your training load, with the signal furthest from your normal.'
  },
  {
    key: 'body',
    framed: true,
    src: `${base}mockups/morning/body.webp`,
    alt: 'Hona Body: Recovery 79 from Whoop over a figure, with sleep 7:41, HRV 63 ms, load rising and no soreness, and a morning check-in.',
    label: 'How your body came through the night.',
    caption: 'Sleep, HRV, load, and soreness around one figure, with the Recovery they add up to and a one-tap check-in on how you feel.'
  },
  {
    key: 'train',
    framed: true,
    src: `${base}mockups/morning/train.webp`,
    alt: 'Hona Train: 63 days to race, and this week at 24.9 of 44.9 mi, Monday to Sunday, with today’s 14.3 mi long run, 25 min at goal pace.',
    label: 'Today, inside its week.',
    caption: 'This week’s runs with today in them, inside the build toward race day and the pace your fitness supports.'
  },
  {
    key: 'fuel',
    framed: true,
    src: `${base}mockups/morning/fuel.webp`,
    alt: 'Hona Fuel at 6:30: a 24-hour dial with Before, During and After windows around a two-hour long run at 07:00, its During target 90 g.',
    label: 'The whole day on one dial.',
    caption: 'The day’s carbs on a 24-hour dial, with Before, During, and After windows around every session.'
  },
  {
    key: 'fuel-during',
    framed: true,
    src: `${base}mockups/morning/during.webp`,
    alt: 'Hona Fuel, the During window of a long run, 07:00 to 09:00: five entries on the clock, 140 of 75 g carbs at 70 g per hour.',
    label: 'Inside the run.',
    caption: 'Open a window and the dial opens with it: every gel on the clock, your carbs per hour, and how it compares to the guidance for a run that long.'
  },
  {
    key: 'fuel-during-logged',
    framed: true,
    src: `${base}mockups/morning/logged.webp`,
    alt: 'Hona Fuel, the During window’s log: four Maurten Gel 100s, one with caffeine, and a Maurten Drink Mix 160, with carbs, sodium and caffeine for each.',
    label: 'What you actually took.',
    caption: 'Each gel and drink with its carbs, sodium, and caffeine, plus the longest gap between them, so the next long run starts from what worked.'
  }
]

// How far the user must swipe (in pixels) before we treat it as a directional
// swipe rather than a tap or wobble. 50 is comfortable on most touchscreens.
const SWIPE_THRESHOLD = 50

export default function ScreenshotGallery() {
  const [i, setI] = useState(0)
  const next = () => setI(v => (v + 1) % screens.length)
  const prev = () => setI(v => (v - 1 + screens.length) % screens.length)
  const s = screens[i]

  // Track horizontal travel of the touch so we can fire next/prev on touchend.
  const touchStartX = useRef(null)
  const touchDeltaX = useRef(0)

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
    touchDeltaX.current = 0
  }
  const onTouchMove = (e) => {
    if (touchStartX.current === null) return
    touchDeltaX.current = e.touches[0].clientX - touchStartX.current
  }
  const onTouchEnd = () => {
    if (touchStartX.current === null) return
    const dx = touchDeltaX.current
    if (dx <= -SWIPE_THRESHOLD) next()     // swiped left → next
    else if (dx >= SWIPE_THRESHOLD) prev() // swiped right → previous
    touchStartX.current = null
    touchDeltaX.current = 0
  }

  return (
    <section id="screens" className="band">
      <div className="wrap">
        <div className="label">Screens</div>
        <h2 className="mt-5 title-section">Straight from the current build.</h2>
        <p className="mt-6 body max-w-[36rem]">
          Captured from the iOS app with a sample athlete&rsquo;s data. Train, Body, and Coach join
          them as their redesigns land.
        </p>

        <div className="mt-14 grid lg:grid-cols-[1fr_1fr] gap-12 lg:gap-20 items-center">
          <div
            className="relative select-none touch-pan-y"
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
            onTouchCancel={onTouchEnd}
            role="region"
            aria-label="Screen carousel. Swipe left or right to navigate"
          >
            {s.framed ? (
              <div className="mx-auto w-full max-w-[280px] sm:max-w-[300px]">
                <img
                  key={s.key}
                  src={s.src}
                  alt={s.alt}
                  draggable={false}
                  className="block w-full h-auto pointer-events-none"
                />
              </div>
            ) : (
              <DeviceFrame src={s.src} alt={s.label} imgKey={s.key} />
            )}
          </div>

          <div>
            <div className="label">
              {String(i + 1).padStart(2, '0')} of {String(screens.length).padStart(2, '0')}
            </div>
            <h3 className="mt-4 font-display font-semibold text-ink text-[26px] md:text-[30px] leading-[1.15] tracking-[-0.02em]">{s.label}</h3>
            <p className="mt-4 body max-w-[30rem]">{s.caption}</p>

            {/* Position: a rail with the current screen's segment in sage. */}
            <div className="mt-10 flex gap-1.5" aria-hidden="true">
              {screens.map((sc, idx) => (
                <button
                  key={sc.key}
                  tabIndex={-1}
                  onClick={() => setI(idx)}
                  className={`h-[3px] flex-1 transition-colors ${idx === i ? 'bg-sage' : 'bg-track hover:bg-mark'}`}
                />
              ))}
            </div>
            <div className="mt-6 flex items-center gap-7">
              <button onClick={prev} className="action">Previous</button>
              <button onClick={next} className="action">Next</button>
              <span className="ml-auto unit lg:hidden">Swipe to browse</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
