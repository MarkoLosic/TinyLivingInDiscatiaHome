import { useEffect, useRef } from "react";
import { Link, data } from "react-router";
import type { Route } from "./+types/post";
import { getPost } from "~/lib/posts";
import { seo, absoluteUrl, resolveOgImageUrl } from "~/lib/seo";
import { site } from "~/content/site";
import { formatDate, readingTime } from "~/lib/format";
import { track } from "~/lib/analytics";
import { Picture } from "~/components/Picture";
import { Dimension } from "~/components/Dimension";
import { Icon } from "~/components/Icon";

export async function loader({ params }: Route.LoaderArgs) {
  const result = getPost(params.slug);
  if (!result) throw data(null, { status: 404 });
  return result;
}

export const meta: Route.MetaFunction = ({ data }) => {
  if (!data) return [{ title: `Zapis nije pronađen · ${site.name}` }];
  const { post } = data;
  const postUrl = absoluteUrl(`/blog/${post.slug}`);
  const modifiedDate = post.updated ?? post.date;
  return seo({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.cover,
    imageAlt: post.coverAlt,
    type: "article",
    publishedTime: post.date,
    modifiedTime: modifiedDate,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        description: post.excerpt,
        datePublished: post.date,
        dateModified: modifiedDate,
        inLanguage: "sr-Latn",
        image: resolveOgImageUrl(post.cover),
        url: postUrl,
        mainEntityOfPage: { "@type": "WebPage", "@id": postUrl },
        author: { "@type": "Person", name: site.author },
        publisher: { "@type": "Organization", name: site.name },
        articleSection: post.categoryLabel,
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Početna", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Zapisi", item: absoluteUrl("/blog") },
          { "@type": "ListItem", position: 3, name: post.title, item: postUrl },
        ],
      },
    ],
  });
};

function useReadTracking(slug: string) {
  const endRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = endRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        track("post_read", { slug });
        observer.disconnect();
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [slug]);
  return endRef;
}

export default function PostPage({ loaderData }: Route.ComponentProps) {
  const { post, newer, older, related } = loaderData;
  const endRef = useReadTracking(post.slug);

  return (
    <article className="post">
      <header className="post__header container">
        <h1 className="post__title">{post.title}</h1>
        <p className="post__lead">{post.excerpt}</p>
        <p className="meta post__meta">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <Link to={`/blog?kategorija=${post.category}`}>{post.categoryLabel}</Link>
          <span>{readingTime(post.readingMinutes)}</span>
        </p>
      </header>
      <Picture name={post.cover} alt={post.coverAlt} priority sizes="(min-width: 1400px) 1320px, 100vw" className="post__cover" />

      <div className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />

      <div ref={endRef} className="post__end container">
        <Dimension label={`kraj zapisa, ${readingTime(post.readingMinutes)}`} />
      </div>

      <nav className="post-nav container" aria-label="Susjedni zapisi">
        {older ? (
          <Link to={`/blog/${older.slug}`} className="post-nav__link" rel="prev">
            <span className="post-nav__dir">
              <Icon name="arrowLeft" size={16} /> Stariji zapis
            </span>
            <span className="post-nav__title">{older.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {newer && (
          <Link to={`/blog/${newer.slug}`} className="post-nav__link post-nav__link--next" rel="next">
            <span className="post-nav__dir">
              Noviji zapis <Icon name="arrowRight" size={16} />
            </span>
            <span className="post-nav__title">{newer.title}</span>
          </Link>
        )}
      </nav>

      {related.length > 0 && (
        <aside className="section section--tight container" aria-labelledby="related-title">
          <h2 id="related-title" className="section__title">
            Za čitanje dalje
          </h2>
          <ul className="related">
            {related.map((p) => (
              <li key={p.slug}>
                <Link to={`/blog/${p.slug}`} className="related__link">
                  <Picture name={p.cover} alt="" sizes="(min-width: 800px) 40vw, 100vw" />
                  <span className="related__title">{p.title}</span>
                  <span className="meta">
                    <span>{p.categoryLabel}</span>
                    <span>{readingTime(p.readingMinutes)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      )}
    </article>
  );
}
