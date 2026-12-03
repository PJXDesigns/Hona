// The beta sign-up at hona.fitness/beta (HONA-364). Edit and push to change.
//
// testflightUrl: the TestFlight public link, shown on the thank-you screen.
//   While it's still the placeholder, the thank-you screen says the link
//   comes by email instead of showing a broken link.
// full: true once the TestFlight link's 60 testers are taken. The page then
//   asks only for an email address, for the next round, and doesn't show
//   the TestFlight link.
// storeUrl: the betaSignup Cloud Function, which keeps each sign-up in
//   Firestore beside Formspree (Formspree's free plan keeps only 30 days).
//   Set it to '' to post to Formspree alone.
window.HONA_BETA = {
  testflightUrl: 'https://testflight.apple.com/join/PLACEHOLDER',
  full: false,
  storeUrl: 'https://us-central1-hona-31051.cloudfunctions.net/betaSignup'
}
