import { SITE_INFO } from "@/config/siteData";
import ctaImage from "@/assets/cta.jpg";

const CTASection = () => (
  <section className="relative py-24 md:py-32 overflow-hidden">
    <img
      src={ctaImage}
      alt="Corridoio luminoso dello studio medico con piante e luce naturale"
      className="absolute inset-0 w-full h-full object-cover"
      loading="lazy"
    />
    <div className="absolute inset-0 bg-foreground/70" />

    <div className="relative z-10 container mx-auto px-6 text-center max-w-2xl">
      <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
        Prenota la tua visita
      </h2>
      <p className="font-sans text-lg text-primary-foreground/85 mb-10 leading-relaxed">
        Contatta lo studio per fissare un appuntamento. La tua salute merita attenzione specialistica.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <a
          href={`tel:${SITE_INFO.phoneClean}`}
          className="gradient-cta text-primary-foreground font-sans text-base px-8 py-3.5 rounded-full transition-opacity duration-200 hover:opacity-90"
        >
          Chiama {SITE_INFO.phone}
        </a>
        <a
          href={`mailto:${SITE_INFO.email}`}
          className="bg-primary-foreground/15 backdrop-blur-sm border border-primary-foreground/30 text-primary-foreground font-sans text-base px-8 py-3.5 rounded-full transition-all duration-200 hover:bg-primary-foreground/25"
        >
          Scrivi un'email
        </a>
      </div>
    </div>
  </section>
);

export default CTASection;
