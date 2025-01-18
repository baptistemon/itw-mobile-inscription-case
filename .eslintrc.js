// @ts-check

const { defineConfig } = require('eslint-define-config');

module.exports = defineConfig({
  extends: [
    // see source: https://github.com/bamlab/react-native-project-config/blob/main/packages/eslint-plugin/lib/configs/recommended.js
    'plugin:@bam.tech/recommended',
  ],
  rules: {
    'no-restricted-imports': [
      'error',
      {
        paths: [
          {
            name: '@tanstack/zod-form-adapter',
            importNames: ['zodValidator'],
            message: "Use 'firstErrorOnlyZodValidator' instead",
          },
          {
            name: 'react-native',
            importNames: ['ScrollView'],
            message:
              "Use 'ScrollView' from '#shared/components/ScrollView/ScrollView' instead",
          },
          {
            name: '@bam.tech/react-native-screen-sizer',
            message: 'Only use methods from the ScreenSizerService',
          },
        ],
      },
    ],
    'react/self-closing-comp': 'error',
  },
  overrides: [
    {
      // test files
      files: ['**/*.test.ts', '**/*.test.tsx', '__mocks__/**', '**/jest-*'],
      extends: 'plugin:@bam.tech/tests',
      rules: {
        'jest/no-restricted-matchers': [
          'error',
          {
            toMatchSnapshot:
              'Use toMatchComponentSnapshot for components and toMatchInlineSnapshot otherwise',
          },
        ],
      },
    },
  ],
  ignorePatterns: ['expo-env.d.ts'],
});
