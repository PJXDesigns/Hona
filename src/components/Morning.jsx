import { useEffect, useRef, useState } from 'react'

// "A morning with Hona": the page's story, told as one athlete's morning in
// the app. Each step is a time on the left, a short read on the right, and
// (on large screens) one phone that stays pinned beside the steps and swaps
// to that step's screen as you scroll. On small screens each step carries
// its own screen inline.
//
// Everything shown is the app's demo athlete on one real computed morning:
// Alex, Sun Nov 29, week 6 of a marathon build, a 2:00 long run at 07:00.
// Each screen is captured from Hona main's demo with the simulator's clock
// set to its step's time (Run and Review both after the run, at 09:20), in
// the Screeny frame (iPhone 18 Pro, silver).
const base = import.meta.env.BASE_URL

const screens = {
  home:  { src: `${base}mockups/morning/home.webp`, alt: 'Hona Home at 5:40 on Sunday: Recovery 79, recovered, with last night’s HRV 63 ms, sleep 7:41, load rising and resting heart rate 48.' },
  body:  { src: `${base}mockups/morning/body.webp`, alt: 'Hona Body: Recovery 79 from Whoop over a figure, with sleep 7:41, HRV 63 ms, load rising and no soreness, and a morning check-in.' },
  train: { src: `${base}mockups/morning/train.webp`, alt: 'Hona Train: 63 days to race, and this week at 24.9 of 44.9 mi, Monday to Sunday, with today’s 14.3 mi long run, 25 min at goal pace.' },
  fuel:  { src: `${base}mockups/morning/fuel.webp`, alt: 'Hona Fuel at 6:30: a 24-hour dial with Before, During and After windows around a two-hour long run at 07:00, its During target 90 g.' },
  during: { src: `${base}mockups/morning/during.webp`, alt: 'Hona Fuel, the During window of the long run, 07:00 to 09:00: five entries on the clock, 140 of 75 g carbs at 70 g per hour.' },
  logged: { src: `${base}mockups/morning/logged.webp`, alt: 'Hona Fuel, the During log: four Maurten Gel 100s, one with caffeine, and a Maurten Drink Mix 160, with carbs, sodium and caffeine.' }
}
const order = ['home', 'body', 'train', 'fuel', 'during', 'logged']

const steps = [
  {
    time: '05:40',
    name: 'Wake',
    screen: 'home',
    title: 'Your night is already in.',
    body: 'HRV, sleep, and resting heart rate arrive from the wearable you already wear. There is nothing to log.',
    stats: [
      { name: 'HRV', value: '63', unit: 'ms' },
      { name: 'Sleep', value: '7:41' },
      { name: 'Resting HR', value: '48', unit: 'bpm' }
    ]
  },
  {
    time: '06:00',
    name: 'Read',
    screen: 'home',
    title: 'One score for the day.',
    body: 'Hona sets last night against your own normal and against this week’s training load, then says which signal is furthest from it.',
    recovery: true
  },
  {
    time: '06:10',
    name: 'Body',
    screen: 'body',
    title: 'How your body came through the night.',
    body: 'Sleep, HRV, load, and soreness sit around one figure, with the Recovery they add up to. One tap says how you feel, and it joins the rest.'
  },
  {
    time: '06:20',
    name: 'Train',
    screen: 'train',
    title: 'Today, inside its week.',
    body: 'Today’s long run sits in this week’s plan, and the week sits in the build toward race day, with the pace your fitness supports.'
  },
  {
    time: '06:30',
    name: 'Fuel',
    screen: 'fuel',
    title: 'Fuel the session, not just the day.',
    body: 'The day’s carbs sit on a 24-hour dial, with Before, During, and After windows around every session. Half an hour before a two-hour long run, its During window already has a target: 90 g.'
  },
  {
    time: '07:00',
    name: 'Run',
    screen: 'during',
    title: 'Inside the run.',
    body: 'Open the During window and the dial opens with it: every gel on the clock, and your carbs per hour against the guidance for a run that long.',
    stats: [
      { name: 'Carbs', value: '140', unit: 'of 75 g' },
      { name: 'Rate', value: '70', unit: 'g/hr' },
      { name: 'Guidance', value: '30–60', unit: 'g/hr' }
    ]
  },
  {
    time: '09:20',
    name: 'Review',
    screen: 'logged',
    title: 'What you actually took.',
    body: 'Each gel and drink with its carbs, sodium, and caffeine, and the longest gap between them, so the next long run starts from what worked.'
  }
]

function Stats({ items }) {
  return (
    <dl className="mt-8 grid grid-cols-3 border-t border-rule max-w-[28rem]">
      {items.map((s) => (
        <div key={s.name} className="pt-4 pr-4">
          <dt className="unit uppercase">{s.name}</dt>
          <dd className="mt-2 font-display font-semibold text-ink text-[22px] leading-none tracking-[-0.4px] whitespace-nowrap">
            {s.value}
            {s.unit && <span className="block mt-1.5 sm:inline sm:mt-0 sm:ml-1 unit">{s.unit}</span>}
          </dd>
        </div>
      ))}
    </dl>
  )
}

// Recovery, drawn with the app's own pieces: label, numeral, status, rail,
// and the read Home gives under it, with its basis line.
function RecoveryRead() {
  return (
    <div className="mt-9 max-w-[28rem]" aria-label="Example: a Recovery score of 79, recovered">
      <div className="label">Recovery</div>
      <div className="mt-label-gap flex items-baseline gap-4">
        <span className="font-display font-semibold text-ink text-[56px] leading-[0.95] tracking-[-1.6px]">79</span>
        <span className="font-display font-semibold text-good text-[19px] leading-[1.25]">Recovered</span>
      </div>
      <div className="mt-5 rail"><div className="rail-fill" style={{ width: '79%' }} /></div>
      <p className="mt-6 font-serif text-[16px] leading-[1.6] text-ink">
        Your signals are close to your normal this morning.
      </p>
      <p className="mt-3 font-serif text-[13px] leading-[1.5] text-ink-3">
        From last night&rsquo;s HRV, resting HR and sleep on Whoop, and this week&rsquo;s load from your runs.
      </p>
    </div>
  )
}

function Phone({ screen, className = '' }) {
  const s = screens[screen]
  return (
    <img src={s.src} alt={s.alt} draggable={false} loading="lazy" className={`block w-full h-auto ${className}`} />
  )
}

export default function Morning() {
  const [active, setActive] = useState(0)
  const refs = useRef([])

  // The step whose middle is nearest the middle of the viewport is active.
  useEffect(() => {
    const els = refs.current.filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number(e.target.dataset.index))
        })
      },
      { rootMargin: '-45% 0px -45% 0px' }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const current = steps[active].screen

  return (
    <section id="morning" className="band">
      <div className="wrap">
        <div className="max-w-[40rem]">
          <div className="label">A morning with Hona</div>
          <h2 className="mt-5 title-section">What one clear day looks like.</h2>
          <p className="mt-6 body">
            One athlete&rsquo;s Sunday in week 6 of a marathon build, from waking up to the end of
            a two-hour long run. Sample data, real screens.
          </p>
        </div>

        <div className="mt-16 lg:mt-20 grid lg:grid-cols-[1fr_360px] gap-12 lg:gap-24">
          <ol>
            {steps.map((s, i) => (
              <li
                key={s.time}
                ref={(el) => (refs.current[i] = el)}
                data-index={i}
                className="grid grid-cols-[64px_1fr] sm:grid-cols-[96px_1fr] gap-x-4 border-t border-rule pt-6 pb-16 lg:min-h-[78vh]"
              >
                <div>
                  <div className={`font-display font-semibold text-[22px] leading-none tracking-[-0.4px] transition-colors duration-[180ms] ease-out ${i === active ? 'text-ink' : 'text-ink-3'}`}>
                    {s.time}
                  </div>
                  <div className="mt-2 label">{s.name}</div>
                </div>
                <div>
                  <h3 className="font-display font-semibold text-ink text-[26px] md:text-[30px] leading-[1.15] tracking-[-0.02em]">{s.title}</h3>
                  <p className="mt-4 body max-w-[32rem]">{s.body}</p>
                  {s.stats && <Stats items={s.stats} />}
                  {s.recovery && <RecoveryRead />}
                  {/* Small screens: the step's own screen, inline, unless the
                      screen just above already showed it (the hero video is
                      Home, so the first step skips it too). */}
                  {s.screen !== (i === 0 ? 'home' : steps[i - 1].screen) && (
                    <div className="mt-10 max-w-[240px] lg:hidden">
                      <Phone screen={s.screen} />
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>

          {/* Large screens: one phone, pinned, swapping screens with a
              180ms ease-out crossfade (the design system's state change). */}
          <div className="hidden lg:block" aria-hidden="true">
            <div className="sticky top-[calc(50vh-300px)]">
              <div className="relative w-[300px] mx-auto">
                <Phone screen="home" className="invisible" />
                {order.map((key) => (
                  <img
                    key={key}
                    src={screens[key].src}
                    alt=""
                    draggable={false}
                    className={`absolute inset-0 w-full h-auto transition-opacity duration-[180ms] ease-out ${current === key ? 'opacity-100' : 'opacity-0'}`}
                  />
                ))}
              </div>
              <div className="mt-6 flex justify-center gap-1.5">
                {steps.map((s, i) => (
                  <span key={s.time} className={`h-[3px] w-8 transition-colors duration-[180ms] ${i === active ? 'bg-sage' : 'bg-track'}`} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
