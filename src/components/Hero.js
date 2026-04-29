'use client';
import { motion } from 'framer-motion';
import { ArrowRight, PhoneCall } from 'lucide-react';
import '../styles/Hero.css';

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg">
        <img src="/images/hero_bg.png" alt="Logística e Entregas Expressas" />
      </div>
      <div className="hero-overlay"></div>
      
      <div className="container hero-content">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="hero-tag">Entregas Rápidas 24 Horas</div>
          
          <h1 className="heading-1 text-white">
            Agilidade e Segurança para o seu <span className="text-highlight">Negócio</span>
          </h1>
          
          <p className="hero-description">
            A Coopstar Express é especializada em serviços de entregas e coletas há mais de 9 anos. Garantimos o êxito da sua empresa com a rapidez que o mercado exige.
          </p>
          
          <div className="hero-actions">
            <a href="#services" className="btn btn-primary">
              Nossos Serviços <ArrowRight size={20} />
            </a>
            <a href="#contact" className="btn btn-outline-light">
              Fale Conosco <PhoneCall size={20} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
