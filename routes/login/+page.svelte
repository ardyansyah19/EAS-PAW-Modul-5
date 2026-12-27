<script lang="ts">
  import { goto } from "$app/navigation";
  import { loginApi } from "$lib/api";
  import { setSession } from "$lib/auth";

  let email = $state("");
  let password = $state("");
  let memuat = $state(false);
  let pesanGalat = $state("");

  async function handleLogin(event: SubmitEvent) {
    event.preventDefault();
    memuat = true;
    pesanGalat = "";

    const res = await loginApi({ email, password });
    memuat = false;

    if (!res.ok || !res.data) {
      pesanGalat = res.message || "Email atau password salah";
      return;
    }

    setSession(res.data.token, res.data.anggota);
    goto("/admin");
  }
</script>

<h1>Masuk</h1>

<form onsubmit={handleLogin} class="form">
  <input type="email" placeholder="Email" bind:value={email} required />
  <input type="password" placeholder="Password" bind:value={password} required />
  <button type="submit" disabled={memuat}>
    {memuat ? "Masuk..." : "Masuk"}
  </button>
</form>

{#if pesanGalat}
  <p class="galat">{pesanGalat}</p>
{/if}

<style>
  .form {
    display: flex;
    gap: 0.65rem;
    flex-wrap: wrap;
    align-items: center;
  }
  input {
    padding: 0.5rem 0.65rem;
    border: 1px solid #cbd5e1;
    border-radius: 6px;
    min-width: 220px;
  }
  button {
    padding: 0.5rem 1rem;
    background: #2563eb;
    color: #fff;
    border: none;
    border-radius: 6px;
    cursor: pointer;
  }
  button:disabled {
    opacity: 0.65;
  }
  .galat {
    color: #dc2626;
    margin-top: 0.75rem;
  }
</style>
