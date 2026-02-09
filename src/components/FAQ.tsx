import { useState } from "react";
import { FAQ_ITEMS } from "@/config/siteData";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const FAQItem = ({ question, answer }: { question: string; answer: string }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-border">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left"
        aria-expanded={open}
      >
        <span className="font-sans text-base font-medium text-foreground pr-4">{question}</span>
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          className={`stroke-muted-foreground shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        >
          <path d="M5 8l5 5 5-5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <div
        className="overflow-hidden transition-all duration-260"
        style={{ maxHeight: open ? "300px" : "0", opacity: open ? 1 : 0 }}
      >
        <p className="font-sans text-sm text-muted-foreground leading-relaxed pb-5">
          {answer}
        </p>
      </div>
    </div>
  );
};

const FAQ = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-24 md:py-32 surface-warm">
      <div
        ref={ref}
        className="container mx-auto px-6 max-w-3xl"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "translateY(0)" : "translateY(20px)",
          transition: "all 260ms ease-out",
        }}
      >
        <div className="text-center mb-12">
          <p className="font-sans text-sm uppercase tracking-[0.2em] text-primary mb-3">
            Informazioni utili
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
            Domande frequenti
          </h2>
        </div>

        <div>
          {FAQ_ITEMS.map((item, i) => (
            <FAQItem key={i} question={item.question} answer={item.answer} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
