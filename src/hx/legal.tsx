/* Privacy and terms copy, shared by the legal pages. Kept in its own module
   so the inner-page bundle doesn't pull in the previous design's page code
   (and its stylesheets) just for these two blocks of text.
   The privacy text describes what api/contact.ts and the estimator really do:
   change both together, and update the effective date in night/pages.tsx. */
import { SITE } from "../content/site";

export function PrivacyContent() {
  return (
    <>
      <h2>Who we are</h2>
      <p>ARKA is an AI consulting and web development studio in the Greater Toronto Area, Canada. We are responsible for the personal information described here. For any privacy question or request, write to <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
      <h2>What we collect</h2>
      <p>When you use the contact form or the estimator we receive what you enter: your name, email address, company and phone number (both optional), the services you’re interested in, your timing and your project details. We also receive standard technical information that your browser sends with any request, such as IP address and browser type. Our hosting provider uses it to deliver and protect the site, and we use the IP address briefly to limit repeated form submissions.</p>
      <h2>Why we use it</h2>
      <p>We use your details to answer your enquiry, prepare an estimate and discuss a possible project. When you send a form you also receive an automatic confirmation email with a reference number. We don’t sell your information, and we don’t add you to marketing lists without your separate consent.</p>
      <h2>Consent</h2>
      <p>By sending a form you agree that we may contact you about that enquiry. You can withdraw this at any time by emailing us, and we will stop.</p>
      <h2>Service providers</h2>
      <p>The site is hosted by Vercel. Form messages and confirmations are delivered by Resend, and our inbox is provided by Google. They process information for us to run the site and deliver messages. Some of this happens outside Canada, including in the United States, where local laws apply to it.</p>
      <h2>Cookies and analytics</h2>
      <p>This site does not set advertising or analytics cookies. If you switch between the light and dark theme, your browser remembers the choice on your own device. If we ever add analytics, we will update this policy first.</p>
      <h2>How long we keep it</h2>
      <p>We keep enquiry emails for as long as we need them to respond and to keep a record of business correspondence. You can ask us to delete yours sooner.</p>
      <h2>How we protect it</h2>
      <p>The site uses encrypted connections, and access to enquiries is limited to the people who answer them. No method of sending or storing information is completely secure, so please don’t include passwords, payment details or health information in a form.</p>
      <h2>Your choices</h2>
      <p>You can ask to see, correct or delete the information you sent us by emailing <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. If you’re not satisfied with our answer, you can contact the Office of the Privacy Commissioner of Canada.</p>
      <h2>Changes</h2>
      <p>If this policy changes, the new version will appear on this page with a new effective date.</p>
    </>
  );
}

export function TermsContent() {
  return (
    <>
      <h2>Using this site</h2>
      <p>This website provides information about ARKA and its services. You may browse it for your own information. Please don’t misuse it, attempt to disrupt it, or submit unlawful or misleading content through its forms.</p>
      <h2>No offer or advice</h2>
      <p>Content on this site, including the guides, is general information. It is not legal, financial or other professional advice, and it is not a binding offer.</p>
      <h2>Estimates and projects</h2>
      <p>Anything the estimator shows is a starting point, not a quote. Sending a form does not create a contract. Every project is covered by its own written agreement, which takes priority over these terms.</p>
      <h2>Intellectual property</h2>
      <p>The ARKA name, logo, design and content of this site belong to ARKA unless stated otherwise. Client names, logos and projects belong to their owners and are shown as examples of our work.</p>
      <h2>External links</h2>
      <p>Links to client and third-party sites are provided for reference. We aren’t responsible for their content or practices.</p>
      <h2>Liability</h2>
      <p>The site is provided “as is”. We try to keep it accurate and available but can’t guarantee either. To the extent permitted by law, ARKA isn’t liable for losses arising from use of the site.</p>
      <h2>Governing law</h2>
      <p>These terms are governed by the laws of Ontario and the federal laws of Canada that apply there.</p>
      <h2>Changes and contact</h2>
      <p>If these terms change, the new version will appear on this page with a new effective date. Questions: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
    </>
  );
}
