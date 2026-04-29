import { Package } from 'lucide-react';
import '../styles/Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <a href="#" className="footer-logo">
            <Package className="footer-logo-icon" size={28} />
            <span>Coopstar<span style={{color: 'var(--color-gray-300)'}}>Express</span></span>
          </a>
          
          <div className="footer-links">
            <a href="#about" className="footer-link">Quem Somos</a>
            <a href="#services" className="footer-link">Serviços</a>
            <a href="#faq" className="footer-link">FAQ</a>
            <a href="#contact" className="footer-link">Contato</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} Coopstar Express. Todos os direitos reservados.</span>
          <span>Desenvolvido por Estúdio Criarte / Refatorado para Alta Performance</span>
        </div>
      </div>
    </footer>
  );
}
