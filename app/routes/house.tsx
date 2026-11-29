import { Link } from "react-router";
import type { Route } from "./+types/house";
import { seo } from "~/lib/seo";
import { house } from "~/content/house";
import { formatMeters } from "~/lib/format";
import { FloorPlan } from "~/components/FloorPlan";
import { Picture } from "~/components/Picture";
import { Dimension } from "~/components/Dimension";

export const meta: Route.MetaFunction = () =>
  seo({
    title: "Kuća",
    description: `Tlocrt, prostorije i materijali tiny kuće od ${house.areaM2} m² nadomak Banja Luke.`,
    path: "/nasa-kuca",
    image: "kuca-naslovna",
  });

export default function House() {
  return (
    <>
      <div className="page container">
        <header className="page__header">
          <Dimension label={`${house.areaM2} m²`} className="opener" />
          <h1 className="page__title">Kuća</h1>
          <p className="lead">
            {formatMeters(house.widthM)} dužine i {formatMeters(house.depthM)} širine, sve u jednom nivou. Ovdje je sve
            što stane u nju, prostorija po prostorija.
          </p>
        </header>
        <FloorPlan />
      </div>

      <section className="band band--sage" aria-labelledby="specs-title">
        <div className="container split">
          <div>
            <h2 id="specs-title" className="section__title">
              Od čega je napravljena
            </h2>
            <p className="lead">
              Materijali su birani po tri pitanja: može li se nabaviti u blizini, može li se popraviti i hoće li
              dobro ostariti.
            </p>
          </div>
          <dl className="specs">
            {house.specs.map((s) => (
              <div key={s.term}>
                <dt>{s.term}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section container split split--media" aria-labelledby="small-title">
        <Picture name="enterijer" sizes="(min-width: 900px) 50vw, 100vw" className="split__media" />
        <div className="prose-block">
          <h2 id="small-title" className="section__title">
            Zašto malo
          </h2>
          <p>
            Mala kuća nije cilj sama po sebi. Ona je način da se manje vremena troši na održavanje stvari, a više na
            ono zbog čega se uopšte odlazi iz grada: šetnje, sporo kuhanje, čitanje uz prozor.
          </p>
          <p>
            Svaki predmet u kući mora zaslužiti svoje mjesto. Ono što se ne koristi bar jednom u sezoni seli se dalje.
            Pokazalo se da toga ima mnogo manje nego što se činilo.
          </p>
          <Link to="/blog?kategorija=kuca" className="arrow-link arrow-link--strong">
            Zapisi o kući
          </Link>
        </div>
      </section>

      <section className="section section--tight container split split--media split--reverse" aria-labelledby="eco-title">
        <Picture name="terasa" sizes="(min-width: 900px) 50vw, 100vw" className="split__media" />
        <div className="prose-block">
          <h2 id="eco-title" className="section__title">
            Mali otisak
          </h2>
          <p>
            Manja kuća znači manje materijala, manje energije za grijanje i manje otpada. Ostatak dolazi iz navika:
            kišnica za baštu, kompost iza kuće i struja koja se troši samo kad zaista treba.
          </p>
          <p>Ništa od toga nije savršeno, i o tome pišem otvoreno: šta radi, šta ne radi i šta bi se danas uradilo drugačije.</p>
          <Link to="/blog?kategorija=odrzivost" className="arrow-link arrow-link--strong">
            Zapisi o održivosti
          </Link>
        </div>
      </section>

      <div className="container house-end">
        <Dimension label={`${house.areaM2} m², i dovoljno`} />
      </div>
    </>
  );
}
