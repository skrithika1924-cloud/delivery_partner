import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';

const NAV_ITEMS = [
  { label: 'Home', id: 'home' },
  { label: 'Benefits', id: 'benefits' },
  { label: 'How It Works', id: 'how-it-works' },
  { label: 'About Us', id: 'about' },
  { label: 'Contact', id: 'contact' },
];

export function PublicNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();

  const [activeSection, setActiveSection] = useState(() => {
    const initial = hash ? hash.replace('#', '') : 'home';
    return NAV_ITEMS.some((item) => item.id === initial) ? initial : 'home';
  });

  useEffect(() => {
    if (pathname !== '/') {
      setActiveSection('');
      return;
    }

    if (hash) {
      const targetId = hash.replace('#', '');
      if (NAV_ITEMS.some((item) => item.id === targetId)) {
        setActiveSection(targetId);
      }
    }

    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY < 100) {
        setActiveSection('home');
        return;
      }

      const nearBottom =
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 80;
      if (nearBottom) {
        setActiveSection('contact');
        return;
      }

      let current = 'home';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= 150) {
            current = item.id;
          }
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname, hash]);

  const handleSectionClick = (e, sectionId) => {
    e.preventDefault();
    setMenuOpen(false);
    setActiveSection(sectionId);

    if (pathname !== '/') {
      navigate(`/#${sectionId}`);
      return;
    }

    window.history.replaceState(null, '', `#${sectionId}`);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <nav className="navbar navbar-expand-lg sf-navbar sticky-top py-2">
      <div className="container">
        <a
          className="navbar-brand"
          href="#home"
          onClick={(e) => handleSectionClick(e, 'home')}
        >
          <BrandLogo />
        </a>

        <button
          className="navbar-toggler border-0 shadow-none text-navy"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

        <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`}>
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 gap-lg-1">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === '/' && activeSection === item.id;
              return (
                <li className="nav-item" key={item.id}>
                  <a
                    className={`nav-link ${isActive ? 'active' : ''}`}
                    href={`#${item.id}`}
                    onClick={(e) => handleSectionClick(e, item.id)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </nav>
  );
}
