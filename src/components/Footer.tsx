import { Link } from "react-router-dom";
import { SITE_INFO } from "@/config/siteData";

const Footer = () => (
  <footer className="bg-foreground text-primary-foreground w-full">
    <div className="container mx-auto px-6 py-16">
      {/* Grid centrata come BLOCCO (non spalmata a tutta larghezza) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 w-fit mx-auto text-center">
        <div className="min-w-[260px]">
          <h3 className="font-serif text-xl font-bold mb-4">{SITE_INFO.name}</h3>
          <p className="font-sans text-sm opacity-80 leading-relaxed">
            {SITE_INFO.title}
            <br />
            {SITE_INFO.location}
          </p>
        </div>

        <div className="min-w-[260px]">
          <h4 className="font-sans text-sm font-semibold uppercase tracking-wider mb-4 opacity-70">
            Contatti
          </h4>
          <ul className="font-sans text-sm space-y-2 opacity-80">
            <li>
              {SITE_INFO.address} – {SITE_INFO.cap} {SITE_INFO.city} ({SITE_INFO.province})
            </li>
            <li>
              Tel:{" "}
              <a
                href={`tel:${SITE_INFO.phoneClean}`}
                className="underline hover:opacity-100 transition-opacity"
              >
                {SITE_INFO.phone}
              </a>
            </li>
            <li>
              Email:{" "}
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="underline hover:opacity-100 transition-opacity"
              >
                {SITE_INFO.email}
              </a>
            </li>
          </ul>
        </div>

        <div className="min-w-[260px]">
          <h4 className="font-sans text-sm font-semibold uppercase tracking-wider mb-4 opacity-70">
            Informazioni
          </h4>
          <ul className="font-sans text-sm space-y-2 opacity-80">
            <li>
              <Link to="/privacy" className="underline hover:opacity-100 transition-opacity">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/cookie" className="underline hover:opacity-100 transition-opacity">
                Cookie Policy
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/20 mt-12 pt-8 text-center">
        <p className="font-sans text-xs opacity-60">
          P.IVA: {SITE_INFO.piva} — {SITE_INFO.name} — {SITE_INFO.title}
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
