import js from '@eslint/js';
import globals from 'globals';
import prettier from 'eslint-config-prettier';

// Flat config (ESLint 9+). Minimal, modern setup for this vanilla-JS Stimulus
// app: ESLint's recommended rules for the browser source, with prettier turned
// on last to disable any formatting-related rules.
export default [
  { ignores: ['dist/**'] },
  js.configs.recommended,
  {
    files: ['src/**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...globals.es2021,
      },
    },
  },
  prettier,
];
