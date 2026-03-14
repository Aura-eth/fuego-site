'use client';

import { Inter, Montserrat, Source_Sans_Pro } from 'next/font/google';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import './globals.css';

const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-heading' });
const sourceSansPro = Source_Sans_Pro({ subsets: ['latin'], weight: ['400', '600', '700'], variable: '--font-body' });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <html lang="en" className={`${montserrat.variable} ${sourceSansPro.variable}`}>
      <body>
        <nav className={cn("nav", scrolled && "nav-scrolled")}>
          <div className="nav-inner">
            <div className="nav-logo">
              <span style={{ color: '#D4621A', fontWeight: 'bold', fontSize: '1.5rem' }}>Fuego</span>
            </div>
            
            <div className="nav-links">
              <a href="#services" onClick={closeMenu}>Menu</a>
              <a href="#about" onClick={closeMenu}>Experience</a>
              <a href="#testimonials" onClick={closeMenu}>Reviews</a>
              <a href="#contact" onClick={closeMenu}>Contact</a>
            </div>
            
            <div className="nav-cta">
              <a href="#contact" className="btn-primary" onClick={closeMenu}>Reserve Table</a>
            </div>
            
            <button 
              className={cn("hamburger", menuOpen && "active")}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
          
          <div className={cn("mobile-nav-overlay", menuOpen && "open")}>
            <div className="mobile-nav-links">
              <a href="#services" onClick={closeMenu}>Menu</a>
              <a href="#about" onClick={closeMenu}>Experience</a>
              <a href="#testimonials" onClick={closeMenu}>Reviews</a>
              <a href="#contact" onClick={closeMenu}>Contact</a>
              <a href="#contact" className="btn-primary" onClick={closeMenu}>Reserve Table</a>
            </div>
          </div>
        </nav>
        
        <main>{children}</main>
        
        <footer className="footer">
          <div className="footer-inner">
            <div className="footer-top">
              <div className="footer-brand">
                <h3 style={{ color: '#D4621A', marginBottom: '1rem' }}>Fuego</h3>
                <p>Modern Latin fusion meets the primal art of wood-fired cooking in the heart of Scottsdale. Industrial steel meets Latin soul.</p>
              </div>
              
              <div className="footer-col">
                <h4>Location</h4>
                <p>7342 E Shea Blvd<br/>Scottsdale, AZ 85260</p>
                <p>(480) 555-FIRE</p>
              </div>
              
              <div className="footer-col">
                <h4>Hours</h4>
                <p>Tue-Thu: 5:00 PM - 10:00 PM<br/>Fri-Sat: 5:00 PM - 11:00 PM<br/>Sun: 11:00 AM - 3:00 PM (Brunch)<br/>Mon: Closed</p>
              </div>
            </div>
            
            <div className="footer-bottom">
              <p>&copy; {new Date().getFullYear()} Fuego Restaurant. All rights reserved.</p>
              <div className="footer-socials">
                <a href="#" aria-label="Instagram">IG</a>
                <a href="#" aria-label="Facebook">FB</a>
                <a href="#" aria-label="Twitter">TW</a>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}