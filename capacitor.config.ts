import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "id.ac.perpustakaan.app", // ID unik aplikasi (format domain terbalik)
  appName: "Perpustakaan",         // nama yang tampil di perangkat
  webDir: "build",                 // folder hasil npm run build (adapter-static)
};

export default config;
