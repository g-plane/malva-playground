import '@unocss/reset/tailwind.css'
import { mount } from 'svelte'
import App from './App.svelte'

self.MonacoEnvironment = {
  getWorker(_, label) {
    switch (label) {
      case 'css':
      case 'scss':
      case 'sass':
      case 'less': {
        return new Worker(
          new URL('monaco-editor/language/css/css.worker.js', import.meta.url),
          { type: 'module' },
        )
      }
      case 'json':
      case 'jsonc': {
        return new Worker(
          new URL('monaco-editor/language/json/json.worker.js', import.meta.url),
          { type: 'module' },
        )
      }
      default: {
        return new Worker(
          new URL('monaco-editor/editor/editor.worker.js', import.meta.url),
          { type: 'module' },
        )
      }
    }
  },
}

const app = mount(App, {
  target: document.querySelector('#app')!,
})

export default app
