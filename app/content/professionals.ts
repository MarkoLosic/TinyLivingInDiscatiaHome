export const trades = {
  projektovanje: "Projektovanje",
  gradnja: "Gradnja i stolarija",
  struja: "Struja i solar",
  voda: "Voda i kanalizacija",
  grijanje: "Grijanje",
  transport: "Transport i dizanje",
} as const;

export type TradeId = keyof typeof trades;

export type Professional = {
  id: string;
  name: string;
  trade: TradeId;
  area: string;
  summary: string;
  services: string[];
  phone?: string;
  email?: string;
  website?: string;
};

// Primjeri: zamijenite stvarnim majstorima i firmama s kojima ste radili, uz njihovu saglasnost.
export const professionals: Professional[] = [
  {
    id: "atelje-mali-prostor",
    name: "Atelje Mali prostor",
    trade: "projektovanje",
    area: "Banja Luka",
    summary: "Projekti malih kuća i vikendica, od skice do dokumentacije za dozvolu.",
    services: ["Idejni projekat", "Raspored do 40 m²", "Dokumentacija"],
    email: "info@primjer.ba",
  },
  {
    id: "stolarija-vrbas",
    name: "Stolarija Vrbas",
    trade: "gradnja",
    area: "Banja Luka i okolina",
    summary: "Drvene konstrukcije, fasade od letvica i namještaj po mjeri za male prostore.",
    services: ["Drvena konstrukcija", "Ugradni namještaj", "Terase"],
    phone: "+387 65 000 000",
  },
  {
    id: "kuca-na-tockovima",
    name: "Kuća na točkovima",
    trade: "gradnja",
    area: "Cijela BiH",
    summary: "Gradnja tiny kuća na prikolici, od šasije do ključa.",
    services: ["Tiny kuća na prikolici", "Izolacija", "Ključ u ruke"],
    website: "https://primjer.ba",
  },
  {
    id: "sunce-elektro",
    name: "Sunce elektro",
    trade: "struja",
    area: "Banja Luka, Laktaši, Čelinac",
    summary: "Solarni paneli, baterije i instalacije za kuće van mreže ili s malim priključkom.",
    services: ["Solarni sistemi", "Off-grid", "Električne instalacije"],
    phone: "+387 66 000 000",
  },
  {
    id: "izvor-instalacije",
    name: "Izvor instalacije",
    trade: "voda",
    area: "Banja Luka i okolina",
    summary: "Vodovod, bunari, kišnica i biološki prečistači za kuće bez kanalizacije.",
    services: ["Bunari i pumpe", "Sakupljanje kišnice", "Prečistači"],
    phone: "+387 65 111 111",
  },
  {
    id: "toplo-drvo",
    name: "Toplo drvo",
    trade: "grijanje",
    area: "Krajina",
    summary: "Male peći na drva i pelet, dimnjaci i savjet koja snaga odgovara kojoj kvadraturi.",
    services: ["Peći na drva", "Dimnjaci", "Pelet"],
    email: "info@primjer.ba",
  },
  {
    id: "dizalica-krajina",
    name: "Prevoz Krajina",
    trade: "transport",
    area: "Cijela BiH",
    summary: "Prevoz montažnih i tiny kuća, kamion s dizalicom i postavljanje na temelj.",
    services: ["Prevoz kuća", "Autodizalica", "Postavljanje"],
    phone: "+387 66 222 222",
  },
];
