import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const envBasePath = (
  globalThis as { process?: { env?: Record<string, string | undefined> } }
).process?.env?.VITE_BASE_PATH;

// Configure `VITE_BASE_PATH` for repository-based GitHub Pages deployments
// (e.g., VITE_BASE_PATH=/your-repo-name/ npm run build).
// Defaults to './' so relative assets work cleanly on both root and subpath hosts.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: envBasePath || './',
});
