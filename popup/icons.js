// All controls use the same 24-unit grid. Keep the original brand mark.
const repeat = 'M17 3.5 20.5 7 17 10.5M20 7H8a4.5 4.5 0 0 0-4.5 4.5M7 20.5 3.5 17 7 13.5M4 17h12a4.5 4.5 0 0 0 4.5-4.5';
const paths = Object.freeze({
  music3Fill: '<path d="M14 12a2 2 0 1 1-4 0a2 2 0 0 1 4 0" fill="currentColor" stroke="none"/><path d="M9.5 4.926a1.5 1.5 0 0 0-1-2.829L9 3.512zm11.908 2.406a1.5 1.5 0 1 0-2.687 1.335L20.064 8zM14 3l.474-1.423A1.5 1.5 0 0 0 12.5 3zm2.526 2.423a1.5 1.5 0 1 0 .948-2.846L17 4zM21 12h-1.5a7.5 7.5 0 0 1-7.5 7.5v3c5.799 0 10.5-4.701 10.5-10.5zm-9 9v-1.5A7.5 7.5 0 0 1 4.5 12h-3c0 5.799 4.701 10.5 10.5 10.5zm-9-9h1.5a7.5 7.5 0 0 1 5-7.074L9 3.512l-.5-1.415c-4.076 1.441-7 5.328-7 9.903zm17.065-4l-1.344.667A7.46 7.46 0 0 1 19.5 12h3c0-1.674-.393-3.26-1.092-4.668zM14 3h-1.5v9h3V3zm0 0l-.474 1.423l3 1L17 4l.474-1.423l-3-1zm0 9h-1.5a.5.5 0 0 1-.5.5v3a3.5 3.5 0 0 0 3.5-3.5zm-2 2v-1.5a.5.5 0 0 1-.5-.5h-3a3.5 3.5 0 0 0 3.5 3.5zm-2-2h1.5a.5.5 0 0 1 .5-.5v-3A3.5 3.5 0 0 0 8.5 12zm2-2v1.5a.5 1.5 0 0 1 .5.5h3A3.5 3.5 0 0 0 12 8.5z" fill="currentColor" stroke="none"/>',
  note: '<path d="M9 17V6l11-2v11"/><ellipse cx="6" cy="17" rx="3" ry="2.6"/><ellipse cx="17" cy="15" rx="3" ry="2.6"/>',
  liked: '<path d="M12 20.5 4 13C-1 7 6.5 0 12 6.5 17.5 0 25 7 20 13Z"/>',
  playlists: '<path d="M3 5h12M3 10h8M3 15h5M17 17V8l4 1.5"/><ellipse cx="14" cy="17" rx="3" ry="2.6"/>',
  charts: '<path d="M5 19v-7M12 19V4M19 19V8"/>',
  search: '<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  back: '<path d="m11 5-7 7 7 7M4 12h16"/>',
  previous: '<path d="M5 5v14M19 5 9 12l10 7Z"/>',
  next: '<path d="M19 5v14M5 5l10 7-10 7Z"/>',
  play: '<path d="M7 4.8Q7 3.4 8.3 4.2L20 11.3Q21 12 20 12.7L8.3 19.8Q7 20.6 7 19.2Z" fill="currentColor" stroke="none"/>',
  pause: '<path d="M8.5 5.5v13M15.5 5.5v13" stroke-width="3.5"/>',
  order: '<path d="M4 6h11M4 12h8M4 18h6M18 5v14m-4-4 4 4 4-4"/>',
  repeatAll: `<path d="${repeat}"/>`,
  repeatOne: `<path d="${repeat}M10.5 11l2-1.5v5"/>`,
  shuffle: '<path d="M3 6h2c6 0 7 12 13 12h3m-3-3 3 3-3 3M3 18h2c2 0 3.5-1.5 5-3.5M14 9.5C15.5 7.5 17 6 19 6h2m-3-3 3 3-3 3"/>',
  queue: '<path d="M3 5h18M3 12h8M3 19h8M15 10l6 4.5-6 4.5Z"/>'
});

export function icon(name) {
  return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.note}</svg>`;
}
