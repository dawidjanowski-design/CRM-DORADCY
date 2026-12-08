import type { Preview } from '@storybook/react'
import { TooltipProvider } from '../src/components/ui/tooltip'
import '../src/styles/storybook.css'

const preview: Preview = {
  parameters: {
    layout: 'padded',
    controls: { matchers: { color: /(background|color)$/i } },
    backgrounds: {
      default: 'karta',
      values: [
        { name: 'karta', value: '#FFFFFF' },
        { name: 'tło aplikacji', value: '#F9F9F9' },
      ],
    },
    options: { storySort: { order: ['Wprowadzenie', 'Tokeny', ['Kolory', 'Stany', 'Paleta bazowa'], 'Komponenty', 'Wzorce', 'Ekrany'] } },
  },
  decorators: [Story => <TooltipProvider delayDuration={200}><Story /></TooltipProvider>],
}
export default preview
