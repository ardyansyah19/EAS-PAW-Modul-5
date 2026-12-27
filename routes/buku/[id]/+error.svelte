<script>
  import { page } from "$app/state";
</script>

<h1>{page.status}</h1>
<p class="pesan">{page.error?.message || "Buku tidak ditemukan"}</p>
<p><a href="/buku">Kembali ke daftar buku</a></p>

<style>
  h1 {
    font-size: 2.2rem;
    margin-bottom: 0.25rem;
  }
  .pesan {
    color: #dc2626;
  }
  a {
    color: #2563eb;
  }
</style>
