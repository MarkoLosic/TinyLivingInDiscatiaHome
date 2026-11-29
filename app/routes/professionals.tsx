import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router";
import type { Route } from "./+types/professionals";
import { seo } from "~/lib/seo";
import { professionals, trades, type TradeId } from "~/content/professionals";
import { Icon } from "~/components/Icon";
import { Dimension } from "~/components/Dimension";
import { plural } from "~/lib/format";

export const meta: Route.MetaFunction = () => [
  ...seo({
    title: "Stručnjaci",
    description:
      "Projektanti, majstori i firme u okolini Banja Luke koji rade male kuće: gradnja, stolarija, solar, voda, grijanje i prevoz.",
    path: "/strucnjaci",
  }),
  // Ukloni noindex kad se primjeri u app/content/professionals.ts zamijene stvarnim kontaktima.
  { name: "robots", content: "noindex" },
];

export default function Professionals() {
  const [params] = useSearchParams();
  // The page is prerendered without a filter; apply ?oblast= only after hydration.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const requested = params.get("oblast");
  const active = mounted && requested && requested in trades ? (requested as TradeId) : null;
  const list = active ? professionals.filter((p) => p.trade === active) : professionals;
  const used = new Set(professionals.map((p) => p.trade));

  return (
    <div className="page container">
      <header className="page__header">
        <Dimension
          label={plural(professionals.length, "stručnjak", "stručnjaka", "stručnjaka")}
          className="opener"
        />
        <h1 className="page__title">Stručnjaci</h1>
        <p className="lead">
          Ljudi koji znaju raditi u malom: od projekta i drvene konstrukcije do solara, vode i peći. Pitajte ih direktno;
          preporuka ne znači garanciju.
        </p>
      </header>

      <nav className="filters" aria-label="Oblasti">
        <ul>
          <li>
            <Link to="/strucnjaci" aria-current={active === null ? "page" : undefined} preventScrollReset>
              Sve
            </Link>
          </li>
          {(Object.keys(trades) as TradeId[])
            .filter((id) => used.has(id))
            .map((id) => (
              <li key={id}>
                <Link to={`/strucnjaci?oblast=${id}`} aria-current={active === id ? "page" : undefined} preventScrollReset>
                  {trades[id]}
                </Link>
              </li>
            ))}
        </ul>
      </nav>

      {list.length > 0 ? (
        <ul className="pros">
          {list.map((pro) => (
            <li key={pro.id} className="pro">
              <p className="pro__trade">{trades[pro.trade]}</p>
              <h2 className="pro__name">{pro.name}</h2>
              <p className="pro__summary">{pro.summary}</p>
              <ul className="pro__services">
                {pro.services.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <div className="pro__foot">
                <p className="pro__area">
                  <Icon name="pin" size={16} /> {pro.area}
                </p>
                <p className="pro__contact">
                  {pro.phone && <a href={`tel:${pro.phone.replace(/\s/g, "")}`}>{pro.phone}</a>}
                  {pro.email && <a href={`mailto:${pro.email}`}>{pro.email}</a>}
                  {pro.website && (
                    <a href={pro.website} target="_blank" rel="noopener">
                      {pro.website.replace(/^https?:\/\//, "")}
                    </a>
                  )}
                </p>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="empty">
          U ovoj oblasti još nema nikoga. <Link to="/strucnjaci">Pogledajte sve stručnjake</Link>.
        </p>
      )}

      <aside className="pros__suggest">
        <h2 className="section__title">Znate dobrog majstora?</h2>
        <p>Ako ste radili s nekim ko zna male kuće, javite se. Dodajem samo one koje neko lično preporuči.</p>
        <Link to="/kontakt" className="arrow-link">
          Preporučite stručnjaka <Icon name="arrowRight" size={18} />
        </Link>
      </aside>
    </div>
  );
}
