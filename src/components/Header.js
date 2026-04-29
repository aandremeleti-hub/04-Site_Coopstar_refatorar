'use client';
import { useState, useEffect } from 'react';
import { Package, Menu, X, Phone } from 'lucide-react';
import '../styles/Header.css';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${isScrolled ? 'shadow-sm' : ''}`}>
      <div className="container header-container">
        <a href="#" className="header-logo">
          <Package className="header-logo-icon" size={28} />
          <span>Coopstar<span style={{color: 'var(--color-gray-900)'}}>Express</span></span>
        </a>

        <nav className="header-nav">
          <ul className="header-nav-list">
            <li><a href="#about" className="header-nav-link">Quem Somos</a></li>
            <li><a href="#services" className="header-nav-link">Serviços</a></li>
            <li><a href="#faq" className="header-nav-link">FAQ</a></li>
            <li><a href="#contact" className="header-nav-link">Contato</a></li>
          </ul>
        </nav>

        <div className="header-actions">
          <a href="#contact" className="btn btn-primary">
            <Phone size={18} /> (11) 5052-3563
          </a>
        </div>

        <button 
          className="header-mobile-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
}
