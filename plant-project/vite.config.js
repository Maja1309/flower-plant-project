import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ command }) => {
  // We must use an explicit 'return' statement here to avoid the config error
  return {
    // This tells Vite to use the subfolder path ONLY when building for GitHub
    // When running locally (dev), it uses the root '/'
    base: command === 'build' ? '/flower-plant-project/' : '/',
    plugins: [
      react({
        babel: {
          plugins: [['babel-plugin-react-compiler']],
        },
      }),
    ],
  }
})