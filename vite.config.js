import { defineConfig } from 'vite';
import { readFile, readdir } from 'node:fs/promises';
import { basename, resolve } from 'node:path';
import { NOTES_DIR, isValidNoteId, readAllNotes, readNote, writeNote } from './scripts/notes-io.mjs';

// Development server for the deck. `npm run build` still produces the single
// offline index.html with esbuild; this only serves src/ with hot reload.
// The built index.html in the root is ignored: / serves src/player.html with
// the module entry in place of the inlined bundle.
const stills = Object.fromEntries((await readdir('src/stills').catch(() => []))
  .filter(name => name.endsWith('.webp'))
  .map(name => [name.slice(0, -5), '/src/stills/' + name]));

const notesModulePath = resolve('src/notes.js');
const MAX_BODY_BYTES = 1024 * 1024;

function readJsonBody(req) {
  return new Promise((resolveBody, rejectBody) => {
    let size = 0;
    const chunks = [];
    req.on('data', chunk => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        rejectBody(Object.assign(new Error('Payload too large'), { statusCode: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        resolveBody(JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'));
      } catch {
        rejectBody(Object.assign(new Error('Invalid JSON'), { statusCode: 400 }));
      }
    });
    req.on('error', rejectBody);
  });
}

function sendJson(res, status, data) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(data));
}

function invalidateNotesModule(server) {
  const mods = server.moduleGraph.getModulesByFile(notesModulePath);
  if (!mods) return;
  for (const mod of mods) server.moduleGraph.invalidateModule(mod);
}

function player() {
  return {
    name: 'requiem-player',
    async load(id) {
      if (id.split('?')[0] !== notesModulePath) return null;
      const notes = await readAllNotes();
      return [
        `export const notes = ${JSON.stringify(notes)};`,
        'export const notesApiEnabled = true;',
        'export function onNoteUpdate(listener) {',
        '  if (import.meta.hot) {',
        '    import.meta.hot.on("requiem:note-updated", listener);',
        '  }',
        '}',
      ].join('\n') + '\n';
    },
    handleHotUpdate({ file }) {
      if (file.startsWith(NOTES_DIR + '/')) return [];
    },
    configureServer(server) {
      server.watcher.add(NOTES_DIR);

      const broadcastNote = async filePath => {
        if (!filePath.startsWith(NOTES_DIR + '/') || !filePath.endsWith('.md')) return;
        const id = basename(filePath, '.md');
        if (!isValidNoteId(id)) return;
        invalidateNotesModule(server);
        try {
          const content = await readNote(id);
          server.ws.send({
            type: 'custom',
            event: 'requiem:note-updated',
            data: { id, content },
          });
        } catch {
          // Ignore transient read errors while editors save atomically.
        }
      };

      server.watcher.on('change', broadcastNote);
      server.watcher.on('add', broadcastNote);

      server.middlewares.use(async (req, res, next) => {
        const path = req.url.split(/[?#]/)[0];

        if (path === '/api/notes' && req.method === 'GET') {
          try {
            return sendJson(res, 200, { writable: true, notes: await readAllNotes() });
          } catch (error) {
            return sendJson(res, 500, { error: error.message });
          }
        }

        if (path.startsWith('/api/notes/') && (req.method === 'PUT' || req.method === 'POST')) {
          const id = decodeURIComponent(path.slice('/api/notes/'.length));
          if (!isValidNoteId(id)) return sendJson(res, 400, { error: 'Invalid note id' });
          try {
            const body = await readJsonBody(req);
            if (typeof body.content !== 'string') {
              return sendJson(res, 400, { error: 'Missing string content' });
            }
            const saved = await writeNote(id, body.content);
            invalidateNotesModule(server);
            return sendJson(res, 200, { ok: true, ...saved });
          } catch (error) {
            return sendJson(res, error.statusCode || 500, { error: error.message });
          }
        }

        if (path !== '/' && path !== '/index.html') return next();
        try {
          const template = await readFile('src/player.html', 'utf8');
          const html = await server.transformIndexHtml(req.url, template
            .replace('<!-- styles -->', '')
            .replace('<!-- player -->', '<script type="module" src="/src/main.js"></script>')
            .replace('<!-- licenses -->', ''));
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end(html);
        } catch (error) {
          next(error);
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [player()],
  define: { __STILLS__: JSON.stringify(stills) },
  // Only the source entry; never crawl the 32 MB built index.html.
  optimizeDeps: { entries: ['src/main.js'] },
  server: { open: true },
});
