import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  return {
    plugins: [react()],
    define: {
      __WIZE_PUBLIC_API_URL__: JSON.stringify(
        env.VITE_PUBLIC_KNOWLEDGE_API_URL || 'https://en.wikipedia.org/api/rest_v1/page/summary'
      ),
    },
  };
});
