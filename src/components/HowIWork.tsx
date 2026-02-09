import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import dettaglioImage from "@/assets/dettaglio.jpg";

const HowIWork = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-24 md:py-32">
      <div
        ref={ref}
        className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "translateY(0)" : "translateY(20px)",
          transition: "all 260ms ease-out",
        }}
      >
        <div>
          <p className="font-sans text-sm uppercase tracking-[0.2em] text-primary mb-3">
            Il mio approccio
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
            Come lavoro
          </h2>
          <p className="font-sans text-base text-muted-foreground leading-relaxed mb-4">
            Il mio metodo si fonda sull'ascolto attento della paziente e su un approccio clinico rigoroso,
            supportato da anni di esperienza accademica e pratica professionale.
          </p>
          <p className="font-sans text-base text-muted-foreground leading-relaxed mb-4">
            Ogni percorso diagnostico e terapeutico viene costruito in modo personalizzato,
            integrando le più recenti evidenze scientifiche con le esigenze individuali.
          </p>
          <p className="font-sans text-base text-muted-foreground leading-relaxed">
            La comunicazione trasparente e il rapporto di fiducia con le pazienti rappresentano
            i pilastri della mia pratica clinica quotidiana.
          </p>
        </div>
        <div className="overflow-hidden rounded-2xl">
          <img
            src={dettaglioImage}
            alt="Dettaglio professionale della compilazione di documentazione medica"
            className="w-full h-72 lg:h-96 object-cover"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};

export default HowIWork;
