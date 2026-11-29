import type { PhotoName } from "./photos";

export type Place = {
  id: string;
  name: string;
  km: number;
  summary: string;
  body: string[];
  photo?: PhotoName;
  season: string;
  mapsQuery: string;
};

// Udaljenosti su okvirne, putem od kuće (Jablan kod Trna, oko 15 km sjeverno od Banja Luke).
export const places: Place[] = [
  {
    id: "banja-luka",
    name: "Banja Luka",
    km: 15,
    summary: "Tvrđava Kastel na obali Vrbasa, Gospodska ulica, kafa uz rijeku.",
    body: [
      "Grad je dovoljno blizu da se ode po namirnice i na kafu, a dovoljno daleko da se ne čuje. Šetnja od tvrđave Kastel uz Vrbas, Gospodska ulica, Ferhadija i Hram Hrista Spasitelja stanu u jedno popodne.",
    ],
    season: "Cijele godine",
    mapsQuery: "Tvrđava Kastel, Banja Luka",
  },
  {
    id: "manjaca",
    name: "Manjača",
    km: 40,
    summary: "Visoravan pašnjaka, kamenih zidova i dugih pogleda.",
    body: [
      "Planina jugozapadno od grada, više otvorena nego strma. Dobra za duge šetnje i biciklizam, za izlaske sunca iznad magle i za tišinu u kojoj se čuju samo zvona sa stada.",
    ],
    season: "April – novembar",
    mapsQuery: "Manjača",
  },
  {
    id: "krupa",
    name: "Krupa na Vrbasu",
    km: 40,
    summary: "Slapovi, stare vodenice i kupanje u hladnoj vodi.",
    body: [
      "Rijeka Krupa pada niz kaskade prije nego što se ulije u Vrbas. Uz slapove su sačuvane drvene vodenice, a ljeti su bazeni ispod slapova najljepše kupalište u okolini.",
    ],
    season: "Jun – septembar",
    mapsQuery: "Slapovi Krupe, Krupa na Vrbasu",
  },
];
