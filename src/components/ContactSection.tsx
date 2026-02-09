import { SITE_INFO } from "@/config/siteData";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const ContactSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="contatti" className="py-24 md:py-32 surface-cool">
      <div
        ref={ref}
        className="container mx-auto px-6 max-w-4xl"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "translateY(0)" : "translateY(20px)",
          transition: "all 260ms ease-out",
        }}
      >
        <div className="text-center mb-12">
          <p className="font-sans text-sm uppercase tracking-[0.2em] text-primary mb-3">
            Dove trovarci
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
            Contatti
          </h2>
        </div>

        <div className="bg-card rounded-2xl border border-border p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
              <h3 className="font-serif text-xl font-bold text-foreground mb-4">Indirizzo</h3>
              <p className="font-sans text-base text-muted-foreground leading-relaxed mb-2">
                {SITE_INFO.location}
              </p>
              <p className="font-sans text-base text-muted-foreground leading-relaxed mb-6">
                {SITE_INFO.address}<br />
                {SITE_INFO.cap} {SITE_INFO.city} ({SITE_INFO.province}), {SITE_INFO.country}
              </p>
              <a
                href={SITE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-sm font-semibold text-primary inline-flex items-center gap-2 hover:gap-3 transition-all duration-200"
              >
                Apri su Google Maps
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="stroke-current">
                  <path d="M4 12L12 4M12 4H6M12 4v6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>

            <div>
              <h3 className="font-serif text-xl font-bold text-foreground mb-4">Recapiti</h3>
              <div className="space-y-4">
                <div>
                  <p className="font-sans text-xs uppercase tracking-wider text-muted-foreground mb-1">Telefono</p>
                  <a
                    href={`tel:${SITE_INFO.phoneClean}`}
                    className="font-sans text-base text-foreground hover:text-primary transition-colors duration-200"
                  >
                    {SITE_INFO.phone}
                  </a>
                </div>
                <div>
                  <p className="font-sans text-xs uppercase tracking-wider text-muted-foreground mb-1">Email</p>
                  <a
                    href={`mailto:${SITE_INFO.email}`}
                    className="font-sans text-base text-foreground hover:text-primary transition-colors duration-200"
                  >
                    {SITE_INFO.email}
                  </a>
                </div>
                <div>
                  <p className="font-sans text-xs uppercase tracking-wider text-muted-foreground mb-1">Orari</p>
                  <p className="font-sans text-base text-muted-foreground">{SITE_INFO.hours}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
