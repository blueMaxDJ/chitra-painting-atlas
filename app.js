import { paintings, regions, findPaintings, paintingRegions, readingUrl } from './catalog.js';
import { mountIndiaMap } from './india-map.js';
import { traditionNotes } from './traditions.js';

const $ = (selector) => document.querySelector(selector);
const icon = (name) => `<svg class="icon" aria-hidden="true"><use href="#icon-${name}"/></svg>`;
const imagePath = (id) => `assets/art/${id}.webp`;
const pageSize = 6;
const initialRegion = new URLSearchParams(location.search).get('region');
const state = { region: Object.hasOwn(regions, initialRegion) ? initialRegion : '', query: '', limit: pageSize };
const gallery = $('#gallery');
const searchDialog = $('#search-dialog');
const detailDialog = $('#detail-dialog');
const searchInput = $('#search-input');
const searchTrigger = $('#open-search');
const shortcutHint = searchTrigger.querySelector('kbd');
shortcutHint.textContent = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘ K' : 'Ctrl K';

const filterButtons = new Map(
  [['', 'All traditions'], ...Object.entries(regions)].map(([key, label]) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.addEventListener('click', () => setFilters({ region: key }));
    $('#filters').append(button);
    return [key, button];
  }),
);

for (const [key, label] of Object.entries(regions)) {
  const link = document.createElement('a');
  const destination = new URL(location.href);
  destination.searchParams.set('region', key);
  destination.hash = 'collection';
  link.href = destination.href;
  link.textContent = label;
  link.insertAdjacentHTML('beforeend', icon('diagonal'));
  link.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setFilters({ region: key, query: '' });
    location.hash = 'collection';
    $('#collection').scrollIntoView();
    filterButtons.get(key).focus({ preventScroll: true });
  });
  $('#region-links').append(link);
}

function setFilters(next) {
  Object.assign(state, next, { limit: pageSize });
  if ('region' in next) {
    const url = new URL(location.href);
    if (state.region) url.searchParams.set('region', state.region);
    else url.searchParams.delete('region');
    if (url.href !== location.href) history.replaceState(null, '', url);
  }
  renderGallery();
}

function createCard(painting, index) {
  const fragment = $('#card-template').content.cloneNode(true);
  const button = fragment.querySelector('button');
  const heading = fragment.querySelector('h3');
  const image = fragment.querySelector('img');
  heading.id = `card-${painting.id}`;
  heading.textContent = painting.name;
  button.setAttribute('aria-labelledby', heading.id);
  button.addEventListener('click', () => openDetail(painting, button));
  if (index < 3) image.loading = 'eager';
  image.src = imagePath(painting.id);
  image.alt = painting.alt;
  image.style.setProperty('--image-position', painting.position ?? '50%');
  fragment.querySelector('.card-index').textContent = String(paintings.indexOf(painting) + 1).padStart(2, '0');
  fragment.querySelector('.card-location span').textContent = painting.place;
  fragment.querySelector('.card-summary').textContent = painting.summary;
  return fragment;
}

function renderGallery(appendFrom = 0) {
  const results = findPaintings(state.query, state.region);
  const shown = Math.min(state.limit, results.length);
  for (const [name, button] of filterButtons) {
    button.setAttribute('aria-pressed', String(name === state.region));
  }
  $('#result-count').textContent = shown < results.length
    ? `Showing ${shown} of ${results.length} traditions`
    : `${results.length} ${results.length === 1 ? 'tradition' : 'traditions'}`;
  $('#active-search').hidden = !state.query;
  $('#active-search-label').textContent = state.query ? `Results for “${state.query}”` : '';
  $('#empty-state').hidden = results.length !== 0;
  $('#more-row').hidden = shown === results.length;
  if (!appendFrom) gallery.replaceChildren();
  gallery.append(...results.slice(appendFrom, shown).map((painting, index) => createCard(painting, appendFrom + index)));
}

$('#show-more').addEventListener('click', () => {
  const oldLimit = state.limit;
  state.limit += pageSize;
  renderGallery(oldLimit);
  gallery.children[oldLimit]?.querySelector('button').focus();
});
$('#reset-gallery').addEventListener('click', () => {
  setFilters({ region: '', query: '' });
  filterButtons.get('').focus();
});
$('#clear-search').addEventListener('click', () => {
  setFilters({ query: '' });
  filterButtons.get(state.region).focus();
});

let searchOrigin;
function openSearch(origin = document.activeElement) {
  searchOrigin = origin;
  searchInput.value = state.query;
  renderSearch();
  searchDialog.showModal();
  searchInput.focus();
}

function renderSearch() {
  const query = searchInput.value.trim();
  const results = query ? findPaintings(query) : paintings.slice(0, 3);
  $('#search-status').textContent = query
    ? results.length ? `${results.length} ${results.length === 1 ? 'match' : 'matches'}` : 'No matches. Try a place or a painting technique.'
    : 'Start with one of these traditions';
  const suggestions = results.slice(0, 5).map((painting) => {
    const row = document.createElement('li');
    const button = document.createElement('button');
    const image = document.createElement('img');
    const label = document.createElement('span');
    const name = document.createElement('strong');
    const place = document.createElement('small');
    button.type = 'button';
    image.src = imagePath(painting.id);
    image.alt = '';
    name.textContent = painting.name;
    place.textContent = painting.place;
    label.append(name, place);
    button.append(image, label);
    button.insertAdjacentHTML('beforeend', icon('diagonal'));
    button.addEventListener('click', () => {
      searchDialog.close();
      openDetail(painting, searchOrigin);
    });
    row.append(button);
    return row;
  });
  $('#search-results').replaceChildren(...suggestions);
}

searchTrigger.addEventListener('click', () => openSearch(searchTrigger));
searchInput.addEventListener('input', renderSearch);
$('#search-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const query = searchInput.value.trim();
  searchDialog.close();
  setFilters({ query, region: '' });
  filterButtons.get('').focus({ preventScroll: true });
  window.location.hash = 'collection';
  $('#collection').scrollIntoView();
});

document.addEventListener('keydown', (event) => {
  if (event.key.toLowerCase() !== 'k' || !(event.ctrlKey || event.metaKey) || event.altKey || event.shiftKey ||
      event.defaultPrevented || searchDialog.open || detailDialog.open) return;
  event.preventDefault();
  openSearch();
});

let detailOrigin;
function openDetail(painting, origin) {
  detailOrigin = origin;
  const notes = traditionNotes[painting.id];
  const image = $('#detail-image');
  image.src = imagePath(painting.id);
  image.alt = painting.alt;
  $('#detail-location').textContent = `${painting.place} · ${paintingRegions(painting).map((region) => regions[region]).join(' / ')}`;
  $('#detail-title').textContent = painting.name;
  $('#detail-story').textContent = painting.story;
  $('#detail-process').textContent = notes.process;
  $('#detail-materials').textContent = painting.materials;
  $('#detail-motifs').textContent = painting.motifs;
  $('#detail-reading').href = notes.reading ?? readingUrl(painting);
  $('#detail-no-video').hidden = notes.videos.length > 0;
  $('#detail-videos').replaceChildren(...notes.videos.map((video) => {
    const row = document.createElement('li');
    const link = document.createElement('a');
    const copy = document.createElement('span');
    const title = document.createElement('strong');
    const credit = document.createElement('small');
    link.href = video.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    title.textContent = video.title;
    credit.textContent = `${video.type} · ${video.source} · YouTube`;
    copy.append(title, credit);
    link.insertAdjacentHTML('beforeend', icon('play'));
    link.append(copy);
    link.insertAdjacentHTML('beforeend', icon('diagonal'));
    row.append(link);
    return row;
  }));
  const source = $('#detail-source');
  source.href = painting.credit.source;
  source.textContent = painting.credit.name;
  const license = $('#detail-license');
  license.href = painting.credit.licenseUrl;
  license.textContent = painting.credit.license;
  detailDialog.showModal();
  detailDialog.scrollTop = 0;
}

detailDialog.addEventListener('close', () => detailOrigin?.focus({ preventScroll: true }));
for (const dialog of [searchDialog, detailDialog]) {
  let pressedOutside = false;
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('pointerdown', (event) => { pressedOutside = event.target === dialog; });
  dialog.addEventListener('click', (event) => {
    if (!pressedOutside || event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) {
      dialog.close();
    }
  });
}

const featured = ['gond', 'mithila', 'kalamkari'].map((id) => paintings.find((painting) => painting.id === id));
const featureButton = $('#feature-open');
let featureIndex = 0;
function rotateFeature(direction) {
  featureIndex = (featureIndex + direction + featured.length) % featured.length;
  const painting = featured[featureIndex];
  const image = $('#feature-image');
  image.src = painting.id === 'gond' ? imagePath('gond-hero') : imagePath(painting.id);
  image.alt = painting.alt;
  featureButton.toggleAttribute('data-contain', painting.id !== 'gond');
  featureButton.setAttribute('aria-label', `Explore ${painting.name}`);
  $('#feature-number').textContent = `${String(featureIndex + 1).padStart(2, '0')} / ${String(featured.length).padStart(2, '0')}`;
  $('#feature-title').textContent = painting.name;
  $('#feature-location').textContent = `${painting.place}, ${regions[painting.region]}`.toUpperCase();
}

$('#feature-prev').addEventListener('click', () => rotateFeature(-1));
$('#feature-next').addEventListener('click', () => rotateFeature(1));
featureButton.addEventListener('click', () => openDetail(featured[featureIndex], featureButton));

function markCurrentNav() {
  const hash = window.location.hash;
  const target = hash === '#about' ? hash : ['#regions', '#map-panel'].includes(hash) ? '#regions' : '#collection';
  for (const link of document.querySelectorAll('.main-nav a')) {
    if (link.hash === target) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}

window.addEventListener('hashchange', markCurrentNav);
markCurrentNav();
renderGallery();
mountIndiaMap({ openDetail, icon, imagePath });
