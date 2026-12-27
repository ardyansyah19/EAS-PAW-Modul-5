<script>
  import { getUser } from "$lib/auth";
  let user = $derived(getUser());
</script>

<p>Anda masuk sebagai <strong>{user?.email ?? "admin"}</strong>.</p>
