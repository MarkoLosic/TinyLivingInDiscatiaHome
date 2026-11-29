import { Link } from "react-router";
import type { Route } from "./+types/not-found";
import { site } from "~/content/site";

export const meta: Route.MetaFunction = () => [
  { title: `Stranica nije pronađena · ${site.name}` },
  { name: "robots", content: "noindex" },
];

export default function NotFound() {
  return (
    <div className="page page--narrow container">
      <h1 className="page__title">Ova stranica ne postoji</h1>
      <p className="lead">Možda je zapis preimenovan ili je adresa pogrešno ukucana.</p>
      <p>
        <Link className="button" to="/blog">
          Pogledaj sve zapise
        </Link>
      </p>
    </div>
  );
}
