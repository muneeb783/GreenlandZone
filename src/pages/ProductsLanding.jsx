import { Link } from 'react-router-dom';
import { ChevronRight, Wrench, Leaf, Download } from 'lucide-react';
import { SEO, siteUrl } from '../components/SEO';
import { PageHero } from '../components/glz/ui';
import { CowIcon } from '../components/glz/icons';
import cataloguePdf from '../assets/catalogue.pdf';
import balerImage from '../assets/baler.png';
import feedImage from '../assets/globalmpg.jpeg';
import cowComfortImage from '../assets/s2.jpeg';
import heroImage from '../assets/web/hero4.jpg';

const categoryImages = { 1: balerImage, 2: feedImage, 3: cowComfortImage };

const ProductsLanding = () => {
  // Handle catalogue download
  const handleDownloadCatalogue = () => {
    // Create a link element and trigger download
    const link = document.createElement('a');
    link.href = cataloguePdf; 
    link.download = 'Greenland-Zone-Product-Catalogue.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const categories = [
    {
      id: 1,
      title: "Mechanization",
      icon: Wrench,
      description: "Advanced equipment and machinery solutions for modern dairy farming operations",
      products: [
        {
          name: "Mechanization",
          path: "/products/mechanization",
          description: "Complete range of dairy farming equipment, milking systems, and forage solutions"
        }
      ]
    },
    {
      id: 2,
      title: "Feed Additives",
      icon: Leaf,
      description: "Premium nutritional supplements to enhance herd health and productivity",
      products: [
        {
          name: "Feed Additives",
          path: "/products/feed",
          description: "High-quality feed supplements for optimal nutrition"
        }
      ]
    },
    {
      id: 3,
      title: "Cow Comfort & Udder Health",
      icon: CowIcon,
      description: "Comprehensive solutions for animal welfare and udder health management",
      products: [
        {
          name: "Cow Comfort & Udder Health",
          path: "/products/cowcomfort",
          description: "Complete solutions for dairy parts, hygiene, teat health, and cow monitoring"
        }
      ]
    }
  ];

  return (
    <div className="glz-page">
      <SEO
        title="Products - Complete Dairy Farming Solutions"
        description="Explore our comprehensive range of dairy farming products including mechanization equipment, feed additives, and cow comfort solutions. Advanced milking systems, forage solutions, and health monitoring."
        keywords="dairy farming products, milking solutions, forage equipment, feed additives, cow monitoring, dairy mechanization, milk hygiene, udder health"
        url={siteUrl + '/products'}
      />

      <PageHero
        image={heroImage}
        eyebrow="OUR SOLUTIONS"
        title="Complete Dairy Farming"
        accent="Solutions"
        description="Explore our comprehensive range of products and services designed to optimize your dairy farming operations"
        actions={
          <button type="button" onClick={handleDownloadCatalogue} className="glz-btn glz-btn--primary">
            <Download size={20} />
            Download Product Catalogue
          </button>
        }
      />

      <section className="glz-section" data-navbar-theme="light">
        <div className="glz-container glz-cats">
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <div key={category.id} className="glz-cat">
                <div className="glz-cat__head">
                  <span className="glz-icon-tile">
                    <IconComponent size={26} strokeWidth={2} />
                  </span>
                  <h2 className="glz-h3">{category.title}</h2>
                  <p className="glz-body">{category.description}</p>
                </div>
                {category.products.map((product) => (
                  <Link key={product.path} to={product.path} className="glz-cat-card">
                    <img src={categoryImages[category.id]} alt="" loading="lazy" />
                    <div className="glz-cat-card__content">
                      <h3 className="glz-h3">{product.name}</h3>
                      <p className="glz-cat-card__desc">{product.description}</p>
                      <span className="glz-cat-card__link">
                        Learn More
                        <ChevronRight size={18} />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            );
          })}
        </div>
      </section>

      <section className="glz-section glz-section--cream" data-navbar-theme="light">
        <div className="glz-container glz-cta-band">
          <h2 className="glz-h2">Need Help Choosing the Right Solution?</h2>
          <p className="glz-lead">
            Our experts are ready to help you find the perfect products for your dairy farm
          </p>
          <div className="glz-cta-band__actions">
            <Link to="/contact" className="glz-btn glz-btn--primary">
              Contact Us
              <ChevronRight size={20} />
            </Link>
            <button type="button" onClick={handleDownloadCatalogue} className="glz-btn glz-btn--secondary">
              <Download size={20} />
              Download Catalogue
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductsLanding;
