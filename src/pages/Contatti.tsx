import { SITE_INFO } from "@/config/siteData";

const Contatti = () => (
  <main className="pt-20 md:pt-24">
    <section className="py-16 md:py-24 surface-cool">
      <div className="container mx-auto px-6 text-center max-w-3xl">
        <p className="font-sans text-sm uppercase tracking-[0.2em] text-primary mb-3">
          Contatti
        </p>
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
          Come raggiungerci
        </h1>
        <p className="font-sans text-lg text-muted-foreground leading-relaxed">
          Per prenotare una visita o ricevere informazioni, contatta lo studio tramite telefono o email.
        </p>
      </div>
    </section>

    <section className="py-24 md:py-32">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="bg-card rounded-2xl border border-border p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="font-serif text-2xl font-bold text-foreground mb-6">Indirizzo</h2>
              <p className="font-sans text-base text-muted-foreground leading-relaxed mb-2 font-semibold">
                {SITE_INFO.location}
              </p>
              <p className="font-sans text-base text-muted-foreground leading-relaxed mb-8">
                {SITE_INFO.address}<br />
                {SITE_INFO.cap} {SITE_INFO.city} ({SITE_INFO.province})<br />
                {SITE_INFO.country}
              </p>
              <a
                href={SITE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="gradient-cta text-primary-foreground font-sans text-sm px-6 py-3 rounded-full inline-flex items-center gap-2 transition-opacity duration-200 hover:opacity-90"
              >
                Apri su Google Maps
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="stroke-current">
                  <path d="M4 12L12 4M12 4H6M12 4v6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-bold text-foreground mb-6">Recapiti</h2>
              <div className="space-y-6">
                <div>
                  <p className="font-sans text-xs uppercase tracking-wider text-muted-foreground mb-1">Telefono</p>
                  <a
                    href={`tel:${SITE_INFO.phoneClean}`}
                    className="font-sans text-lg text-foreground hover:text-primary transition-colors duration-200"
                  >
                    {SITE_INFO.phone}
                  </a>
                </div>
                <div>
                  <p className="font-sans text-xs uppercase tracking-wider text-muted-foreground mb-1">Email</p>
                  <a
                    href={`mailto:${SITE_INFO.email}`}
                    className="font-sans text-lg text-foreground hover:text-primary transition-colors duration-200"
                  >
                    {SITE_INFO.email}
                  </a>
                </div>
                <div>
                  <p className="font-sans text-xs uppercase tracking-wider text-muted-foreground mb-1">Orari di ricevimento</p>
                  <p className="font-sans text-base text-muted-foreground">{SITE_INFO.hours}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
);

export default Contatti;
