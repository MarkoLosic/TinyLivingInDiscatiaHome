// Kuća: jedna soba s kuhinjskim dijelom i kupatilo, 15 m², s terasom ispred velikog prozora.
// Dužina i širina (6,0 × 2,5 m) su procjena iz fotografija: upiši tačne mjere ako se razlikuju.
// Tlocrt se crta automatski iz `rooms`.

export const house = {
  widthM: 6,
  depthM: 2.5,
  areaM2: 15,
  specs: [
    { term: "Tlocrt", value: "6,0 × 2,5 m, 15 m², sve u jednom nivou" },
    { term: "Raspored", value: "jedna soba s kuhinjskim dijelom i kupatilo" },
    { term: "Kuhinja", value: "pult s dvije indukcione ringle, sudopera i ladice" },
    { term: "Fasada", value: "tamnosivi paneli s drvenim letvama i spoljnom rasvjetom" },
    { term: "Grijanje i hlađenje", value: "klima uređaj" },
    { term: "Terasa", value: "drvena platforma na paletama, dvije stolice i stočić" },
    { term: "Pogled", value: "livade, voćnjak i planine u daljini" },
  ],
};

export type Room = {
  id: string;
  name: string;
  short: string;
  x: number;
  y: number;
  w: number;
  h: number;
  outside?: boolean;
  overhead?: boolean;
  note: string;
};

// Koordinate u metrima, ishodište u gornjem lijevom uglu kuće.
export const rooms: Room[] = [
  {
    id: "kupatilo",
    name: "Kupatilo",
    short: "WC",
    x: 0, y: 0, w: 1.5, h: 2.5,
    note: "Tuš, umivaonik i WC, s malim prozorom od mutnog stakla na bočnoj strani kuće.",
  },
  {
    id: "soba",
    name: "Soba s kuhinjom",
    short: "Soba",
    x: 1.5, y: 0, w: 4.5, h: 2.5,
    note: "Sve u jednoj prostoriji: kuhinjski pult s ringlama i sudoperom, krevet uz prozor, drveni sto i klima. Danju dnevni boravak, noću spavaća soba.",
  },
  {
    id: "terasa",
    name: "Terasa",
    short: "Terasa",
    x: 3.5, y: 2.5, w: 2.5, h: 1.2,
    outside: true,
    note: "Drvena platforma na paletama ispod velikog prozora: dvije stolice, stočić i pogled na livade.",
  },
];
