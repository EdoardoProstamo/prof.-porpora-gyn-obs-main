import { STRENGTHS } from "@/config/siteData";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const ICONS = [
  <svg key="0" width="32" height="32" viewBox="0 0 32 32" fill="none" className="stroke-primary"><path d="M16 4v24M8 8l8-4 8 4M6 14h20M8 20l8 8 8-8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  <svg key="1" width="32" height="32" viewBox="0 0 32 32" fill="none" className="stroke-primary"><circle cx="16" cy="16" r="10" strokeWidth="1.5"/><path d="M16 10v6l4 2" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M12 6l-2-2M20 6l2-2" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  <svg key="2" width="32" height="32" viewBox="0 0 32 32" fill="none" className="stroke-primary"><rect x="6" y="8" width="20" height="16" rx="2" strokeWidth="1.5"/><path d="M10 14h4M10 18h8" strokeWidth="1.5" strokeLinecap="round"/><circle cx="22" cy="12" r="1" fill="currentColor" className="fill-primary"/></svg>,
  <svg key="3" width="32" height="32" viewBox="0 0 32 32" fill="none" className="stroke-primary"><path d="M16 6C12 6 8 10 8 16s4 10 8 10 8-4 8-10S20 6 16 6z" strokeWidth="1.5"/><path d="M16 12v4M14 22h4" strokeWidth="1.5" strokeLinecap="round"/></svg>,
];

const Strengths = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-24 md:py-32 surface-cool">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="font-sans text-sm uppercase tracking-[0.2em] text-primary mb-3">
            Perché sceglierci
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
            Punti di forza
          </h2>
        </div>

        <div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {STRENGTHS.map((item, i) => (
            <div
              key={i}
              className="bg-card rounded-2xl p-8 text-center border border-border"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(20px)",
                transition: `all 260ms ease-out ${i * 80}ms`,
              }}
            >
              <div className="w-16 h-16 mx-auto mb-6 bg-accent rounded-full flex items-center justify-center">
                {ICONS[i]}
              </div>
              <h3 className="font-serif text-lg font-bold text-foreground mb-3">{item.title}</h3>
              <p className="font-sans text-sm text-muted-foreground leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Strengths;
