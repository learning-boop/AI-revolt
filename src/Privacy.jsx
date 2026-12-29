import { EMAIL } from './content.js'
import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'

export default function Privacy() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main" className="page wrap" tabIndex={-1}>
        <p className="draft"><strong>Draft for legal review.</strong> A lawyer has not approved this page yet.</p>
        <h1>Privacy</h1>
        <p className="lead">This page explains what AI REVOLT keeps when you sign the Humanity Charter, why, and how to have it deleted.</p>

        <h2>What we store</h2>
        <ul>
          <li>Your full name, email address and country</li>
          <li>How you are joining, for example as a student or a citizen</li>
          <li>The protections and campaign you chose, if any</li>
          <li>Whether you agreed to email updates</li>
          <li>The date and time you signed</li>
        </ul>

        <h2>Why we store it</h2>
        <p>To record your support, to count real signatures only once, and to send you updates if you asked for them. We ask for your consent before you sign.</p>

        <h2>What stays on your device</h2>
        <p>The placards and cards you make are drawn in your browser. The first name you type on a placard is not sent to us.</p>

        <h2>If you sign by email</h2>
        <p>While online signing is being set up, the form opens your own email app. The details reach us only when you press send, and they are kept in our mailbox.</p>

        <h2>Ask us to delete it</h2>
        <p>Write to <a href={`mailto:${EMAIL}?subject=${encodeURIComponent('Delete my details')}`}>{EMAIL}</a> from the address you signed with. You can also ask to see or correct your details, or withdraw your consent.</p>

        <h2>Still to be confirmed</h2>
        <ul>
          <li>The legal name and address of the organisation responsible</li>
          <li>How long details are kept</li>
          <li>Which companies host the database and send email, and in which country</li>
          <li>Who handles privacy complaints</li>
          <li>The rules for people under 18</li>
        </ul>
      </main>
      <Footer />
    </>
  )
}
