import js from '@eslint/js';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    ignores: ['next-env.d.ts', '.next/**', 'node_modules/**', 'out/**', 'dist/**', 'scripts/**', '*.config.*'],
  }
);
