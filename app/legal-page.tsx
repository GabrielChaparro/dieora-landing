type LegalSection = {
  title: string;
  paragraphs?: readonly string[];
  bullets?: readonly string[];
};

type LegalPageProps = {
  title: string;
  intro: string;
  sections: readonly LegalSection[];
};

export function LegalPage({ title, intro, sections }: LegalPageProps) {
  return (
    <main className="legalPage">
      <div className="legalShell">
        <header className="legalHeader">
          <a className="link" href="/">
            Volver a la landing
          </a>
          <h1>{title}</h1>
          <p className="legalIntro">{intro}</p>
        </header>

        <div className="legalCard">
          {sections.map((section) => (
            <section className="legalSection" key={section.title}>
              <h2>{section.title}</h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.bullets ? (
                <ul>
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
