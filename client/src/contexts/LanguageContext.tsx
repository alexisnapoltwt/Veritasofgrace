/**
 * LanguageContext — Veritas of Grace
 * Manages EN / SV / ES translations for the landing page.
 */
import React, { createContext, useContext, useState } from "react";

export type Lang = "en" | "sv" | "es";

export interface Translations {
  nav: {
    home: string;
    about: string;
    product: string;
    business: string;
    contact: string;
  };
  hero: {
    label: string;
    h1: string;
    sub: string;
    cta1: string;
    cta2: string;
  };
  about: {
    label: string;
    h2: string;
    body1: string;
    body2: string;
    quote: string;
    quoteAuthor: string;
  };
  product: {
    label: string;
    h2: string;
    body: string;
    cta: string;
    features: Array<{ title: string; body: string }>;
  };
  whoFor: {
    label: string;
    h2: string;
    intro: string;
    segments: Array<{ title: string; body: string }>;
  };
  community: {
    label: string;
    h2: string;
    body: string;
    cta: string;
  };
  contact: {
    label: string;
    h2: string;
    body: string;
    cta: string;
    fields: {
      name: string;
      email: string;
      phone: string;
      type: string;
      message: string;
      typeOptions: string[];
      privacy: string;
    };
  };
  testimonials: {
    label: string;
    h2: string;
    body: string;
  };
  faq: {
    label: string;
    h2: string;
    body: string;
    items: Array<{ q: string; a: string }>;
  };
  footer: {
    tagline: string;
    privacy: string;
    terms: string;
    contact: string;
    copyright: string;
  };
}

const translations: Record<Lang, Translations> = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      product: "Our System",
      business: "For Your Business",
      contact: "Contact",
    },
    hero: {
      label: "HEALTH & WEALTH THROUGH PURE service",
      h1: "Your Body Deserves the Purest Foundation",
      sub: "Certified technology. Measurable results. A life transformed — one glass at a time.",
      cta1: "Discover Our service System",
      cta2: "Book a Free Consultation",
    },
    about: {
      label: "WHO WE ARE",
      h2: "Where Science Meets Grace",
      body1:
        "Veritas of Grace was founded on a single conviction: that true health begins with what you put into your body. As a Certified Aesthetic Engineer, I have spent years studying how today's technology can transform our wellbeing — without surgeries, without strong medicines, and without compromise.",
      body2:
        "Our mission is to distribute not just products, but ideas. We partner with the community — together we thrive. Whether you are an aesthetic clinic seeking the purest service for treatments, a hotel committed to guest wellness, or a family ready to invest in their health — Veritas of Grace is your trusted partner.",
      quote:
        "My mission is to demonstrate how far medical and aesthetic technology has evolved. We can overcome illness without unnecessary or harmful medications. We can achieve transformative results through advanced techniques instead of invasive surgery. All it takes is curiosity and knowledge to unlock these possibilities.",
      quoteAuthor: "Founder & Owner, Veritas of Grace",
    },
    product: {
      label: "THE TECHNOLOGY",
      h2: "The World's Most Advanced service system — by TWT Partner",
      body: "This medical-grade transformation system by TWT Partner that transforms ordinary tap service into hydrogen-rich, alkaline service — clinically shown to support hydration, cellular health, and recovery.",
      cta: "Request Pricing & Information",
      features: [
        {
          title: "Medical-Grade transformation",
          body: "8 platinum-coated titanium plates produce the most powerful transformation available for home and professional use.",
        },
        {
          title: "Hydrogen-Rich service",
          body: "Molecular hydrogen is one of the most potent antioxidants known to science — delivered in every glass.",
        },
        {
          title: "pH Range 2.5 – 11.5",
          body: "From beauty service to strong alkaline — versatile for drinking, cooking, skincare, and cleaning.",
        },
        {
          title: "Certified & Trusted",
          body: "TWT Partner is ISO 9001, 14001 & 13485 certified. It is registered as a medical device in Japan.",
        },
      ],
    },
    whoFor: {
      label: "YOUR INDUSTRY",
      h2: "Pure service for Every Professional",
      intro:
        "This system serves professionals who understand that quality is not a luxury — it is a standard.",
      segments: [
        {
          title: "Aesthetic Clinics",
          body: "Elevate treatments with ultra-pure service for facials, post-procedure care, and equipment sterilization.",
        },
        {
          title: "Florists",
          body: "Extend the life of your flowers with pH-optimized service that keeps blooms vibrant longer.",
        },
        {
          title: "Hairdressers",
          body: "Protect colour treatments and scalp health with soft, mineral-balanced service.",
        },
        {
          title: "Hotels & Spas",
          body: "Offer guests a premium wellness experience from the first glass to the last treatment.",
        },
        {
          title: "Rehabilitation Centres",
          body: "Support recovery with hydrogen-rich service shown to reduce oxidative stress.",
        },
        {
          title: "Pension Homes",
          body: "Invest in the daily hydration and cellular health of your residents.",
        },
        {
          title: "Private Persons",
          body: "Give your family the gift of the world's cleanest, most health-supportive service.",
        },
        {
          title: "Influencers & Wellness Leaders",
          body: "Partner with us and share a product you can stand behind — with full integrity.",
        },
      ],
    },
    community: {
      label: "TOGETHER WE THRIVE",
      h2: "More Than a Product — A Movement",
      body: "At Veritas of Grace, we believe that health and wealth are not individual pursuits — they are community achievements. When you join our network, you gain access to a global community of health-conscious professionals, entrepreneurs, and visionaries who support each other's growth.",
      cta: "Join the Community",
    },
    contact: {
      label: "TAKE THE FIRST STEP",
      h2: "Ready to Transform Your service?",
      body: "Whether you want to learn more, request a demo, or explore partnership opportunities — we are here. Fill in your details and we will be in touch within 24 hours.",
      cta: "Send My Request",
      fields: {
        name: "Full Name",
        email: "Email Address",
        phone: "Phone (optional)",
        type: "I am a",
        message: "Message (optional)",
        typeOptions: [
          "Aesthetic Clinic",
          "Florist",
          "Hairdresser",
          "Hotel or Spa",
          "Rehabilitation Centre",
          "Pension Home",
          "Private Person",
          "Influencer",
          "Other",
        ],
        privacy:
          "Your information is kept strictly confidential. We never share your data.",
      },
    },
    testimonials: {
      label: "REAL RESULTS",
      h2: "Transformation Stories from Our Community",
      body: "See how our technology has changed lives. Real people. Real results. Real impact.",
    },
    faq: {
      label: "FREQUENTLY ASKED QUESTIONS",
      h2: "Questions? We Have Answers",
      body: "Learn more about how our service system works, who it's for, and what to expect.",
      items: [
        {
          q: "What is Veritas of Grace?",
          a: "Veritas of Grace is a health and wellness company dedicated to distributing advanced transformation technology and ideas. We partner with aesthetic clinics, hotels, wellness centers, and private individuals to provide medical-grade systems that enhance health and wellbeing without invasive procedures or strong medications.",
        },
        {
          q: "How does the transformation system work?",
          a: "Our system uses advanced technology to transform ordinary tap water into hydrogen-rich, alkaline water with a pH range from 2.5 to 11.5. This versatile water can be used for drinking, cooking, skincare treatments, and professional applications. The process is instant and requires no filters or replacement parts.",
        },
        {
          q: "What are the benefits of hydrogen-rich water?",
          a: "Hydrogen-rich water is clinically shown to support cellular hydration, enhance recovery, provide antioxidant benefits, and promote overall wellness. Many users report increased energy, improved skin clarity, and better athletic recovery within days of use.",
        },
        {
          q: "Is this system suitable for my business?",
          a: "Yes! Our system is designed for aesthetic clinics, florists, hairdressers, hotels, spas, rehabilitation centers, pension homes, and private individuals. Each industry benefits uniquely — from enhanced treatments to extended product life to improved guest experiences.",
        },
        {
          q: "How long does it take to see results?",
          a: "Many users notice changes within the first 3-7 days of consistent use. Results vary based on individual factors, but our transformation stories show measurable improvements in hydration, energy levels, and skin clarity within the first week.",
        },
        {
          q: "Is the system certified and safe?",
          a: "Absolutely. Our system is ISO 9001, 14001, and 13485 certified. It is registered as a medical device in Japan and has been used safely by thousands of professionals and families worldwide.",
        },
        {
          q: "What is the cost?",
          a: "Pricing varies based on your specific needs and industry. We offer flexible options for clinics, businesses, and private use. Contact us for a personalized quote and financing options.",
        },
        {
          q: "Do I need to maintain or replace parts?",
          a: "The system is designed for minimal maintenance. Platinum-coated titanium plates are durable and long-lasting. We provide full support and guidance to ensure your system performs optimally for years.",
        },
        {
          q: "Can I try the system before purchasing?",
          a: "Yes! We offer consultations and demonstrations so you can experience the transformation firsthand. Contact us to schedule a free consultation or attend a live event.",
        },
        {
          q: "What happens after I purchase?",
          a: "You'll receive comprehensive training, ongoing support, and access to our community of users. We're committed to your success and provide resources, tips, and guidance to maximize your results.",
        },
      ],
    },
    footer: {
      tagline: "Health & Wealth Through Pure service",
      privacy: "Privacy Policy",
      terms: "Terms",
      contact: "Contact",
      copyright: "© 2024 Veritas of Grace. All rights reserved.",
    },
  },

  sv: {
    nav: {
      home: "Hem",
      about: "Om Oss",
      product: "Vårt System",
      business: "För Ditt Företag",
      contact: "Kontakt",
    },
    hero: {
      label: "HÄLSA & VÄLSTÅND GENOM RENT VATTEN",
      h1: "Din Kropp Förtjänar Den Renaste Grunden",
      sub: "Certifierad teknologi. Mätbara resultat. Ett liv förändrat — ett glas i taget.",
      cta1: "Upptäck Vårt Vattensystem",
      cta2: "Boka en Gratis Konsultation",
    },
    about: {
      label: "VILKA VI ÄR",
      h2: "Där Vetenskap Möter Nåd",
      body1:
        "Veritas of Grace grundades på en övertygelse: att verklig hälsa börjar med vad du ger din kropp. Som certifierad estetisk ingenjör har jag ägnat år åt att studera hur dagens teknologi kan förändra vårt välmående — utan kirurgi, utan starka mediciner och utan kompromisser.",
      body2:
        "Vår mission är att distribuera inte bara produkter, utan idéer. Vi samarbetar med samhället — tillsammans blomstrar vi. Oavsett om du är en estetisk klinik som söker det renaste vattnet för behandlingar, ett hotell engagerat för gästernas välmående, eller en familj redo att investera i sin hälsa — Veritas of Grace är din betrodda partner.",
      quote:
        "Min mission är att visa vad dagens teknologi kan göra för oss — utan kirurgi eller starka mediciner.",
      quoteAuthor: "Grundare & Ägare, Veritas of Grace",
    },
    product: {
      label: "TEKNOLOGIN",
      h2: "Världens Mest Avancerade Vattenjonisator — av TWT Partner",
      body: "Detta medicinsk-klassade joniseringssystem från TWT Partner som omvandlar vanligt kranvatten till väterik, alkaliskt vatten — kliniskt visat att stödja hydrering, cellulär hälsa och återhämtning.",
      cta: "Begär Priser & Information",
      features: [
        {
          title: "Medicinsk-Klassad Jonisering",
          body: "8 platinabelagda titanplattor producerar den kraftfullaste joniseringen tillgänglig för hem- och professionellt bruk.",
        },
        {
          title: "Väterikt Vatten",
          body: "Molekylärt väte är ett av de kraftfullaste antioxidanterna som vetenskapen känner till — levererat i varje glas.",
        },
        {
          title: "pH-område 2,5 – 11,5",
          body: "Från skönhetsvatten till starkt alkaliskt — mångsidigt för dricka, matlagning, hudvård och rengöring.",
        },
        {
          title: "Certifierat & Pålitligt",
          body: "TWT Partner är ISO 9001, 14001 & 13485-certifierat. Det är registrerat som en medicinsk enhet i Japan.",
        },
      ],
    },
    whoFor: {
      label: "DIN BRANSCH",
      h2: "Rent Vatten för Varje Yrkesperson",
      intro:
        "Det här systemet betjänar yrkesverksamma som förstår att kvalitet inte är en lyx — det är en standard.",
      segments: [
        {
          title: "Estetiska Kliniker",
          body: "Höj behandlingar med ultarent vatten för ansiktsbehandlingar, eftervård och sterilisering av utrustning.",
        },
        {
          title: "Blomsterhandlare",
          body: "Förläng livslängden på dina blommor med pH-optimerat vatten som håller blommorna levande längre.",
        },
        {
          title: "Frisörer",
          body: "Skydda färgbehandlingar och hårbottenns hälsa med mjukt, mineralbalanserat vatten.",
        },
        {
          title: "Hotell & Spa",
          body: "Erbjud gäster en premium wellnessupplevelse från det första glaset till den sista behandlingen.",
        },
        {
          title: "Rehabiliteringscenter",
          body: "Stöd återhämtning med väterikt vatten som visat sig minska oxidativ stress.",
        },
        {
          title: "Pensionshem",
          body: "Investera i den dagliga hydreringen och cellulära hälsan hos dina boende.",
        },
        {
          title: "Privatpersoner",
          body: "Ge din familj gåvan av världens renaste, mest hälsofrämjande vatten.",
        },
        {
          title: "Influencers & Wellnessledare",
          body: "Samarbeta med oss och dela en produkt du kan stå bakom — med full integritet.",
        },
      ],
    },
    community: {
      label: "TILLSAMMANS BLOMSTRAR VI",
      h2: "Mer Än En Produkt — En Rörelse",
      body: "På Veritas of Grace tror vi att hälsa och välstånd inte är individuella mål — de är gemensamma prestationer. När du går med i vårt nätverk får du tillgång till en global gemenskap av hälsomedvetna yrkesverksamma, entreprenörer och visionärer som stödjer varandras tillväxt.",
      cta: "Gå Med i Gemenskapen",
    },
    contact: {
      label: "TA DET FÖRSTA STEGET",
      h2: "Redo att Förändra Ditt Vatten?",
      body: "Oavsett om du vill lära dig mer, begära en demo eller utforska partnerskapsmöjligheter — vi finns här. Fyll i dina uppgifter och vi hör av oss inom 24 timmar.",
      cta: "Skicka Min Förfrågan",
      fields: {
        name: "Fullständigt Namn",
        email: "E-postadress",
        phone: "Telefon (valfritt)",
        type: "Jag är",
        message: "Meddelande (valfritt)",
        typeOptions: [
          "Estetisk Klinik",
          "Blomsterhandlare",
          "Frisör",
          "Hotell eller Spa",
          "Rehabiliteringscenter",
          "Pensionshem",
          "Privatperson",
          "Influencer",
          "Annat",
        ],
        privacy:
          "Din information hålls strikt konfidentiell. Vi delar aldrig dina uppgifter.",
      },
    },
    testimonials: {
      label: "RIKTIGA RESULTAT",
      h2: "Transformationshistorier från Vår Gemenskap",
      body: "Se hur vår teknologi har förändrat liv. Riktiga människor. Riktiga resultat. Riktiga effekter.",
    },
    faq: {
      label: "VANLIGA FRÅGOR",
      h2: "Frågor? Vi Har Svar",
      body: "Läs mer om hur vårt vattensystem fungerar, vem det är för och vad du kan förvänta dig.",
      items: [
        {
          q: "Vad är Veritas of Grace?",
          a: "Veritas of Grace är ett hälso- och välståndsföretag dedikerat till att distribuera avancerad transformationsteknik och idéer. Vi samarbetar med estetiska kliniker, hotell, wellnesscenter och privatpersoner för att tillhandahålla medicinsk-klassad system som förbättrar hälsa och välbefinnande utan invasiva procedurer eller starka mediciner.",
        },
        {
          q: "Hur fungerar transformationssystemet?",
          a: "Vårt system använder avancerad teknik för att omvandla vanligt kranvatten till väterik, alkaliskt vatten med ett pH-värde mellan 2,5 och 11,5. Detta mångsidiga vatten kan användas för drickning, matlagning, hudvård och professionella tillämpningar. Processen är omedelbar och kräver inga filter eller utbytesdelar.",
        },
        {
          q: "Vilka är fördelarna med väterik vatten?",
          a: "Väterik vatten har kliniskt visat sig stödja cellulär hydrering, förbättra återhämtning, ge antioxidativa fördelar och främja allmänt välbefinnande. Många användare rapporterar ökad energi, förbättrad hudhälsa och bättre idrottslig återhämtning inom dagar.",
        },
        {
          q: "Är detta system lämpligt för min verksamhet?",
          a: "Ja! Vårt system är utformat för estetiska kliniker, blomsterhandlare, frisörer, hotell, spa, rehabiliteringscentra, pensionärhem och privatpersoner. Varje bransch drar nytta på ett unikt sätt — från förbättrade behandlingar till förlängd produktlivslängd till förbättrade gästupplevelser.",
        },
        {
          q: "Hur lång tid tar det att se resultat?",
          a: "Många användare märker förändringar inom de första 3-7 dagarna med konsekvent användning. Resultaten varierar beroende på individuella faktorer, men våra transformationshistorier visar mätbara förbättringar inom den första veckan.",
        },
        {
          q: "Är systemet certifierat och säkert?",
          a: "Absolut. Vårt system är ISO 9001, 14001 och 13485 certifierat. Det är registrerat som medicinsk enhet i Japan och har använts säkert av tusentals yrkesverksamma och familjer världen över.",
        },
        {
          q: "Vad kostar det?",
          a: "Priserna varierar beroende på dina specifika behov och bransch. Vi erbjuder flexibla alternativ för kliniker, företag och privat användning. Kontakta oss för ett personligt pris och finansieringsalternativ.",
        },
        {
          q: "Behöver jag underhålla eller byta delar?",
          a: "Systemet är utformat för minimalt underhåll. Platinabeläggta titaniumplattor är hållbara och långvariga. Vi tillhandahåller fullständig support och vägledning för att säkerställa att ditt system fungerar optimalt i många år.",
        },
        {
          q: "Kan jag prova systemet innan köp?",
          a: "Ja! Vi erbjuder konsultationer och demonstrationer så att du kan uppleva transformationen på egen hand. Kontakta oss för att boka en gratis konsultation eller delta i ett live-event.",
        },
        {
          q: "Vad händer efter köp?",
          a: "Du får omfattande utbildning, löpande support och tillgång till vår gemenskap av användare. Vi är engagerade i din framgång och tillhandahåller resurser, tips och vägledning för att maximera dina resultat.",
        },
      ],
    },
    footer: {
      tagline: "Hälsa & Välstånd Genom Rent Vatten",
      privacy: "Integritetspolicy",
      terms: "Villkor",
      contact: "Kontakt",
      copyright: "© 2024 Veritas of Grace. Alla rättigheter förbehållna.",
    },
  },

  es: {
    nav: {
      home: "Inicio",
      about: "Sobre Nosotros",
      product: "Nuestro Sistema",
      business: "Para Tu Negocio",
      contact: "Contacto",
    },
    hero: {
      label: "SALUD Y RIQUEZA A TRAVÉS DEL AGUA PURA",
      h1: "Tu Cuerpo Merece la Base Más Pura",
      sub: "Tecnología certificada. Resultados medibles. Una vida transformada — un vaso a la vez.",
      cta1: "Descubre Nuestro Sistema de Agua",
      cta2: "Reserva una Consulta Gratuita",
    },
    about: {
      label: "QUIÉNES SOMOS",
      h2: "Donde la Ciencia Se Une a la Gracia",
      body1:
        "Veritas of Grace fue fundada con una convicción: que la verdadera salud comienza con lo que le das a tu cuerpo. Como Ingeniera Estética Certificada, he dedicado años a estudiar cómo la tecnología actual puede transformar nuestro bienestar — sin cirugías, sin medicamentos fuertes y sin compromisos.",
      body2:
        "Nuestra misión es distribuir no solo productos, sino ideas. Colaboramos con la comunidad — juntos prosperamos. Ya sea que seas una clínica estética que busca el agua más pura para tratamientos, un hotel comprometido con el bienestar de sus huéspedes, o una familia lista para invertir en su salud — Veritas of Grace es tu socio de confianza.",
      quote:
        "Mi misión es mostrar lo que la tecnología actual puede hacer por nosotros — sin cirugías ni medicamentos fuertes.",
      quoteAuthor: "Fundadora y Propietaria, Veritas of Grace",
    },
    product: {
      label: "LA TECNOLOGÍA",
      h2: "El Ionizador de Agua Más Avanzado del Mundo — por TWT Partner",
      body: "Este sistema de ionización de grado médico de TWT Partner que transforma el agua corriente del grifo en agua alcalina rica en hidrógeno — clínicamente demostrado para apoyar la hidratación, la salud celular y la recuperación.",
      cta: "Solicitar Precios e Información",
      features: [
        {
          title: "Ionización de Grado Médico",
          body: "8 placas de titanio recubiertas de platino producen la ionización más potente disponible para uso doméstico y profesional.",
        },
        {
          title: "Agua Rica en Hidrógeno",
          body: "El hidrógeno molecular es uno de los antioxidantes más potentes conocidos por la ciencia — entregado en cada vaso.",
        },
        {
          title: "Rango de pH 2,5 – 11,5",
          body: "Desde agua de belleza hasta alcalina fuerte — versátil para beber, cocinar, cuidado de la piel y limpieza.",
        },
        {
          title: "Certificado y Confiable",
          body: "TWT Partner está certificado ISO 9001, 14001 y 13485. Está registrado como dispositivo médico en Japón.",
        },
      ],
    },
    whoFor: {
      label: "TU INDUSTRIA",
      h2: "Agua Pura para Cada Profesional",
      intro:
        "Este sistema sirve a profesionales que entienden que la calidad no es un lujo — es un estándar.",
      segments: [
        {
          title: "Clínicas Estéticas",
          body: "Eleva los tratamientos con agua ultrapura para faciales, cuidados post-procedimiento y esterilización de equipos.",
        },
        {
          title: "Floristas",
          body: "Extiende la vida de tus flores con agua optimizada en pH que mantiene los capullos vibrantes por más tiempo.",
        },
        {
          title: "Peluquerías",
          body: "Protege los tratamientos de color y la salud del cuero cabelludo con agua suave y equilibrada en minerales.",
        },
        {
          title: "Hoteles y Spas",
          body: "Ofrece a los huéspedes una experiencia de bienestar premium desde el primer vaso hasta el último tratamiento.",
        },
        {
          title: "Centros de Rehabilitación",
          body: "Apoya la recuperación con agua rica en hidrógeno que ha demostrado reducir el estrés oxidativo.",
        },
        {
          title: "Residencias de Ancianos",
          body: "Invierte en la hidratación diaria y la salud celular de tus residentes.",
        },
        {
          title: "Personas Privadas",
          body: "Dale a tu familia el regalo del agua más limpia y saludable del mundo.",
        },
        {
          title: "Influencers y Líderes de Bienestar",
          body: "Asóciate con nosotros y comparte un producto en el que puedas confiar — con total integridad.",
        },
      ],
    },
    community: {
      label: "JUNTOS PROSPERAMOS",
      h2: "Más Que un Producto — Un Movimiento",
      body: "En Veritas of Grace, creemos que la salud y la riqueza no son logros individuales — son logros comunitarios. Cuando te unes a nuestra red, obtienes acceso a una comunidad global de profesionales conscientes de la salud, emprendedores y visionarios que apoyan el crecimiento mutuo.",
      cta: "Únete a la Comunidad",
    },
    contact: {
      label: "DA EL PRIMER PASO",
      h2: "¿Listo para Transformar Tu Agua?",
      body: "Ya sea que quieras aprender más, solicitar una demostración o explorar oportunidades de asociación — estamos aquí. Completa tus datos y nos pondremos en contacto en 24 horas.",
      cta: "Enviar Mi Solicitud",
      fields: {
        name: "Nombre Completo",
        email: "Correo Electrónico",
        phone: "Teléfono (opcional)",
        type: "Soy",
        message: "Mensaje (opcional)",
        typeOptions: [
          "Clínica Estética",
          "Florista",
          "Peluquería",
          "Hotel o Spa",
          "Centro de Rehabilitación",
          "Residencia de Ancianos",
          "Persona Privada",
          "Influencer",
          "Otro",
        ],
        privacy:
          "Tu información se mantiene estrictamente confidencial. Nunca compartimos tus datos.",
      },
    },
    testimonials: {
      label: "RESULTADOS REALES",
      h2: "Historias de Transformacion de Nuestra Comunidad",
      body: "Mira como nuestra tecnologia ha cambiado vidas. Personas reales. Resultados reales. Impacto real.",
    },
    faq: {
      label: "PREGUNTAS FRECUENTES",
      h2: "Preguntas? Tenemos Respuestas",
      body: "Aprende mas sobre como funciona nuestro sistema de agua, para quien es y que esperar.",
      items: [
        {
          q: "Que es Veritas of Grace?",
          a: "Veritas of Grace es una empresa de salud y bienestar dedicada a distribuir tecnologia de transformacion avanzada e ideas. Nos asociamos con clinicas esteticas, hoteles, centros de bienestar y personas privadas para proporcionar sistemas de grado medico que mejoren la salud y el bienestar sin procedimientos invasivos ni medicamentos fuertes.",
        },
        {
          q: "Como funciona el sistema de transformacion?",
          a: "Nuestro sistema utiliza tecnologia avanzada para transformar el agua del grifo ordinaria en agua alcalina rica en hidrogeno con un rango de pH de 2,5 a 11,5. Esta agua versatil se puede utilizar para beber, cocinar, tratamientos de la piel y aplicaciones profesionales. El proceso es instantaneo y no requiere filtros ni piezas de repuesto.",
        },
        {
          q: "Cuales son los beneficios del agua rica en hidrogeno?",
          a: "El agua rica en hidrogeno ha demostrado clinicamente que apoya la hidratacion celular, mejora la recuperacion, proporciona beneficios antioxidantes y promueve el bienestar general. Muchos usuarios reportan mayor energia, claridad de piel mejorada y mejor recuperacion atletica en cuestion de dias.",
        },
        {
          q: "Es este sistema adecuado para mi negocio?",
          a: "Si! Nuestro sistema esta diseñado para clinicas esteticas, floristas, peluqueros, hoteles, spas, centros de rehabilitacion, hogares de ancianos y personas privadas. Cada industria se beneficia de manera unica desde tratamientos mejorados hasta vida util extendida del producto hasta experiencias de huespedes mejoradas.",
        },
        {
          q: "Cuanto tiempo tarda en ver resultados?",
          a: "Muchos usuarios notan cambios dentro de los primeros 3-7 dias de uso consistente. Los resultados varian segun factores individuales, pero nuestras historias de transformacion muestran mejoras medibles en hidratacion, niveles de energia y claridad de piel dentro de la primera semana.",
        },
        {
          q: "Esta el sistema certificado y es seguro?",
          a: "Absolutamente. Nuestro sistema esta certificado ISO 9001, 14001 y 13485. Esta registrado como dispositivo medico en Japon y ha sido utilizado de manera segura por miles de profesionales y familias en todo el mundo.",
        },
        {
          q: "Cual es el costo?",
          a: "Los precios varian segun tus necesidades especificas e industria. Ofrecemos opciones flexibles para clinicas, negocios y uso privado. Contactanos para obtener un presupuesto personalizado y opciones de financiamiento.",
        },
        {
          q: "Necesito mantener o reemplazar piezas?",
          a: "El sistema esta diseñado para mantenimiento minimo. Las placas de titanio recubiertas de platino son duraderas y de larga duracion. Proporcionamos soporte completo y orientacion para garantizar que tu sistema funcione de manera optima durante años.",
        },
        {
          q: "Puedo probar el sistema antes de comprar?",
          a: "Si! Ofrecemos consultas y demostraciones para que puedas experimentar la transformacion por ti mismo. Contactanos para programar una consulta gratuita o asistir a un evento en vivo.",
        },
        {
          q: "Que sucede despues de comprar?",
          a: "Recibiras capacitacion completa, soporte continuo y acceso a nuestra comunidad de usuarios. Estamos comprometidos con tu exito y proporcionamos recursos, consejos y orientacion para maximizar tus resultados.",
        },
      ],
    },
    footer: {
      tagline: "Salud y Riqueza a Traves del Agua Pura",
      privacy: "Politica de Privacidad",
      terms: "Terminos",
      contact: "Contacto",
      copyright: "© 2024 Veritas of Grace. Todos los derechos reservados.",
    },
  },
};

interface LanguageContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used within LanguageProvider");
  return ctx;
}
