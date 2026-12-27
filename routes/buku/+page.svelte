<script>
  let { data } = $props();
</script>

<h1>Daftar Buku</h1>

{#if data.modeCadangan}
  <p class="cadangan">Data cadangan (API tidak tersedia)</p>
{/if}

<ul>
  {#each data.buku as buku (buku.id)}
    <li>
      <a href={`/buku/${buku.id}`}>{buku.judul}</a> — {buku.penulis} (stok {buku.stok})
    </li>
  {/each}
</ul>

<style>
  .cadangan {
    color: #475569;
    font-style: italic;
  }
  a {
    color: #2563eb;
  }
</style>
