import { Link } from "react-router-dom";
import { SERVICES } from "@/config/siteData";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

import servizioHome1 from "@/assets/servizio-home-1.jpg";
import servizioHome2 from "@/assets/servizio-home-2.jpg";
import servizioHome3 from "@/assets/servizio-home-3.jpg";
import servizioHome4 from "@/assets/servizio-home-4.jpg";

const SERVICE_IMAGES = [servizioHome1, servizioHome2, servizioHome3, servizioHome4];

const SERVICE_ALTS = [
  "Ecografia moderna in ambulatorio ginecologico",
  "Documentazione medica e strumenti diagnostici su scrivania",
  "Sala di monitoraggio ostetrico con apparecchiature avanzate",
  "Laboratorio di diagnostica specialistica con microscopi",
];

const ServiceRow = ({
  service,
  image,
  alt,
  reversed,
  index,
}: {
  service: (typeof SERVICES)[0];
  image: string;
  alt: string;
  reversed: boolean;
  index: number;
}) => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <div
      ref={ref}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center ${
        reversed ? "lg:direction-rtl" : ""
      }`}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(20px)",
        transition: `all 260ms ease-out ${index * 80}ms`,
      }}
    >
      <div className={`${reversed ? "lg:order-2" : ""}`}>
        <div className="overflow-hidden rounded-2xl">
          <img
            src={image}
            alt={alt}
            className="w-full h-64 lg:h-80 object-cover"
            loading="lazy"
          />
        </div>
      </div>
      <div className={`${reversed ? "lg:order-1 lg:text-right" : ""}`}>
        <h3 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-4">
          {service.title}
        </h3>
        <p className="font-sans text-base text-muted-foreground leading-relaxed mb-6">
          {service.shortDescription}
        </p>
        <Link
          to="/servizi"
          className="font-sans text-sm font-semibold text-primary inline-flex items-center gap-2 hover:gap-3 transition-all duration-200"
        >
          Scopri di più
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="stroke-current">
            <path d="M3 8h10M9 4l4 4-4 4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>
    </div>
  );
};

const ServicesPreview = () => (
  <section id="servizi" className="py-24 md:py-32">
    <div className="container mx-auto px-6">
      <div className="text-center mb-16 md:mb-20">
        <p className="font-sans text-sm uppercase tracking-[0.2em] text-primary mb-3">
          Le nostre prestazioni
        </p>
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
          Servizi specialistici
        </h2>
      </div>

      <div className="space-y-20 lg:space-y-28">
        {SERVICES.slice(0, 4).map((service, i) => (
          <ServiceRow
            key={service.id}
            service={service}
            image={SERVICE_IMAGES[i]}
            alt={SERVICE_ALTS[i]}
            reversed={i % 2 === 1}
            index={i}
          />
        ))}
      </div>

      <div className="text-center mt-16">
        <Link
          to="/servizi"
          className="gradient-cta text-primary-foreground font-sans text-base px-8 py-3.5 rounded-full inline-block transition-opacity duration-200 hover:opacity-90"
        >
          Tutti i servizi
        </Link>
      </div>
    </div>
  </section>
);

export default ServicesPreview;
