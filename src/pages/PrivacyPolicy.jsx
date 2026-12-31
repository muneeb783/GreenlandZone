import { Link } from 'react-router-dom';
import { SEO, siteUrl } from '../components/SEO';
import { REPS } from '../config/reps';
import { ASSISTANT_NAME, telHref } from '../config/site';

/* Describes what this site really does. If a form field, an outside service or
   a tracking tool is added or removed, change this page and the date too. */
const LAST_UPDATED = '31 December 2026';

const A = ({ href, children }) => (
  <a href={href} target="_blank" rel="noreferrer">{children}</a>
);
const EMAIL = <a href="mailto:info@greenlandzone.com">info@greenlandzone.com</a>;

const SECTIONS = [
  {
    title: 'Who we are',
    body: (
      <p>
        This website, greenlandzone.com, is run by Green Land Zone PVT LTD (&quot;Greenland Zone&quot;, &quot;we&quot;, &quot;us&quot;), a supplier
        of dairy equipment and feed additives in Pakistan. This policy explains what information we collect when you
        use the website and what we do with it.
      </p>
    ),
  },
  {
    title: 'Information you give us',
    body: (
      <>
        <p>When you send us a message through a form on this website, we receive:</p>
        <ul>
          <li>your name</li>
          <li>your email address</li>
          <li>the subject and message you write, including any product you ask about</li>
        </ul>
        <p>
          If you call, email or message us on WhatsApp, we also receive your phone number or email address and whatever
          you choose to tell us. Please do not send us passwords, bank or card details.
        </p>
        {REPS.length > 0 && (
          <p>
            When you use &quot;Find your sales representative&quot;, the place you choose stays in your browser. We only receive it
            if you then message us.
          </p>
        )}
        <p>
          Our chat assistant, {ASSISTANT_NAME}, is an AI. The messages you type in it are sent to Cloudflare, which runs the AI model that
          writes the answer. We do not save them, and the chat is cleared when you close or reload the website. Please do
          not type personal or financial details in the chat.
        </p>
      </>
    ),
  },
  {
    title: 'Information collected automatically',
    body: (
      <>
        <p>
          We use Google Analytics to understand how the website is used. It uses cookies, which are small files stored on
          your device, and collects information such as:
        </p>
        <ul>
          <li>the pages you visit and how long you stay</li>
          <li>your approximate location, such as your city</li>
          <li>your type of device, browser and screen size</li>
          <li>how you reached the website, for example through a search or a link</li>
          <li>links you click, brochures you download, and whether a form was sent</li>
        </ul>
        <p>We do not send your name, email address or message to Google Analytics.</p>
      </>
    ),
  },
  {
    title: 'How we use your information',
    body: (
      <>
        <ul>
          <li>to answer your enquiry and prepare quotations</li>
          <li>to supply and support products and services you ask for</li>
          <li>to understand which pages and products are useful, and improve the website</li>
          <li>to keep the website secure</li>
        </ul>
        <p>We do not sell your personal information.</p>
      </>
    ),
  },
  {
    title: 'Services we use',
    body: (
      <>
        <p>These companies handle information for us, or receive technical details such as your IP address when a page loads:</p>
        <ul>
          <li><strong>EmailJS</strong> delivers messages from our website forms to our email inbox. <A href="https://www.emailjs.com/legal/privacy-policy/">EmailJS privacy policy</A></li>
          <li><strong>Google</strong> provides our website statistics (Google Analytics), the map on our Contact page and email services. <A href="https://policies.google.com/privacy">Google privacy policy</A></li>
          <li><strong>Cloudflare</strong> hosts and protects this website, and runs the AI model behind our chat assistant. <A href="https://www.cloudflare.com/privacypolicy/">Cloudflare privacy policy</A></li>
          <li><strong>Unsplash</strong> supplies a photo on our home page. <A href="https://unsplash.com/privacy">Unsplash privacy policy</A></li>
        </ul>
        <p>
          They may process information in countries other than Pakistan. We may also share information when the law
          requires it. You can read more about{' '}
          <A href="https://policies.google.com/technologies/partner-sites">how Google uses information from websites that use its services</A>.
        </p>
      </>
    ),
  },
  {
    title: 'Links to other websites',
    body: (
      <p>
        Our website links to WhatsApp, Facebook, YouTube and LinkedIn. When you open one of these links, that company&apos;s
        own privacy policy applies.
      </p>
    ),
  },
  {
    title: 'Your choices about cookies',
    body: (
      <p>
        You can block or delete cookies in your browser settings, and the website will still work. You can also stop
        Google Analytics on all websites with{' '}
        <A href="https://tools.google.com/dlpage/gaoptout">Google&apos;s opt-out add-on</A>.
      </p>
    ),
  },
  {
    title: 'How long we keep information',
    body: (
      <p>
        We keep enquiries for as long as we need them to answer you, to support any purchase, and to meet our business
        and legal record-keeping needs. Google Analytics deletes detailed visitor data automatically after a set period.
      </p>
    ),
  },
  {
    title: 'Your rights',
    body: (
      <p>
        You can ask us what personal information we hold about you, and ask us to correct or delete it. Write to {EMAIL}{' '}
        and we will reply as soon as we can. We may need to confirm who you are first.
      </p>
    ),
  },
  {
    title: 'Security',
    body: (
      <p>
        This website uses an encrypted (HTTPS) connection, and enquiries are seen only by the people who need them to
        help you. No method of sending information over the internet is completely secure, so we cannot guarantee it.
      </p>
    ),
  },
  {
    title: 'Children',
    body: <p>This website is meant for farmers and businesses. We do not knowingly collect information from children.</p>,
  },
  {
    title: 'Changes to this policy',
    body: <p>If we change this policy, we will publish the new version on this page and update the date at the top.</p>,
  },
  {
    title: 'Contact us',
    body: (
      <>
        <p>For any question about this policy or your information:</p>
        <ul>
          <li>Email: {EMAIL}</li>
          <li>Phone: <a href={telHref('042-36448267')}>042-36448267</a></li>
          <li>Address: Ghaznavi Block Plot #29, Commercial Area, Bahria Town, Lahore, Pakistan</li>
        </ul>
        <p>You can also use the form on our <Link to="/contact">Contact page</Link>.</p>
      </>
    ),
  },
];

export default function PrivacyPolicy() {
  return (
    <div className="glz-page">
      <SEO
        title="Privacy Policy"
        description="How Greenland Zone collects, uses and protects information from visitors to greenlandzone.com."
        keywords="Greenland Zone privacy policy"
        url={siteUrl + '/privacy'}
      />
      <header className="glz-hero glz-hero--plain" data-navbar-theme="dark">
        <div className="glz-container glz-hero__inner">
          <div className="glz-hero__content">
            <h1 className="glz-display glz-hero__title">Privacy Policy</h1>
            <p className="glz-hero__desc">Last updated: {LAST_UPDATED}</p>
          </div>
        </div>
      </header>
      <section className="glz-section" data-navbar-theme="light">
        <div className="glz-container">
          <div className="glz-policy">
            {SECTIONS.map(({ title, body }) => (
              <section key={title}>
                <h2 className="glz-h3">{title}</h2>
                {body}
              </section>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
