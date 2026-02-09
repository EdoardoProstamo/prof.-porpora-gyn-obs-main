import { Link } from "react-router-dom";
import { SITE_INFO } from "@/config/siteData";

const Footer = () => (
  <footer className="bg-foreground text-primary-foreground py-16">

    {/* Contenitore centrale ridotto */}
    <div className="max-w-4xl mx-auto px-6">

      {/* Blocco principale centrato */}
      <div className="bg-background/10 rounded-2xl p-10 shadow-lg text-center">

        {/* Titolo */}
        <h3 className="font-serif text-2xl font-bold mb-2">
          {SITE_INFO.name}
        </h3>

        <p className="text-sm opacity-80 mb-8">
          {SITE_INFO.title} — {SITE_INFO.location}
        </p>

        {/* Sezione contatti compatta */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-sm opacity-90 mb-8">

          <span>
            {SITE_INFO.address} – {SITE_INFO.cap} {SITE_INFO.city} ({SITE_INFO.province})
          </span>

          <span>
            Tel:{" "}
            <a
              href={`tel:${SITE_INFO.phoneClean}`}
              className="underline hover:opacity-100 transition-opacity"
            >
              {SITE_INFO.phone}
            </a>
          </span>

          <span>
            Email:{" "}
            <a
              href={`mailto:${SITE_INFO.email}`}
              className="underline hover:opacity-100 transition-opacity"
            >
              {SITE_INFO.email}
            </a>
          </span>

        </div>

        {/* Link legali */}
        <div className="flex justify-center gap-6 text-sm opacity-80 mb-6">
          <Link to="/privacy" className="underline hover:opacity-100 transition-opacity">
            Privacy Policy
          </Link>

          <Link to="/cookie" className="underline hover:opacity-100 transition-opacity">
            Cookie Policy
          </Link>
        </div>

        {/* Riga finale */}
        <div className="border-t border-primary-foreground/20 pt-6">
          <p className="text-xs opacity-60">
            P.IVA: {SITE_INFO.piva} — {SITE_INFO.name}
          </p>
        </div>

      </div>

    </div>
  </footer>
);

export default Footer;
