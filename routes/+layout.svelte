<script>
  import { goto } from "$app/navigation";
  import { page } from "$app/state";
  import { clearSession, getUser } from "$lib/auth";

  let { children } = $props();

  let user = $derived.by(() => {
    void page.url.pathname;
    return getUser();
  });

  function logout() {
    clearSession();
    goto("/login");
  }
</script>

<div class="shell">
  <nav class="navbar">
    <div class="nav-left">
      <a href="/">Beranda</a>
      <a href="/buku">Buku</a>
      <a href="/admin">Admin</a>
    </div>
    <div class="nav-right">
      {#if user}
        <span class="email">{user.email}</span>
        <button class="btn-logout" onclick={logout}>Logout</button>
      {:else}
        <a href="/login">Masuk</a>
        <a href="/register">Daftar</a>
      {/if}
    </div>
  </nav>

  <main class="content">
    {@render children()}
  </main>
</div>

<style>
  :global(body) {
    font-family: system-ui, -apple-system, sans-serif;
    margin: 0;
    background: #f8fafc;
    color: #0f172a;
  }
  .shell {
    max-width: 900px;
    margin: 1.5rem auto;
    background: #ffffff;
    border-radius: 10px;
    box-shadow: 0 1px 4px rgba(15, 23, 42, 0.08);
    overflow: hidden;
  }
  .navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.9rem 1.5rem;
    border-bottom: 1px solid #e2e8f0;
  }
  .nav-left,
  .nav-right {
    display: flex;
    align-items: center;
    gap: 1rem;
  }
  a {
    color: #2563eb;
    text-decoration: none;
    font-weight: 500;
  }
  .email {
    color: #475569;
    font-size: 0.9rem;
  }
  .btn-logout {
    padding: 0.35rem 0.85rem;
    background: #2563eb;
    color: #ffffff;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-size: 0.88rem;
  }
  .content {
    padding: 1.5rem;
  }
</style>
