'use client';
import { motion } from 'framer-motion';
import { Clock, ShieldCheck, MapPin, Truck } from 'lucide-react';
import '../styles/About.css';

export default function About() {
  return (
    <section className="section section-light about" id="about">
      <div className="container">
        <div className="about-grid">
          
          <motion.div 
            className="about-image-wrapper"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img src="/images/service_delivery.png" alt="Logística e Entrega" className="about-image" />
            <div className="about-badge">
              <span className="about-badge-number">+9</span>
              <span className="about-badge-text">Anos de<br/>Mercado</span>
            </div>
          </motion.div>

          <motion.div 
            className="about-content"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="about-tag">Quem Somos</span>
            <h2 className="heading-2" style={{ textAlign: 'left', marginBottom: '0.5rem' }}>
              Excelência em Logística Expressa
            </h2>
            <p className="text-lead">
              Atendemos em São Paulo (Capital) e Grande São Paulo. Temos uma equipe especializada para suprir a necessidade e garantir o êxito de sua empresa.
            </p>

            <div className="about-features">
              <div className="about-feature">
                <div className="about-feature-icon">
                  <Clock size={24} />
                </div>
                <h3 className="about-feature-title">Agendamento 24h</h3>
                <p className="about-feature-desc">Funcionamos de Segunda a Segunda-feira com hora marcada.</p>
              </div>
              <div className="about-feature">
                <div className="about-feature-icon">
                  <ShieldCheck size={24} />
                </div>
                <h3 className="about-feature-title">Segurança</h3>
                <p className="about-feature-desc">Suas encomendas e documentos entregues com total garantia.</p>
              </div>
              <div className="about-feature">
                <div className="about-feature-icon">
                  <MapPin size={24} />
                </div>
                <h3 className="about-feature-title">Ampla Cobertura</h3>
                <p className="about-feature-desc">Atuação em toda capital e Grande São Paulo.</p>
              </div>
              <div className="about-feature">
                <div className="about-feature-icon">
                  <Truck size={24} />
                </div>
                <h3 className="about-feature-title">Frota Especializada</h3>
                <p className="about-feature-desc">Motos e veículos para todo tipo de volume e necessidade.</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
