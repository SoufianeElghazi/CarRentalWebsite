"use client";
import React, { createContext, useContext, useState } from "react";

type Lang = "fr" | "en" | "ar";

const translations = {
  fr: {
    nav: {
      home: "Accueil",
      fleet: "Notre Flotte",
      services: "Services",
      about: "À Propos",
      contact: "Contact",
      book: "Réserver",
    },
    hero: {
      badge: "Location Premium · Temara & Rabat",
      headline1: "ALI LEADER",
      headline2: "CAR",
      sub: "Votre confort est notre priorité",
      desc: "Découvrez notre flotte de véhicules haut de gamme. Fiables, confortables, toujours disponibles pour vos voyages à travers le Maroc.",
      cta1: "Réserver via WhatsApp",
      cta2: "Voir la Flotte",
      stat1: "Véhicules Premium",
      stat2: "Satisfaction Client",
      stat3: "Support 24/7",
    },
    fleet: {
      badge: "Notre Flotte",
      title: "Des Véhicules d'Exception",
      sub: "Chaque voiture est soigneusement entretenue pour vous offrir une expérience de conduite incomparable",
      day: "jour",
      book: "Réserver",
    },
    services: {
      badge: "Services",
      title: "Une Expérience Complète",
      sub: "Tout ce dont vous avez besoin pour un voyage parfait",
      items: [
        { title: "Disponibilité 24/7", desc: "Nous sommes disponibles à tout moment pour répondre à vos besoins de location." },
        { title: "Livraison à Domicile", desc: "Nous livrons le véhicule directement à votre adresse à Temara et Rabat." },
        { title: "Assurance Incluse", desc: "Tous nos véhicules sont couverts par une assurance complète pour votre tranquillité." },
        { title: "GPS Intégré", desc: "Naviguez en toute confiance avec GPS disponible sur demande." },
        { title: "Prix Transparents", desc: "Pas de frais cachés. Des tarifs clairs et compétitifs adaptés à votre budget." },
        { title: "Flotte Moderne", desc: "Véhicules récents, régulièrement révisés et toujours impeccables." },
      ],
    },
    about: {
      badge: "À Propos",
      title: "Ali Leader Car",
      sub: "Société de location de voitures de haute qualité",
      desc1: "Basée à Temara, notre agence propose une flotte de véhicules modernes, fiables et confortables adaptés à tous vos besoins — que ce soit pour un usage personnel, professionnel ou touristique.",
      desc2: "Contactez-nous via WhatsApp pour plus d'informations ou pour effectuer une réservation. Votre confort et votre satisfaction sont au cœur de notre mission.",
      contact: "Nous Contacter",
      address: "AL MAOULOUD AL JADID, Immeuble 9, 4ème étage, Appart. 7, Temara, Maroc",
    },
    contact: {
      badge: "Contact",
      title: "Prenez Contact",
      sub: "Nous sommes disponibles 24h/24, 7j/7",
      phone: "Téléphone",
      email: "Email",
      address: "Adresse",
      hours: "Horaires",
      hoursVal: "Ouvert 24h/24",
      whatsapp: "Envoyer un message WhatsApp",
      form: {
        name: "Votre Nom",
        email: "Votre Email",
        phone: "Votre Téléphone",
        msg: "Votre Message",
        send: "Envoyer le Message",
      },
    },
    footer: {
      tagline: "Votre confort est notre priorité.",
      links: "Liens Rapides",
      social: "Réseaux Sociaux",
      legal: "Mentions légales",
      privacy: "Confidentialité",
      rights: "Tous droits réservés.",
    },
  },
  en: {
    nav: {
      home: "Home",
      fleet: "Our Fleet",
      services: "Services",
      about: "About",
      contact: "Contact",
      book: "Book Now",
    },
    hero: {
      badge: "Premium Rental · Temara & Rabat",
      headline1: "ALI LEADER",
      headline2: "CAR",
      sub: "Your comfort is our priority",
      desc: "Discover our fleet of premium vehicles. Reliable, comfortable, always available for your travels across Morocco.",
      cta1: "Book via WhatsApp",
      cta2: "View Fleet",
      stat1: "Premium Vehicles",
      stat2: "Client Satisfaction",
      stat3: "24/7 Support",
    },
    fleet: {
      badge: "Our Fleet",
      title: "Exceptional Vehicles",
      sub: "Every car is carefully maintained to provide you with an unmatched driving experience",
      day: "day",
      book: "Book Now",
    },
    services: {
      badge: "Services",
      title: "A Complete Experience",
      sub: "Everything you need for a perfect journey",
      items: [
        { title: "24/7 Availability", desc: "We are available at any time to meet your rental needs." },
        { title: "Home Delivery", desc: "We deliver the vehicle directly to your address in Temara and Rabat." },
        { title: "Insurance Included", desc: "All our vehicles are covered by comprehensive insurance for your peace of mind." },
        { title: "Built-in GPS", desc: "Navigate with confidence with GPS available on request." },
        { title: "Transparent Pricing", desc: "No hidden fees. Clear and competitive rates tailored to your budget." },
        { title: "Modern Fleet", desc: "Recent vehicles, regularly serviced and always impeccable." },
      ],
    },
    about: {
      badge: "About",
      title: "Ali Leader Car",
      sub: "High quality car rental company",
      desc1: "Based in Temara, our agency offers a fleet of modern, reliable and comfortable vehicles suited to all your needs — whether for personal, professional or tourist use.",
      desc2: "Contact us via WhatsApp for more information or to make a reservation. Your comfort and satisfaction are at the heart of our mission.",
      contact: "Contact Us",
      address: "AL MAOULOUD AL JADID, Building 9, 4th floor, Apt. 7, Temara, Morocco",
    },
    contact: {
      badge: "Contact",
      title: "Get In Touch",
      sub: "We are available 24/7",
      phone: "Phone",
      email: "Email",
      address: "Address",
      hours: "Hours",
      hoursVal: "Open 24 hours",
      whatsapp: "Send WhatsApp Message",
      form: {
        name: "Your Name",
        email: "Your Email",
        phone: "Your Phone",
        msg: "Your Message",
        send: "Send Message",
      },
    },
    footer: {
      tagline: "Your comfort is our priority.",
      links: "Quick Links",
      social: "Social Media",
      legal: "Legal Notice",
      privacy: "Privacy",
      rights: "All rights reserved.",
    },
  },
  ar: {
    nav: {
      home: "الرئيسية",
      fleet: "أسطولنا",
      services: "الخدمات",
      about: "من نحن",
      contact: "اتصل بنا",
      book: "احجز الآن",
    },
    hero: {
      badge: "تأجير فاخر · تمارة والرباط",
      headline1: "ALI LEADER",
      headline2: "CAR",
      sub: "راحتك هي أولويتنا",
      desc: "اكتشف أسطولنا من السيارات الفاخرة. موثوقة، مريحة، ومتاحة دائمًا لرحلاتك عبر المغرب.",
      cta1: "احجز عبر واتساب",
      cta2: "عرض الأسطول",
      stat1: "سيارات فاخرة",
      stat2: "رضا العملاء",
      stat3: "دعم 24/7",
    },
    fleet: {
      badge: "أسطولنا",
      title: "سيارات استثنائية",
      sub: "كل سيارة يتم العناية بها بعناية فائقة لتقديم تجربة قيادة لا مثيل لها",
      day: "يوم",
      book: "احجز الآن",
    },
    services: {
      badge: "الخدمات",
      title: "تجربة متكاملة",
      sub: "كل ما تحتاجه لرحلة مثالية",
      items: [
        { title: "متاح 24/7", desc: "نحن متاحون في أي وقت لتلبية احتياجاتك من الإيجار." },
        { title: "توصيل لباب المنزل", desc: "نوصل السيارة مباشرة إلى عنوانك في تمارة والرباط." },
        { title: "تأمين شامل", desc: "جميع سياراتنا مغطاة بتأمين شامل لراحة بالك." },
        { title: "نظام GPS مدمج", desc: "تنقل بثقة مع نظام GPS المتاح عند الطلب." },
        { title: "أسعار شفافة", desc: "لا رسوم خفية. أسعار واضحة وتنافسية تناسب ميزانيتك." },
        { title: "أسطول حديث", desc: "سيارات حديثة، تتم صيانتها بانتظام وتكون دائمًا في حالة ممتازة." },
      ],
    },
    about: {
      badge: "من نحن",
      title: "علي ليدر كار",
      sub: "شركة تأجير سيارات عالية الجودة",
      desc1: "تتخذ وكالتنا من تمارة مقرًا لها، وتقدم أسطولًا من السيارات الحديثة والموثوقة والمريحة المناسبة لجميع احتياجاتك — سواء للاستخدام الشخصي أو المهني أو السياحي.",
      desc2: "تواصل معنا عبر واتساب للحصول على مزيد من المعلومات أو لإجراء حجز. راحتك ورضاك في صميم مهمتنا.",
      contact: "تواصل معنا",
      address: "المولود الجديد، عمارة 9، الطابق 4، شقة 7، تمارة، المغرب",
    },
    contact: {
      badge: "اتصل بنا",
      title: "تواصل معنا",
      sub: "نحن متاحون على مدار الساعة طوال أيام الأسبوع",
      phone: "الهاتف",
      email: "البريد الإلكتروني",
      address: "العنوان",
      hours: "أوقات العمل",
      hoursVal: "مفتوح 24 ساعة",
      whatsapp: "إرسال رسالة واتساب",
      form: {
        name: "اسمك",
        email: "بريدك الإلكتروني",
        phone: "هاتفك",
        msg: "رسالتك",
        send: "إرسال الرسالة",
      },
    },
    footer: {
      tagline: "راحتك هي أولويتنا.",
      links: "روابط سريعة",
      social: "وسائل التواصل الاجتماعي",
      legal: "ملاحظة قانونية",
      privacy: "الخصوصية",
      rights: "جميع الحقوق محفوظة.",
    },
  },
};

const LanguageContext = createContext<{
  lang: Lang;
  setLang: (l: Lang) => void;
  t: typeof translations.fr;
  dir: "ltr" | "rtl";
}>({
  lang: "fr",
  setLang: () => {},
  t: translations.fr,
  dir: "ltr",
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("fr");
  return (
    <LanguageContext.Provider value={{
      lang,
      setLang,
      t: translations[lang],
      dir: lang === "ar" ? "rtl" : "ltr",
    }}>
      <div dir={lang === "ar" ? "rtl" : "ltr"} lang={lang}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
}

export const useLang = () => useContext(LanguageContext);
