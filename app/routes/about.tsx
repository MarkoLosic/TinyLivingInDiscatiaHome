import { Link } from "react-router";
import type { Route } from "./+types/about";
import { seo } from "~/lib/seo";
import { house } from "~/content/house";
import { Picture } from "~/components/Picture";

export const meta: Route.MetaFunction = () =>
  seo({
    title: "O meni",
    description: "Ko piše ovaj blog, zašto tiny kuća i zašto baš okolina Banja Luke.",
    path: "/o-meni",
    image: "panorama-ljeto",
  });

export default function About() {
  return (
    <>
      <div className="page container">
        <header className="page__header">
          <h1 className="page__title">O meni</h1>
          <p className="lead">
            Živim u kući od {house.areaM2} kvadrata nadomak Banja Luke i pišem o tome kako to izgleda iz dana u dan.
          </p>
        </header>
      </div>

      <Picture name="panorama-ljeto" sizes="100vw" className="wide-photo" />

      <div className="prose">
        <h2>Zašto mala kuća</h2>
        <p>
          Gradski stan je bio veći, a vremena je bilo manje. Odluka nije pala preko noći: prvo su otišle stvari koje se
          nisu koristile, zatim navike koje su ih pratile, i na kraju se pokazalo da ostatak stane u nekoliko soba manje.
        </p>
        <p>
          Tiny living za mene ne znači odricanje. Znači birati: manje kvadrata za čišćenje i grijanje, više šume ispred
          vrata. Manje kredita, više slobodnih jutara.
        </p>

        <h2>Zašto ovdje</h2>
        <p>
          Okolina Banja Luke ima rijetku kombinaciju: rijeku za kupanje, šumu za šetnju i grad dovoljno blizu za sve
          ostalo. Grad je petnaestak kilometara južno, a Vrbas i Manjača na pola sata
          vožnje.
        </p>

        <h2>O čemu pišem</h2>
        <p>
          O kući i o tome kako je organizovana. O godišnjim dobima, jer se u maloj kući osjete jače. O održivosti, bez
          propovijedanja. O mjestima u okolini koja vrijedi vidjeti. I o greškama, jer ih ima i iz njih se najviše uči.
        </p>
        <p>
          Kuća nije za iznajmljivanje; ovo je dnevnik, ne oglas. Ako imate pitanje ili ideju za zapis,{" "}
          <Link to="/kontakt">javite se</Link>.
        </p>
      </div>
    </>
  );
}
