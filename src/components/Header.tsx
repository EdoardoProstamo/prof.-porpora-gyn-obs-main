import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { SITE_INFO, NAV_LINKS } from "@/config/siteData";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-6 flex items-center justify-between h-16 md:h-20">
        <Link to="/" className="flex flex-col leading-tight">
          <span className="font-serif text-lg md:text-xl font-bold text-foreground tracking-tight">
            {SITE_INFO.name}
          </span>
          <span className="text-xs text-muted-foreground font-sans">
            {SITE_INFO.title}
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`font-sans text-sm tracking-wide transition-colors duration-200 hover:text-primary ${
                location.pathname === link.path
                  ? "text-primary font-semibold"
                  : "text-muted-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={`tel:${SITE_INFO.phoneClean}`}
            className="gradient-cta text-primary-foreground font-sans text-sm px-5 py-2.5 rounded-full transition-opacity duration-200 hover:opacity-90"
          >
            Chiama ora
          </a>
        </nav>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2"
          aria-label="Menu di navigazione"
        >
          <span className={`block w-6 h-0.5 bg-foreground transition-transform duration-200 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-0.5 bg-foreground transition-opacity duration-200 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-foreground transition-transform duration-200 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-card border-b border-border animate-fade-in">
          <nav className="container mx-auto px-6 py-4 flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className={`font-sans text-base py-2 transition-colors duration-200 ${
                  location.pathname === link.path
                    ? "text-primary font-semibold"
                    : "text-muted-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={`tel:${SITE_INFO.phoneClean}`}
              className="gradient-cta text-primary-foreground font-sans text-center text-sm px-5 py-3 rounded-full"
            >
              Chiama ora
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
