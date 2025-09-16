import './globals.css';

export const metadata = {
  title: 'MEHU SHALOM - House of Peace',
  description: 'A Missionary Post of the CBC - Join us for Sunday Services at Lycée Bilingue, Essos - Yaoundé',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
