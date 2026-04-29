import './globals.css';

export const metadata = {
  title: 'Coopstar Express | Serviços de Moto Frete e Delivery',
  description: 'A Coopstar Express é uma empresa especializada no serviço de entregas e coletas rápidas em São Paulo e Grande São Paulo. Atendemos 24 horas.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
