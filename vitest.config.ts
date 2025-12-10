import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
    plugins: [react()],
    test: {
        globals: true,
        environment: 'jsdom',
        setupFiles: './src/test/setup.ts',
        css: true,
        coverage: {
            provider: 'v8',
            reporter: ['text', 'json', 'html'],
            exclude: [
                'node_modules/',
                'src/test/',
                '**/*.d.ts',
                '**/*.config.*',
                '**/mockData',
                'dist/',
                '.next/**',          // Exclude Next.js build
                '**/*.stories.tsx',  // Exclude Storybook stories
                '.storybook/**',     // Exclude Storybook config  
                'src/app/**',        // Exclude Next.js app directory
                'src/stories/**',    // Exclude Storybook default stories
            ],
            all: true,
            lines: 60,
            functions: 60,
            branches: 60,
            statements: 60,
        },
    },
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
        },
    },
})
