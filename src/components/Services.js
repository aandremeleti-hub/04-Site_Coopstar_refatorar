'use client';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import '../styles/Services.css';

const servicesData = [
  {
    title: 'Serviços Moto Frete',
    desc: 'Entregas rápidas de documentos e pequenos volumes de um ponto a outro da cidade, incluindo serviços bancários, cartórios, despachos e retiradas em aeroportos.',
    image: '/images/service_motofrete.png'
  },
  {
    title: 'Delivery Especializado',
    desc: 'Implantamos na sua empresa um serviço de delivery com o melhor custo-benefício. Ideal para farmácias, pizzarias, restaurantes, autopeças e muito mais.',
    image: '/images/service_delivery.png'
  },
  {
    title: 'Fora da Capital',
    desc: 'Logística abrangente para entregas fora da capital com segurança e eficiência. Confira nossa tabela de preços especial para estas regiões.',
    image: '/images/service_outside_capital.png'
  }
];

export default function Services() {
  return (
    <section className="section section-gray services" id="services">
      <div className="container">
        <span className="about-tag">Nossas Especialidades</span>
        <h2 className="heading-2">O que podemos fazer por você</h2>
        <p className="text-lead" style={{ maxWidth: '600px', margin: '0 auto' }}>
          Oferecemos ótimos serviços e desempenhamos uma função importante para nossos clientes.
        </p>

        <div className="services-grid">
          {servicesData.map((service, index) => (
            <motion.div 
              key={index}
              className="service-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="service-image-wrapper">
                <img src={service.image} alt={service.title} className="service-image" />
              </div>
              <div className="service-content">
                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.desc}</p>
                <a href="#contact" className="service-link">
                  Solicitar Cotação <ArrowRight size={16} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
