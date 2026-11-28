import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Check, Leaf, Lightbulb, Package, TrendingUp, Users, Wrench } from 'lucide-react';
import { SEO, siteUrl } from '../components/SEO';
import { SectionHeader } from '../components/glz/ui';
import { CowIcon } from '../components/glz/icons';
import hero_1 from "../assets/hero1.jpeg";
import hero_3 from "../assets/web/hero3.jpg";
import hero_4 from "../assets/web/hero4.jpg";
import hero_5 from "../assets/web/hero5.jpg";
import balerImage from '../assets/baler.png';
import feedImage from '../assets/globalmpg.jpeg';
import cowComfortImage from '../assets/s2.jpeg';

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const autoScrollRef = useRef(null);
  const resumeRef = useRef(null);
  const roadmapRef = useRef(null);
  const contactRef = useRef(null);

  // Array of hero image paths
  // TODO: replace the Unsplash URL with a local hero_2 asset when available
  const heroImages = [
    hero_1,
    'https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=1600',
    hero_3,
    hero_4,
    hero_5
  ];

  const heroContent = [
    { title: 'Green Land Zone PVT LTD', subtitle: 'From Grass to Glass', cta: 'Discover Our Story' },
    { title: 'Efficient Operations', subtitle: 'Sustainable Solutions', cta: 'Explore Solutions' },
    { title: 'Expert Consultation', subtitle: 'For Better Results', cta: 'Get Expert Help' },
    { title: 'Farming Mechanization', subtitle: 'Next-gen Farming', cta: 'See Innovation' },
    { title: 'Geographic Footprint', subtitle: 'Serving Farms Across Pakistan', cta: 'See Our Reach' }
  ];

  const products = [
    {
      title: 'Mechanization',
      description: 'Advanced equipment and machinery solutions for modern farming operations',
      icon: Wrench,
      image: balerImage,
      path: '/products/mechanization',
      features: ['Automated Harvesting & Feeding', 'Automated Milking',  'Spare Parts']
    },
    {
      title: 'Feed Additives',
      description: 'Premium nutritional supplements to enhance herd health and productivity',
      icon: Leaf,
      image: feedImage,
      path: '/products/feed',
      features: ['Metabolic Support', 'Nutritional Supplements', 'Rumen Bypass Nutrients']
    },
    {
      title: 'Cow Comfort & Udder Hygiene',
      description: 'Comprehensive solutions for animal welfare and udder health management',
      icon: CowIcon,
      image: cowComfortImage,
      path: '/products/cowcomfort',
      features: ['Animal Comfort', 'Smart Monitoring', 'Hygiene Chemicals']
    }
  ];

  const timeline = [
    { year: '2016', title: 'The Beginning', description: 'Greenland Zone was founded with a vision to revolutionize dairy farming in Pakistan. Starting with basic farm consultancy services, we identified the gaps in the local market.' },
    { year: '2017', title: 'Mechanization Era', description: 'Introduced our first line of dairy machinery and equipment, bringing international technology to Pakistani farms. Established partnerships with global manufacturers.' },
    { year: '2018', title: 'Smart Farming', description: 'Introduced smart monitoring systems and IoT-based solutions for cow health tracking and herd management. Embraced digital transformation in agriculture.' },
    { year: '2022', title: 'Feed Innovation', description: 'Launched our premium feed additives division, focusing on animal nutrition and health. Developed specialized formulations for Pakistani livestock needs.' },
    { year: '2023', title: 'From Grass to Glass', description: 'Achieved our vision of providing end-to-end solutions. From farm mechanization to milk production, we became a one-stop solution for dairy farmers.', featured: true },
    { year: '2026', title: 'Leading the Future', description: 'Today, we serve hundreds of farms across Pakistan with comprehensive solutions, continuing to innovate and expand our reach to empower every farmer.', featured: true }
  ];

  const pillars = [
    { icon: Package, title: 'Premium Products', description: 'World-class machinery and feed additives sourced globally' },
    { icon: Users, title: 'Expert Services', description: '20 years of experience in farm consultancy and support' },
    { icon: Lightbulb, title: 'Smart Technology', description: 'IoT-based monitoring and data-driven farm management' }
  ];

  // Auto-scroll: change slide every 5 seconds
  useEffect(() => {
    if (paused) return undefined;
    autoScrollRef.current = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(autoScrollRef.current);
  }, [heroImages.length, paused]);

  useEffect(() => () => clearTimeout(resumeRef.current), []);

  // Manual navigation pauses auto-scroll, then resumes after 10 seconds
  const handleSlideClick = (index) => {
    setActiveSlide(index);
    setPaused(true);
    clearTimeout(resumeRef.current);
    resumeRef.current = setTimeout(() => setPaused(false), 10000);
  };

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Add your form submission logic here
  };

  const scrollToRoadmap = () => {
    roadmapRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToContact = () => {
    contactRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const renderCta = (index) => {
    const label = (
      <>
        {heroContent[index].cta}
        <ArrowRight size={18} />
      </>
    );
    if (index === 1) return <Link to="/products" className="glz-btn glz-btn--primary">{label}</Link>;
    if (index === 3) return <Link to="/products/mechanization" className="glz-btn glz-btn--primary">{label}</Link>;
    if (index === 4) return <Link to="/footprint" className="glz-btn glz-btn--primary">{label}</Link>;
    return (
      <button
        type="button"
        className="glz-btn glz-btn--primary"
        onClick={index === 0 ? scrollToRoadmap : scrollToContact}
      >
        {label}
      </button>
    );
  };

  return (
    <div className="glz-page">
      <SEO
        title="Greenland Zone - From Grass to Glass"
        description="Leading dairy farming solutions provider in Pakistan with 20 years of experience. Offering dairy machinery, agriculture equipment, feed additives, cow health monitoring, and farm consultancy services."
        keywords="dairy farming Pakistan, agriculture machinery, dairy equipment, feed additives, farm consultancy, cow health, herd management, sustainable farming"
        url={siteUrl}
      />

      {/* Hero carousel */}
      <header className="glz-hero glz-home-hero" data-navbar-theme="dark">
        {heroImages.map((img, index) => (
          <div
            key={index}
            className={`glz-slide${index === activeSlide ? ' is-active' : ''}`}
            style={{ backgroundImage: `url(${img})` }}
            aria-hidden={index !== activeSlide}
          />
        ))}
        <div className="glz-container glz-home-hero__wrap">
          <div className="glz-home-hero__content" key={activeSlide}>
            <h1 className="glz-display glz-hero__title">
              {heroContent[activeSlide].title}
              <span className="glz-hero__accent">{heroContent[activeSlide].subtitle}</span>
            </h1>
            <div className="glz-hero__actions">{renderCta(activeSlide)}</div>
          </div>
          <div className="glz-rail" role="tablist" aria-label="Hero slides">
            {heroContent.map((slide, index) => (
              <button
                key={slide.title}
                type="button"
                role="tab"
                aria-selected={index === activeSlide}
                className={`glz-rail__item${index === activeSlide ? ' is-active' : ''}${paused && index === activeSlide ? ' is-paused' : ''}`}
                onClick={() => handleSlideClick(index)}
              >
                <span className="glz-rail__num">0{index + 1}</span>
                <span className="glz-rail__title">{slide.title}</span>
                <span className="glz-rail__sub">{slide.subtitle}</span>
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Introduction, Vision & Mission */}
      <section className="glz-section" data-navbar-theme="light">
        <div className="glz-container">
          <div className="glz-intro">
            <div className="glz-intro__head">
              <h2 className="glz-h2">Green Land Zone PVT LTD</h2>
              <p className="glz-h3 glz-italic" style={{ color: 'var(--glz-green-600)' }}>From Grass to Glass</p>
              <div className="glz-accent-bar" />
            </div>
            <div className="glz-intro__copy">
              <p className="glz-lead">
                Every day at Greenland Zone, we strive for a better future of farmers
                with our 20 years' rich and diverse experience in the Dairy and
                Agriculture sector in Pakistan. Greenland Zone always envisions to
                bring positive impact and value in the life of farmers.
              </p>
              <p className="glz-lead">
                "From Grass to Glass" being closer to our heart, we work in 3 main streams which are
                Agriculture, Livestock and Dairy Farming and deal in all fields of
                Feeding, Agriculture Machinery, Dairy Machinery, Farm Equipment, Feed
                Additives, Feeds, Seeds, General Mechanization, Cow Health, Cow
                Comfort, Herd Management and Farm Consultancy.
              </p>
            </div>
          </div>

          <div className="glz-vm">
            <div className="glz-vm__card">
              <span className="glz-icon-tile glz-icon-tile--white" style={{ width: 52, height: 52 }}>
                <Award size={24} />
              </span>
              <h3 className="glz-h3">Our Vision</h3>
              <p className="glz-lead">
                To become a market leader in providing all services and
                technologies to Pakistani farmers under one umbrella.
              </p>
            </div>
            <div className="glz-vm__card">
              <span className="glz-icon-tile glz-icon-tile--white" style={{ width: 52, height: 52 }}>
                <TrendingUp size={24} />
              </span>
              <h3 className="glz-h3">Our Mission</h3>
              <p className="glz-lead">
                To create continuous shared value in the lives of
                Pakistani farmers through our products, technologies, information,
                and services.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Solutions */}
      <section className="glz-section glz-section--surface" data-navbar-theme="light">
        <div className="glz-container">
          <SectionHeader title="Our Solutions" />
          <div className="glz-solutions">
            {products.map((product) => {
              const IconComponent = product.icon;
              const { title, description, image, path, features } = product;
              return (
              <Link key={title} to={path} className="glz-card glz-solution">
                <img className="glz-solution__img" src={image} alt={title} loading="lazy" />
                <div className="glz-solution__body">
                  <span className="glz-icon-tile" style={{ width: 52, height: 52 }}>
                    <IconComponent size={24} />
                  </span>
                  <h3 className="glz-h4">{title}</h3>
                  <p className="glz-body">{description}</p>
                  <ul className="glz-check-list" style={{ paddingTop: 6 }}>
                    {features.map((feature) => (
                      <li key={feature} className="glz-check">
                        <span className="glz-check__dot" aria-hidden="true"><Check size={13} strokeWidth={3} /></span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section ref={roadmapRef} className="glz-section glz-section--cream" data-navbar-theme="light">
        <div className="glz-container">
          <SectionHeader
            eyebrow="Our Journey"
            title="From Grass to Glass: Our Story"
            subtitle="Two decades of dedication to transforming Pakistani agriculture through innovation, expertise, and sustainable solutions"
          />
          <div className="glz-timeline">
            {timeline.map((item, index) => {
              const right = index % 2 === 1;
              const card = (
                <div className="glz-card glz-tl__card">
                  <span className="glz-tl__year">{item.year}</span>
                  <h3 className="glz-h4">{item.title}</h3>
                  <p className="glz-small">{item.description}</p>
                </div>
              );
              const spine = (
                <div className="glz-tl__spine"><span className="glz-tl__dot" /></div>
              );
              return (
                <div key={item.year} className={`glz-tl${right ? ' glz-tl--right' : ''}${item.featured ? ' glz-tl--featured' : ''}`}>
                  {right ? <><div className="glz-tl__spacer" />{spine}{card}</> : <>{card}{spine}<div className="glz-tl__spacer" /></>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="glz-section glz-section--forest" data-navbar-theme="dark">
        <div className="glz-container glz-approach">
          <div className="glz-approach__copy">
            <h2 className="glz-h2" style={{ color: 'var(--glz-white)' }}>Our Approach to Creating Value</h2>
            <p className="glz-lead" style={{ color: 'rgba(255,255,255,0.8)' }}>
              We believe that sustainable success comes from the perfect integration of
              quality products, expert services, and cutting-edge technology. This holistic
              approach enables us to create continuous shared value for Pakistani farmers.
            </p>
            <div className="glz-pillars">
              {pillars.map((pillar) => {
                const IconComponent = pillar.icon;
                const { title, description } = pillar;
                return (
                <div key={title} className="glz-pillar">
                  <span className="glz-icon-tile glz-icon-tile--solid" style={{ width: 48, height: 48, borderRadius: 12 }}>
                    <IconComponent size={22} />
                  </span>
                  <div>
                    <div className="glz-pillar__title">{title}</div>
                    <div className="glz-pillar__desc">{description}</div>
                  </div>
                </div>
                );
              })}
            </div>
          </div>
          <div className="glz-venn" aria-hidden="true">
            <div className="glz-venn__circle glz-venn__circle--a">Premium Products</div>
            <div className="glz-venn__circle glz-venn__circle--b">Expert Services</div>
            <div className="glz-venn__circle glz-venn__circle--c">Smart Technology</div>
            <div className="glz-venn__result">Continuous Shared Value</div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section ref={contactRef} className="glz-section glz-section--cream" data-navbar-theme="light">
        <div className="glz-container glz-connect">
          <div className="glz-connect__copy">
            <h2 className="glz-h2">Let's Connect</h2>
            <p className="glz-lead">
              Ready to transform your farming operations? Get in touch with our experts.
            </p>
            <div className="glz-accent-bar" />
          </div>
          <div className="glz-card glz-form-card">
            <form className="glz-form" onSubmit={handleSubmit}>
              <div className="glz-form__row">
                <input className="glz-input" type="text" placeholder="Your name" aria-label="Your name" name="name" value={formData.name} onChange={handleFormChange} required />
                <input className="glz-input" type="email" placeholder="Your e-mail" aria-label="Your e-mail" name="email" value={formData.email} onChange={handleFormChange} required />
              </div>
              <input className="glz-input" type="text" placeholder="Subject" aria-label="Subject" name="subject" value={formData.subject} onChange={handleFormChange} required />
              <textarea className="glz-input" rows={4} placeholder="Tell us about your needs..." aria-label="Message" name="message" value={formData.message} onChange={handleFormChange} required />
              <div>
                <button type="submit" className="glz-btn glz-btn--primary">Send Message</button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
