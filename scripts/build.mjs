import { build } from 'esbuild';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { readAllNotes } from './notes-io.mjs';

// Bundle the player and fonts into one file for projectors without a connection.
const posters = {};
for (const name of await readdir('src/stills').catch(() => [])) {
  if (name.endsWith('.webp')) {
    posters[name.slice(0, -5)] = 'data:image/webp;base64,' +
      (await readFile(resolve('src/stills', name))).toString('base64');
  }
}
const notes = await readAllNotes();
const result = await build({
  entryPoints: ['src/main.js'], bundle: true, minify: true, write: false,
  outdir: 'out', format: 'iife', target: 'es2020', legalComments: 'inline',
  define: {
    __STILLS__: JSON.stringify(posters),
    __NOTES__: JSON.stringify(notes),
    __NOTES_API__: 'false',
  },
  loader: { '.woff2': 'dataurl', '.woff': 'dataurl', '.webp': 'dataurl', '.mp4': 'dataurl' },
});
const js = result.outputFiles.find(file => file.path.endsWith('.js')).text;
const css = result.outputFiles.find(file => file.path.endsWith('.css')).text;
const template = await readFile('src/player.html', 'utf8');
const licenses = await Promise.all(['three', '@fontsource/instrument-serif', '@fontsource/ibm-plex-mono', '@fontsource/dm-sans'].map(async pkg =>
  pkg + '\n' + await readFile('node_modules/' + pkg + '/LICENSE', 'utf8')));
await writeFile('index.html', template.replace('<!-- styles -->', () => '<style>' + css + '</style>')
  .replace('<!-- player -->', () => '<script>' + js.replace(/<\/script/gi, '<\\/script') + '</script>')
  .replace('<!-- licenses -->', () => '<script type="text/plain" id="licenses">' + licenses.join('\n\n') + '</script>'));
