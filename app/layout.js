import './globals.css';

export const metadata = {
  title: 'MEHU SHALOM - House of Peace',
  description: 'A Missionary Post of the CBC - Join us for Sunday Services at Lycée Bilingue, Essos - Yaoundé',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased relative min-h-screen">
        {/* Global Background Image */}
        <div className="fixed inset-0 z-[-1]">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: "url('/background.png')" }}
          />
          {/* Dark Overlay for readability */}
          <div className="absolute inset-0 bg-stone-900/85 mix-blend-multiply" />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <div className="relative z-0">
          {children}
        </div>
      </body>
    </html>
  );
}
