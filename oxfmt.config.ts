import { defineConfig } from 'oxfmt';

export default defineConfig({
  ignorePatterns: ['**/*.gen.*', 'pnpm-lock.yaml', 'pnpm-workspace.yaml', 'skills-lock.json'],
  trailingComma: 'es5',
  tabWidth: 2,
  semi: true,
  singleQuote: true,
  endOfLine: 'lf',
  quoteProps: 'consistent',
  sortTailwindcss: {},
  printWidth: 120,
  sortPackageJson: true,
  sortImports: {
    customGroups: [
      { groupName: 'components', elementNamePattern: ['@/components/**'] },
      { groupName: 'content', elementNamePattern: ['@/content/**'] },
      { groupName: 'lib', elementNamePattern: ['@/lib/**'] },
      { groupName: 'types', elementNamePattern: ['@/types', '@/types/**'] },
    ],
    groups: [
      'type-import',
      ['value-builtin', 'value-external'],
      'types',
      { newlinesBetween: false },
      'lib',
      { newlinesBetween: true },
      'components',
      { newlinesBetween: true },
      'content',
      'type-internal',
      'value-internal',
      ['type-parent', 'type-sibling', 'type-index'],
      ['value-parent', 'value-sibling', 'value-index'],
      'unknown',
    ],
  },
});
