import { PUBLIC_API_URL } from "$env/static/public";
import { dataCadanganBuku, type Buku } from "$lib/data-cadangan";
import type { PageLoad } from "./$types";

export const load: PageLoad = async ({ fetch }) => {
  try {
    const res = await fetch(`${PUBLIC_API_URL}/buku`);
    if (!res.ok) {
      throw new Error("API gagal merespons");
    }
    const json = await res.json();
    const buku: Buku[] = Array.isArray(json) ? json : json.data ?? [];
    return { buku, modeCadangan: false };
  } catch {
    return { buku: dataCadanganBuku, modeCadangan: true };
  }
};
