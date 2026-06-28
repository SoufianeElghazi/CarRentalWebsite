import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ALI LEADER CAR — Location de Voitures Premium | Temara, Rabat",
  description: "Location de voitures de luxe à Temara, Rabat, Maroc. Véhicules fiables, confortables. Réservez via WhatsApp.",
  keywords: "location voiture Temara, location voiture Rabat, car rental Morocco, تأجير سيارات تمارة",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Playfair+Display:wght@700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
