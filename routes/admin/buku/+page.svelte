<script lang="ts">
  import { onMount } from "svelte";
  import {
    hapusBukuApi,
    listBukuApi,
    tambahBukuApi,
    ubahBukuApi,
    type FieldError,
  } from "$lib/api";
  import type { Buku } from "$lib/data-cadangan";

  let daftarBuku = $state<Buku[]>([]);
  let memuatDaftar = $state(true);
  let menyimpan = $state(false);

  let pesanSukses = $state("");
  let pesanGalat = $state("");
  let fieldErrors = $state<FieldError[]>([]);

  // Form tambah buku
  let judul = $state("");
  let penulis = $state("");
  let isbn = $state("");
  let stok = $state(1);

  // State edit baris
  let editId = $state<number | null>(null);
  let editJudul = $state("");
  let editPenulis = $state("");
  let editIsbn = $state("");
  let editStok = $state(0);

  async function muatUlang() {
    memuatDaftar = true;
    const res = await listBukuApi();
    memuatDaftar = false;

    if (res.ok && res.data) {
      daftarBuku = res.data;
    } else {
      pesanGalat = res.message || "Gagal memuat daftar buku";
    }
  }

  onMount(muatUlang);

  function resetPesan() {
    pesanSukses = "";
    pesanGalat = "";
    fieldErrors = [];
  }

  async function handleTambah(event: SubmitEvent) {
    event.preventDefault();
    resetPesan();
    menyimpan = true;

    const res = await tambahBukuApi({
      judul,
      penulis,
      isbn,
      stok: Number(stok),
    });

    menyimpan = false;

    if (!res.ok) {
      pesanGalat = res.message || "Data tidak valid";
      fieldErrors = res.errors || [];
      return;
    }

    judul = "";
    penulis = "";
    isbn = "";
    stok = 1;
    pesanSukses = "Buku berhasil ditambahkan.";
    await muatUlang();
  }

  function mulaiEdit(buku: Buku) {
    resetPesan();
    editId = buku.id;
    editJudul = buku.judul;
    editPenulis = buku.penulis;
    editIsbn = buku.isbn;
    editStok = buku.stok;
  }

  function batalEdit() {
    editId = null;
  }

  async function simpanEdit() {
    if (editId === null) return;
    resetPesan();
    menyimpan = true;

    const res = await ubahBukuApi(editId, {
      judul: editJudul,
      penulis: editPenulis,
      isbn: editIsbn,
      stok: Number(editStok),
    });

    menyimpan = false;

    if (!res.ok) {
      pesanGalat = res.message || "Gagal memperbarui buku";
      fieldErrors = res.errors || [];
      return;
    }

    editId = null;
    pesanSukses = "Buku berhasil diperbarui.";
    await muatUlang();
  }

  async function handleHapus(id: number) {
    resetPesan();
    menyimpan = true;

    const res = await hapusBukuApi(id);
    menyimpan = false;

    if (!res.ok) {
      pesanGalat = res.message || "Gagal menghapus buku";
      return;
    }

    pesanSukses = "Buku berhasil dihapus.";
    await muatUlang();
  }
</script>

<h2>Kelola Buku</h2>

{#if pesanSukses}
  <p class="sukses">{pesanSukses}</p>
{/if}

{#if pesanGalat}
  <p class="galat">{pesanGalat}</p>
{/if}

{#if memuatDaftar}
  <p class="memuat">Memuat daftar buku...</p>
{:else}
  <table class="tabel">
    <thead>
      <tr>
        <th>Judul</th>
        <th>Penulis</th>
        <th>ISBN</th>
        <th>Stok</th>
        <th>Aksi</th>
      </tr>
    </thead>
    <tbody>
      {#each daftarBuku as buku (buku.id)}
        <tr>
          {#if editId === buku.id}
            <td><input type="text" bind:value={editJudul} /></td>
            <td><input type="text" bind:value={editPenulis} /></td>
            <td><input type="text" bind:value={editIsbn} /></td>
            <td><input type="number" min="0" bind:value={editStok} class="stok-input" /></td>
            <td class="aksi">
              <button class="btn-ubah" onclick={simpanEdit} disabled={menyimpan}>
                {menyimpan ? "Menyimpan..." : "Simpan"}
              </button>
              <button class="btn-batal" onclick={batalEdit} disabled={menyimpan}>
                Batal
              </button>
            </td>
          {:else}
            <td>{buku.judul}</td>
            <td>{buku.penulis}</td>
            <td>{buku.isbn}</td>
            <td>{buku.stok}</td>
            <td class="aksi">
              <button class="btn-ubah" onclick={() => mulaiEdit(buku)} disabled={menyimpan}>
                Ubah
              </button>
              <button class="btn-hapus" onclick={() => handleHapus(buku.id)} disabled={menyimpan}>
                Hapus
              </button>
            </td>
          {/if}
        </tr>
      {/each}
    </tbody>
  </table>
{/if}

<h3>Tambah buku</h3>
<form class="form-tambah" onsubmit={handleTambah} novalidate>
  <input type="text" placeholder="Judul" bind:value={judul} />
  <input type="text" placeholder="Penulis" bind:value={penulis} />
  <input type="text" placeholder="ISBN" bind:value={isbn} />
  <input type="number" min="0" placeholder="Stok" bind:value={stok} class="stok-input" />
  <button type="submit" class="btn-tambah" disabled={menyimpan}>
    {menyimpan ? "Menyimpan..." : "Tambah"}
  </button>
</form>

{#if fieldErrors.length > 0}
  <ul class="error-list">
    {#each fieldErrors as err}
      <li>{err.field}: {err.message}</li>
    {/each}
  </ul>
{/if}

<style>
  .memuat {
    color: #64748b;
    font-style: italic;
  }
  .sukses {
    background: #dcfce7;
    color: #166534;
    padding: 0.55rem 0.85rem;
    border-radius: 6px;
  }
  .galat {
    color: #dc2626;
    font-style: italic;
  }
  .error-list {
    color: #dc2626;
    margin-top: 0.6rem;
    font-size: 0.9rem;
  }
  .tabel {
    width: 100%;
    border-collapse: collapse;
    margin: 0.75rem 0 1.25rem;
  }
  th,
  td {
    text-align: left;
    padding: 0.55rem;
    border-bottom: 1px solid #e2e8f0;
  }
  .aksi {
    display: flex;
    gap: 0.4rem;
  }
  .form-tambah {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    align-items: center;
  }
  input {
    padding: 0.45rem 0.6rem;
    border: 1px solid #cbd5e1;
    border-radius: 6px;
  }
  .stok-input {
    width: 70px;
  }
  button {
    border: none;
    border-radius: 6px;
    padding: 0.4rem 0.8rem;
    color: #ffffff;
    cursor: pointer;
    font-size: 0.86rem;
  }
  button:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
  .btn-tambah,
  .btn-ubah {
    background: #2563eb;
  }
  .btn-hapus {
    background: #dc2626;
  }
  .btn-batal {
    background: #64748b;
  }
</style>
