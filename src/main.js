import './style.css';
import { beats, chapters, parts } from './beats.js';
import { onNoteUpdate } from './notes.js';
import { createStage } from './stage.js';
import { createPresenter } from './presenter.js';
import { createSound } from './sound.js';
import { historySlide } from './history.js';
import { craftSlide } from './craft.js';
import { landSlide } from './land.js';
import { riteSlide } from './rites.js';
import { heirSlide } from './heirs.js';
import { afterlifeSlide } from './afterlife.js';
import deathClip from '../demo/frontendisti-tropic-thunder.mp4';

const $ = id => document.getElementById(id);
const player = $('player'), surface = $('stage'), copy = $('copy'), overview = $('overview');
const stage = createStage($('visual'));
const sound = createSound();
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const two = n => String(n).padStart(2,'0');
const starts = chapters.map((_,i) => beats.findIndex(beat => beat.chapter === i+1));
// Each chapter starts at the first planned time in its speaker's notes.
const plannedAt = beat => /^\s*(\d+:[0-5]\d)/.exec(beat.plannedTime ?? beat.note)?.[1];
const chapterTime = i => beats.filter(beat => beat.chapter === i+1).map(plannedAt).find(Boolean) ?? '';
const partOf = beat => parts[chapters[beat.chapter-1].part-1];

const paths = {
  overview: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  notes: '<rect x="3" y="4" width="18" height="14" rx="1.5"/><path d="M8 21h8m-4-3v3M7 8h10M7 12h7"/>',
  mute: '<path d="M3 9h4l5-4v14l-5-4H3zm13 1 5 5m0-5-5 5"/>',
  sound: '<path d="M3 9h4l5-4v14l-5-4H3zm13-.5a5 5 0 0 1 0 7m3-10a9 9 0 0 1 0 13"/>',
  full: '<path d="M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6"/>',
  prev: '<path d="M20 12H4m7-7-7 7 7 7"/>', next: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
  close: '<path d="m5 5 14 14m0-14L5 19"/>',
};
function icon(name) {return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">' + paths[name] + '</svg>'}
document.querySelectorAll('[data-action]').forEach(button => {
  button.innerHTML = icon(button.dataset.action === 'sound' ? 'mute' : button.dataset.action);
});
document.querySelector('.radio-symbol').innerHTML = '<svg viewBox="0 0 36 28" aria-hidden="true" fill="currentColor"><path d="M1 12h3v4H1zm5-5h3v14H6zm5-5h3v24h-3zm5 7h3v10h-3zm5-8h3v26h-3zm5 5h3v16h-3zm5 5h3v6h-3z"/></svg>';
let index = -1, toastTimeout, historyStart = 0, clockTimer, fade, clip;
function refreshChapterTimes() {
  $('chapters').querySelectorAll('button[data-chapter-jump]').forEach(row => {
    const small = row.querySelector('small');
    if (small) small.textContent = chapterTime(Number(row.dataset.chapterJump) - 1);
  });
}
const presenter = createPresenter({beats, chapters, parts, go, getIndex: () => index, notify, onNoteChange: refreshChapterTimes});
onNoteUpdate(({ id, content }) => presenter.applyExternalNote(id, content));
function notify(message) {
  $('toast').textContent = message;
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => { $('toast').textContent=''; },2800);
}

function opening(beat) {
  switch (beat.kind) {
    case 'cover': return '<div class="cover"><div class="eyebrow">Přednáška pro frontendisty</div><h1><span>Requiem</span><em>za frontend</em></h1><div class="years" aria-label="1991 až 2026">1991<b></b>2026</div><p class="program">O řemesle, které nás živilo.</p></div>';
    case 'black': return '';
    case 'film': return '<video id="film" controls playsinline aria-label="Tropic Thunder"></video>';
    default: return null;
  }
}

// The 100-second life story runs from the birth to the estate. The order of
// service and the introduction before it give the speaker time to set it up.
const timed = beat => beat?.chapter === 2 && !['part','historyIntro'].includes(beat.kind);
function showClock(beat, old) {
  clearInterval(clockTimer);
  $('clock').hidden = !timed(beat);
  if (!timed(beat)) return;
  if (!timed(old)) historyStart = performance.now();
  const update = () => {
    const remaining = Math.max(0,100-Math.floor((performance.now()-historyStart)/1000));
    $('clock').textContent = remaining + ' s';
  };
  update(); clockTimer=setInterval(update,250);
}

function go(next, options = {}) {
  next = Math.max(0,Math.min(beats.length-1,next));
  if (!Number.isInteger(next) || next === index) return;
  const oldIndex = index;
  const old = beats[index];
  index = next;
  const beat = beats[index];
  player.dataset.kind = beat.kind;
  player.dataset.chapter = beat.chapter;
  player.dataset.part = chapters[beat.chapter-1].part;
  if (['black','gif'].includes(beat.kind) && player.contains(document.activeElement)) surface.focus({preventScroll:true});
  clip?.pause();
  copy.innerHTML = opening(beat) ?? historySlide(beat) ?? craftSlide(beat) ?? landSlide(beat) ??
    riteSlide(beat) ?? heirSlide(beat) ?? afterlifeSlide(beat) ?? '';
  clip = $('film');
  surface.setAttribute('aria-label','Obraz ' + (index+1) + ' z ' + beats.length + ' · ' + beat.label);
  showClock(beat,old);
  stage.show(beat);
  if (old && !options.silent && next > oldIndex) sound.cue(beat);
  else sound.stop();
  if (clip) {
    clip.muted = !sound.enabled;
    clip.src = deathClip;
    clip.play().catch(() => { /* The browser may require starting playback from the video controls. */ });
  }
  fade?.cancel();
  const sameExposure = old?.kind.startsWith('portrait') && beat.kind.startsWith('portrait');
  if (old && beat.kind !== old.kind && !reduced.matches && !sameExposure && !['black','film','gif'].includes(beat.kind)) {
    fade = copy.animate([{opacity:0,transform:'translateY(3px)'},{opacity:1,transform:'none'}],{duration:200,easing:'ease-out'});
  }
  $('chapter-number').textContent = partOf(beat).numeral;
  $('chapter-name').textContent = chapters[beat.chapter-1].name;
  $('count').textContent = two(index+1) + ' / ' + two(beats.length);
  document.querySelector('[data-action=prev]').disabled = index === 0;
  document.querySelector('[data-action=next]').disabled = index === beats.length-1;
  document.querySelectorAll('[data-chapter-jump]').forEach(button => {
    const n = Number(button.dataset.chapterJump);
    button.setAttribute('aria-current',String(n === beat.chapter));
    button.classList.toggle('past', n < beat.chapter);
  });
  try { history.replaceState(null,'','#' + (index+1)); } catch { /* sandboxed embeds */ }
  presenter.sync();
}
for (const [chapter,{name,part}] of chapters.entries()) {
  const button = document.createElement('button');
  button.dataset.chapterJump = chapter+1;
  button.setAttribute('aria-label',(chapter+1) + '. ' + name);
  button.title = name;
  // The track and the overview both open a gap where a new part begins.
  if (chapters[chapter-1]?.part !== part) {
    button.dataset.partStart = '';
    const heading = document.createElement('h3');
    heading.innerHTML = '<span>' + parts[part-1].numeral + '</span>' + parts[part-1].name;
    $('chapters').append(heading);
  }
  document.querySelector('.track').append(button);
  const row = button.cloneNode();
  row.innerHTML = '<span>' + two(chapter+1) + '</span>' + name + '<small>' + chapterTime(chapter) + '</small>';
  $('chapters').append(row);
}

async function full() {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else if (player.requestFullscreen) await player.requestFullscreen();
    else notify('Pro celou obrazovku použij režim celé obrazovky prohlížeče.');
  } catch {notify('Pro celou obrazovku použij režim celé obrazovky prohlížeče.');}
}
function actions(name) {
  switch(name) {
    case 'prev': return go(index-1);
    case 'next': return go(index+1);
    case 'notes': return presenter.open();
    case 'overview':
      if (overview.open) overview.close();
      else overview.showModal();
      break;
    case 'close': return overview.close();
    case 'full': return full();
    case 'sound': {
      const enabled = sound.toggle();
      if (clip) clip.muted = !enabled;
      const button = document.querySelector('[data-action=sound]');
      button.innerHTML = icon(enabled?'sound':'mute');
      const label = (enabled?'Vypnout':'Zapnout')+' zvuk (M)';
      button.title=label; button.setAttribute('aria-label',label); button.setAttribute('aria-pressed',String(enabled));
      notify(enabled?'Zvuk zapnutý':'Zvuk vypnutý');
      if(enabled && beats[index].kind !== 'cover') sound.cue(beats[index]);
    }
  }
}
document.addEventListener('click',event=>{
  const button = event.target.closest('button');
  if (button?.dataset.action) return actions(button.dataset.action);
  if (button?.dataset.chapterJump) {
    if (overview.open) overview.close();
    go(starts[Number(button.dataset.chapterJump)-1]);
    return;
  }
  if (event.target === overview) {
    const b = overview.getBoundingClientRect();
    if (event.clientX<b.left || event.clientX>b.right || event.clientY<b.top || event.clientY>b.bottom) overview.close();
  }
});
let touchStart, suppressClickUntil=0;
surface.addEventListener('pointerdown',e=>{
  touchStart = e.target.closest('video') ? null : [e.clientX,e.clientY];
});
surface.addEventListener('pointercancel',()=>{touchStart=null;});
surface.addEventListener('pointerup',e=>{
  if(!touchStart) return;
  const dx=e.clientX-touchStart[0],dy=e.clientY-touchStart[1]; touchStart=null;
  if(Math.abs(dx)>55 && Math.abs(dx)>1.4*Math.abs(dy)) {
    suppressClickUntil=performance.now()+450; go(index+(dx<0?1:-1));
  }
});
surface.addEventListener('click',e=>{
  if (!e.target.closest('video') && performance.now()>suppressClickUntil) go(index+1);
});
document.addEventListener('keydown',e=>{
  if (e.altKey || e.ctrlKey || e.metaKey || e.repeat) return;
  if (overview.open) {
    if(e.key.toLowerCase()==='o'){e.preventDefault();overview.close();}
    return;
  }
  if (e.key===' ' && e.target.closest('button, video')) return;
  if (e.target.closest('video') && ['ArrowLeft','ArrowRight','Home','End'].includes(e.key)) return;
  const shortcuts={ArrowRight:'next',PageDown:'next',' ':'next',ArrowLeft:'prev',PageUp:'prev',n:'notes',o:'overview',m:'sound',f:'full'};
  const key=e.key.length===1?e.key.toLowerCase():e.key;
  if (shortcuts[key]) {e.preventDefault();actions(shortcuts[key]);}
  else if (key==='Home'||key==='End') {e.preventDefault();go(key==='Home'?0:beats.length-1);}
});
let controlsTimer;
player.addEventListener('pointermove',()=>{
  if (!document.fullscreenElement) return;
  player.classList.add('controls-awake');
  clearTimeout(controlsTimer);
  controlsTimer = setTimeout(()=>player.classList.remove('controls-awake'),1700);
});
function fromHash() {
  const n = Number(location.hash.slice(1));
  return Number.isInteger(n) && n>0 && n<=beats.length ? n-1 : 0;
}
window.addEventListener('hashchange',()=>go(fromHash()));
// Keep dialogs inside the fullscreen surface.
player.append(overview,$('toast'));
go(fromHash(), {silent:true});
