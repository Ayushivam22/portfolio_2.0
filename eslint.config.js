import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import eslintReact from '@eslint-react/eslint-plugin';
import importX from 'eslint-plugin-import-x';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    plugins: { js, 'import-x': importX },
    extends: ['js/recommended'],
    languageOptions: { globals: globals.browser },
    settings: {
      'import-x/extensions': ['.js', '.jsx', '.mjs', '.cjs'],
      'import-x/resolver': {
        node: {
          extensions: ['.js', '.jsx', '.mjs', '.cjs'],
        },
      },
    },
    rules: {
      'import-x/no-unused-modules': [
        'error',
        {
          unusedExports: true,
          src: ['.'],
          ignoreExports: ['eslint.config.js', 'vite.config.js', 'src/main.jsx'],
        },
      ],
    },
  },
  tseslint.configs.recommended,
  eslintReact.configs['recommended-typescript'],
]);
