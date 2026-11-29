import { Link } from "react-router";
import type { PostMeta } from "~/lib/posts";
import { formatDate, readingTime } from "~/lib/format";
import { Icon } from "./Icon";
import { Picture } from "./Picture";

// The notebook ledger: date in the margin, title and excerpt in the column, a small photo at the edge.
export function PostLedger({ posts, headingLevel = 3 }: { posts: PostMeta[]; headingLevel?: 2 | 3 }) {
  const Heading = `h${headingLevel}` as const;
  return (
    <ol className="ledger">
      {posts.map((post) => (
        <li key={post.slug} className="ledger__row">
          <time className="ledger__date" dateTime={post.date}>
            {formatDate(post.date)}
          </time>
          <div className="ledger__text">
            <Heading className="ledger__title">
              <Link to={`/blog/${post.slug}`} prefetch="intent">
                {post.title}
              </Link>
            </Heading>
            <p className="ledger__excerpt">{post.excerpt}</p>
            <p className="meta">
              <span>{post.categoryLabel}</span>
              <span>{readingTime(post.readingMinutes)}</span>
            </p>
          </div>
          <Picture name={post.cover} alt="" sizes="(min-width: 900px) 200px, 30vw" className="ledger__thumb" />
        </li>
      ))}
    </ol>
  );
}

export function PostFeature({ post }: { post: PostMeta }) {
  return (
    <article className="feature">
      <Link to={`/blog/${post.slug}`} className="feature__media" tabIndex={-1} aria-hidden="true">
        <Picture name={post.cover} alt="" sizes="(min-width: 1100px) 640px, (min-width: 800px) 55vw, 100vw" />
      </Link>
      <div className="feature__text">
        <h3 className="feature__title">
          <Link to={`/blog/${post.slug}`} prefetch="intent">
            {post.title}
          </Link>
        </h3>
        <p className="feature__excerpt">{post.excerpt}</p>
        <p className="meta feature__meta">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span>{post.categoryLabel}</span>
          <span>{readingTime(post.readingMinutes)}</span>
        </p>
        <Link to={`/blog/${post.slug}`} className="arrow-link" aria-hidden="true" tabIndex={-1}>
          Čitaj dalje <Icon name="arrowRight" size={18} />
        </Link>
      </div>
    </article>
  );
}
