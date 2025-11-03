export type PksItem = {
  id: string;
  name: string;
  lokasi?: string;
  kapasitas?: string;
  desc?: string;
  image?: string;
};

export const PKS_UNITS: PksItem[] = [
  {
    id: 'TPU',
    name: 'Tanah Putih',
    kapasitas: '45 TBS/jam',
    lokasi: 'Pasir Putih, Kec. Bagan Sinembah, Kabupaten Rokan Hilir, Riau',
  },
  {
    id: 'TME',
    name: 'Tanjung Medan',
    kapasitas: '45 TBS/jam',
    lokasi: 'Balam Sempurna, Rokan Hilir, Kabupaten Rokan Hilir, Riau',
  },
  {
    id: 'SGH',
    name: 'Sei Galuh',
    kapasitas: '45 TBS/jam',
    lokasi: ' Pantai Cermin, Kec. Tapung, Kabupaten Kampar, Riau',
  },
  {
    id: 'SPA',
    name: 'Sei Pagar',
    kapasitas: '45 TBS/jam',
    lokasi: ' Hang Tuah, Kec. Perhentian Raja, Kabupaten Kampar, Riau',
  },
  {
    id: 'SGO',
    name: 'Sei Garo',
    kapasitas: '45 TBS/jam',
    lokasi: 'Gading Sari, Kec. Tapung, Kabupaten Kampar, Riau',
  },
  {
    id: 'SBT',
    name: 'Sei Buatan',
    kapasitas: '45 TBS/jam',
    lokasi: 'Sawit Permai, Kec. Dayun, Kabupaten Siak, Riau',
  },
  {
    id: 'LDA',
    name: 'Lubuk Dalam',
    kapasitas: '45 TBS/jam',
    lokasi: 'Pangkalan Pisang, Lubuk Dalam, Siak Regency, Riau ',
  },
  {
    id: 'TAN',
    name: 'Tandun',
    kapasitas: '45 TBS/jam',
    lokasi: 'Talang Danto, Kec. Tapung Hulu, Kabupaten Kampar, Riau',
  },
  {
    id: 'TER',
    name: 'Terantam',
    kapasitas: '45 TBS/jam',
    lokasi: 'Desa kasikan, Kec. Tapung Hulu, Kabupaten Kampar, Riau',
  },
  {
    id: 'STA',
    name: 'Sei Tapung',
    kapasitas: '45 TBS/jam',
    lokasi: 'Koto Tandun, Kec. Tandun, Kabupaten Rokan Hulu, Riau',
  },
  {
    id: 'SRO',
    name: 'Sei Rokan',
    kapasitas: '45 TBS/jam',
    lokasi: 'Pagaran Tapah, Kec. Pagaran Tapah Darussalam, Kabupaten Rokan Hulu, Riau',
  },
  {
    id: 'SIN',
    name: 'Sei Intan',
    kapasitas: '45 TBS/jam',
    lokasi: 'Desa Kembang Damai, Kecamatan Pagaran Tapah Darussalam, Rokan Hulu, Riau.',
  },
];

export function findPksById(id: string) {
  return PKS_UNITS.find((x) => x.id === id) || null;
}

export function allPksIds() {
  return PKS_UNITS.map((x) => ({ id: x.id }));
}
