import { addons } from '@storybook/manager-api'
import { create } from '@storybook/theming/create'

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'MS DOS · design system',
    colorPrimary: '#1A1A1A',
    colorSecondary: '#2F7BF6',
    appBg: '#F9F9F9',
    appContentBg: '#FFFFFF',
    appBorderColor: '#EEEFF2',
    fontBase: '"Inter", ui-sans-serif, system-ui, sans-serif',
    textColor: '#222222',
  }),
})
