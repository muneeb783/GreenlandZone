import { FaTwitter, FaFacebookF, FaYoutube, FaLinkedinIn } from 'react-icons/fa';
import { Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';
import { telHref } from '../config/site';

export default function Footer() {
  return (
    <footer className="glz-footer">
      <div className="glz-container">
        <div className="glz-footer__grid">
          {/* Brand */}
          <div>
            <span className="glz-footer__plate">
              <img src={logo} alt="Greenland Zone" />
            </span>
            <p className="glz-footer__tagline">From Grass to Glass</p>
            <p className="glz-footer__desc">
              Empowering Pakistani farmers with 20 years of expertise in dairy,
              agriculture, and livestock solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <p className="glz-footer__heading">Quick Links</p>
            <ul className="glz-footer__links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/team">Our Team</Link></li>
              <li><Link to="/products">Products</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/footprint">Geographic Footprint</Link></li>
            </ul>
          </div>

          {/* Offices */}
          <div>
            <p className="glz-footer__heading">Our Offices</p>
            <div className="glz-footer__office">
              <p className="glz-footer__office-label">Head Office</p>
              <p>
                Ghaznavi Block Plot #29, Commercial Area,<br />
                Bahria Town, Lahore
              </p>
              <a className="glz-footer__contact" href={telHref('03458432667')}>
                <Phone size={14} /> 0345-8432667
              </a>
              <a className="glz-footer__contact" href="mailto:info@greenlandzone.com">
                <Mail size={14} /> info@greenlandzone.com
              </a>
            </div>
            <div className="glz-footer__office">
              <p className="glz-footer__office-label">Site Office</p>
              <p>
                55/5I-2km Sahiwal to Okara Toll Plaza,<br />
                Main GT Road, Sahiwal
              </p>
              <a className="glz-footer__contact" href={telHref('923009692667')}>
                <Phone size={14} /> 92-300-969-2667
              </a>
            </div>
          </div>

          {/* Social */}
          <div>
            <p className="glz-footer__heading">Connect</p>
            <div className="glz-footer__social">
              <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter">
                <FaTwitter size={18} />
              </a>
              <a href="https://www.facebook.com/greenlandzone/" target="_blank" rel="noreferrer" aria-label="Facebook">
                <FaFacebookF size={18} />
              </a>
              <a href="https://www.youtube.com/@greenlandzone/videos" target="_blank" rel="noreferrer" aria-label="YouTube">
                <FaYoutube size={18} />
              </a>
              <a href="https://www.linkedin.com/company/greenland-zone/?originalSubdomain=pk" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <FaLinkedinIn size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="glz-footer__rule" />

        <div className="glz-footer__bottom">
          <span>© {new Date().getFullYear()} Greenland Zone PVT LTD — All rights reserved</span>
          <span>From Grass to Glass</span>
        </div>
      </div>
    </footer>
  );
}
