import { writeFile } from 'node:fs/promises'
import { build } from 'esbuild'

const result = await build({
  entryPoints: ['client/index.js'],
  bundle: true,
  format: 'cjs',
  platform: 'browser',
  target: ['es2022'],
  external: ['react'],
  minify: true,
  write: false,
})

const body = result.outputFiles[0].text.trim()
const bundle = `window.__ModuleLoader__.load({id:'dsh-paper-trail',factory:require=>{var module={exports:{}};var exports=module.exports;${body};return module.exports}});\n`
await writeFile(new URL('../client.js', import.meta.url), bundle)
console.log('Built client.js for dsh-paper-trail')
