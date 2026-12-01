// The core: Recovery, set in the app's own components from the design system
// (label, hero numeral, status phrase, rail, signal rows, and the read Home
// gives under the score, with its basis line). The numbers are the same
// morning the screenshots show (the demo athlete Alex, Sun Nov 29), so the
// page tells one story.
const signals = [
  { name: 'HRV', value: '63', unit: 'ms' },
  { name: 'Sleep', value: '7:41', unit: '' },
  { name: 'Resting HR', value: '48', unit: 'bpm' },
  { name: 'Load', value: 'Rising', unit: '' }
]

export default function Spotlight() {
  return (
    <section id="core" className="band">
      <div className="wrap grid lg:grid-cols-[1fr_1fr] gap-14 lg:gap-20 items-start">
        <div>
          <div className="label">The core</div>
          <h2 className="mt-5 title-section">Your morning numbers in. One clear day out.</h2>
          <p className="mt-6 body max-w-[32rem]">
            Hona scores your recovery from last night&rsquo;s HRV, sleep, and resting heart rate, sets
            it against your training load, and says what it means for today&rsquo;s session. Ask the
            coach why, and it answers from your numbers.
          </p>
          <p className="mt-5 body-sm max-w-[32rem]">
            History, trends, and the season view are built on top of this one read.
          </p>
        </div>

        {/* The Recovery block, as Home and Body draw it. */}
        <div aria-label="Example: a Recovery score of 79, recovered" className="lg:pt-2">
          <div className="label">Recovery · Sun Nov 29</div>
          <div className="mt-label-gap flex items-baseline gap-4">
            <span className="font-display font-semibold text-ink text-[56px] leading-[0.95] tracking-[-1.6px]">79</span>
            <span className="font-display font-semibold text-good text-[19px] leading-[1.25]">Recovered</span>
          </div>
          <div className="mt-6 rail"><div className="rail-fill" style={{ width: '79%' }} /></div>

          <dl className="mt-8 grid grid-cols-2 sm:grid-cols-4 border-t border-rule">
            {signals.map((s) => (
              <div key={s.name} className="pt-4 pb-1 pr-4">
                <dt className="unit uppercase">{s.name}</dt>
                <dd className="mt-2 font-display font-semibold text-ink text-[22px] leading-none tracking-[-0.4px]">
                  {s.value}
                  {s.unit && <span className="ml-1 unit">{s.unit}</span>}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 pt-5 border-t border-rule">
            <p className="font-serif text-[16px] leading-[1.6] text-ink">
              Your signals are close to your normal this morning.
            </p>
            <p className="mt-3 font-serif text-[13px] leading-[1.5] text-ink-3">
              From last night&rsquo;s HRV, resting HR and sleep on Whoop, and this week&rsquo;s load from your runs.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
