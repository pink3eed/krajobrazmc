import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
// Konfiguracja Vite — code splitting per-vendor dla lepszej wydajności
export default defineConfig({
    plugins: [react()],
    build: {
        target: "es2020",
        sourcemap: false,
        rollupOptions: {
            output: {
                manualChunks: {
                    vendor: ["react", "react-dom", "react-router-dom"],
                    motion: ["framer-motion"],
                    icons: ["lucide-react"],
                },
            },
        },
    },
    server: {
        port: 5173,
        // W trybie dev przekierowuje /api na lokalny backend-proxy (server/),
        // dzięki czemu frontend nigdy nie łączy się bezpośrednio z YShop.
        proxy: {
            "/api": {
                target: "http://localhost:3001",
                changeOrigin: true,
            },
        },
    },
});
