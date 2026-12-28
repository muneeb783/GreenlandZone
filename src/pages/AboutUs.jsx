import { SEO, siteUrl } from '../components/SEO';
import { PageHero } from '../components/glz/ui';
import muneeb from "../assets/web/muneeb.webp";
import asif from "../assets/web/asif.webp";
import heroImage from "../assets/web/hero-about.webp";

// Splits on blank lines and collapses template-literal indentation, so the
// copy renders exactly as written (including the paragraph break).
const paragraphs = (text) =>
  text.split(/\n\s*\n/).map((p) => p.replace(/\s+/g, ' ').trim()).filter(Boolean);

export default function AboutUs() {
  const leadership = [
    {
      name: 'Dr. Muhammad Asif Gill',
      role: 'Chief Executive Officer',
      imgSrc: asif,
      text: `Greenland Zone was established to serve all possible needs of Pakistani farmers. Our concept
        "FROM GRASS TO GLASS" represents the scope of our products and services that we are offering to
        facilitate farmers and other stakeholders in each step of value chain by bringing it under one umbrella.
        Research and Development is our competitive advantage along with the world class procurement from all
        over the world. It helps us to provide our farmers with the best products at affordable prices.
        Greenland Zone for me is like a family in which we indulge every farmer, our employees and all
        stakeholders as its members. It gives me great pleasure to announce that we always believe in
        professionalism and service orientation.`
    },
    {
      name: 'Muneeb Ali Asif',
      role: 'Director',
      imgSrc: muneeb,
      text: `Nutrition, sustainability, and innovation are at the heart of our modern world, and
      technology plays a vital role in strengthening this connection. With a passion for solving real-world
      problems and creating meaningful impact, I bring a forward-thinking approach to Greenland Zone.
      Understanding the challenges farmers face today—and recognizing how essential agriculture is to
      society—drives my commitment to blend technology with tradition.

      I believe that every farmer deserves access to reliable, efficient, and modern solutions. As
      agriculture evolves and the needs of farmers become more diverse, he works to ensure that Greenland Zone
      continues to bridge the gap between nature, innovation, and practicality. By focusing on quality,
      efficiency, and user-friendly systems, he aims to empower farmers with tools that simplify their work
      and enhance productivity.`
    }
  ];

  return (
    <div className="glz-page">
      <SEO
        title="About Us - Leadership Message"
        description="Learn about Greenland Zone's leadership and vision for sustainable farming in Pakistan. From Grass to Glass - serving farmers with 20 years of expertise in dairy and agriculture."
        keywords="about Greenland Zone, dairy farming leadership, Pakistan agriculture, farm solutions, sustainable farming vision"
        url={siteUrl + '/about'}
      />
      <PageHero
        image={heroImage}
        title="Message From the"
        accent="Leadership"
        description="Guiding our vision for a sustainable farming future"
        short
      />

      <section className="glz-section glz-section--cream" data-navbar-theme="light">
        <div className="glz-container glz-leaders">
          {leadership.map((leader, idx) => (
            <article key={leader.name} className={`glz-card glz-leader${idx % 2 ? ' glz-leader--reverse' : ''}`}>
              <img className="glz-leader__photo" src={leader.imgSrc} alt={leader.name} />
              <div className="glz-leader__text">
                <span className="glz-leader__quote" aria-hidden="true">“</span>
                <span className="glz-label">{leader.role}</span>
                <h2 className="glz-h2">{leader.name}</h2>
                <div className="glz-accent-bar" />
                {paragraphs(leader.text).map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
