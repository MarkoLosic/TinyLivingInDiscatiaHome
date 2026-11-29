// Alt text and gallery category for every photo in app/assets/photos.
// When you add a photo, add it here too. `stock: true` keeps a photo out of the gallery.
export type GalleryCategory = "eksterijer" | "enterijer" | "detalji" | "priroda";

export const galleryCategories: Record<GalleryCategory, string> = {
  eksterijer: "Kuća",
  enterijer: "Unutra",
  priroda: "Pogled i priroda",
  detalji: "Sitnice",
};

type PhotoMeta = { alt: string; category: GalleryCategory; stock?: boolean };

export const photoInfo = {
  "kuca-naslovna": { alt: "Tamnosiva tiny kuća od 15 m² s drvenim letvama, među jesenjim drvećem", category: "eksterijer" },
  "kuca-vecer": { alt: "Kuća u sumrak: tamnosivi paneli, drvene letve, upaljena spoljna svjetla i klima uređaj", category: "eksterijer" },
  "terasa": { alt: "Dvije stolice i stočić na drvenoj platformi ispred velikog prozora kuće", category: "eksterijer" },
  "enterijer": { alt: "Unutrašnjost kuće: kuhinjski pult s dvije ringle i sudoperom, krevet i drveni sto pod toplim svjetlom", category: "enterijer" },
  "soba-prozor": { alt: "Krevet uz dva prozora s končanom zavjesom i lampicama, napolju šuma", category: "enterijer" },
  "pogled-kroz-prozor": { alt: "Pogled kroz prozor sobe na pokošenu njivu, kuće i brda", category: "enterijer" },
  "prozor-noc": { alt: "Osvijetljen prozor s končanom zavjesom i šarenim lampicama, noću", category: "detalji" },
  "mjesec": { alt: "Večer pod punim mjesecom na šljunčanoj stazi ispred kuće", category: "detalji" },
  "auto-zalazak": { alt: "Crni auto na šljunku ispod jabuke u zalazak sunca", category: "detalji" },
  "pauk": { alt: "Pauk na sivoj oluk cijevi pored kuće", category: "detalji" },
  "panorama-ljeto": { alt: "Ljetni pogled s brda na požnjevena polja, šumu i planine u daljini", category: "priroda" },
  "jutro-magla": { alt: "Magla u dolini u zoru, livade i planine u daljini", category: "priroda" },
  "jutro-jabuka": { alt: "Jesenje jutro ispod grana jabuke, magla nad dolinom", category: "priroda" },
  "livada-sunce": { alt: "Pokošena livada i drvo prema suncu, auto parkiran uz kuću", category: "priroda" },
  "orah-zalazak": { alt: "Silueta drveta pod oblačnim nebom u zalazak", category: "priroda" },
  "noc-zvijezde": { alt: "Zvjezdano nebo nad poljima i svjetla grada u dolini", category: "priroda" },
} satisfies Record<string, PhotoMeta>;

export type PhotoName = keyof typeof photoInfo;

// The author's own photos, in the order above.
export const galleryPhotos = (Object.keys(photoInfo) as PhotoName[]).filter(
  (name) => !(photoInfo[name] as PhotoMeta).stock,
);
