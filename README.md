# Discatia: blog o životu u tiny kući

React + TypeScript (React Router v7, Vite). Sve stranice se pri buildu prerenderuju u statički HTML, pa se sajt može hostovati bilo gdje (Netlify, Cloudflare Pages, GitHub Pages, običan hosting).

## Komande

```bash
npm install
npm run dev        # razvoj na http://localhost:5173
npm run build      # produkcijski build u build/client (+ sitemap, RSS, robots, 404)
npm run preview    # pregled builda na http://localhost:4173
npm run typecheck
```

Prvi build traje oko dvije minute jer se svaka fotografija pretvara u AVIF/WebP u pet veličina.

## Novi zapis

Dodaj fajl u `content/posts/`, npr. `content/posts/moj-zapis.md` (ime fajla je adresa: `/blog/moj-zapis`):

```markdown
---
title: Naslov zapisa
date: 2026-11-01
category: tiny-zivot        # tiny-zivot | kuca | okolina | godisnja-doba | odrzivost
cover: kuca-mreza           # ime fotografije iz app/assets/photos (bez .jpg)
excerpt: Jedna ili dvije rečenice za listu i za Google.
---

Tekst zapisa u Markdownu.

![Opis fotografije](photo:jutro-magla "Potpis ispod fotografije")
![Opis fotografije](photo:vodopad "wide:Ova fotografija je šira od teksta")
```

Zapis se automatski pojavljuje na početnoj, u listi zapisa, u sitemapi i RSS-u.

## Fotografije

- Fotografije se nalaze u `app/assets/photos/*.jpg` (originali, što veći to bolje, idealno 2400 px širine).
- Alt tekst, kategorija za galeriju: `app/content/photos.ts`. Svaka nova fotografija mora imati unos tamo.
- Build pravi responzivne AVIF i WebP verzije sam; ne treba ih ručno pripremati.

## Prije objave: zamijeni primjere

Sadržaj je napravljen da sajt izgleda gotovo, ali ovo **nisu stvarni podaci**:

| Šta | Gdje |
|---|---|
| Pet primjera zapisa | `content/posts/*.md` |
| Dimenzije, prostorije i materijali kuće (tlocrt se crta iz ovoga) | `app/content/house.ts` |
| Ime bloga, domen, e-mail, društvene mreže | `app/content/site.ts` |
| Česta pitanja | `app/routes/contact.tsx` |
| Tekst "O meni" | `app/routes/about.tsx` |

Udaljenosti i opisi mjesta u okolini (`app/content/places.ts`) su okvirni; provjeri ih.

## Podešavanja (opciono)

Kopiraj `.env.example` u `.env`:

- `VITE_GA_ID`: Google Analytics 4. Učitava se tek kad posjetilac prihvati kolačiće. Prate se: pregledi stranica, `post_read` (dočitan zapis), `gallery_open`, `contact_submit`.
- `VITE_FORM_ENDPOINT`: npr. Formspree adresa za kontakt formu. Bez nje forma otvara e-mail program posjetioca s popunjenom porukom. Forma ima zaštitu od spama (skriveno polje i minimalno vrijeme popunjavanja).

Nakon objave dodaj sajt u Google Search Console i prijavi `https://tvoj-domen/sitemap.xml`.

## SEO

Svaka stranica ima naslov, opis, canonical, Open Graph i Twitter kartice. Zapisi imaju `BlogPosting`, početna `Blog`, a kontakt `FAQPage` strukturirane podatke (Schema.org).
