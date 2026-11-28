import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Wrench, Leaf, Droplet, Sparkles } from 'lucide-react';
import { SEO, siteUrl } from '../components/SEO';
import { PageHero, SectionHeader } from '../components/glz/ui';
import map1 from '../assets/mech-map.jpeg';
import heroImage from '../assets/web/hero5.jpg';

const Footprint = () => {
  const serviceCategories = [
    {
      id: 1,
      title: "Mechanization",
      shortTitle: "Mech",
      icon: Wrench,
      description: "Complete dairy farming equipment, milking systems, and machinery solutions",
      locations: [
        "Faisalabad", "Lahore", "Multan", "Sahiwal", "Okara",
        "Pakpattan", "Vehari", "Bahawalpur", "Kasur", "Sheikhupura",
        "Gujranwala", "Sialkot", "Gujrat", "Sargodha", "Jhang"
      ],
      coverage: "150+",
      stats: { farms: "120+", districts: "25+" },
      mapImage: map1
    },
    {
      id: 2,
      title: "Nutrition",
      shortTitle: "Nutra",
      icon: Leaf,
      description: "Premium feed additives and nutritional supplements for optimal herd health",
      locations: [
        "Karachi", "Hyderabad", "Sukkur", "Larkana", "Nawabshah",
        "Mirpurkhas", "Sanghar", "Badin", "Thatta", "Jacobabad",
        "Shikarpur", "Khairpur", "Tando Allahyar", "Matiari", "Dadu"
      ],
      coverage: "200+",
      stats: { farms: "180+", districts: "35+" },
      mapImage: map1
    },
    {
      id: 3,
      title: "Hygiene",
      shortTitle: "Hygiene",
      icon: Droplet,
      description: "Milk hygiene solutions, teat health products, and dairy sanitation systems",
      locations: [
        "Peshawar", "Mardan", "Swabi", "Charsadda", "Nowshera",
        "Kohat", "Abbottabad", "Mansehra", "Haripur", "Bannu",
        "Dera Ismail Khan", "Swat", "Malakand", "Dir", "Chitral"
      ],
      coverage: "100+",
      stats: { farms: "85+", districts: "20+" },
      mapImage: map1
    },
    {
      id: 4,
      title: "Customized Solutions",
      shortTitle: "Custom",
      icon: Sparkles,
      description: "Tailored farm consultancy and integrated solutions for unique requirements",
      locations: [
        "Islamabad", "Rawalpindi", "Attock", "Chakwal", "Jhelum",
        "Mianwali", "Khushab", "Bhakkar", "Layyah", "Dera Ghazi Khan",
        "Rajanpur", "Muzaffargarh", "Lodhran", "Khanewal", "Bahawalnagar"
      ],
      coverage: "75+",
      stats: { farms: "60+", districts: "18+" },
      mapImage: map1
    }
  ];

  return (
    <div className="glz-page">
      <SEO
        title="Geographic Footprint - Serving Farms Across Pakistan"
        description="Explore our nationwide presence in mechanization, nutrition, hygiene, and customized solutions. Serving dairy farms across all major regions of Pakistan."
        keywords="geographic footprint, Pakistan dairy farms, nationwide presence, farm services Pakistan, dairy solutions coverage"
        url={siteUrl + '/footprint'}
      />

      <PageHero
        image={heroImage}
        eyebrow="NATIONWIDE PRESENCE"
        title="Geographic"
        accent="Footprint"
        description="Serving farms across Pakistan with comprehensive dairy solutions in mechanization, nutrition, hygiene, and customized services"
        stats={[
          { value: '525+', label: 'Total Locations' },
          { value: '445+', label: 'Farms Served' },
          { value: '98+', label: 'Districts Covered' },
        ]}
      />

      <section className="glz-section glz-section--surface" data-navbar-theme="light">
        <div className="glz-container">
          <SectionHeader
            title="Our Service Presence"
            subtitle="Comprehensive coverage across Pakistan in four key service categories"
          />
          <div className="glz-regions">
            {serviceCategories.map((category) => {
              const IconComponent = category.icon;
              return (
                <article key={category.id} className="glz-card glz-region">
                  <div className="glz-region__band" style={{ backgroundImage: `url(${category.mapImage})` }}>
                    <span className="glz-icon-tile glz-icon-tile--white">
                      <IconComponent size={26} strokeWidth={2} />
                    </span>
                    <span className="glz-region__badge">{category.coverage} Locations</span>
                  </div>
                  <div className="glz-region__body">
                    <h3 className="glz-h3">{category.title}</h3>
                    <p className="glz-body">{category.description}</p>
                    <div className="glz-region__stats">
                      <span className="glz-region__stat"><strong>{category.stats.farms}</strong>Farms</span>
                      <span className="glz-region__rule" />
                      <span className="glz-region__stat"><strong>{category.stats.districts}</strong>Districts</span>
                    </div>
                    <div className="glz-region__loc-head">
                      <MapPin size={16} />
                      <span>Key Coverage Areas</span>
                    </div>
                    <div className="glz-pins">
                      {category.locations.map((location) => (
                        <span key={location} className="glz-pin">{location}</span>
                      ))}
                    </div>
                  </div>
                  <div className="glz-region__foot">
                    <MapPin size={14} />
                    <span>Expanding coverage continuously</span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="glz-section glz-section--forest" data-navbar-theme="dark">
        <div className="glz-container glz-cta-band">
          <h2 className="glz-h2" style={{ color: 'var(--glz-white)' }}>Ready to Partner With Us?</h2>
          <p className="glz-lead" style={{ color: 'rgba(255,255,255,0.8)' }}>
            Join hundreds of farms across Pakistan benefiting from our comprehensive dairy solutions
          </p>
          <div className="glz-cta-band__actions">
            <Link to="/contact" className="glz-btn glz-btn--primary">
              Contact Us Today
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Footprint;
