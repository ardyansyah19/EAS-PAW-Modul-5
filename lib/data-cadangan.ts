export interface Buku {
  id: number;
  judul: string;
  penulis: string;
  isbn: string;
  stok: number;
}

export const dataCadanganBuku: Buku[] = [
  {
    id: 1,
    judul: "Dasar REST",
    penulis: "A. Penulis",
    isbn: "978-1",
    stok: 3,
  },
  {
    id: 2,
    judul: "Pengenalan Svelte",
    penulis: "B. Penulis",
    isbn: "978-2",
    stok: 5,
  },
];
