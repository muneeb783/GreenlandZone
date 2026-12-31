import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

export default function NotFound() {
  return (
    <div className="glz-page">
      <Helmet>
        <title>Page not found | Greenland Zone</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <section className="glz-section glz-notfound" data-navbar-theme="light">
        <div className="glz-container glz-cta-band">
          <h1 className="glz-h2">Page not found</h1>
          <div className="glz-cta-band__actions">
            <Link to="/" className="glz-btn glz-btn--primary">Home</Link>
            <Link to="/products" className="glz-btn glz-btn--secondary">Products</Link>
            <Link to="/contact" className="glz-btn glz-btn--secondary">Contact Us</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
