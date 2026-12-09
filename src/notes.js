// Bundled from notes/*.md by scripts/build.mjs (__NOTES__) or served fresh
// from disk by the Vite dev server (vite.config.js).
export const notes = typeof __NOTES__ !== 'undefined' ? __NOTES__ : {};
export const notesApiEnabled = typeof __NOTES_API__ !== 'undefined' ? __NOTES_API__ : false;
export function onNoteUpdate() {}
