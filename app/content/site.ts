export const site = {
  name: "Discatia",
  tagline: "Život na 15 kvadrata",
  description:
    "Blog o životu u tiny kući nadomak Banja Luke: godišnja doba, navike, kuća i priroda oko nje.",
  // While true, every page shows a "sample content" notice and is marked noindex.
  // Set to false once your own photos, posts and house details are in place.
  placeholderContent: false,
  // Production URL without a trailing slash. Used for canonical links, Open Graph, sitemap and RSS.
  url: "https://tiny-living-in-discatia-home.vercel.app",
  author: "Discatia",
  email: "zdravo@discatia.ba",
  // Dodaj prave linkove kad profili budu spremni, npr.:
  // { label: "Instagram", href: "https://instagram.com/tvoj_profil" },
  social: [] as { label: string; href: string }[],
  nav: [
    { to: "/blog", label: "Zapisi" },
    { to: "/nasa-kuca", label: "Kuća" },
    { to: "/okolina", label: "Okolina" },
    // Otkomentariši kad u app/content/professionals.ts uneseš stvarne majstore:
    // { to: "/strucnjaci", label: "Stručnjaci" },
    { to: "/galerija", label: "Galerija" },
    { to: "/o-meni", label: "O meni" },
    { to: "/kontakt", label: "Kontakt" },
  ],
};

export const categories = {
  "tiny-zivot": "Tiny život",
  kuca: "Kuća",
  okolina: "Okolina",
  "godisnja-doba": "Godišnja doba",
  odrzivost: "Održivost",
} as const;

export type CategoryId = keyof typeof categories;
