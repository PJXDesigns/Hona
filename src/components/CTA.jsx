// The home page's beta band. Sign-ups happen on the beta form at
// hona.fitness/beta (public/beta.html, HONA-364), which collects what privacy
// policy 2.8 describes. The section keeps id="beta" so older #beta links
// still land here.
export default function CTA({ brand }) {
  return (
    <section id="beta" className="band">
      <div className="wrap grid md:grid-cols-2 gap-12 md:gap-16 items-end">
        <div>
          <div className="label">TestFlight beta</div>
          <h2 className="mt-5 title-section">Sharpen the athlete.</h2>
          <p className="mt-6 body max-w-[32rem]">
            Hona is in a free beta on iPhone. Tell us how you train and get the
            TestFlight link straight away. It takes under a minute.
          </p>
        </div>

        <div>
          <a href={brand.betaSignupUrl} className="btn">Join the beta</a>
        </div>
      </div>
    </section>
  )
}
