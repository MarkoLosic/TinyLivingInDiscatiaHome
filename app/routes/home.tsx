import { Link } from "react-router";
import type { Route } from "./+types/home";
import { getPostList } from "~/lib/posts";
import { seo, absoluteUrl } from "~/lib/seo";
import { site } from "~/content/site";
import { house } from "~/content/house";
import { places } from "~/content/places";
import { galleryPhotos, type PhotoName } from "~/content/photos";
import { formatMeters, plural, readingTime } from "~/lib/format";
import { Picture } from "~/components/Picture";
import { Dimension } from "~/components/Dimension";
import { PostFeature, PostLedger } from "~/components/PostList";
import { FloorPlan } from "~/components/FloorPlan";
import { Icon } from "~/components/Icon";
import { useReveal } from "~/lib/useReveal";

export async function loader() {
  return { posts: getPostList().slice(0, 5) };
}

export const meta: Route.MetaFunction = () =>
  seo({
    path: "/",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Blog",
        name: site.name,
        description: site.description,
        url: absoluteUrl("/"),
        inLanguage: "sr-Latn",
        author: { "@type": "Person", name: site.author },
      },
    ],
  });

const galleryTeaser: PhotoName[] = ["kuca-vecer", "enterijer", "jutro-magla", "terasa", "noc-zvijezde"];
const photoCount = galleryPhotos.length;
const minKm = Math.min(...places.map((p) => p.km));
const maxKm = Math.max(...places.map((p) => p.km));

export default function Home({ loaderData }: Route.ComponentProps) {
  const [latest, ...rest] = loaderData.posts;
  const distances = useReveal<HTMLOListElement>();

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <Picture
          name="kuca-naslovna"
          priority
          sizes="100vw"
          className="hero__image"
          alt="Tamnosiva tiny kuća od 15 m² s drvenim letvama, među jesenjim drvećem u zalazak sunca"
        />
        <div className="hero__slab">
          <h1 id="hero-title" className="hero__title">
            Život na {house.areaM2} kvadrata
          </h1>
          <p className="hero__lead">
            Bilježnica iz male kuće nadomak Banja Luke: godišnja doba, navike, sama kuća i priroda oko nje.
          </p>
          {latest && (
            <Link to={`/blog/${latest.slug}`} className="arrow-link arrow-link--strong">
              Najnoviji zapis <Icon name="arrowRight" size={18} />
            </Link>
          )}
        </div>
        <Dimension label={`${formatMeters(house.widthM)}, širina kuće`} className="hero__dim" />
      </section>

      {latest && (
        <section className="section container" aria-labelledby="latest-title">
          <Dimension label={readingTime(latest.readingMinutes)} className="opener" />
          <h2 id="latest-title" className="section__title">
            Najnoviji zapis
          </h2>
          <PostFeature post={latest} />
        </section>
      )}

      {rest.length > 0 && (
        <section className="section section--tight container" aria-labelledby="notebook-title">
          <Dimension label={plural(rest.length, "zapis", "zapisa", "zapisa")} className="opener" />
          <div className="section__head">
            <h2 id="notebook-title" className="section__title">
              Iz bilježnice
            </h2>
            <Link to="/blog" className="arrow-link">
              Svi zapisi <Icon name="arrowRight" size={18} />
            </Link>
          </div>
          <PostLedger posts={rest} />
        </section>
      )}

      <section className="band band--sage" aria-labelledby="house-title">
        <div className="container house-teaser">
          <div className="house-teaser__text">
            <Dimension label={`${formatMeters(house.widthM)} × ${formatMeters(house.depthM)}`} className="opener opener--on-sage" />
            <h2 id="house-title" className="section__title">
              Kuća, izmjerena
            </h2>
            <p className="lead">
              {house.areaM2} m²: jedna soba s kuhinjom, kupatilo i terasa ispod velikog prozora. Svaki metar ima posao, a
              većina ima dva.
            </p>
            <dl className="specs specs--compact">
              {house.specs.slice(0, 4).map((s) => (
                <div key={s.term}>
                  <dt>{s.term}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
            <Link to="/nasa-kuca" className="arrow-link arrow-link--strong">
              Tlocrt i sve prostorije <Icon name="arrowRight" size={18} />
            </Link>
          </div>
          <Link to="/nasa-kuca" className="house-teaser__plan" aria-label="Pogledaj tlocrt kuće">
            <FloorPlan compact />
          </Link>
        </div>
      </section>

      <section className="section container surroundings-teaser" aria-labelledby="around-title">
        <div className="surroundings-teaser__media">
          <Picture name="panorama-ljeto" sizes="(min-width: 900px) 45vw, 100vw" />
        </div>
        <div>
          <Dimension label={`${minKm}–${maxKm} km`} className="opener" />
          <h2 id="around-title" className="section__title">
            Okolina, po kilometrima
          </h2>
          <p className="lead">Banja Luka je 15 km južno. Vrbas, Krupa i Manjača su na pola sata do sat vožnje.</p>
          <ol ref={distances} className="distances" aria-label="Udaljenosti od kuće">
            {[...places]
              .sort((a, b) => a.km - b.km)
              .map((p) => (
                <li key={p.id} style={{ "--km": p.km / maxKm } as React.CSSProperties}>
                  <span className="distances__name">{p.name}</span>
                  <span className="distances__bar" aria-hidden="true" />
                  <span className="distances__km">{`~${p.km} km`}</span>
                </li>
              ))}
          </ol>
          <Link to="/okolina" className="arrow-link arrow-link--strong">
            Šta raditi u okolini <Icon name="arrowRight" size={18} />
          </Link>
        </div>
      </section>

      <section className="section section--tight container" aria-labelledby="gallery-title">
        <Dimension label={plural(photoCount, "fotografija", "fotografije", "fotografija")} className="opener" />
        <div className="section__head">
          <h2 id="gallery-title" className="section__title">
            Fotografije
          </h2>
          <Link to="/galerija" className="arrow-link">
            Cijela galerija <Icon name="arrowRight" size={18} />
          </Link>
        </div>
        <div className="mosaic">
          {galleryTeaser.map((name, i) => (
            <Link key={name} to="/galerija" className={`mosaic__item mosaic__item--${i + 1}`} tabIndex={-1} aria-hidden="true">
              <Picture name={name} sizes={i === 0 ? "(min-width: 900px) 50vw, 100vw" : "(min-width: 900px) 25vw, 50vw"} alt="" />
            </Link>
          ))}
        </div>
      </section>

      <section className="section container closing" aria-labelledby="closing-title">
        <h2 id="closing-title" className="closing__title">
          Pitanje o kući, životu u malom ili o okolini?
        </h2>
        <p className="lead">Pišite. Najbolji zapisi su počeli kao nečije pitanje.</p>
        <Link to="/kontakt" className="button">
          Pošalji poruku
        </Link>
      </section>
    </>
  );
}
