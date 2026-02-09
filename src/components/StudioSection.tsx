import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import studioImage from "@/assets/studio.jpg";

const StudioSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-24 md:py-32 surface-warm">
      <div
        ref={ref}
        className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "translateY(0)" : "translateY(20px)",
          transition: "all 260ms ease-out",
        }}
      >
        <div className="overflow-hidden rounded-2xl">
          <img
            src={studioImage}
            alt="Studio medico della Prof. Porpora con certificati e ambiente professionale"
            className="w-full h-72 lg:h-96 object-cover"
            loading="lazy"
          />
        </div>
        <div>
          <p className="font-sans text-sm uppercase tracking-[0.2em] text-primary mb-3">
            Lo studio
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
            Un ambiente pensato per il benessere
          </h2>
          <p className="font-sans text-base text-muted-foreground leading-relaxed mb-4">
            Lo studio della Prof. Maria Grazia Porpora, situato presso la struttura Scudo Sanitas a Roma,
            è un ambiente progettato per offrire il massimo comfort e riservatezza alle pazienti.
          </p>
          <p className="font-sans text-base text-muted-foreground leading-relaxed">
            Dotato di strumentazione diagnostica di ultima generazione, lo studio garantisce
            un'assistenza clinica di eccellenza in un contesto accogliente e professionale.
          </p>
        </div>
      </div>
    </section>
  );
};

export default StudioSection;
