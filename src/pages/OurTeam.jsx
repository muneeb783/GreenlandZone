import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, MapPin, Calendar, Plus, ArrowLeft, ArrowRight, ImageOff } from 'lucide-react';
import { SEO, siteUrl } from '../components/SEO';
import { PageHero, SectionHeader } from '../components/glz/ui';
import { useDialog } from '../components/glz/useDialog';
import pic1 from "../assets/pic1.png";
import pic2 from "../assets/pic2.png";
import pic3 from "../assets/pic3.png";
import pic4 from "../assets/pic4.png";
import pic5 from "../assets/pic5.png";
import pic6 from "../assets/pic6.png";
import pic7 from "../assets/pic7.png";
import pic8 from "../assets/pic8.png";
import pic9 from "../assets/pic9.png";
import pic10 from "../assets/gc2.png";
import pic11 from "../assets/gc1.png";
import dairyExpo1 from "../assets/dairy-expo-2026-team-celebration.jpeg";
import dairyExpo2 from "../assets/dairy-expo-2026-glz-booth.jpeg";
import dairyExpo3 from "../assets/dairy-expo-2026-industry-leaders.jpeg";
import dairyExpo4 from "../assets/dairy-expo-2026-grand-entrance.jpeg";

const OurTeam = () => {
  const [selectedIndex, setSelectedIndex] = useState(null);

  // Gallery items with images, location, description, and date
  const galleryItems = [
    {
      id: 1,
      image: dairyExpo1,
      title: '4th Dairy Asia Expo 2026 - Team Celebration',
      location: 'Expo Center, Lahore',
      date: 'February 2026',
      description: 'Our team celebrating a successful exhibition at the 4th Dairy Asia Expo alongside our international partners including DeBon, Timaz, Nuance, Datamars Livestock, CYB, and Kurtsan.'
    },
    {
      id: 2,
      image: dairyExpo2,
      title: '4th Dairy Asia Expo 2026 - GLZ Booth',
      location: 'Expo Center, Lahore',
      date: 'February 2026',
      description: 'Greenland Zone team at our "From Grass To Glass" exhibition booth, showcasing comprehensive dairy farming solutions to visitors from across Pakistan.'
    },
    {
      id: 3,
      image: dairyExpo3,
      title: '4th Dairy Asia Expo 2026 - Industry Leaders',
      location: 'Expo Center, Lahore',
      date: 'February 2026',
      description: 'Proud to stand among leading dairy industry companies at Pakistan\'s premier dairy exhibition, representing innovation and excellence in dairy farming solutions.'
    },
    {
      id: 4,
      image: dairyExpo4,
      title: '4th Dairy Asia Expo 2026 - Grand Entrance',
      location: 'Expo Center, Lahore',
      date: 'February 2026',
      description: 'The Greenland Zone delegation at the main entrance of the 4th Dairy Asia Expo (13-15 Feb 2026), one of the largest dairy industry events in the region.'
    },
    {
      id: 5,
      image: pic10,
      title: 'Annual Sales Training 2026',
      location: 'Lahore, Punjab',
      date: 'January 2026',
      description: 'Comprehensive sales training session for our team, focusing on product knowledge, customer engagement strategies, and yearly performance reviews to drive excellence in dairy solutions delivery.'
    },
    {
      id: 6,
      image: pic11,
      title: 'Annual Awards & Recognition Ceremony',
      location: 'Lahore, Punjab',
      date: 'January 2026',
      description: 'Celebrating our team\'s outstanding achievements at the annual awards ceremony, recognizing top performers and milestones that contributed to another successful year of serving Pakistan\'s dairy industry.'
    },
    {
      id: 7,
      image: pic1,
      title: 'Lahore Dairy Farm Expo - 2020',
      location: 'Lahore, Punjab',
      date: 'March 2020',
      description: 'Greenland Zone made a strong presence at one of Pakistan\'s largest dairy exhibitions, connecting with farmers and industry professionals while showcasing our comprehensive range of dairy farming solutions and building valuable partnerships.'
    },
    {
      id: 8,
      image: pic2,
      title: 'Forage Harvesting Equipment Setup',
      location: 'Sahiwal, Punjab',
      date: 'February 2020',
      description: 'Successfully delivered and commissioned state-of-the-art forage harvesting equipment, enabling the farm to significantly improve feed quality, reduce harvesting time, and lower overall labor costs for more efficient operations.'
    },
    {
      id: 9,
      image: pic3,
      title: 'Cow Monitoring System Deployment',
      location: 'Multan, Punjab',
      date: 'January 2019',
      description: 'Deployed advanced SenseTime cow monitoring technology across a herd of 300+ cattle, providing real-time health tracking, automated heat detection, and early disease alerts to maximize herd productivity and animal welfare.'
    },
    {
      id: 10,
      image: pic4,
      title: 'Farm Modernization Project',
      location: 'Faisalabad, Punjab',
      date: 'December 2019',
      description: 'Executed a complete dairy farm transformation project, integrating modern cooling systems to combat heat stress, automated feeding equipment for consistent nutrition, and comprehensive hygiene solutions to ensure milk quality standards.'
    },
    {
      id: 11,
      image: pic5,
      title: 'Baler Setup',
      location: 'Okara, Punjab',
      date: 'November 2021',
      description: 'Installed a complete silage production line featuring high-capacity balers and efficient drum movers, enabling the farm to preserve quality feed year-round and reduce dependency on external feed sources during lean seasons.'
    },
    {
      id: 12,
      image: pic6,
      title: 'Milking Parlor Setup',
      location: 'Kasur, Punjab',
      date: 'October 2023',
      description: 'Designed and installed a modern herringbone milking parlor with integrated herd management software, improving milking efficiency, reducing labor requirements, and enabling precise tracking of individual cow performance and milk yields.'
    },
    {
      id: 13,
      image: pic7,
      title: 'Dairy Machinery Expo - Beijing',
      location: 'Beijing, China',
      date: 'September 2019',
      description: 'Attended one of the world\'s premier dairy machinery exhibitions in Beijing, exploring cutting-edge technologies and strengthening relationships with international equipment manufacturers to bring the latest innovations to Pakistani farms.'
    },
    {
      id: 14,
      image: pic8,
      title: 'Farm Consultation & Planning',
      location: 'Sheikhupura, Punjab',
      date: 'August 2024',
      description: 'Provided comprehensive farm consultation services including site assessment, optimal layout design, equipment selection guidance, and a detailed implementation roadmap tailored to the client\'s production goals and budget requirements.'
    },
    {
      id: 15,
      image: pic9,
      title: 'South Punjab Dairy Expo',
      location: 'Bahawalnagar, Punjab',
      date: 'July 2024',
      description: 'Represented Greenland Zone at one of South Punjab\'s largest dairy exhibitions, engaging with local farmers, demonstrating our solutions, and reinforcing our commitment to supporting dairy development across all regions of Pakistan.'
    }
  ];

  const close = useCallback(() => setSelectedIndex(null), []);
  const step = useCallback(
    (dir) => setSelectedIndex((i) => (i === null ? i : (i + dir + galleryItems.length) % galleryItems.length)),
    [galleryItems.length]
  );
  const onKey = useCallback((e) => {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  }, [step]);
  useDialog(selectedIndex !== null, close, onKey);
  const closeRef = useRef(null);
  useEffect(() => {
    if (selectedIndex !== null) closeRef.current?.focus();
  }, [selectedIndex]);
  const selected = selectedIndex === null ? null : galleryItems[selectedIndex];

  return (
    <div className="glz-page">
      <SEO
        title="Our Team - Field Operations & Projects"
        description="See Greenland Zone in action across Pakistan. Our team delivers and installs dairy farming solutions at farms nationwide. View our project gallery and field operations."
        keywords="dairy team Pakistan, farm installations, dairy projects, field operations, farm equipment installation, dairy consultancy team"
        url={siteUrl + '/team'}
      />

      <PageHero
        image={dairyExpo2}
        eyebrow="OUR PRESENCE"
        title="Our Team in"
        accent="Action"
        description="From installation to training, our dedicated team brings excellence to dairy farms across Pakistan"
        stats={[
          { value: '500+', label: 'Projects Completed' },
          { value: '25+', label: 'Districts Covered' },
          { value: '9', label: 'Years Experience' },
        ]}
      />

      <section className="glz-section" data-navbar-theme="light">
        <div className="glz-container">
          <SectionHeader
            title="Excellence in Every Installation"
            subtitle="Our skilled team of technicians, engineers, and consultants work tirelessly across Pakistan to deliver world-class dairy farming solutions. From the initial consultation to final installation and ongoing support, we ensure every project meets the highest standards of quality and efficiency."
          />
          <div className="glz-gallery" style={{ marginTop: 48 }}>
            {galleryItems.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className="glz-tile"
                aria-haspopup="dialog"
                onClick={() => setSelectedIndex(index)}
              >
                <GalleryImage src={item.image} alt={item.title} />
                <span className="glz-tile__view" aria-hidden="true">View <Plus size={14} /></span>
                <span className="glz-tile__caption">
                  <span className="glz-tile__title">{item.title}</span>
                  <span className="glz-tile__meta">
                    <span><MapPin size={14} />{item.location}</span>
                    <span><Calendar size={14} />{item.date}</span>
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {selected && createPortal(
        <div className="glz-modal-root" onClick={close}>
          <div
            className="glz-modal glz-lightbox"
            role="dialog"
            aria-modal="true"
            aria-labelledby="glz-gallery-title"
            onClick={(e) => e.stopPropagation()}
          >
            <GalleryImage src={selected.image} alt={selected.title} className="glz-lightbox__img" />
            <div className="glz-lightbox__info">
              <div className="glz-lightbox__top">
                <span className="glz-label" style={{ color: 'var(--glz-ink-500)' }}>
                  {selectedIndex + 1} / {galleryItems.length}
                </span>
                <button ref={closeRef} type="button" className="glz-modal__close" onClick={close} aria-label="Close">
                  <X size={20} />
                </button>
              </div>
              <h2 id="glz-gallery-title" className="glz-h3">{selected.title}</h2>
              <div className="glz-lightbox__meta">
                <span><MapPin size={18} />{selected.location}</span>
                <span><Calendar size={18} />{selected.date}</span>
              </div>
              <p className="glz-body">{selected.description}</p>
              <div className="glz-lightbox__nav">
                <button type="button" className="glz-round-btn" onClick={() => step(-1)} aria-label="Previous">
                  <ArrowLeft size={20} />
                </button>
                <button type="button" className="glz-round-btn" onClick={() => step(1)} aria-label="Next">
                  <ArrowRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};

// Shows a neutral placeholder if a photo cannot be decoded (gc1/gc2.png are
// currently HEIC files with a .png extension, which browsers cannot display).
function GalleryImage({ src, alt, className }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <span className={`glz-img-fallback${className ? ` ${className}` : ''}`} role="img" aria-label={alt}>
        <ImageOff size={32} />
      </span>
    );
  }
  return <img src={src} alt={alt} className={className} loading="lazy" onError={() => setFailed(true)} />;
}

export default OurTeam;
