/**
 * Booking Page — Veritas of Grace
 * Dedicated page for consultations with calendar and contact form
 */
import { useLang } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Calendar, Clock, MapPin, Phone, Mail } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Booking() {
  const { lang: language } = useLang();

  const bookingInfo = {
    en: {
      title: "Book Your Free Consultation",
      subtitle: "Schedule a personalized session with our founder to explore how we can transform your health and wellness journey.",
      duration: "30-minute consultation",
      format: "Virtual or In-Person",
      availability: "Monday - Friday, 9 AM - 6 PM (CET)",
      steps: [
        {
          number: "1",
          title: "Choose Your Time",
          description: "Select an available time slot that works best for you"
        },
        {
          number: "2",
          title: "Share Your Details",
          description: "Tell us about your health goals and current situation"
        },
        {
          number: "3",
          title: "Confirm Your Booking",
          description: "Receive confirmation and meeting details via email"
        }
      ],
      contact: {
        email: "alexisnapol@veritasofgrace.com",
        phone: "+34 644 038 873",
        location: "Spain"
      },
      cta: "Open Calendar"
    },
    sv: {
      title: "Boka Din Kostnadsfria Konsultation",
      subtitle: "Schemalägg en personlig session med vår grundare för att utforska hur vi kan omvandla din hälso- och wellness-resa.",
      duration: "30-minuters konsultation",
      format: "Virtuell eller Personlig",
      availability: "Måndag - Fredag, 09:00 - 18:00 (CET)",
      steps: [
        {
          number: "1",
          title: "Välj Din Tid",
          description: "Välj en tillgänglig tid som passar dig bäst"
        },
        {
          number: "2",
          title: "Dela Dina Detaljer",
          description: "Berätta om dina hälsomål och nuvarande situation"
        },
        {
          number: "3",
          title: "Bekräfta Din Bokning",
          description: "Få bekräftelse och mötesdetaljer via e-post"
        }
      ],
      contact: {
        email: "alexisnapol@veritasofgrace.com",
        phone: "+34 644 038 873",
        location: "Spanien"
      },
      cta: "Öppna Kalender"
    },
    es: {
      title: "Reserva Tu Consulta Gratuita",
      subtitle: "Programa una sesión personalizada con nuestro fundador para explorar cómo podemos transformar tu viaje de salud y bienestar.",
      duration: "Consulta de 30 minutos",
      format: "Virtual o Presencial",
      availability: "Lunes - Viernes, 09:00 - 18:00 (CET)",
      steps: [
        {
          number: "1",
          title: "Elige Tu Hora",
          description: "Selecciona un horario disponible que te convenga"
        },
        {
          number: "2",
          title: "Comparte Tus Detalles",
          description: "Cuéntanos sobre tus objetivos de salud y situación actual"
        },
        {
          number: "3",
          title: "Confirma Tu Reserva",
          description: "Recibe confirmación y detalles de la reunión por correo electrónico"
        }
      ],
      contact: {
        email: "alexisnapol@veritasofgrace.com",
        phone: "+34 644 038 873",
        location: "España"
      },
      cta: "Abrir Calendario"
    }
  };

  const content = bookingInfo[language as keyof typeof bookingInfo] || bookingInfo.en;

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-950 via-purple-950 to-slate-950">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 md:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
            {content.title}
          </h1>
          <p className="text-lg text-purple-200 mb-8">
            {content.subtitle}
          </p>
        </div>
      </section>

      {/* Booking Info Cards */}
      <section className="px-4 md:px-8 py-12">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="bg-purple-900/30 border-purple-500/20 p-6 text-center">
            <Clock className="w-8 h-8 text-gold mx-auto mb-4" />
            <p className="text-purple-100 font-semibold">{content.duration}</p>
          </Card>
          
          <Card className="bg-purple-900/30 border-purple-500/20 p-6 text-center">
            <MapPin className="w-8 h-8 text-gold mx-auto mb-4" />
            <p className="text-purple-100 font-semibold">{content.format}</p>
          </Card>
          
          <Card className="bg-purple-900/30 border-purple-500/20 p-6 text-center">
            <Calendar className="w-8 h-8 text-gold mx-auto mb-4" />
            <p className="text-purple-100 font-semibold">{content.availability}</p>
          </Card>
        </div>
      </section>

      {/* Steps */}
      <section className="px-4 md:px-8 py-12">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-serif font-bold text-white text-center mb-12">
            {language === "en" ? "How It Works" : language === "sv" ? "Hur Det Fungerar" : "Cómo Funciona"}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {content.steps.map((step) => (
              <div key={step.number} className="text-center">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-gold text-white font-bold text-lg flex items-center justify-center mx-auto mb-4">
                  {step.number}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                <p className="text-purple-200">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Calendar CTA */}
      <section className="px-4 md:px-8 py-12">
        <div className="max-w-2xl mx-auto text-center">
          <Button
            onClick={() => window.open("https://calendar.google.com/calendar/u/0/r/eventedit?text=Veritas+of+Grace+Consultation&details=Free+consultation+with+Alexis&location=Virtual+or+In-Person&dates=&add=alexisnapol.twt@gmail.com", "_blank")}
            className="bg-gradient-to-r from-purple-600 to-gold hover:from-purple-700 hover:to-yellow-500 text-white px-8 py-4 rounded-lg font-semibold text-lg"
          >
            {content.cta}
          </Button>
        </div>
      </section>

      {/* Contact Info */}
      <section className="px-4 md:px-8 py-12">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-serif font-bold text-white text-center mb-8">
            {language === "en" ? "Contact Information" : language === "sv" ? "Kontaktinformation" : "Información de Contacto"}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-purple-900/30 border-purple-500/20 p-6">
              <Mail className="w-6 h-6 text-gold mb-4" />
              <p className="text-sm text-purple-300 mb-2">Email</p>
              <a href={`mailto:${content.contact.email}`} className="text-white font-semibold hover:text-gold transition">
                {content.contact.email}
              </a>
            </Card>
            
            <Card className="bg-purple-900/30 border-purple-500/20 p-6">
              <Phone className="w-6 h-6 text-gold mb-4" />
              <p className="text-sm text-purple-300 mb-2">Phone</p>
              <a href={`tel:${content.contact.phone}`} className="text-white font-semibold hover:text-gold transition">
                {content.contact.phone}
              </a>
            </Card>
            
            <Card className="bg-purple-900/30 border-purple-500/20 p-6">
              <MapPin className="w-6 h-6 text-gold mb-4" />
              <p className="text-sm text-purple-300 mb-2">Location</p>
              <p className="text-white font-semibold">{content.contact.location}</p>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
