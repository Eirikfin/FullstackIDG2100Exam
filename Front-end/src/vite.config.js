import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path';

// https://dev.to/jumbo02/how-to-setup-path-alias-vite-react-5426
export default defineConfig({
	plugins: [react()],
	resolve: {
		alias: {
			'@': path.resolve(import.meta.dirname, 'src')
		}
	}
})

console.log(import.meta.dirname);