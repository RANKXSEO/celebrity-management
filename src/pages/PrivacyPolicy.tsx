import PageLayout from "@/components/PageLayout";
import { Link } from "react-router-dom";
import usePageSEO from "@/hooks/usePageSEO";

const PrivacyPolicy = () => {
  usePageSEO({
    title: "Privacy Policy | Celebrity Reputation Management Agency",
    description: "Privacy policy for Celebrity Reputation Management Agency. How we collect, use, and protect your personal information.",
  });

  return (
    <PageLayout>
      <section className="page-head">
        <div className="wrap">
          <h1 className="page-title">
            Privacy Policy
          </h1>
          <p className="text-muted-foreground text-sm">Last updated: December 28, 2026</p>
        </div>
      </section>

      <section className="band bg-background">
        <article className="wrap article">
          <div className="space-y-8 text-foreground/80 text-[15px] leading-relaxed">
            <div>
              <h2 className="font-display text-xl font-bold mb-3">1. Introduction</h2>
              <p>Celebrity Reputation Management Agency ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website <strong>celebrity-reputation-management.com</strong> or engage our services.</p>
              <p className="mt-2">You can read the whole website without telling us anything about you.</p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold mb-3">2. Information We Collect</h2>
              <p><strong>Personal Information You Provide:</strong> When you submit our contact or consultation forms, we collect your name, email address, phone number (if you enter it), how urgent the matter is, the page you wrote from and the details you share. The request is sent to us by email and stored on our web server, in a folder that is not reachable from the internet. All submissions are treated as strictly confidential.</p>
              <p className="mt-2"><strong>Automatically Collected Information:</strong> We may collect your IP address, browser type, operating system, device identifiers, referring URLs, pages visited, and timestamps through standard web server logs kept by our hosting provider. The logs are kept by ALL-INKL.COM, Neue Medien Münnich, in Germany. They are needed to deliver the website and to protect it against attacks.</p>
              <p className="mt-2"><strong>Cookies and Tracking Technologies:</strong> We use Google Analytics only as described in section 12. In Europe nothing is loaded from Google before you agree. Fonts and images come from our own server.</p>
              <p className="mt-2"><strong>Third-Party Data:</strong> We may receive information from publicly available sources during the course of our reputation management services. This data is used solely for the purposes of client engagements and is subject to all confidentiality protections described herein.</p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold mb-3">3. Legal Basis for Processing (GDPR / UK GDPR)</h2>
              <p>Where applicable under the General Data Protection Regulation (GDPR) or UK GDPR, we process your personal data on the following legal bases:</p>
              <ul className="list-disc pl-6 space-y-1.5 mt-2">
                <li><strong>Consent (Art. 6(1)(a)):</strong> For Google Analytics, if you press “Accept”</li>
                <li><strong>Contract (Art. 6(1)(b)):</strong> To answer your request, prepare an offer and perform our services</li>
                <li><strong>Legitimate interest (Art. 6(1)(f)):</strong> For website security and fraud prevention, balanced against your privacy rights</li>
                <li><strong>Legal obligation (Art. 6(1)(c)):</strong> When we are required to retain or disclose data under applicable law</li>
              </ul>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold mb-3">4. How We Use Your Information</h2>
              <ul className="list-disc pl-6 space-y-1.5">
                <li>To respond to your enquiries and provide reputation management services</li>
                <li>To conduct reputation audits you have requested</li>
                <li>To communicate with you about our services, including service updates and follow-ups</li>
                <li>To improve our website, services, and user experience</li>
                <li>To detect, prevent, and address fraud, abuse, or technical issues</li>
                <li>To comply with legal obligations, resolve disputes, and enforce our agreements</li>
                <li>To send you relevant industry insights or updates (only with your prior consent, and you may unsubscribe at any time)</li>
              </ul>
              <p className="mt-2">We will <strong>never</strong> sell, rent, or share your personal information with third parties for their marketing purposes.</p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold mb-3">5. Confidentiality</h2>
              <p>We understand the highly sensitive nature of reputation management. Enquiries are treated as confidential. You can have a Non-Disclosure Agreement (NDA) signed before you share details. We do not publish a client list and do not name clients without their consent.</p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold mb-3">6. Data Security</h2>
              <p>This is what protects your data on this website:</p>
              <ul className="list-disc pl-6 space-y-1.5 mt-2">
                <li>Every page and every form is sent encrypted (HTTPS)</li>
                <li>Requests are stored in a folder that cannot be opened from the internet</li>
                <li>Limits against automated and repeated form requests, for which a scrambled form of your IP address is kept for a short time</li>
              </ul>
              <p className="mt-2">However, no method of electronic transmission or storage is 100% secure, and we cannot guarantee absolute security. In the event of a data breach, we will notify affected individuals and relevant authorities in accordance with applicable law.</p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold mb-3">7. Data Retention</h2>
              <p>We retain personal information only for as long as necessary to fulfil the purposes outlined in this policy, unless a longer retention period is required by law. Specific retention periods include:</p>
              <ul className="list-disc pl-6 space-y-1.5 mt-2">
                <li><strong>Contact form submissions:</strong> Deleted after 24 months at the latest, or earlier if you ask us to</li>
                <li><strong>Client engagement data:</strong> Retained for the duration of the engagement plus 7 years for legal and regulatory compliance</li>
                <li><strong>Financial records:</strong> Retained for 7 years as required by tax and accounting regulations</li>
              </ul>
              <p className="mt-2">Upon expiry of retention periods, data is securely deleted or irreversibly anonymised.</p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold mb-3">8. Your Rights</h2>
              <p>Depending on your jurisdiction, you may have the following rights under GDPR, UK GDPR, CCPA, or other applicable privacy laws:</p>
              <ul className="list-disc pl-6 space-y-1.5 mt-2">
                <li><strong>Access:</strong> Request a copy of the personal data we hold about you</li>
                <li><strong>Rectification:</strong> Request correction of inaccurate or incomplete data</li>
                <li><strong>Erasure:</strong> Request deletion of your data ("right to be forgotten")</li>
                <li><strong>Restriction:</strong> Request that we restrict processing of your data</li>
                <li><strong>Data Portability:</strong> Request a machine-readable copy of your data</li>
                <li><strong>Objection:</strong> Object to processing based on legitimate interests or direct marketing</li>
                <li><strong>Withdraw Consent:</strong> Where processing is based on consent, withdraw it at any time without affecting the lawfulness of prior processing</li>
                <li><strong>Non-Discrimination (CCPA):</strong> California residents will not be discriminated against for exercising their privacy rights</li>
              </ul>
              <p className="mt-2">To exercise any of these rights, contact us at <a href="mailto:contact@celebrity-reputation-management.com" className="text-link">contact@celebrity-reputation-management.com</a>. We will respond within 30 days (or sooner where required by law).</p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold mb-3">9. California Privacy Rights (CCPA / CPRA)</h2>
              <p>If you are a California resident, you have additional rights under the California Consumer Privacy Act (CCPA) as amended by the California Privacy Rights Act (CPRA):</p>
              <ul className="list-disc pl-6 space-y-1.5 mt-2">
                <li>The right to know what personal information we collect, use, disclose, and sell</li>
                <li>The right to delete your personal information</li>
                <li>The right to opt-out of the sale or sharing of your personal information</li>
                <li>The right to correct inaccurate personal information</li>
                <li>The right to limit use of sensitive personal information</li>
              </ul>
              <p className="mt-2">We do <strong>not</strong> sell personal information. We do <strong>not</strong> share personal information for cross-context behavioural advertising. To submit a CCPA request, email <a href="mailto:contact@celebrity-reputation-management.com" className="text-link">contact@celebrity-reputation-management.com</a>.</p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold mb-3">10. International Data Transfers</h2>
              <p>Our web server is in Germany. If Google Analytics is active, Google may process data in the USA. Google LLC is certified under the EU-US Data Privacy Framework. Other data is transferred to another country only if it is needed for your request or our contract with you.</p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold mb-3">11. Third-Party Services and Sharing</h2>
              <p>We may share your information with the following categories of third parties, solely for the purposes described in this policy:</p>
              <ul className="list-disc pl-6 space-y-1.5 mt-2">
                <li><strong>Service providers:</strong> Hosting and email (ALL-INKL.COM), Google for Analytics as described in section 12, and payment providers if you become a client</li>
                <li><strong>Professional advisors:</strong> Legal counsel, accountants, and auditors under professional confidentiality obligations</li>
                <li><strong>Law enforcement:</strong> When required by law, subpoena, or court order</li>
              </ul>
              <p className="mt-2">We do not share client data with other clients, competitors, media outlets, or any party outside the scope of our engagement.</p>
            </div>

            <div id="cookies">
              <h2 className="font-display text-xl font-bold mb-3">12. Cookies and Google Analytics</h2>
              <p>We would like to know which pages are read and whether people contact us. For this we use Google Analytics from Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Ireland. It counts visits, pages viewed, form requests and clicks on our phone number and email address. We never send your name, your contact details or what you write in a form, and advertising features are switched off.</p>
              <ul className="list-disc pl-6 space-y-1.5 mt-2">
                <li><strong>In Europe:</strong> Nothing is loaded from Google until you press “Accept”. We recognize this by the time zone of your device. If your device hides it, we ask as well.</li>
                <li><strong>Elsewhere:</strong> Visits are counted unless you say no in the cookie settings. If your browser sends the Global Privacy Control signal, we treat it as a no.</li>
                <li><strong>Cookies:</strong> _ga and _ga_T7EV6Q22M6 tell repeat visits apart and last up to two years. Google keeps the event data for 14 months.</li>
                <li><strong>Your answer:</strong> It is stored in your browser under the name “cookie-choice” for six months, so that we do not ask on every page. This is technically necessary.</li>
              </ul>
              <p className="mt-2">You can change your mind at any time, and the cookies are then deleted. The website works the same either way.</p>
              <p className="mt-4"><button type="button" data-cookie-settings className="btn btn-small btn-main">Open cookie settings</button></p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold mb-3">13. Children's Privacy</h2>
              <p>Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children. If we become aware that we have collected personal information from a child, we will take steps to delete it promptly. If you believe we may have collected information from a child, please contact us immediately.</p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold mb-3">14. Third-Party Links</h2>
              <p>Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of these sites and encourage you to review their privacy policies independently before providing any personal information.</p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold mb-3">15. Changes to This Policy</h2>
              <p>We update this page when the website or the law changes. The date at the top shows the latest version.</p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold mb-3">16. Privacy Contact</h2>
              <p>For all questions about your data, write or call:</p>
              <p className="mt-2">
                <strong>Email:</strong> <a href="mailto:contact@celebrity-reputation-management.com" className="text-link">contact@celebrity-reputation-management.com</a><br />
                <strong>Phone:</strong> <a href="tel:+16462224346" className="text-link">(646) 222-4346</a>
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold mb-3">17. Complaints</h2>
              <p>If you are not satisfied with our response to a privacy concern, you have the right to lodge a complaint with a supervisory authority:</p>
              <ul className="list-disc pl-6 space-y-1.5 mt-2">
                <li><strong>UK:</strong> Information Commissioner's Office (ICO), <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer" className="text-link">ico.org.uk</a></li>
                <li><strong>EU:</strong> Your local Data Protection Authority</li>
                <li><strong>US:</strong> Federal Trade Commission (FTC), <a href="https://ftc.gov" target="_blank" rel="noopener noreferrer" className="text-link">ftc.gov</a></li>
              </ul>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold mb-3">18. Contact Us</h2>
              <p>If you have questions about this Privacy Policy or wish to exercise your data rights, contact us:</p>
              <p className="mt-2">
                <strong>Email:</strong> <a href="mailto:contact@celebrity-reputation-management.com" className="text-link">contact@celebrity-reputation-management.com</a><br />
                <strong>Phone:</strong> <a href="tel:+16462224346" className="text-link">(646) 222-4346</a>
              </p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link to="/free-consultation" className="btn btn-main">
              Request a Confidential Consultation
            </Link>
          </div>
        </article>
      </section>
    </PageLayout>
  );
};

export default PrivacyPolicy;