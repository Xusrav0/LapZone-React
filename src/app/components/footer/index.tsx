import React from "react";
import { Box, Container, IconButton, InputBase, Stack } from "@mui/material";

import {
  YouTube,
  Telegram,
  Instagram,
  Facebook,
  Apple,
  Phone,
  Email,
  LocationOn,
  Send,
  ChevronRight,
  KeyboardArrowUp,
} from "@mui/icons-material";

import XIcon from "@mui/icons-material/X";
import { Link } from "react-router-dom";
import { useGlobals } from "../../hooks/useGlobals";

import "../../../../src/css/footer.css";

export default function Footer() {
  const { authMember } = useGlobals();

  const brands = ["Apple", "Acer", "HP", "Lenovo", "Razer"];

  const quickLinks = [
    { title: "Home", path: "/" },
    { title: "Products", path: "/products" },
    { title: "Brands", path: "/brands" },
    { title: "About Us", path: "/about" },
    { title: "Support", path: "/help" },
  ];

  const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Connect your newsletter subscription API here.
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">
      <Container maxWidth="xl" className="footer-container">
        {/* MAIN FOOTER */}
        <div className="footer-main">
          {/* BRAND */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span className="footer-logo-symbol">LZ</span>
              <span className="footer-logo-text">
                Lap<span>Zone</span>
              </span>
            </Link>

            <p className="footer-description">
              Your trusted partner for premium laptops. Work, study and create
              without limits.
            </p>

            <div className="footer-socials">
              <a href="#" aria-label="YouTube">
                <YouTube />
              </a>
              <a href="#" aria-label="Telegram">
                <Telegram />
              </a>
              <a href="#" aria-label="Instagram">
                <Instagram />
              </a>
              <a href="#" aria-label="Facebook">
                <Facebook />
              </a>
              <a href="#" aria-label="X">
                <XIcon />
              </a>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div className="footer-column">
            <h3 className="footer-heading">Quick Links</h3>

            <div className="footer-links">
              {quickLinks.map((link) => (
                <Link to={link.path} key={link.title}>
                  {link.title}
                  <ChevronRight />
                </Link>
              ))}

              {authMember && (
                <Link to="/orders">
                  Orders
                  <ChevronRight />
                </Link>
              )}
            </div>
          </div>

          {/* TOP BRANDS */}
          <div className="footer-column">
            <h3 className="footer-heading">Top Brands</h3>

            <div className="footer-links footer-brands">
              {brands.map((brand) => (
                <Link
                  to={`/products?brand=${encodeURIComponent(brand)}`}
                  key={brand}
                >
                  <span className={`brand-mark brand-${brand.toLowerCase()}`}>
                    {brand === "Apple" ? <Apple /> : brand.charAt(0)}
                  </span>
                  <span>{brand}</span>
                  <ChevronRight />
                </Link>
              ))}
            </div>
          </div>

          {/* CONTACT */}
          <div className="footer-column footer-contact">
            <h3 className="footer-heading">Contact Us</h3>

            <div className="contact-item">
              <Phone />
              <span>+82 10 1234 5678</span>
            </div>

            <div className="contact-item">
              <Email />
              <span>support@lapzone.kr</span>
            </div>

            <div className="contact-item">
              <LocationOn />
              <span>123 Digital-ro, Cheonan-si, Chungcheongnam-do, Korea</span>
            </div>
          </div>

          {/* NEWSLETTER */}
          <div className="footer-column footer-newsletter">
            <h3 className="footer-heading">Newsletter</h3>

            <p className="newsletter-description">
              Get the latest updates and special offers.
            </p>

            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <InputBase
                className="newsletter-input"
                placeholder="Your email address"
                type="email"
                required
              />

              <IconButton
                type="submit"
                className="newsletter-button"
                aria-label="Subscribe"
              >
                <Send />
              </IconButton>
            </form>
          </div>
        </div>

        {/* BOTTOM FOOTER */}
        <div className="footer-bottom">
          <p className="copyright">© 2026 LapZone. All rights reserved.</p>

          <div className="footer-legal">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <span></span>
            <Link to="/terms">Terms of Service</Link>
            <span></span>
            <Link to="/refund-policy">Refund Policy</Link>
          </div>

          <IconButton
            className="back-to-top"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            <KeyboardArrowUp />
          </IconButton>
        </div>
      </Container>
    </footer>
  );
}
