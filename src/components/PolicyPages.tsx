import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { PortalPage } from './PortalPage';

const operator = '[Operator name]';
const contact = '[Public contact email]';

function PolicyPage({ page, title, children }: { page: 'terms' | 'privacy'; title: string; children: ReactNode }) {
  return (
    <PortalPage page={page} title={title} backTo="/register" backLabel="Back to registration"
      subtitle={<>Last updated <time dateTime="2026-12-03">December 3, 2026</time></>}>
      {children}
    </PortalPage>
  );
}

export function TermsOfService() {
  return (
    <PolicyPage page="terms" title="Terms of Service">
      <p>These terms are an agreement between you and {operator} for access to the Rise of Epochs
        player portal and game. By creating an account, you agree to follow them.</p>
      <h2>Your account</h2>
      <p>Use an email address you control, choose your own username and keep your password private.
        If someone else gains access to your account, contact us at {contact}.</p>
      <h2>Playing fairly</h2>
      <p>You may use the portal and game for personal play. Respect other players. Do not impersonate
        anyone, access another player’s account, exploit bugs to gain resources or interfere with
        the servers. We may suspend access to protect players or address a breach of these rules.</p>
      <h2>Your city and the game</h2>
      <p>Your account lets you build a city and use resources within the game. Buildings, production
        rates and other game rules may change as the game develops. Maintenance and updates may
        temporarily interrupt access.</p>
      <h2>Changes and questions</h2>
      <p>We will post revised terms here with an updated date. You can ask {operator} about these
        terms at {contact}. Read the <Link to="/privacy">Privacy Policy</Link> for details about
        your account data.</p>
    </PolicyPage>
  );
}

export function PrivacyPolicy() {
  return (
    <PolicyPage page="privacy" title="Privacy Policy">
      <p>{operator} runs Rise of Epochs. This policy explains what information we use when you
        register, sign in and play, and how to reach us about it.</p>
      <h2>Account details</h2>
      <p>When you register, we collect your username, email address and password to create and
        manage your player account. We store a hash of the password so we can check it when you
        sign in. We also keep your player ID, account status and account timestamps.</p>
      <h2>Game progress</h2>
      <p>We associate your city, buildings, inventory and production with your player ID. This
        lets us process your moves and restore your progress when you return.</p>
      <h2>Cookies and browser storage</h2>
      <p>Signing in sets an authentication cookie that expires after 24 hours. Scripts on the
        page cannot read it; the portal asks the server who is signed in instead, and does not
        keep your account details in browser storage. Signing out clears the session cookie.
        Your saved city stays on the server.</p>
      <h2>Access and retention</h2>
      <p>The game’s administrators can access player records to manage accounts and operate the
        service. Server logs record the time, IP address, requested path and response status so
        administrators can diagnose failed requests. We keep account details and saved progress
        so you can continue playing across sessions. For information about retention or to
        request deletion, contact {contact}.</p>
      <h2>Your choices</h2>
      <p>You can ask {operator} for a copy of your information, a correction or deletion by writing
        to {contact}. Depending on where you live, you may also have the right to restrict or
        object to processing, receive a portable copy of your data or complain to your local data
        protection authority.</p>
    </PolicyPage>
  );
}
