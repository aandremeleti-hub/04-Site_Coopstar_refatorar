'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import '../styles/FAQ.css';

const faqs = [
  {
    question: 'Vocês realizam entregas fora de São Paulo?',
    answer: 'Sim! Além da Capital e Grande São Paulo, realizamos serviços para fora da capital. Dispomos de frota especializada e tabela de preços dedicada para estas regiões.'
  },
  {
    question: 'Qual o horário de funcionamento?',
    answer: 'Nossa central funciona 24 horas, de segunda a segunda-feira, mediante agendamento prévio com hora marcada para garantir que sua encomenda chegue no momento exato.'
  },
  {
    question: 'Como faço para contratar um motoboy?',
    answer: 'Você pode entrar em contato conosco pelos telefones (11) 5052-3563 ou (11) 5051-4442. Se preferir, envie-nos um e-mail para coopstar_express@hotmail.com e um de nossos representantes atenderá sua solicitação.'
  },
  {
    question: 'Vocês fazem serviços para e-commerce e restaurantes?',
    answer: 'Com certeza. Implantamos um sistema de delivery customizado para empresas que possuem grande volume de entregas, como farmácias, pizzarias e e-commerces, oferecendo o melhor custo-benefício.'
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="section section-light faq" id="faq">
      <div className="container faq-container">
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <span className="about-tag">Tire suas dúvidas</span>
          <h2 className="heading-2">Perguntas Frequentes</h2>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div className="faq-item" key={index}>
              <button 
                className="faq-question"
                onClick={() => toggleFAQ(index)}
                aria-expanded={openIndex === index}
              >
                {faq.question}
                <ChevronDown className="faq-icon" size={24} />
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    className="faq-answer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="faq-answer-inner">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
