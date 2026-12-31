import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Linkedin, Mail, MapPin, Twitter, Youtube } from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';

export function PublicFooter() {
  return (
    <footer className="sf-footer pt-5 pb-4 mt-auto">
      <div className="container">
        <div className="row g-4 pb-4 border-bottom border-secondary border-opacity-25">
          <div className="col-lg-4 col-md-6">
            <Link to="/#home" className="d-inline-block mb-3 text-decoration-none">
              <BrandLogo dark />
            </Link>
            <p className="small text-white-50 mb-3" style={{ maxWidth: '320px' }}>
              Empowering delivery partners across India with flexible schedules, transparent weekly
              payouts, and smart neighborhood order matching.
            </p>
            <div className="d-flex gap-2">
              <a
                href="https://www.facebook.com/share/1A4nRvmQvv/?mibextid=wwXIfr"
                target="_blank"
                rel="noreferrer"
                className="btn btn-sm btn-outline-light rounded-circle p-2 border-opacity-25"
                aria-label="Facebook"
              >
                <Facebook size={16} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="btn btn-sm btn-outline-light rounded-circle p-2 border-opacity-25"
                aria-label="Twitter"
              >
                <Twitter size={16} />
              </a>
              <a
                href="https://www.instagram.com/oxro.in?lqvp=dW42dnZkYjlraDJ5&utm_source=qr"
                target="_blank"
                rel="noreferrer"
                className="btn btn-sm btn-outline-light rounded-circle p-2 border-opacity-25"
                aria-label="Instagram"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://www.youtube.com/channel/UC2Kj3PpTc8K5Fh3HW1tUBkw"
                target="_blank"
                rel="noreferrer"
                className="btn btn-sm btn-outline-light rounded-circle p-2 border-opacity-25"
                aria-label="YouTube"
              >
                <Youtube size={16} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="btn btn-sm btn-outline-light rounded-circle p-2 border-opacity-25"
                aria-label="LinkedIn"
              >
                <Linkedin size={16} />
              </a>
            </div>
          </div>

          <div className="col-lg-2 col-md-6 col-6">
            <h6 className="text-white fw-bold mb-3">Explore</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small mb-0">
              <li>
                <Link to="/#benefits">Benefits</Link>
              </li>
              <li>
                <Link to="/#how-it-works">How It Works</Link>
              </li>
              <li>
                <Link to="/#earnings">Earnings</Link>
              </li>
              <li>
                <Link to="/#about">About Us</Link>
              </li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6 col-6">
            <h6 className="text-white fw-bold mb-3">Resources</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small mb-0">
              <li>
                <Link to="/#requirements">Requirements</Link>
              </li>
              <li>
                <Link to="/#faq">FAQs</Link>
              </li>
              <li>
                <Link to="/#contact">Contact Us</Link>
              </li>
              <li>
                <Link to="/terms">Terms and Conditions</Link>
              </li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h6 className="text-white fw-bold mb-3">Rider Support Desk</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small text-white-50 mb-0">
              <li className="d-flex align-items-center gap-2">
                <Mail size={15} className="text-orange flex-shrink-0" />
                <a href="mailto:info@oxro.in">info@oxro.in</a>
              </li>
              <li className="d-flex align-items-start gap-2">
                <MapPin size={15} className="text-orange flex-shrink-0 mt-1" />
                <span>Salem, Tamil Nadu, India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center pt-3 small text-white-50 gap-2">
          <div>© {new Date().getFullYear()} OXRO Technologies Pvt. Ltd. All rights reserved.</div>
          <div className="d-flex gap-3">
            <Link to="/terms">Terms & Conditions</Link>
            <Link to="/privacy">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
