'use client';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send } from 'lucide-react';
import '../styles/Contact.css';

export default function Contact() {
  return (
    <section className="section section-gray contact" id="contact">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <span className="about-tag">Fale Conosco</span>
          <h2 className="heading-2">Entre em contato</h2>
        </div>

        <div className="contact-grid">

          {/* Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="contact-info-list">
              <div className="contact-info-item">
                <div className="contact-icon-wrapper">
                  <MapPin size={24} />
                </div>
                <div className="contact-details">
                  <h4>Nossa Localização</h4>
                  <p>Av. Jurucê, 898 - Moema<br />São Paulo - SP</p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon-wrapper">
                  <Phone size={24} />
                </div>
                <div className="contact-details">
                  <h4>Telefones</h4>
                  <p>
                    <a href="tel:+551150523563">(11) 5052-3563</a><br />
                    <a href="tel:+551150514442">(11) 5051-4442</a>
                  </p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon-wrapper">
                  <Mail size={24} />
                </div>
                <div className="contact-details">
                  <h4>E-mail</h4>
                  <p>
                    <a href="mailto:coopstar_express@hotmail.com">coopstar_express@hotmail.com</a>
                  </p>
                </div>
              </div>
            </div>

            <div className="contact-map-wrapper" style={{ marginTop: '2rem' }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3656.347960309191!2d-46.6668748!3d-23.6062024!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce5a0ba34bd355%3A0xc6cba47e92ab0488!2sAv.%20Juruc%C3%AA%2C%20898%20-%20Moema%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2004080-012!5e0!3m2!1spt-BR!2sbr!4v1682352000000!5m2!1spt-BR!2sbr"
                width="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
              <h3 className="heading-3">Envie uma mensagem</h3>
              <p className="text-lead" style={{ fontSize: '1rem', marginBottom: '2rem' }}>
                Preencha os dados abaixo e retornaremos o mais breve possível.
              </p>

              <div className="form-group">
                <label className="form-label" htmlFor="name">Nome Completo</label>
                <input type="text" id="name" className="form-control" placeholder="Seu nome" required />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="email">E-mail</label>
                <input type="email" id="email" className="form-control" placeholder="seu@email.com" required />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="phone">Telefone</label>
                <input type="tel" id="phone" className="form-control" placeholder="(11) 00000-0000" />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="message">Mensagem</label>
                <textarea id="message" className="form-control" placeholder="Como podemos ajudar?" required></textarea>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                Enviar Mensagem <Send size={18} />
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
