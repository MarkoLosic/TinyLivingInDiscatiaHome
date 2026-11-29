import { Link } from "react-router";
import type { Route } from "./+types/contact";
import { seo } from "~/lib/seo";
import { site } from "~/content/site";
import { ContactForm } from "~/components/ContactForm";
import { Icon } from "~/components/Icon";

const faq = [
  {
    q: "Može li se kuća iznajmiti ili posjetiti?",
    a: "Ne. Ovo je dom, a ne smještaj za izdavanje. Ako se to ikad promijeni, ovdje će prvo pisati.",
  },
  {
    q: "Gdje se tačno nalazi?",
    a: "Nadomak Banja Luke, između šume i rijeke. Tačnu lokaciju ne objavljujem zbog privatnosti.",
  },
  {
    q: "Kako je zimi u tako maloj kući?",
    a: "Toplije nego što se misli: mali prostor se brzo zagrije. Više o tome u zapisu o prvoj zimi.",
    link: { to: "/blog/prva-zima", label: "Prva zima u maloj kući" },
  },
  {
    q: "Mogu li koristiti vaše fotografije ili tekstove?",
    a: "Pitajte prije preuzimanja. Uz navođenje izvora i link, odgovor je obično da.",
  },
  {
    q: "Sarađujete li s brendovima?",
    a: "Samo kad je proizvod nešto što zaista koristim u kući. Svaka saradnja je jasno označena u zapisu.",
  },
  {
    q: "Planiram svoju tiny kuću. Možete li pomoći?",
    a: "Rado podijelim iskustvo. Pišite s konkretnim pitanjima; najčešća postanu zapisi na blogu.",
  },
];

export const meta: Route.MetaFunction = () =>
  seo({
    title: "Kontakt",
    description: "Pitanja o tiny kući, saradnji ili okolini Banja Luke: pišite putem forme ili e-maila.",
    path: "/kontakt",
    image: "kuca-vecer",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  });

export default function Contact() {
  return (
    <div className="page container">
      <header className="page__header">
        <h1 className="page__title">Kontakt</h1>
        <p className="lead">Pitanje, prijedlog za zapis ili samo pozdrav. Odgovaram na svaku poruku.</p>
      </header>

      <div className="contact">
        <ContactForm />
        <aside className="contact__aside">
          <h2 className="contact__aside-title">Direktno</h2>
          <p>
            <a href={`mailto:${site.email}`} className="arrow-link">
              <Icon name="mail" size={18} /> {site.email}
            </a>
          </p>
          <ul className="contact__social">
            {site.social.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="me noopener">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </div>

      <section className="section section--tight faq" aria-labelledby="faq-title">
        <h2 id="faq-title" className="section__title">
          Česta pitanja
        </h2>
        <div className="faq__list">
          {faq.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>
                {f.a}
                {f.link && (
                  <>
                    {" "}
                    <Link to={f.link.to}>{f.link.label}</Link>.
                  </>
                )}
              </p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
