import typescript from '@typescript-eslint/parser'
import vue from 'vue-eslint-parser'

const rules = {
  'no-debugger': 'error',
  'no-duplicate-case': 'error',
  'no-unreachable': 'error',
  'no-unsafe-finally': 'error',
}

export default [
  { ignores: ['.data/**', '.nuxt/**', '.output/**', '.serena/**', '.vercel/**', 'public/**'] },
  { files: ['**/*.{js,mjs}'], rules },
  {
    files: ['{app,server}/**/*.{js,mjs,ts,vue}'],
    rules: { 'no-console': ['error', { allow: ['error', 'warn', 'info'] }] },
  },
  { files: ['**/*.ts'], languageOptions: { parser: typescript }, rules },
  {
    files: ['**/*.vue'],
    languageOptions: { parser: vue, parserOptions: { parser: typescript } },
    rules,
  },
]
