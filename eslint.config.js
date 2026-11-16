import eslintPluginAstro from 'eslint-plugin-astro'
import neostandard from 'neostandard'

const standardConfig = neostandard({ files: ['**/*.astro'], ts: true })
const [, indentSize, indentOptions] = standardConfig.find(
  (config) => config.rules?.['@stylistic/indent']
).rules['@stylistic/indent']

export default [
  {
    ignores: ['.astro/**', 'dist/**', '.vercel/**'],
  },
  ...standardConfig,
  // add more generic rule sets here, such as:
  // js.configs.recommended,
  ...eslintPluginAstro.configs.recommended,
  {
    files: ['**/*.astro', '**/*.js', '**/*.jsx', '**/*.ts', '**/*.tsx'],
    rules: {
      '@stylistic/jsx-quotes': ['error', 'prefer-double'],
      // JSX indentation was handled by the removed jsx-indent rule.
      '@stylistic/indent': ['error', indentSize, {
        ...indentOptions,
        ignoredNodes: [...indentOptions.ignoredNodes, 'JSXElement', 'JSXElement *', 'JSXFragment', 'JSXFragment *'],
      }],
      '@stylistic/space-before-function-paren': 'off',
      // override/add rules settings here, such as:
      // "astro/no-set-html-directive": "error"
    },
  },
  {
    files: ['**/*.astro'],
    rules: {
      'neostandard/jsx-key': 'off',
      '@stylistic/jsx-first-prop-new-line': 'off',
      '@stylistic/jsx-closing-tag-location': 'off',
      '@stylistic/jsx-closing-bracket-location': 'off',
      '@stylistic/multiline-ternary': 'off',
    },
  },
]
