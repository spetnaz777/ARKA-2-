/* Privacy and terms copy, shared by the legal pages. Kept in its own module
   so the inner-page bundle doesn't pull in the previous design's page code
   (and its stylesheets) just for these two blocks of text. */
import { SITE } from "../content/site";

export function PrivacyContent() {
  return (
    <>
      <h2>What we collect</h2>
      <p>When you use the contact form we receive the details you enter: your name, email address, company (optional), the services you’re interested in, your project details and, if you choose, a budget range and timeline. We also receive standard technical information your browser sends with any request (such as IP address and user agent), which our hosting provider processes to deliver and protect the site.</p>
      <h2>How we use it</h2>
      <p>We use contact-form information only to respond to your enquiry and to discuss a potential project with you. We don’t sell it, and we don’t add you to marketing lists without your separate consent.</p>
      <h2>Service providers</h2>
      <p>The site is hosted on Vercel. Contact-form messages are delivered to our inbox by an email delivery provider. These providers process data on our behalf to run the site and deliver messages.</p>
      <h2>Cookies and analytics</h2>
      <p>This site does not set advertising or analytics cookies. If that changes, this policy will be updated first.</p>
      <h2>Retention</h2>
      <p>We keep enquiry emails for as long as needed to respond and to maintain a record of our business correspondence, then delete them.</p>
      <h2>Your choices</h2>
      <p>You can ask us to access, correct or delete the information you sent us by emailing <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
    </>
  );
}

export function TermsContent() {
  return (
    <>
      <h2>Using this site</h2>
      <p>This website provides information about ARKA and its services. You may browse it for your own information. Please don’t misuse it, attempt to disrupt it, or submit unlawful or misleading content through its forms.</p>
      <h2>No offer or advice</h2>
      <p>Content on this site is general information, not professional advice and not a binding offer. Any engagement is governed by a separate written agreement.</p>
      <h2>Intellectual property</h2>
      <p>The ARKA name, logo, design and content of this site belong to ARKA unless stated otherwise. Client names and projects are shown as examples of our work.</p>
      <h2>External links</h2>
      <p>Links to client and third-party sites are provided for reference. We aren’t responsible for their content or practices.</p>
      <h2>Liability</h2>
      <p>The site is provided “as is”. To the extent permitted by law, ARKA isn’t liable for losses arising from use of the site.</p>
      <h2>Contact</h2>
      <p>Questions about these terms: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
    </>
  );
}
