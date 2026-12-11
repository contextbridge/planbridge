import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { StorybookConfig } from '@storybook/react-vite';

const skipDemo = process.env.SKIP_DEMO_STORIES === 'true';

const config: StorybookConfig = {
  stories: skipDemo
    ? [
        '../../annotation/src/**/!(*.demo).stories.@(js|jsx|mjs|ts|tsx)',
        '../../review/src/**/!(*.demo).stories.@(js|jsx|mjs|ts|tsx)',
      ]
    : ['../../annotation/src/**/*.stories.@(js|jsx|mjs|ts|tsx)', '../../review/src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: [],
  framework: getAbsolutePath('@storybook/react-vite'),
  storySorts: [{ method: 'alphabetical' }],
};
export default config;

// Storybook needs absolute package paths when it runs inside a monorepo.
function getAbsolutePath(value: string): string {
  return dirname(fileURLToPath(import.meta.resolve(`${value}/package.json`)));
}
