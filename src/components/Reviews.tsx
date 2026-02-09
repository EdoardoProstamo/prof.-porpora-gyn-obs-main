import { SITE_INFO } from "@/config/siteData";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const StarIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="hsl(38, 60%, 55%)" className="inline-block">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

const Reviews = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-24 md:py-32">
      <div
        ref={ref}
        className="container mx-auto px-6 max-w-2xl text-center"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "translateY(0)" : "translateY(20px)",
          transition: "all 260ms ease-out",
        }}
      >
        <p className="font-sans text-sm uppercase tracking-[0.2em] text-primary mb-3">
          Cosa dicono le pazienti
        </p>
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-8">
          Valutazioni delle pazienti
        </h2>

        <p className="font-sans text-base text-muted-foreground mb-6">
          La soddisfazione delle nostre pazienti è il miglior riconoscimento del nostro lavoro quotidiano.
        </p>

        <div className="flex justify-center gap-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <StarIcon key={i} />
          ))}
        </div>

        <p className="font-serif text-2xl font-bold text-foreground mb-4">
          Valutazione media: {SITE_INFO.reviewScore} su 5
        </p>

        <p className="font-sans text-sm text-muted-foreground mb-8">
          Un impegno costante verso l'eccellenza clinica e il benessere di ogni paziente.
        </p>

        <a
          href={SITE_INFO.googleReviewsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="gradient-cta text-primary-foreground font-sans text-sm px-6 py-3 rounded-full inline-block transition-opacity duration-200 hover:opacity-90"
        >
          Consulta le recensioni su Google
        </a>
      </div>
    </section>
  );
};

export default Reviews;
