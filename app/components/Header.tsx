import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { site } from "~/content/site";
import { HouseMark, Icon } from "./Icon";

export function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="masthead">
      <a className="skip-link" href="#sadrzaj">
        Preskoči na sadržaj
      </a>
      <div className="masthead__inner">
        <Link to="/" className="wordmark" aria-label={`${site.name}, početna`}>
          <HouseMark />
          <span>{site.name}</span>
        </Link>
        <button
          type="button"
          className="masthead__toggle"
          aria-expanded={open}
          aria-controls="glavna-navigacija"
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? "close" : "menu"} size={24} />
          <span>{open ? "Zatvori" : "Meni"}</span>
        </button>
        <nav id="glavna-navigacija" className="masthead__nav" data-open={open} aria-label="Glavna navigacija">
          <ul>
            {site.nav.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} prefetch="intent">
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
