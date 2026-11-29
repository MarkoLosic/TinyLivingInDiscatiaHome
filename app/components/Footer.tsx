import { Link } from "react-router";
import { site } from "~/content/site";
import { HouseMark, Icon } from "./Icon";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__lead">
          <Link to="/" className="wordmark wordmark--large">
            <HouseMark size={40} />
            <span>{site.name}</span>
          </Link>
          <p>{site.description}</p>
        </div>
        <nav aria-label="Podnožje">
          <ul className="footer__links">
            {site.nav.map((item) => (
              <li key={item.to}>
                <Link to={item.to}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="footer__contact">
          <a href={`mailto:${site.email}`} className="footer__mail">
            <Icon name="mail" />
            {site.email}
          </a>
          <ul className="footer__social">
            {site.social.map((s) => (
              <li key={s.label}>
                <a href={s.href} rel="me noopener" target="_blank">
                  {s.label}
                </a>
              </li>
            ))}
            <li>
              <a href="/rss.xml">
                <Icon name="rss" size={16} /> RSS
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p className="footer__fine">
        © {year} {site.name}
      </p>
    </footer>
  );
}
