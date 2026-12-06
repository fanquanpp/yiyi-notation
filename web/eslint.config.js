import js from '@eslint/js'
import { defineConfig } from 'eslint/config'
import eslintConfigPrettier from 'eslint-config-prettier'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import globals from 'globals'
import tseslint from 'typescript-eslint'

const EMOJI = String.raw`\p{Extended_Pictographic}`

export default defineConfig(
  {
    // .zcode：工作流运行时的 harness 产物目录（非项目源码），与 dist/docs 同类，不参与 lint。
    ignores: ['dist', 'coverage', 'playwright-report', 'test-results', 'docs', '资料参考', '.zcode'],
  },
  {
    files: ['**/*.{ts,tsx}'],
    extends: [js.configs.recommended, ...tseslint.configs.recommendedTypeChecked],
    languageOptions: {
      ecmaVersion: 2022,
      globals: globals.browser,
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...reactHooks.configs['recommended-latest'].rules,
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
      // 禁止界面代码出现表情符号：字符串、模板字符串、JSX 属性与 JSX 文本。
      'no-restricted-syntax': [
        'error',
        {
          selector: `Literal[value=/${EMOJI}/u], TemplateElement[value.raw=/${EMOJI}/u], JSXText[value=/${EMOJI}/u]`,
          message: '界面代码中不得出现表情符号。',
        },
      ],
    },
  },
  {
    files: ['**/*.{js,mjs,cjs}'],
    extends: [js.configs.recommended],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: globals.node,
    },
  },
  eslintConfigPrettier,
)
