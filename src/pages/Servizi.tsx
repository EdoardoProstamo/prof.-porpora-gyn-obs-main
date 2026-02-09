import { SERVICES } from "@/config/siteData";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

import servizioPage1 from "@/assets/servizio-page-1.jpg";
import servizioPage2 from "@/assets/servizio-page-2.jpg";
import servizioPage3 from "@/assets/servizio-page-3.jpg";
import servizioPage4 from "@/assets/servizio-page-4.jpg";
import servizioPage5 from "@/assets/servizio-page-5.jpg";

const PAGE_IMAGES = [servizioPage1, servizioPage2, servizioPage3, servizioPage4, servizioPage5];

const PAGE_ALTS = [
  "Sala visite ginecologiche con attrezzatura professionale",
  "Apparecchiature per screening e prevenzione medica",
  "Ambulatorio per consulenze ostetriche con ambiente accogliente",
  "Sala di diagnostica per immagini con monitor avanzati",
  "Documentazione per percorsi di cura personalizzati",
];

const ServiceCard = ({
  service,
  image,
  alt,
  index,
}: {
  service: (typeof SERVICES)[0];
  image: string;
  alt: string;
  index: number;
}) => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <article
      ref={ref}
      className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(20px)",
        transition: `all 260ms ease-out`,
      }}
    >
      <div className={index % 2 === 1 ? "lg:order-2" : ""}>
        <div className="overflow-hidden rounded-2xl">
          <img
            src={image}
            alt={alt}
            className="w-full h-64 lg:h-80 object-cover"
            loading="lazy"
          />
        </div>
      </div>
      <div className={index % 2 === 1 ? "lg:order-1 lg:text-right" : ""}>
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-4">{service.title}</h2>
        <p className="font-sans text-base text-muted-foreground leading-relaxed">{service.fullDescription}</p>
      </div>
    </article>
  );
};

const Servizi = () => (
  <main className="pt-20 md:pt-24">
    <section className="py-16 md:py-24 surface-cool">
      <div className="container mx-auto px-6 text-center max-w-3xl">
        <p className="font-sans text-sm uppercase tracking-[0.2em] text-primary mb-3">
          I nostri servizi
        </p>
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
          Prestazioni specialistiche
        </h1>
        <p className="font-sans text-lg text-muted-foreground leading-relaxed">
          Un'offerta completa di servizi ginecologici e ostetrici, con un approccio attento
          e personalizzato per ogni paziente.
        </p>
      </div>
    </section>

    <section className="py-24 md:py-32">
      <div className="container mx-auto px-6 space-y-24 lg:space-y-32">
        {SERVICES.map((service, i) => (
          <ServiceCard
            key={service.id}
            service={service}
            image={PAGE_IMAGES[i]}
            alt={PAGE_ALTS[i]}
            index={i}
          />
        ))}
      </div>
    </section>
  </main>
);

export default Servizi;
