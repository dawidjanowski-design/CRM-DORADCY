import path from 'node:path'
import type { StorybookConfig } from '@storybook/react-vite'

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-essentials', '@storybook/addon-a11y'],
  framework: { name: '@storybook/react-vite', options: {} },
  docs: { autodocs: 'tag' },
  // tokeny leżą piętro wyżej, w ../design-system: pozwól Vite je czytać
  viteFinal: async cfg => {
    cfg.server ??= {}
    cfg.server.fs ??= {}
    cfg.server.fs.allow = [...(cfg.server.fs.allow ?? []), path.resolve(__dirname, '../..')]
    return cfg
  },
}
export default config
