import { useState } from "react";
import type { Route } from "./+types/surroundings";
import { seo } from "~/lib/seo";
import { places } from "~/content/places";
import { Picture } from "~/components/Picture";
import { Icon } from "~/components/Icon";
import { Dimension } from "~/components/Dimension";
import { plural } from "~/lib/format";

export const meta: Route.MetaFunction = () =>
  seo({
    title: "Okolina",
    description:
      "Šta raditi u okolini Banja Luke: slapovi Krupe, Manjača i grad.",
    path: "/okolina",
    image: "panorama-ljeto",
  });

const seasons = [
  {
    name: "Ljeto",
    text: "Kupanje u Vrbasu i ispod slapova Krupe, roštilj i večere na terasi, spavanje uz otvoren prozor.",
  },
  {
    name: "Jesen",
    text: "Magla nad rijekom, gljive, jabuke ispod drveta i najljepše boje na Manjači.",
  },
  {
    name: "Zima",
    text: "Tišina, snijeg na krovu, toplo unutra od jutra i duge večeri s knjigom.",
  },
  {
    name: "Proljeće",
    text: "Visoka voda na Vrbasu, sadnja bašte i doručak ponovo napolju.",
  },
];

function MapEmbed() {
  const [load, setLoad] = useState(false);
  return (
    <div className="map">
      {load ? (
        <iframe
          title="Mapa okoline Banja Luke"
          src="https://www.google.com/maps?q=Banja+Luka&z=10&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="map__placeholder">
          <Icon name="pin" size={32} />
          <p>Mapa se učitava sa Google servera tek kad je zatražite.</p>
          <button type="button" className="button" onClick={() => setLoad(true)}>
            Prikaži mapu
          </button>
        </div>
      )}
    </div>
  );
}

export default function Surroundings() {
  return (
    <>
      <div className="page container">
        <header className="page__header">
          <Dimension
            label={`${plural(places.length, "mjesto", "mjesta", "mjesta")}, ${Math.min(...places.map((p) => p.km))}–${Math.max(...places.map((p) => p.km))} km od kuće`}
            className="opener"
          />
          <h1 className="page__title">Okolina</h1>
          <p className="lead">
            Kuća je oko 15 km sjeverno od Banja Luke. Ovo su mjesta do kojih se stigne za jedno jutro; udaljenosti su
            putem, od kućnih vrata.
          </p>
        </header>

        <div className="places">
          {places.map((place) => (
            <section key={place.id} className={`place${place.photo ? "" : " place--text"}`} aria-labelledby={`p-${place.id}`}>
              {place.photo && (
                <Picture name={place.photo} sizes="(min-width: 900px) 50vw, 100vw" className="place__media" />
              )}
              <div className="place__text">
                <h2 id={`p-${place.id}`} className="place__title">
                  {place.name}
                </h2>
                <p className="place__summary">{place.summary}</p>
                <p className="meta place__meta">
                  <span>{`Oko ${place.km} km od kuće`}</span>
                  <span>{place.season}</span>
                </p>
                {place.body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
                <a
                  className="arrow-link"
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.mapsQuery)}`}
                  target="_blank"
                  rel="noopener"
                >
                  <Icon name="pin" size={18} /> Otvori u mapama
                </a>
              </div>
            </section>
          ))}
        </div>
      </div>

      <section className="band band--sage" aria-labelledby="seasons-title">
        <div className="container">
          <h2 id="seasons-title" className="section__title">
            Kroz godinu
          </h2>
          <dl className="seasons">
            {seasons.map((s) => (
              <div key={s.name}>
                <dt>{s.name}</dt>
                <dd>{s.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section container" aria-labelledby="map-title">
        <h2 id="map-title" className="section__title">
          Na mapi
        </h2>
        <MapEmbed />
      </section>
    </>
  );
}
