import { notesApiEnabled } from './notes.js';

const presenterPage = `<!doctype html>
<html lang="cs">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Requiem za frontend · Poznámky řečníka</title>
  <style>
    :root { color-scheme: dark; font-family: system-ui, sans-serif; color: #f3efdf; background: #17251f; }
    * { box-sizing: border-box; }
    body { margin: 0; }
    main { display: grid; grid-template-rows: auto minmax(0,1fr) auto; height: 100vh; height: 100dvh; max-width: 72rem; margin: auto; }
    header, footer { display: flex; flex-wrap: wrap; align-items: center; gap: .7rem 1.1rem; padding: 1.05rem clamp(1rem, 4vw, 3rem); }
    header { border-bottom: 1px solid #47554c; }
    header strong { font-weight: 600; }
    .clock { margin-inline-start: auto; display: flex; flex-wrap: wrap; align-items: center; gap: .5rem .7rem; }
    .pace { display: grid; gap: .08rem; padding-inline-start: .75rem; border-inline-start: 1px solid #617366; font-variant-numeric: tabular-nums; }
    #schedule { font-size: .93rem; font-weight: 650; white-space: nowrap; }
    #plan { color: #b2c3b6; font-size: .76rem; }
    .pace[data-pace="ahead"] #schedule { color: #cae4ac; }
    .pace[data-pace="late"] #schedule { color: #ffb298; }
    .sr-only { position: absolute; block-size: 1px; inline-size: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
    time, #index { font: 600 1rem ui-monospace, monospace; font-variant-numeric: tabular-nums; }
    .clock button { font-size: .83rem; padding: .45rem .65rem; }
    section { padding: clamp(1.4rem, 4vw, 3rem); overflow-y: auto; scrollbar-color: #728278 #17251f; }
    #chapter, .next-caption { color: #b2c3b6; font-size: .85rem; }
    h1 { font: normal clamp(2rem, 5.5vw, 4.5rem)/1.07 Georgia, serif; margin: .55rem 0 1.15rem; }
    .notes-editor { max-width: 65ch; }
    .notes-bar {
      display: flex; flex-wrap: wrap; align-items: center; gap: .4rem .75rem;
      margin-bottom: .45rem; font-size: .8rem; color: #b2c3b6;
    }
    #note-file { font: 500 .78rem ui-monospace, monospace; color: #b2c3b6; }
    #save-status { font-size: .8rem; color: #b2c3b6; }
    #save-status[data-state="dirty"] { color: #ffb298; font-weight: 600; }
    #save-status[data-state="saved"] { color: #cae4ac; font-weight: 600; }
    #save-status[data-state="error"] { color: #ffb298; font-weight: 600; }
    .notes-actions { margin-inline-start: auto; display: flex; flex-wrap: wrap; gap: .35rem; }
    .notes-actions button { font-size: .8rem; padding: .35rem .65rem; }
    #save[data-dirty="true"] { background: #dce9a7; color: #17251f; border-color: #dce9a7; font-weight: 600; }
    #notes {
      display: block; width: calc(100% + 1.2rem); margin: 0 -.6rem;
      padding: .45rem .6rem;
      font: inherit; line-height: 1.52; font-size: clamp(1.05rem, 2.3vw, 1.5rem);
      color: inherit; background: transparent;
      border: 1px solid transparent; border-radius: .4rem;
      overflow-wrap: anywhere; resize: none; overflow: hidden;
      min-height: 4.5em;
      transition: border-color .15s ease, background-color .15s ease;
    }
    #notes:hover { border-color: #47554c; background: #1c2d26; }
    #notes:focus { border-color: #8ea692; background: #1c2d26; outline: 2px solid #d5e984; outline-offset: 2px; }
    footer { border-top: 1px solid #47554c; align-items: end; }
    .selection { min-width: 0; flex: 1 1 13rem; }
    .selection label { display: block; color: #b2c3b6; font-size: .8rem; margin-bottom: .3rem; }
    button, select { font: inherit; color: inherit; background: #243a2e; border: 1px solid #6f8172; border-radius: .35rem; padding: .55rem .85rem; }
    button { cursor: pointer; }
    button:disabled { opacity: .4; cursor: default; }
    button:focus-visible, select:focus-visible { outline: 3px solid #d5e984; outline-offset: 2px; }
    select { width: 100%; }
    nav { display: flex; gap: .35rem; }
    #next { background: #dce9a7; color: #17251f; }
    .upcoming { margin-top: 1.7rem; padding-top: 1rem; border-top: 1px solid #47554c; }
    #next-label { margin-inline-start: .5rem; }
    @media(max-width: 670px) { .clock { margin-inline-start: 0; flex-basis: 100%; } }
    @media(max-width: 420px) { .clock { margin-inline-start: 0; } header, footer { gap: .5rem; } }
  </style>
</head>
<body>
  <main>
    <header>
      <strong>Poznámky řečníka</strong>
      <span id="index"></span>
      <div class="clock">
        <time id="clock" aria-label="Stopky">00:00</time>
        <div class="pace" id="pace" title="Odchylka při příchodu na obraz vůči jeho plánovanému začátku. Po vyčerpání času pro tento obraz se náskok zmenšuje nebo skluz roste.">
          <span id="schedule" role="timer" aria-live="off">Před začátkem</span>
          <span id="plan"></span>
        </div>
        <span class="sr-only" id="pace-change" role="status"></span>
        <button id="timer" type="button">Spustit</button>
        <button id="reset" type="button">Vynulovat</button>
      </div>
    </header>
    <section id="reading" aria-labelledby="current">
      <div id="chapter"></div>
      <h1 id="current"></h1>
      <div class="notes-editor">
        <div class="notes-bar">
          <code id="note-file"></code>
          <span id="save-status" role="status" aria-live="polite"></span>
          <div class="notes-actions">
            <button id="revert" type="button" hidden>Zahodit</button>
            <button id="save" type="button" disabled title="Uložit poznámku (Ctrl+S)">Uložit</button>
            <button id="download" type="button" hidden title="Stáhnout jako .md soubor">Stáhnout .md</button>
          </div>
        </div>
        <textarea id="notes" aria-label="Poznámky řečníka (Markdown)" spellcheck="true"></textarea>
      </div>
      <div class="upcoming"><span class="next-caption">Dále</span><strong id="next-label"></strong></div>
    </section>
    <footer>
      <div class="selection">
        <label for="chooser">Přejít na obraz</label>
        <select id="chooser"></select>
      </div>
      <nav aria-label="Ovládání prezentace">
        <button id="prev" type="button">← Zpět</button>
        <button id="next" type="button">Dál →</button>
      </nav>
    </footer>
  </main>
</body>
</html>`;

function timeLabel(seconds) {
  const minutes = Math.floor(seconds / 60);
  return String(minutes).padStart(2, '0') + ':' + String(seconds % 60).padStart(2, '0');
}

function plannedSlots(beats) {
  const slots = beats.map(({ note, plannedTime = note }) => {
    const match = /^\s*(\d+):([0-5]\d)(?:\s*[–—-]\s*(\d+):([0-5]\d))?(?=[.\s]|$)/.exec(plannedTime);
    if (!match) return null;
    const seconds = (minutes, part) => Number(minutes) * 60 + Number(part);
    return { start: seconds(match[1], match[2]), end: match[3] ? seconds(match[3], match[4]) : null };
  });
  let nextStart = null;
  for (let i = slots.length - 1; i >= 0; i--) {
    const slot = slots[i];
    if (!slot) continue;
    slot.end ??= nextStart;
    nextStart = slot.start;
  }
  return slots;
}

function normalizeText(text) {
  return String(text ?? '').replace(/\r\n?/g, '\n');
}

export function createPresenter({ beats, chapters, parts, go, getIndex, notify, onNoteChange }) {
  const partOf = chapter => parts[chapter.part - 1];
  let popup = null;
  let elements = null;
  let displayed = -1;
  let elapsed = 0;
  let startedAt = null;
  let timerTouched = false;
  let slots = plannedSlots(beats);
  let openingCue = slots.findIndex(Boolean);
  let timingIndex = -1;
  let entrySecond = 0;
  let saving = false;
  let statusResetTimer = null;
  const drafts = new Map();

  function refreshSlots() {
    slots = plannedSlots(beats);
    openingCue = slots.findIndex(Boolean);
    if (elements && displayed >= 0) {
      const slot = slots[displayed];
      elements.plan.textContent = slot ? 'Plán ' + timeLabel(slot.start) +
        (slot.end === null ? '' : '–' + timeLabel(slot.end)) : '';
      updateClock();
    }
    onNoteChange?.();
  }

  function resizeNotes() {
    if (!elements) return;
    const el = elements.notes;
    const scrollTop = elements.reading.scrollTop;
    el.style.height = 'auto';
    el.style.height = Math.max(el.scrollHeight, 96) + 'px';
    elements.reading.scrollTop = scrollTop;
  }

  function currentBeat() {
    return displayed >= 0 ? beats[displayed] : null;
  }

  function isDirty(beat = currentBeat()) {
    return Boolean(beat && drafts.has(beat.noteId) && drafts.get(beat.noteId) !== beat.note);
  }

  function setStatus(text, state = 'idle') {
    if (!elements) return;
    clearTimeout(statusResetTimer);
    elements['save-status'].textContent = text;
    elements['save-status'].dataset.state = state;
  }

  function defaultStatus() {
    const otherDrafts = Array.from(drafts.entries()).filter(([id, val]) => {
      const b = beats.find(item => item.noteId === id);
      return b && b.note !== val;
    }).length;
    if (otherDrafts > 0) {
      return `Neuložené změny na jiném obrazu (${otherDrafts})`;
    }
    return notesApiEnabled
      ? 'Klikni pro úpravu · Ctrl+S uloží do .md'
      : 'Offline režim · pro ukládání do projektu spusť npm run dev';
  }

  function updateEditorControls(keepStatus = false) {
    if (!elements) return;
    const beat = currentBeat();
    if (!beat) return;
    const dirty = isDirty(beat);
    elements['note-file'].textContent = beat.noteFile ?? '';
    elements.save.disabled = saving || !dirty;
    elements.save.dataset.dirty = String(dirty);
    elements.revert.hidden = !dirty || saving;
    elements.download.hidden = notesApiEnabled;
    if (!keepStatus) {
      if (saving) {
        setStatus('Ukládám…', 'saving');
      } else if (dirty) {
        setStatus('Neuložené změny · Ctrl+S uloží', 'dirty');
      } else {
        setStatus(defaultStatus(), 'idle');
      }
    }
  }

  async function saveCurrentNote() {
    const beat = currentBeat();
    if (!beat || !elements || saving) return;
    const content = normalizeText(elements.notes.value);
    if (content === beat.note) {
      drafts.delete(beat.noteId);
      updateEditorControls();
      return;
    }

    if (!notesApiEnabled) {
      beat.note = content;
      drafts.delete(beat.noteId);
      refreshSlots();
      updateEditorControls(true);
      setStatus('Uloženo jen pro tuto relaci (spusť npm run dev nebo stáhni .md)', 'saved');
      return;
    }

    saving = true;
    updateEditorControls();
    try {
      const response = await fetch(`/api/notes/${encodeURIComponent(beat.noteId)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(payload.error || `HTTP ${response.status}`);
      }
      const savedContent = typeof payload.content === 'string' ? payload.content : content;
      beat.note = savedContent;
      if (elements && currentBeat()?.noteId === beat.noteId) {
        if (normalizeText(elements.notes.value) === content) {
          drafts.delete(beat.noteId);
          elements.notes.value = savedContent;
          resizeNotes();
        }
      } else if (drafts.get(beat.noteId) === content) {
        drafts.delete(beat.noteId);
      }
      refreshSlots();
      saving = false;
      updateEditorControls(true);
      setStatus(`Uloženo do ${payload.file || beat.noteFile}`, 'saved');
      statusResetTimer = setTimeout(() => {
        if (elements && !isDirty()) updateEditorControls();
      }, 3200);
    } catch (error) {
      saving = false;
      updateEditorControls(true);
      setStatus(`Nepodařilo se uložit: ${error.message}`, 'error');
    }
  }

  function downloadCurrentNote() {
    const beat = currentBeat();
    if (!beat || !elements || !popup) return;
    const text = normalizeText(elements.notes.value);
    const blob = new Blob([text.length ? text + '\n' : ''], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = popup.document.createElement('a');
    link.href = url;
    link.download = `${beat.noteId}.md`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function applyExternalNote(noteId, content) {
    const beat = beats.find(item => item.noteId === noteId);
    if (!beat) return;
    const normalized = normalizeText(content);
    if (beat.note === normalized) return;
    beat.note = normalized;
    refreshSlots();
    if (!elements || currentBeat()?.noteId !== noteId) return;
    if (!drafts.has(noteId)) {
      elements.notes.value = normalized;
      resizeNotes();
      updateEditorControls(true);
      setStatus(`Aktualizováno z ${beat.noteFile}`, 'saved');
      statusResetTimer = setTimeout(() => {
        if (elements && !isDirty()) updateEditorControls();
      }, 2400);
    }
  }

  function elapsedSeconds() {
    const milliseconds = elapsed + (startedAt === null ? 0 : performance.now() - startedAt);
    return Math.floor(milliseconds / 1000);
  }

  function updateClock() {
    if (!elements) return;
    const now = elapsedSeconds();
    elements.clock.textContent = timeLabel(now);
    elements.timer.textContent = startedAt === null ? 'Spustit' : 'Pozastavit';
    const slot = slots[timingIndex];
    const arrival = slot ? entrySecond - slot.start : 0;
    // Keep the arrival delta through the planned duration. Every extra second
    // spent on this beat then eats a second of lead or adds a second of delay.
    const drift = slot?.end != null ? Math.max(arrival, now - slot.end) : arrival;
    const state = !slot ? 'ready' : drift < 0 ? 'ahead' : drift > 0 ? 'late' : 'on-time';
    const descriptions = { ready: 'Před začátkem', ahead: 'Napřed o', late: 'Pozadu o', 'on-time': 'Podle plánu' };
    const label = drift ? descriptions[state] + ' ' + timeLabel(Math.abs(drift)) : descriptions[state];
    if (elements.schedule.textContent !== label) elements.schedule.textContent = label;
    if (state !== elements.pace.dataset.pace) {
      elements.pace.dataset.pace = state;
      elements['pace-change'].textContent = label;
    }
  }

  function sync() {
    const index = getIndex();
    if (openingCue >= 0 && index >= openingCue && !timerTouched) {
      startedAt = performance.now();
      timerTouched = true;
    }
    // Capture the cue in the deck window even when no notes popup is open.
    if (timingIndex !== index) {
      timingIndex = index;
      entrySecond = elapsedSeconds();
    }
    if (!popup || popup.closed || !elements || displayed === index) return;
    const beat = beats[index];
    displayed = index;
    elements.index.textContent = `${index + 1} / ${beats.length}`;
    const chapter = chapters[beat.chapter - 1];
    const part = partOf(chapter);
    elements.chapter.textContent = `${part.numeral}. ${part.name} · ${beat.chapter}. ${chapter.name}`;
    elements.current.textContent = beat.label;
    elements.notes.value = drafts.has(beat.noteId) ? drafts.get(beat.noteId) : beat.note;
    resizeNotes();
    updateEditorControls();
    const slot = slots[index];
    elements.plan.textContent = slot ? 'Plán ' + timeLabel(slot.start) +
      (slot.end === null ? '' : '–' + timeLabel(slot.end)) : '';
    elements['next-label'].textContent = beats[index + 1]?.label ?? 'Konec hlášení';
    elements.chooser.value = String(index);
    elements.prev.disabled = index === 0;
    elements.next.disabled = index === beats.length - 1;
    elements.reading.scrollTop = 0;
    updateClock();
  }

  function open() {
    if (popup && !popup.closed && elements) {
      popup.focus();
      sync();
      return;
    }
    popup = window.open('about:blank', '_blank', 'popup,width=910,height=760,resizable=yes,scrollbars=yes');
    if (!popup) {
      notify('Povol v prohlížeči otevření okna s poznámkami a zkus to znovu.');
      return;
    }
    const doc = popup.document;
    doc.open();
    doc.write(presenterPage);
    doc.close();
    elements = Object.fromEntries(Array.from(doc.querySelectorAll('[id]'), el => [el.id, el]));
    displayed = -1;

    const groups = chapters.map((chapter, index) => {
      const group = doc.createElement('optgroup');
      group.label = `${partOf(chapter).numeral} · ${index + 1}. ${chapter.name}`;
      elements.chooser.append(group);
      return group;
    });
    for (const [index, beat] of beats.entries()) {
      const option = doc.createElement('option');
      option.value = String(index);
      option.textContent = `${index + 1}. ${beat.label}`;
      groups[beat.chapter - 1].append(option);
    }
    const jump = index => {
      go(Math.max(0, Math.min(beats.length - 1, index)));
      sync();
    };
    elements.prev.addEventListener('click', () => jump(getIndex() - 1));
    elements.next.addEventListener('click', () => jump(getIndex() + 1));
    elements.chooser.addEventListener('change', () => {
      jump(Number(elements.chooser.value));
      elements.chooser.blur();
    });
    elements.notes.addEventListener('input', () => {
      const beat = currentBeat();
      if (!beat) return;
      const value = normalizeText(elements.notes.value);
      if (value === beat.note) drafts.delete(beat.noteId);
      else drafts.set(beat.noteId, value);
      resizeNotes();
      updateEditorControls();
    });
    elements.save.addEventListener('click', () => saveCurrentNote());
    elements.revert.addEventListener('click', () => {
      const beat = currentBeat();
      if (!beat) return;
      drafts.delete(beat.noteId);
      elements.notes.value = beat.note;
      resizeNotes();
      updateEditorControls();
    });
    elements.download.addEventListener('click', () => downloadCurrentNote());
    elements.timer.addEventListener('click', () => {
      timerTouched = true;
      if (startedAt === null) {
        startedAt = performance.now();
      } else {
        elapsed += performance.now() - startedAt;
        startedAt = null;
      }
      updateClock();
    });
    elements.reset.addEventListener('click', () => {
      elapsed = 0;
      entrySecond = 0;
      if (!slots[timingIndex]) {
        // A reset on the title or programme prepares a fresh performance.
        timerTouched = false;
        startedAt = null;
      } else if (startedAt !== null) {
        startedAt = performance.now();
      }
      updateClock();
    });
    doc.addEventListener('keydown', event => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's') {
        event.preventDefault();
        saveCurrentNote();
        return;
      }
      if (event.target === elements.notes) {
        if (event.key === 'Escape') {
          event.preventDefault();
          elements.notes.blur();
        }
        return;
      }
      if (event.ctrlKey || event.metaKey || event.altKey || event.target.closest?.('select')) return;
      if (event.key.toLowerCase() === 'e' && !event.target.closest?.('button')) {
        event.preventDefault();
        elements.notes.focus();
        return;
      }
      if (event.key === ' ' && event.target.closest?.('button')) return;
      const current = getIndex();
      const targets = {
        ArrowLeft: current - 1, PageUp: current - 1,
        ArrowRight: current + 1, PageDown: current + 1, ' ': current + 1,
        Home: 0, End: beats.length - 1,
      };
      if (!Object.hasOwn(targets, event.key)) return;
      event.preventDefault();
      if (!event.repeat) jump(targets[event.key]);
    });
    const child = popup;
    child.addEventListener('resize', resizeNotes);
    child.addEventListener('beforeunload', event => {
      if (drafts.size > 0) {
        event.preventDefault();
        event.returnValue = '';
      }
    });
    const closeWithDeck = () => { if (!child.closed) child.close(); };
    window.addEventListener('pagehide', closeWithDeck, { once: true });
    child.addEventListener('pagehide', () => {
      window.removeEventListener('pagehide', closeWithDeck);
      if (popup === child) {
        popup = null;
        elements = null;
        displayed = -1;
      }
    }, { once: true });
    child.setInterval(updateClock, 250);
    sync();
    child.focus();
  }

  return { open, sync, applyExternalNote };
}
