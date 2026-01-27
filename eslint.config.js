import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import compat from 'eslint-plugin-compat'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    plugins: {
      compat,
    },
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    settings: {
      // APIs that are feature-detected/polyfilled in our code
      polyfills: [
        'navigator.vibrate', // Guarded in useVibration.ts
      ],
    },
    rules: {
      'compat/compat': 'error',
      // Allow hooks to be exported from context files
      'react-refresh/only-export-components': [
        'warn',
        { allowExportNames: ['useTimer', 'useContractions', 'useSettings'] },
      ],
    },
  },
])
