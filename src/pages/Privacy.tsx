import { SITE_INFO } from "@/config/siteData";

const Privacy = () => (
  <main className="pt-20 md:pt-24">
    <section className="py-16 md:py-24 surface-cool">
      <div className="container mx-auto px-6 text-center max-w-3xl">
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
          Privacy Policy
        </h1>
      </div>
    </section>

    <section className="py-16 md:py-24">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="prose font-sans text-muted-foreground space-y-6">
          <h2 className="font-serif text-2xl font-bold text-foreground">Titolare del trattamento</h2>
          <p>
            {SITE_INFO.name} — {SITE_INFO.title}<br />
            {SITE_INFO.address}, {SITE_INFO.cap} {SITE_INFO.city} ({SITE_INFO.province})<br />
            Email: <a href={`mailto:${SITE_INFO.email}`} className="text-primary">{SITE_INFO.email}</a><br />
            Tel: <a href={`tel:${SITE_INFO.phoneClean}`} className="text-primary">{SITE_INFO.phone}</a><br />
            P.IVA: {SITE_INFO.piva}
          </p>

          <h2 className="font-serif text-2xl font-bold text-foreground">Tipologia di dati raccolti</h2>
          <p>
            Il presente sito web non raccoglie dati personali degli utenti in modo automatico.
            Non sono presenti form di contatto, sistemi di tracciamento, analytics o cookie di profilazione.
          </p>

          <h2 className="font-serif text-2xl font-bold text-foreground">Navigazione sul sito</h2>
          <p>
            La navigazione sul sito è anonima. Non vengono installati cookie di profilazione né
            strumenti di tracciamento. I soli dati tecnici eventualmente trattati dal server di
            hosting sono quelli strettamente necessari al funzionamento del sito (log di accesso),
            nel rispetto della normativa vigente.
          </p>

          <h2 className="font-serif text-2xl font-bold text-foreground">Diritti dell'interessato</h2>
          <p>
            Ai sensi degli artt. 15-22 del Regolamento UE 2016/679 (GDPR), l'interessato ha diritto
            di accesso, rettifica, cancellazione, limitazione del trattamento, portabilità dei dati
            e opposizione. Per esercitare tali diritti è possibile contattare il titolare del trattamento
            ai recapiti sopra indicati.
          </p>

          <h2 className="font-serif text-2xl font-bold text-foreground">Modifiche alla presente policy</h2>
          <p>
            Il titolare si riserva il diritto di modificare la presente informativa in qualsiasi momento.
            Si consiglia di consultare periodicamente questa pagina.
          </p>
        </div>
      </div>
    </section>
  </main>
);

export default Privacy;
