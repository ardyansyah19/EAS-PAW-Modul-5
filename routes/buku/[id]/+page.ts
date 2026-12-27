import { PUBLIC_API_URL } from "$env/static/public";
import { dataCadanganBuku, type Buku } from "$lib/data-cadangan";
import { error } from "@sveltejs/kit";
import type { PageLoad } from "./$types";

export const load: PageLoad = async ({ fetch, params }) => {
  const id = Number(params.id);

  let res: Response;
  try {
    res = await fetch(`${PUBLIC_API_URL}/buku/${params.id}`);
  } catch {
    // API mati -> gunakan data cadangan
    const cadangan = dataCadanganBuku.find((b) => b.id === id);
    if (!cadangan) {
      throw error(404, "Buku tidak ditemukan");
    }
    return { buku: cadangan, modeCadangan: true };
  }

  if (res.status === 404) {
    throw error(404, "Buku tidak ditemukan");
  }

  if (!res.ok) {
    const cadangan = dataCadanganBuku.find((b) => b.id === id);
    if (cadangan) {
      return { buku: cadangan, modeCadangan: true };
    }
    throw error(res.status, "Gagal memuat detail buku");
  }

  const json = await res.json();
  const buku: Buku = json.data ?? json;
  return { buku, modeCadangan: false };
};
