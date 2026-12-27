<script>
  let { data } = $props();
</script>

<p><a href="/buku">&larr; Kembali ke daftar</a></p>

<h1>{data.buku.judul}</h1>

{#if data.modeCadangan}
  <p class="cadangan">Mode cadangan: API tidak tersedia.</p>
{/if}

<table class="detail">
  <tbody>
    <tr><th>Penulis</th><td>{data.buku.penulis}</td></tr>
    <tr><th>ISBN</th><td>{data.buku.isbn}</td></tr>
    <tr><th>Stok</th><td>{data.buku.stok}</td></tr>
  </tbody>
</table>

<style>
  a {
    color: #2563eb;
  }
  .cadangan {
    color: #dc2626;
    font-size: 0.92rem;
  }
  .detail {
    border-collapse: collapse;
    margin-top: 1rem;
  }
  th,
  td {
    text-align: left;
    padding: 0.4rem 1.2rem 0.4rem 0;
  }
  th {
    color: #475569;
  }
</style>
