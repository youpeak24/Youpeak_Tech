import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'

export default [
<<<<<<< HEAD
  { ignores: ['dist', 'dist-ssr', '.vercel', 'src/three/landDots.js'] },
=======
  { ignores: ['dist', 'dist-ssr', '.vercel'] },
>>>>>>> 80f00bc2877365e13075e263c059c91ebc77543f
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: { ecmaVersion: 2020, globals: globals.browser, parserOptions: { ecmaVersion: 'latest', ecmaFeatures: { jsx: true }, sourceType: 'module' } },
    plugins: { 'react-hooks': reactHooks, 'react-refresh': reactRefresh },
    rules: { ...js.configs.recommended.rules, ...reactHooks.configs.recommended.rules, 'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }], 'react-refresh/only-export-components': ['warn', { allowConstantExport: true }] }
  },
  // Serverless functions and build tooling run in Node, not the browser.
  { files: ['api/**/*.js', 'scripts/**/*.mjs', 'vite.config.js'], languageOptions: { globals: globals.node } },
<<<<<<< HEAD
  { files: ['src/entry-server.jsx', 'src/routes.jsx', 'src/lib/lazyPage.jsx', 'src/content/**/*.jsx', 'src/three/**/*.jsx', 'src/components/BrandIcons.jsx'], rules: { 'react-refresh/only-export-components': 'off' } }
=======
  { files: ['src/entry-server.jsx'], rules: { 'react-refresh/only-export-components': 'off' } }
>>>>>>> 80f00bc2877365e13075e263c059c91ebc77543f
]
