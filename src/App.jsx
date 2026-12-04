import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Morning from './components/Morning.jsx'
import InsideApp from './components/InsideApp.jsx'
import Privacy from './components/Privacy.jsx'
import CTA from './components/CTA.jsx'
import Footer from './components/Footer.jsx'

// Single source of truth for branding. Change these to rename / re-tagline the site.
export const BRAND = {
  name: 'Hona',
  pronunciation: 'HOH-na',
  tagline: 'Sharpen the athlete.',
  // The beta sign-up form (HONA-364), served at hona.fitness/beta.
  betaSignupUrl: '/beta.html',
  contactEmail: 'support@hona.fitness',
  // Hona web app (coach + athlete Program Builder), hosted on Firebase.
  appUrl: 'https://hona-31051.web.app'
}

// Page skeleton, on the Hona Design System [PROD]: flat paper, sections
// separated by whitespace and one hairline, each led by a label and a plain
// Nunito title.
export default function App() {
  return (
    <div className="min-h-screen relative">
      <Nav brand={BRAND} />
      <main className="relative">
        <Hero brand={BRAND} />
        <Morning />
        <InsideApp />
        <Privacy />
        <CTA brand={BRAND} />
      </main>
      <Footer brand={BRAND} />
    </div>
  )
}
