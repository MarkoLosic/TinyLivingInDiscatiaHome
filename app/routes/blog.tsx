import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router";
import type { Route } from "./+types/blog";
import { getPostList } from "~/lib/posts";
import { seo } from "~/lib/seo";
import { categories, type CategoryId } from "~/content/site";
import { PostLedger } from "~/components/PostList";
import { Dimension } from "~/components/Dimension";
import { plural } from "~/lib/format";

export async function loader() {
  return { posts: getPostList() };
}

export const meta: Route.MetaFunction = () =>
  seo({
    title: "Zapisi",
    description: "Svi zapisi o životu u tiny kući nadomak Banja Luke: kuća, godišnja doba, održivost i okolina.",
    path: "/blog",
  });

export default function Blog({ loaderData }: Route.ComponentProps) {
  const [params] = useSearchParams();
  // The page is prerendered without a filter; apply ?kategorija= only after hydration.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const requested = params.get("kategorija");
  const active = mounted && requested && requested in categories ? (requested as CategoryId) : null;
  const posts = active ? loaderData.posts.filter((p) => p.category === active) : loaderData.posts;
  const used = new Set(loaderData.posts.map((p) => p.category));

  return (
    <div className="page container">
      <header className="page__header">
        <Dimension label={plural(loaderData.posts.length, "zapis", "zapisa", "zapisa")} className="opener" />
        <h1 className="page__title">Zapisi</h1>
        <p className="lead">
          Šta znači živjeti u malom, zapisano onako kako se dešava: sa svim promjenama vremena, prostora i planova.
        </p>
      </header>

      <nav className="filters" aria-label="Kategorije">
        <ul>
          <li>
            <Link to="/blog" aria-current={active === null ? "page" : undefined} preventScrollReset>
              Sve
            </Link>
          </li>
          {(Object.keys(categories) as CategoryId[])
            .filter((id) => used.has(id))
            .map((id) => (
              <li key={id}>
                <Link to={`/blog?kategorija=${id}`} aria-current={active === id ? "page" : undefined} preventScrollReset>
                  {categories[id]}
                </Link>
              </li>
            ))}
        </ul>
      </nav>

      {posts.length > 0 ? (
        <PostLedger posts={posts} headingLevel={2} />
      ) : (
        <p className="empty">
          U ovoj kategoriji još nema zapisa. <Link to="/blog">Pogledajte sve zapise</Link>.
        </p>
      )}
    </div>
  );
}
