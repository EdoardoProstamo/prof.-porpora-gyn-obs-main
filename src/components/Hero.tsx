import { SITE_INFO } from "@/config/siteData";
import heroImage from "@/assets/hero.jpg";

const Hero = () => (
  <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
    <img
      src={heroImage}
      alt="Studio medico specialistico di ginecologia e ostetricia a Roma"
      className="absolute inset-0 w-full h-full object-cover"
      loading="eager"
    />
    <div className="absolute inset-0 bg-foreground/60" />

    <div className="relative z-10 text-center px-6 max-w-3xl mx-auto animate-fade-in">
      <p className="font-sans text-sm uppercase tracking-[0.25em] text-primary-foreground/80 mb-4">
        {SITE_INFO.location} — {SITE_INFO.city}
      </p>
      <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6">
        {SITE_INFO.name}
      </h1>
      <p className="font-sans text-lg md:text-xl text-primary-foreground/90 mb-10 leading-relaxed">
        {SITE_INFO.title}
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <a
          href={`tel:${SITE_INFO.phoneClean}`}
          className="gradient-cta text-primary-foreground font-sans text-base px-8 py-3.5 rounded-full transition-opacity duration-200 hover:opacity-90"
        >
          Prenota una visita
        </a>
        <a
          href="#servizi"
          className="bg-primary-foreground/15 backdrop-blur-sm border border-primary-foreground/30 text-primary-foreground font-sans text-base px-8 py-3.5 rounded-full transition-all duration-200 hover:bg-primary-foreground/25"
        >
          Scopri i servizi
        </a>
      </div>
    </div>
  </section>
);

export default Hero;
