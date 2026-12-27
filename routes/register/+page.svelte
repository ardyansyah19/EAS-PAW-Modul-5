<script lang="ts">
  import { registerApi, type FieldError } from "$lib/api";

  let nama = $state("");
  let email = $state("");
  let password = $state("");
  let memuat = $state(false);
  let pesanSukses = $state("");
  let pesanGalat = $state("");
  let errors = $state<FieldError[]>([]);

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    memuat = true;
    pesanSukses = "";
    pesanGalat = "";
    errors = [];

    const res = await registerApi({ nama, email, password });
    memuat = false;

    if (!res.ok) {
      pesanGalat = res.message || "Pendaftaran gagal";
      errors = res.errors || [];
      return;
    }

    pesanSukses = `Akun ${email} berhasil dibuat. Silakan masuk.`;
    nama = "";
    email = "";
    password = "";
  }
</script>

<h1>Daftar Anggota</h1>

<form onsubmit={handleSubmit} class="form">
  <input type="text" placeholder="Nama" bind:value={nama} required />
  <input type="email" placeholder="Email" bind:value={email} required />
  <input type="password" placeholder="Password" bind:value={password} required />
  <button type="submit" disabled={memuat}>
    {memuat ? "Mendaftarkan..." : "Daftar"}
  </button>
</form>

{#if pesanSukses}
  <p class="sukses">{pesanSukses}</p>
  <p><a href="/login">Ke halaman masuk &rarr;</a></p>
{/if}

{#if pesanGalat}
  <p class="galat">{pesanGalat}</p>
  {#if errors.length > 0}
    <ul class="error-list">
      {#each errors as err}
        <li>{err.field}: {err.message}</li>
      {/each}
    </ul>
  {/if}
{/if}

<style>
  .form {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    max-width: 340px;
  }
  input {
    padding: 0.5rem 0.65rem;
    border: 1px solid #cbd5e1;
    border-radius: 6px;
  }
  button {
    align-self: flex-start;
    padding: 0.5rem 1rem;
    background: #2563eb;
    color: #fff;
    border: none;
    border-radius: 6px;
    cursor: pointer;
  }
  button:disabled {
    opacity: 0.65;
    cursor: not-allowed;
  }
  .sukses {
    background: #dcfce7;
    color: #166534;
    padding: 0.65rem 0.9rem;
    border-radius: 6px;
    margin-top: 1rem;
  }
  .galat,
  .error-list {
    color: #dc2626;
  }
</style>
