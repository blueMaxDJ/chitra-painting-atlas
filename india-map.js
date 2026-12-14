import { indiaStates } from './india-map-data.js';
import { paintingsInState } from './traditions.js';

const svgElement = (name) => document.createElementNS('http://www.w3.org/2000/svg', name);

export function mountIndiaMap({ openDetail, icon, imagePath }) {
  const shapes = document.querySelector('#map-shapes');
  const select = document.querySelector('#state-select');
  const results = document.querySelector('#map-results');
  const name = document.querySelector('#map-state-name');
  const count = document.querySelector('#map-result-count');
  const empty = document.querySelector('#map-empty');
  const buttons = new Map();
  const byId = new Map(indiaStates.map((state) => [state.id, state]));

  function setStop(id) {
    for (const [key, button] of buttons) button.setAttribute('tabindex', key === id ? '0' : '-1');
  }

  function showState(id) {
    const state = byId.get(id);
    const paintings = paintingsInState(id);
    select.value = id;
    setStop(id);
    for (const [key, button] of buttons) button.setAttribute('aria-pressed', String(key === id));
    name.textContent = state.name;
    count.textContent = `${paintings.length} ${paintings.length === 1 ? 'tradition' : 'traditions'} in the atlas`;
    empty.hidden = paintings.length !== 0;
    results.replaceChildren(...paintings.map((item) => {
      const row = document.createElement('li');
      const button = document.createElement('button');
      const image = document.createElement('img');
      const copy = document.createElement('span');
      const title = document.createElement('strong');
      const summary = document.createElement('small');
      button.type = 'button';
      button.setAttribute('aria-haspopup', 'dialog');
      button.setAttribute('aria-label', item.name);
      summary.id = `map-summary-${item.id}`;
      button.setAttribute('aria-describedby', summary.id);
      image.alt = '';
      image.loading = 'lazy';
      image.src = imagePath(item.id);
      title.textContent = item.name;
      summary.textContent = item.summary;
      copy.append(title, summary);
      button.append(image, copy);
      button.insertAdjacentHTML('beforeend', icon('diagonal'));
      button.addEventListener('click', () => openDetail(item, button));
      row.append(button);
      return row;
    }));
  }

  const regular = document.createDocumentFragment();
  const tiny = document.createDocumentFragment();
  for (const [index, state] of indiaStates.entries()) {
    const total = paintingsInState(state.id).length;
    const option = new Option(state.name, state.id);
    select.add(option);

    const group = svgElement('g');
    const path = svgElement('path');
    const title = svgElement('title');
    group.classList.add('map-state');
    group.dataset.state = state.id;
    group.setAttribute('role', 'button');
    group.setAttribute('aria-label', `${state.name}, ${total} ${total === 1 ? 'tradition' : 'traditions'}`);
    group.classList.toggle('has-traditions', total > 0);
    title.textContent = state.name;
    path.setAttribute('d', state.path);
    path.setAttribute('fill-rule', 'evenodd');
    group.append(title, path);

    const markers = state.tiny.length ? state.tiny : total ? [state.point] : [];
    for (const [x, y] of markers) {
      const marker = svgElement('circle');
      marker.setAttribute('class', state.tiny.length ? 'marker-tiny' : 'marker');
      marker.setAttribute('cx', x);
      marker.setAttribute('cy', y);
      marker.setAttribute('r', state.tiny.length ? 6 : 3.25);
      group.append(marker);
    }

    group.addEventListener('click', () => {
      showState(state.id);
      group.focus({ preventScroll: true });
    });
    group.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        showState(state.id);
        return;
      }
      const movement = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
      if (!movement && event.key !== 'Home' && event.key !== 'End') return;
      event.preventDefault();
      const last = indiaStates.length - 1;
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? last : (index + movement + indiaStates.length) % indiaStates.length;
      const id = indiaStates[next].id;
      setStop(id);
      buttons.get(id).focus();
    });
    buttons.set(state.id, group);
    (state.tiny.length ? tiny : regular).append(group);
  }
  shapes.append(regular, tiny);
  select.addEventListener('change', () => showState(select.value));
  showState('MP');
}
