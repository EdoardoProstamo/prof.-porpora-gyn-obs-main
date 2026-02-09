import { SITE_INFO } from "@/config/siteData";

const Cookie = () => (
  <main className="pt-20 md:pt-24">
    <section className="py-16 md:py-24 surface-cool">
      <div className="container mx-auto px-6 text-center max-w-3xl">
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
          Cookie Policy
        </h1>
      </div>
    </section>

    <section className="py-16 md:py-24">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="prose font-sans text-muted-foreground space-y-6">
          <h2 className="font-serif text-2xl font-bold text-foreground">Cosa sono i cookie</h2>
          <p>
            I cookie sono piccoli file di testo che i siti web visitati inviano al browser dell'utente,
            dove vengono memorizzati per essere ritrasmessi agli stessi siti alla visita successiva.
          </p>

          <h2 className="font-serif text-2xl font-bold text-foreground">Cookie utilizzati da questo sito</h2>
          <p>
            Il presente sito web <strong>non utilizza cookie di profilazione</strong>, cookie di terze parti,
            né strumenti di tracciamento o analytics.
          </p>
          <p>
            Potrebbero essere presenti esclusivamente cookie tecnici strettamente necessari al corretto
            funzionamento del sito, che non richiedono il consenso dell'utente ai sensi dell'art. 122
            del Codice Privacy e del Provvedimento del Garante dell'8 maggio 2014.
          </p>

          <h2 className="font-serif text-2xl font-bold text-foreground">Gestione dei cookie</h2>
          <p>
            L'utente può gestire le preferenze relative ai cookie direttamente nel proprio browser.
            Si segnala che la disabilitazione dei cookie tecnici potrebbe compromettere il corretto
            funzionamento del sito.
          </p>

          <h2 className="font-serif text-2xl font-bold text-foreground">Contatti</h2>
          <p>
            Per ulteriori informazioni è possibile contattare il titolare del trattamento:<br />
            {SITE_INFO.name}<br />
            Email: <a href={`mailto:${SITE_INFO.email}`} className="text-primary">{SITE_INFO.email}</a>
          </p>
        </div>
      </div>
    </section>
  </main>
);

export default Cookie;
