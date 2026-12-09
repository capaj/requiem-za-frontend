import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

export const NOTES_DIR = resolve('notes');

export function isValidNoteId(id) {
  return typeof id === 'string' && /^[a-z0-9][a-z0-9-]*$/.test(id);
}

export function normalizeNote(text) {
  return String(text ?? '').replace(/\r\n?/g, '\n').replace(/\n$/, '');
}

export async function readNote(id) {
  if (!isValidNoteId(id)) throw new Error(`Invalid note id: ${id}`);
  const raw = await readFile(resolve(NOTES_DIR, `${id}.md`), 'utf8');
  return normalizeNote(raw);
}

export async function readAllNotes() {
  const entries = await readdir(NOTES_DIR).catch(() => []);
  const notes = {};
  for (const name of entries.sort()) {
    if (!name.endsWith('.md')) continue;
    const id = name.slice(0, -3);
    if (!isValidNoteId(id)) continue;
    notes[id] = await readNote(id);
  }
  return notes;
}

export async function writeNote(id, content) {
  if (!isValidNoteId(id)) throw new Error(`Invalid note id: ${id}`);
  await mkdir(NOTES_DIR, { recursive: true });
  const normalized = normalizeNote(content);
  const filePath = resolve(NOTES_DIR, `${id}.md`);
  await writeFile(filePath, normalized.length ? `${normalized}\n` : '', 'utf8');
  return { id, file: `notes/${id}.md`, content: normalized };
}
