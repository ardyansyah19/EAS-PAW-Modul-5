<script>
  let { children } = $props();
</script>

<h1>Dashboard Admin</h1>

<nav class="admin-nav">
  <a href="/admin">Ringkasan</a>
  <a href="/admin/buku">Kelola Buku</a>
</nav>

{@render children()}

<style>
  .admin-nav {
    display: flex;
    gap: 1rem;
    margin-bottom: 1.25rem;
  }
  a {
    color: #2563eb;
  }
</style>
