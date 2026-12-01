/**
 * ATLAS — Explora el mundo
 * Orquestador principal: búsqueda ampliada, filtros con conteos, favoritos locales,
 * comparador de países, visor modal con historial y retícula geográfica.
 */
(() => {
  'use strict';

  const PAGE_SIZE = 24;
  const SAVED_STORAGE_KEY = 'atlas_saved_countries_v1';

  const state = {
    allCountries: [],
    filteredCountries: [],
    countriesByCode: new Map(),
    countriesByCode3: new Map(),
    savedCodes: new Set(),
    visibleLimit: PAGE_SIZE,
    searchQuery: '',
    selectedRegion: 'all',
    sortBy: 'name-asc',
    lastRandomCode: '',
    source: 'loading',
    openerElement: null,
    currentModalCode: '',
    modalHistory: [],
    compareOpener: null
  };

  const els = {};
  const numberFmt = new Intl.NumberFormat('es-ES');
  const decimalFmt = new Intl.NumberFormat('es-ES', { maximumFractionDigits: 1 });
  const collatorEs = new Intl.Collator('es', { sensitivity: 'base' });

  function cacheElements() {
    els.navToggle = document.getElementById('nav-toggle');
    els.primaryNav = document.getElementById('primary-nav');
    els.navLinks = document.querySelectorAll('.nav-link');
    els.floatingTopBtn = document.getElementById('floating-top-btn');

    els.statCountries = document.getElementById('stat-countries');
    els.statContinents = document.getElementById('stat-continents');
    els.statPopulation = document.getElementById('stat-population');
    els.dataSourcePill = document.getElementById('data-source-pill');
    els.dataSourceText = document.getElementById('data-source-text');

    els.searchInput = document.getElementById('search-input');
    els.clearSearchBtn = document.getElementById('clear-search-btn');
    els.sortSelect = document.getElementById('sort-select');
    els.continentFilters = document.getElementById('continent-filters');
    els.filterButtons = document.querySelectorAll('.filter-pill');
    els.resultsSummary = document.getElementById('results-summary');
    els.resetFiltersBtn = document.getElementById('reset-filters-btn');

    els.heroRandomBtn = document.getElementById('hero-random-btn');
    els.heroVideo = document.getElementById('hero-video');
    els.heroVideoToggle = document.getElementById('hero-video-toggle');
    els.explorerRandomBtn = document.getElementById('explorer-random-btn');
    els.openCompareBtn = document.getElementById('open-compare-btn');

    els.fallbackBanner = document.getElementById('api-fallback-banner');
    els.fallbackMessage = document.getElementById('api-fallback-message');
    els.retryApiBtn = document.getElementById('retry-api-btn');

    els.loadingState = document.getElementById('loading-state');
    els.errorState = document.getElementById('error-state');
    els.errorRetryBtn = document.getElementById('error-retry-btn');
    els.emptyState = document.getElementById('empty-state');
    els.emptyStateTitle = document.getElementById('empty-state-title');
    els.emptyStateDesc = document.getElementById('empty-state-desc');
    els.emptyResetBtn = document.getElementById('empty-reset-btn');
    els.countriesGrid = document.getElementById('countries-grid');
    els.paginationBar = document.getElementById('pagination-bar');
    els.loadMoreBtn = document.getElementById('load-more-btn');
    els.remainingCount = document.getElementById('remaining-count');

    els.curiositiesFeatured = document.getElementById('curiosities-featured');
    els.curiositiesCompact = document.getElementById('curiosities-compact');

    els.modal = document.getElementById('country-modal');
    els.modalCloseBtn = document.getElementById('modal-close-btn');
    els.modalBookmarkBtn = document.getElementById('modal-bookmark-btn');
    els.modalHistoryBar = document.getElementById('modal-history-bar');
    els.modalBackBtn = document.getElementById('modal-back-btn');
    els.modalBackLabel = document.getElementById('modal-back-label');
    els.modalFlag = document.getElementById('modal-flag');
    els.modalRegionBadge = document.getElementById('modal-region-badge');
    els.modalCodeBadge = document.getElementById('modal-code-badge');
    els.modalCountryName = document.getElementById('modal-country-name');
    els.modalNativeName = document.getElementById('modal-native-name');
    els.modalCapital = document.getElementById('modal-capital');
    els.modalPopulation = document.getElementById('modal-population');
    els.modalArea = document.getElementById('modal-area');
    els.modalLanguages = document.getElementById('modal-languages');
    els.modalCurrencies = document.getElementById('modal-currencies');
    els.modalLocation = document.getElementById('modal-location');
    els.modalGeoWrap = document.getElementById('modal-geo-wrap');
    els.modalHemispheres = document.getElementById('modal-hemispheres');
    els.modalGeoSvg = document.getElementById('modal-geo-svg');
    els.modalTimezonesWrap = document.getElementById('modal-timezones-wrap');
    els.modalTimezones = document.getElementById('modal-timezones');
    els.modalBordersWrap = document.getElementById('modal-borders-wrap');
    els.modalBorders = document.getElementById('modal-borders');
    els.modalMapLink = document.getElementById('modal-map-link');
    els.modalCompareBtn = document.getElementById('modal-compare-btn');
    els.modalRandomBtn = document.getElementById('modal-random-btn');

    els.compareModal = document.getElementById('compare-modal');
    els.compareCloseBtn = document.getElementById('compare-close-btn');
    els.compareSelectA = document.getElementById('compare-select-a');
    els.compareSelectB = document.getElementById('compare-select-b');
    els.compareSwapBtn = document.getElementById('compare-swap-btn');
    els.compareResults = document.getElementById('compare-results');
  }

  function escapeHtml(text) {
    return String(text || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeText(value) {
    return String(value || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
  }

  function formatCompactPopulation(population) {
    if (!population) return '0';
    if (population >= 1_000_000_000) {
      return `${decimalFmt.format(population / 1_000_000_000)} mil M`;
    }
    return numberFmt.format(population);
  }

  function formatCoordinates(latlng) {
    if (!Array.isArray(latlng) || latlng.length !== 2) return '';
    const [lat, lng] = latlng;
    const latDir = lat >= 0 ? 'N' : 'S';
    const lngDir = lng >= 0 ? 'E' : 'O';
    return `${decimalFmt.format(Math.abs(lat))}° ${latDir}, ${decimalFmt.format(Math.abs(lng))}° ${lngDir}`;
  }

  function attachFlagImage(imgEl, primarySrc, fallbackSrc, altText) {
    imgEl.alt = altText;
    imgEl.dataset.fallbackAttempted = 'false';
    imgEl.onerror = () => {
      if (imgEl.dataset.fallbackAttempted === 'false' && fallbackSrc) {
        imgEl.dataset.fallbackAttempted = 'true';
        imgEl.src = fallbackSrc;
      } else {
        imgEl.onerror = null;
      }
    };
    imgEl.src = primarySrc;
  }

  function loadSavedCountries() {
    try {
      const raw = window.localStorage.getItem(SAVED_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        state.savedCodes = new Set(parsed.map((c) => String(c).toUpperCase()));
      }
    } catch {
      state.savedCodes = new Set();
    }
  }

  function persistSavedCountries() {
    try {
      window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify([...state.savedCodes]));
    } catch {
      /* Almacenamiento restringido por el navegador */
    }
  }

  function syncUrlState() {
    try {
      const url = new URL(window.location.href);
      if (state.searchQuery.trim()) {
        url.searchParams.set('q', state.searchQuery.trim());
      } else {
        url.searchParams.delete('q');
      }

      if (state.selectedRegion !== 'all') {
        url.searchParams.set('continente', state.selectedRegion);
      } else {
        url.searchParams.delete('continente');
      }

      if (state.sortBy !== 'name-asc') {
        url.searchParams.set('orden', state.sortBy);
      } else {
        url.searchParams.delete('orden');
      }

      if (state.currentModalCode) {
        url.searchParams.set('pais', state.currentModalCode);
      } else {
        url.searchParams.delete('pais');
      }

      window.history.replaceState(null, '', url.toString());
    } catch {
      /* Ignorar si la URL no permite replaceState */
    }
  }

  function readInitialUrlState() {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = params.get('q');
      const region = params.get('continente');
      const sort = params.get('orden');
      const countryCode = params.get('pais');

      if (q) {
        state.searchQuery = q;
        els.searchInput.value = q;
        els.clearSearchBtn.hidden = false;
      }

      const validRegions = ['all', 'América', 'Europa', 'Asia', 'África', 'Oceanía', 'Antártida', 'saved'];
      if (region && validRegions.includes(region)) {
        state.selectedRegion = region;
      }

      const validSorts = ['name-asc', 'name-desc', 'pop-desc', 'pop-asc', 'area-desc', 'area-asc'];
      if (sort && validSorts.includes(sort)) {
        state.sortBy = sort;
        els.sortSelect.value = sort;
      }

      return countryCode ? countryCode.toUpperCase() : '';
    } catch {
      return '';
    }
  }

  function updateRegionCounts() {
    const counts = new Map();
    counts.set('all', state.allCountries.length);

    for (const country of state.allCountries) {
      counts.set(country.region, (counts.get(country.region) || 0) + 1);
    }

    const savedValidCount = [...state.savedCodes].filter((code) =>
      state.countriesByCode.has(code)
    ).length;
    counts.set('saved', savedValidCount);

    document.querySelectorAll('[data-count-for]').forEach((badge) => {
      const key = badge.getAttribute('data-count-for');
      badge.textContent = numberFmt.format(counts.get(key) || 0);
    });

    els.filterButtons.forEach((btn) => {
      const active = btn.dataset.region === state.selectedRegion;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function renderStatistics() {
    const totalCountries = state.allCountries.length;
    const uniqueRegions = new Set(state.allCountries.map((c) => c.region).filter(Boolean));
    const totalPopulation = state.allCountries.reduce((sum, c) => sum + (c.population || 0), 0);

    els.statCountries.textContent = numberFmt.format(totalCountries);
    els.statContinents.textContent = numberFmt.format(uniqueRegions.size);
    els.statPopulation.textContent = formatCompactPopulation(totalPopulation);

    if (state.source === 'api') {
      els.dataSourcePill.classList.remove('is-fallback');
      els.dataSourceText.textContent = 'Datos en tiempo real · Countries.dev y REST Countries';
    } else {
      els.dataSourcePill.classList.add('is-fallback');
      els.dataSourceText.textContent = 'Catálogo local completo';
    }
  }

  function applyFiltersAndSort() {
    const query = normalizeText(state.searchQuery);

    const filtered = state.allCountries.filter((country) => {
      if (state.selectedRegion === 'saved') {
        if (!state.savedCodes.has(country.code)) return false;
      } else if (state.selectedRegion !== 'all' && country.region !== state.selectedRegion) {
        return false;
      }

      if (!query) return true;

      const searchable = [
        country.name,
        country.nativeName,
        country.capital,
        country.subregion,
        country.code,
        country.code3,
        ...country.languages,
        ...country.currencies
      ]
        .map(normalizeText)
        .join(' ');

      return searchable.includes(query);
    });

    filtered.sort((a, b) => {
      switch (state.sortBy) {
        case 'name-desc':
          return collatorEs.compare(b.name, a.name);
        case 'pop-desc':
          return b.population - a.population || collatorEs.compare(a.name, b.name);
        case 'pop-asc':
          return a.population - b.population || collatorEs.compare(a.name, b.name);
        case 'area-desc':
          return b.area - a.area || collatorEs.compare(a.name, b.name);
        case 'area-asc':
          return a.area - b.area || collatorEs.compare(a.name, b.name);
        case 'name-asc':
        default:
          return collatorEs.compare(a.name, b.name);
      }
    });

    state.filteredCountries = filtered;
  }

  function createCountryCard(country) {
    const article = document.createElement('article');
    article.className = 'country-card';

    const media = document.createElement('div');
    media.className = 'country-card__media';

    const flagWrap = document.createElement('div');
    flagWrap.className = 'country-card__flag-wrap';

    const img = document.createElement('img');
    img.className = 'country-card__flag';
    img.width = 320;
    img.height = 200;
    img.loading = 'lazy';
    img.decoding = 'async';
    attachFlagImage(img, country.flagPng, country.flagFallbackPng, `Bandera de ${country.name}`);

    flagWrap.appendChild(img);
    media.appendChild(flagWrap);

    const body = document.createElement('div');
    body.className = 'country-card__body';

    const top = document.createElement('div');
    top.className = 'country-card__top';

    const regionBadge = document.createElement('span');
    regionBadge.className = 'region-badge';
    regionBadge.textContent = country.region;

    const topRight = document.createElement('div');
    topRight.className = 'country-card__top-right';

    const isoBadge = document.createElement('span');
    isoBadge.className = 'iso-badge';
    isoBadge.textContent = country.code;

    const isSaved = state.savedCodes.has(country.code);
    const bookmarkBtn = document.createElement('button');
    bookmarkBtn.type = 'button';
    bookmarkBtn.className = 'country-card__bookmark';
    bookmarkBtn.dataset.bookmarkCode = country.code;
    bookmarkBtn.setAttribute('aria-pressed', String(isSaved));
    bookmarkBtn.setAttribute(
      'aria-label',
      isSaved ? `Quitar ${country.name} de guardados` : `Guardar ${country.name} en favoritos`
    );
    bookmarkBtn.innerHTML = window.ATLAS_ICONS.createIconSvg('bookmark');

    topRight.append(isoBadge, bookmarkBtn);
    top.append(regionBadge, topRight);

    const title = document.createElement('h3');
    title.className = 'country-card__title';

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'country-card__trigger';
    trigger.dataset.countryCode = country.code;
    trigger.setAttribute('aria-label', `Ver ficha completa de ${country.name}`);
    trigger.textContent = country.name;

    title.appendChild(trigger);

    const facts = document.createElement('dl');
    facts.className = 'country-card__facts';

    const capRow = document.createElement('div');
    capRow.className = 'country-card__fact';
    const capDt = document.createElement('dt');
    capDt.className = 'country-card__fact-label';
    capDt.textContent = 'Capital';
    const capDd = document.createElement('dd');
    capDd.className = 'country-card__fact-value';
    capDd.textContent = country.capital;
    capRow.append(capDt, capDd);

    const popRow = document.createElement('div');
    popRow.className = 'country-card__fact';
    const popDt = document.createElement('dt');
    popDt.className = 'country-card__fact-label';
    popDt.textContent = 'Población';
    const popDd = document.createElement('dd');
    popDd.className = 'country-card__fact-value';
    popDd.textContent = numberFmt.format(country.population);
    popRow.append(popDt, popDd);

    facts.append(capRow, popRow);
    body.append(top, title, facts);
    article.append(media, body);

    return article;
  }

  function renderExplorerView() {
    els.loadingState.hidden = true;
    els.errorState.hidden = true;

    if (!state.allCountries.length) {
      els.countriesGrid.hidden = true;
      els.emptyState.hidden = true;
      els.paginationBar.hidden = true;
      els.errorState.hidden = false;
      return;
    }

    const total = state.allCountries.length;
    const matched = state.filteredCountries.length;
    const hasActiveFilters =
      Boolean(state.searchQuery.trim()) ||
      state.selectedRegion !== 'all' ||
      state.sortBy !== 'name-asc';

    els.resetFiltersBtn.hidden = !hasActiveFilters;

    if (matched === 0) {
      els.countriesGrid.hidden = true;
      els.paginationBar.hidden = true;
      els.emptyState.hidden = false;

      if (state.selectedRegion === 'saved' && !state.searchQuery.trim()) {
        els.emptyStateTitle.textContent = 'Aún no tienes países guardados';
        els.emptyStateDesc.textContent =
          'Pulsa el icono de marcador en cualquier tarjeta o dentro de la ficha del país para añadir destinos aquí.';
      } else {
        els.emptyStateTitle.textContent = 'Sin países coincidentes';
        const parts = [];
        if (state.searchQuery.trim()) parts.push(`«${state.searchQuery.trim()}»`);
        if (state.selectedRegion === 'saved') parts.push('tus países guardados');
        else if (state.selectedRegion !== 'all') parts.push(`el continente ${state.selectedRegion}`);

        els.emptyStateDesc.textContent = parts.length
          ? `No encontramos países que coincidan con ${parts.join(' en ')}.`
          : 'No encontramos resultados para los criterios seleccionados.';
      }

      els.resultsSummary.textContent = `0 de ${numberFmt.format(total)} países`;
      return;
    }

    els.emptyState.hidden = true;
    els.countriesGrid.hidden = false;

    const visibleSlice = state.filteredCountries.slice(0, state.visibleLimit);
    const fragment = document.createDocumentFragment();
    for (const country of visibleSlice) {
      fragment.appendChild(createCountryCard(country));
    }
    els.countriesGrid.replaceChildren(fragment);

    if (matched === total) {
      els.resultsSummary.textContent = `Mostrando ${numberFmt.format(
        visibleSlice.length
      )} de ${numberFmt.format(total)} países`;
    } else {
      const noun = matched === 1 ? 'coincidencia' : 'coincidencias';
      els.resultsSummary.textContent = `${numberFmt.format(
        matched
      )} ${noun} (mostrando ${numberFmt.format(visibleSlice.length)})`;
    }

    const remaining = matched - visibleSlice.length;
    if (remaining > 0) {
      els.paginationBar.hidden = false;
      els.remainingCount.textContent =
        remaining === 1 ? 'Queda 1' : `Quedan ${numberFmt.format(remaining)}`;
    } else {
      els.paginationBar.hidden = true;
    }
  }

  function renderCuriosities() {
    const curiosities = window.ATLAS_DATA.CURIOSITIES;
    const featured = curiosities.filter((item) => item.image);
    const compact = curiosities.filter((item) => !item.image);

    const buildCard = (item) => {
      const card = document.createElement('article');
      card.className = 'curiosity-card';

      if (item.image) {
        const media = document.createElement('div');
        media.className = 'curiosity-card__media';
        const img = document.createElement('img');
        img.src = item.image.src;
        img.width = item.image.width;
        img.height = item.image.height;
        img.alt = item.image.alt;
        img.loading = 'lazy';
        img.decoding = 'async';
        media.appendChild(img);
        card.appendChild(media);
      }

      const body = document.createElement('div');
      body.className = 'curiosity-card__body';

      const meta = document.createElement('div');
      meta.className = 'curiosity-card__meta';

      const cat = document.createElement('span');
      cat.className = 'curiosity-card__category';
      cat.textContent = item.category;

      const metric = document.createElement('span');
      metric.className = 'curiosity-card__metric';
      metric.textContent = item.metric;

      meta.append(cat, metric);

      const title = document.createElement('h3');
      title.className = 'curiosity-card__title';
      title.textContent = item.title;

      const summary = document.createElement('p');
      summary.className = 'curiosity-card__summary';
      summary.textContent = item.summary;

      const footer = document.createElement('div');
      footer.className = 'curiosity-card__footer';

      const source = document.createElement('span');
      source.className = 'curiosity-card__source';
      source.textContent = `Fuente: ${item.source}`;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'curiosity-card__action';
      btn.dataset.openCountry = item.countryCode;
      btn.innerHTML = `Explorar ${item.countryLabel} ${window.ATLAS_ICONS.createIconSvg('arrow-up-right')}`;

      footer.append(source, btn);
      body.append(meta, title, summary, footer);
      card.appendChild(body);
      return card;
    };

    const featFrag = document.createDocumentFragment();
    featured.forEach((item) => featFrag.appendChild(buildCard(item)));
    els.curiositiesFeatured.replaceChildren(featFrag);

    const compactFrag = document.createDocumentFragment();
    compact.forEach((item) => compactFrag.appendChild(buildCard(item)));
    els.curiositiesCompact.replaceChildren(compactFrag);
    els.curiositiesCompact.hidden = compact.length === 0;
  }

  function renderGeoLocator(latlng) {
    if (!Array.isArray(latlng) || latlng.length !== 2) {
      els.modalGeoWrap.hidden = true;
      return;
    }

    const [lat, lng] = latlng;
    const x = ((lng + 180) / 360) * 180;
    const y = ((90 - lat) / 180) * 90;

    const hemiNS = lat >= 0 ? 'hemisferio norte' : 'hemisferio sur';
    const hemiEW = lng >= 0 ? 'hemisferio oriental' : 'hemisferio occidental';
    els.modalHemispheres.textContent = `Situado en el ${hemiNS} y el ${hemiEW} (${formatCoordinates(latlng)}).`;

    els.modalGeoSvg.innerHTML = `
      <svg viewBox="0 0 180 90" width="184" height="92" xmlns="http://www.w3.org/2000/svg">
        <rect width="180" height="90" fill="#F5F9FB" />
        <line x1="0" y1="22.5" x2="180" y2="22.5" stroke="#D8E4EA" stroke-width="0.7" stroke-dasharray="2 2" />
        <line x1="0" y1="45" x2="180" y2="45" stroke="#0B5574" stroke-opacity="0.35" stroke-width="0.9" />
        <line x1="0" y1="67.5" x2="180" y2="67.5" stroke="#D8E4EA" stroke-width="0.7" stroke-dasharray="2 2" />
        <line x1="45" y1="0" x2="45" y2="90" stroke="#D8E4EA" stroke-width="0.7" stroke-dasharray="2 2" />
        <line x1="90" y1="0" x2="90" y2="90" stroke="#0B5574" stroke-opacity="0.35" stroke-width="0.9" />
        <line x1="135" y1="0" x2="135" y2="90" stroke="#D8E4EA" stroke-width="0.7" stroke-dasharray="2 2" />
        <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="8" fill="#0B7A5E" fill-opacity="0.22" />
        <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.8" fill="#0B7A5E" stroke="#FFFFFF" stroke-width="1.3" />
      </svg>
    `;

    els.modalGeoWrap.hidden = false;
  }

  function updateModalBookmarkButton(country) {
    const isSaved = state.savedCodes.has(country.code);
    els.modalBookmarkBtn.setAttribute('aria-pressed', String(isSaved));
    els.modalBookmarkBtn.setAttribute(
      'aria-label',
      isSaved ? `Quitar ${country.name} de guardados` : `Guardar ${country.name} en favoritos`
    );
  }

  function updateModalHistoryBar() {
    if (state.modalHistory.length > 0) {
      const prevCode = state.modalHistory[state.modalHistory.length - 1];
      const prevCountry = state.countriesByCode.get(prevCode);
      els.modalBackLabel.textContent = prevCountry ? `Volver a ${prevCountry.name}` : 'Volver';
      els.modalHistoryBar.hidden = false;
    } else {
      els.modalHistoryBar.hidden = true;
    }
  }

  function populateModal(country) {
    attachFlagImage(
      els.modalFlag,
      country.flagLargePng,
      country.flagLargeFallbackPng,
      `Bandera de ${country.name}`
    );

    els.modalRegionBadge.textContent = country.region;
    els.modalCodeBadge.textContent = `${country.code}${country.code3 ? ` · ${country.code3}` : ''}`;
    els.modalCountryName.textContent = country.name;

    const subtitleParts = [];
    if (country.nativeName && country.nativeName.toLowerCase() !== country.name.toLowerCase()) {
      subtitleParts.push(country.nativeName);
    }
    if (country.officialName && country.officialName.toLowerCase() !== country.name.toLowerCase()) {
      subtitleParts.push(country.officialName);
    }
    els.modalNativeName.textContent = subtitleParts.join(' · ');
    els.modalNativeName.hidden = subtitleParts.length === 0;

    updateModalBookmarkButton(country);
    updateModalHistoryBar();

    els.modalCapital.textContent = country.capital;

    const density =
      country.area > 0 && country.population > 0
        ? ` (${decimalFmt.format(country.population / country.area)} hab./km²)`
        : '';
    els.modalPopulation.textContent = `${numberFmt.format(country.population)} hab.${density}`;

    els.modalArea.textContent =
      country.area > 0 ? `${numberFmt.format(country.area)} km²` : 'No especificada';

    els.modalLanguages.textContent = country.languages.join(', ');
    els.modalCurrencies.textContent = country.currencies.join(', ');

    const coords = formatCoordinates(country.latlng);
    const locationParts = [country.subregion || country.region];
    if (coords) locationParts.push(coords);
    els.modalLocation.textContent = locationParts.join(' · ');

    renderGeoLocator(country.latlng);

    if (country.timezones.length > 0) {
      els.modalTimezonesWrap.hidden = false;
      els.modalTimezones.textContent = country.timezones.join(' · ');
    } else {
      els.modalTimezonesWrap.hidden = true;
    }

    if (country.borders.length > 0) {
      els.modalBordersWrap.hidden = false;
      const borderFrag = document.createDocumentFragment();

      for (const borderCode3 of country.borders) {
        const neighbor = state.countriesByCode3.get(borderCode3);
        if (neighbor) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'border-chip';
          btn.dataset.countryCode = neighbor.code;
          btn.textContent = neighbor.name;
          borderFrag.appendChild(btn);
        } else {
          const span = document.createElement('span');
          span.className = 'border-chip border-chip--static';
          span.textContent = borderCode3;
          borderFrag.appendChild(span);
        }
      }
      els.modalBorders.replaceChildren(borderFrag);
    } else {
      els.modalBordersWrap.hidden = true;
      els.modalBorders.replaceChildren();
    }

    if (country.mapsUrl) {
      els.modalMapLink.hidden = false;
      els.modalMapLink.href = country.mapsUrl;
    } else {
      els.modalMapLink.hidden = true;
    }
  }

  function openCountryModal(code, opener = null, { pushHistory = false } = {}) {
    const targetCode = String(code || '').toUpperCase();
    const country = state.countriesByCode.get(targetCode);
    if (!country || !els.modal) return;

    if (opener && !els.modal.open) {
      state.openerElement = opener;
      state.modalHistory = [];
    } else if (pushHistory && state.currentModalCode && state.currentModalCode !== targetCode) {
      state.modalHistory.push(state.currentModalCode);
    }

    state.currentModalCode = targetCode;
    populateModal(country);
    syncUrlState();

    if (!els.modal.open) {
      if (typeof els.modal.showModal === 'function') {
        els.modal.showModal();
      } else {
        els.modal.setAttribute('open', '');
      }
      document.body.classList.add('modal-open');
    }

    const modalBody = els.modal.querySelector('.modal-body');
    if (modalBody) modalBody.scrollTop = 0;

    els.modalCloseBtn.focus();
  }

  function closeCountryModal() {
    if (!els.modal || !els.modal.open) return;

    if (typeof els.modal.close === 'function') {
      els.modal.close();
    } else {
      els.modal.removeAttribute('open');
    }

    state.currentModalCode = '';
    state.modalHistory = [];
    syncUrlState();

    if (!els.compareModal.open) {
      document.body.classList.remove('modal-open');
    }

    if (state.openerElement && typeof state.openerElement.focus === 'function') {
      state.openerElement.focus();
      state.openerElement = null;
    }
  }

  function openRandomCountry(opener = null) {
    const pool = state.allCountries;
    if (!pool.length) return;

    let candidate = pool[Math.floor(Math.random() * pool.length)];
    if (pool.length > 1 && candidate.code === state.lastRandomCode) {
      const altIndex = (pool.indexOf(candidate) + 1) % pool.length;
      candidate = pool[altIndex];
    }

    state.lastRandomCode = candidate.code;
    openCountryModal(candidate.code, opener, { pushHistory: Boolean(els.modal.open) });
  }

  function toggleSavedCountry(code) {
    const targetCode = String(code || '').toUpperCase();
    if (!targetCode) return;

    if (state.savedCodes.has(targetCode)) {
      state.savedCodes.delete(targetCode);
    } else {
      state.savedCodes.add(targetCode);
    }
    persistSavedCountries();
    updateRegionCounts();

    if (state.currentModalCode === targetCode) {
      const country = state.countriesByCode.get(targetCode);
      if (country) updateModalBookmarkButton(country);
    }

    if (state.selectedRegion === 'saved') {
      applyFiltersAndSort();
      renderExplorerView();
    } else {
      const cardBtn = els.countriesGrid.querySelector(`[data-bookmark-code="${targetCode}"]`);
      if (cardBtn) {
        const isSaved = state.savedCodes.has(targetCode);
        const country = state.countriesByCode.get(targetCode);
        cardBtn.setAttribute('aria-pressed', String(isSaved));
        if (country) {
          cardBtn.setAttribute(
            'aria-label',
            isSaved ? `Quitar ${country.name} de guardados` : `Guardar ${country.name} en favoritos`
          );
        }
      }
    }
  }

  function populateCompareSelectors() {
    const sorted = [...state.allCountries].sort((a, b) => collatorEs.compare(a.name, b.name));
    const optionsFragA = document.createDocumentFragment();
    const optionsFragB = document.createDocumentFragment();

    for (const c of sorted) {
      const optA = document.createElement('option');
      optA.value = c.code;
      optA.textContent = `${c.name} (${c.region})`;
      optionsFragA.appendChild(optA);

      const optB = optA.cloneNode(true);
      optionsFragB.appendChild(optB);
    }

    els.compareSelectA.replaceChildren(optionsFragA);
    els.compareSelectB.replaceChildren(optionsFragB);
  }

  function renderComparison() {
    const countryA = state.countriesByCode.get(els.compareSelectA.value);
    const countryB = state.countriesByCode.get(els.compareSelectB.value);
    if (!countryA || !countryB) return;

    const densityA = countryA.area > 0 ? countryA.population / countryA.area : 0;
    const densityB = countryB.area > 0 ? countryB.population / countryB.area : 0;

    const rows = [
      {
        label: 'Capital',
        valA: countryA.capital,
        valB: countryB.capital,
        higher: null
      },
      {
        label: 'Población',
        valA: `${numberFmt.format(countryA.population)} hab.`,
        valB: `${numberFmt.format(countryB.population)} hab.`,
        higher: countryA.population === countryB.population ? null : countryA.population > countryB.population ? 'A' : 'B'
      },
      {
        label: 'Superficie',
        valA: countryA.area > 0 ? `${numberFmt.format(countryA.area)} km²` : 'No especificada',
        valB: countryB.area > 0 ? `${numberFmt.format(countryB.area)} km²` : 'No especificada',
        higher: countryA.area === countryB.area ? null : countryA.area > countryB.area ? 'A' : 'B'
      },
      {
        label: 'Densidad',
        valA: densityA > 0 ? `${decimalFmt.format(densityA)} hab./km²` : '—',
        valB: densityB > 0 ? `${decimalFmt.format(densityB)} hab./km²` : '—',
        higher: densityA === densityB ? null : densityA > densityB ? 'A' : 'B'
      },
      {
        label: 'Idiomas',
        valA: countryA.languages.join(', '),
        valB: countryB.languages.join(', '),
        higher: null
      },
      {
        label: 'Monedas',
        valA: countryA.currencies.join(', '),
        valB: countryB.currencies.join(', '),
        higher: null
      },
      {
        label: 'Husos horarios',
        valA: countryA.timezones.length ? `${countryA.timezones.length}` : '—',
        valB: countryB.timezones.length ? `${countryB.timezones.length}` : '—',
        higher: null
      }
    ];

    const headsHtml = `
      <div class="compare-heads">
        <div class="compare-head-card">
          <img src="${escapeHtml(countryA.flagPng)}" alt="Bandera de ${escapeHtml(countryA.name)}" width="68" height="44" />
          <div>
            <p class="compare-head-card__name">${escapeHtml(countryA.name)}</p>
            <p class="compare-head-card__region">${escapeHtml(countryA.region)} · ${escapeHtml(countryA.code)}</p>
          </div>
        </div>
        <div class="compare-head-card">
          <img src="${escapeHtml(countryB.flagPng)}" alt="Bandera de ${escapeHtml(countryB.name)}" width="68" height="44" />
          <div>
            <p class="compare-head-card__name">${escapeHtml(countryB.name)}</p>
            <p class="compare-head-card__region">${escapeHtml(countryB.region)} · ${escapeHtml(countryB.code)}</p>
          </div>
        </div>
      </div>
    `;

    const rowsHtml = rows
      .map(
        (r) => `
      <div class="compare-row">
        <div class="compare-row__label">${escapeHtml(r.label)}</div>
        <div class="compare-row__val ${r.higher === 'A' ? 'is-higher' : ''}">${escapeHtml(r.valA)}</div>
        <div class="compare-row__val ${r.higher === 'B' ? 'is-higher' : ''}">${escapeHtml(r.valB)}</div>
      </div>
    `
      )
      .join('');

    els.compareResults.innerHTML = `${headsHtml}<div class="compare-rows">${rowsHtml}</div>`;
  }

  function openCompareModal(preselectCodeA = '', opener = null) {
    if (!state.allCountries.length || !els.compareModal) return;

    state.compareOpener = opener;
    if (els.modal.open) closeCountryModal();

    if (!els.compareSelectA.options.length) {
      populateCompareSelectors();
    }

    const defaultA = state.countriesByCode.has(preselectCodeA)
      ? preselectCodeA
      : state.countriesByCode.has('ES')
        ? 'ES'
        : state.allCountries[0].code;
    const defaultB =
      defaultA === 'CO'
        ? state.countriesByCode.has('JP')
          ? 'JP'
          : state.allCountries[1]?.code || defaultA
        : state.countriesByCode.has('CO')
          ? 'CO'
          : state.allCountries[1]?.code || defaultA;

    els.compareSelectA.value = defaultA;
    els.compareSelectB.value = defaultB;
    renderComparison();

    if (typeof els.compareModal.showModal === 'function') {
      els.compareModal.showModal();
    } else {
      els.compareModal.setAttribute('open', '');
    }
    document.body.classList.add('modal-open');
    els.compareCloseBtn.focus();
  }

  function closeCompareModal() {
    if (!els.compareModal || !els.compareModal.open) return;

    if (typeof els.compareModal.close === 'function') {
      els.compareModal.close();
    } else {
      els.compareModal.removeAttribute('open');
    }

    document.body.classList.remove('modal-open');
    if (state.compareOpener && typeof state.compareOpener.focus === 'function') {
      state.compareOpener.focus();
      state.compareOpener = null;
    }
  }

  function setRegionFilter(region) {
    state.selectedRegion = region;
    state.visibleLimit = PAGE_SIZE;

    els.filterButtons.forEach((btn) => {
      const isActive = btn.dataset.region === region;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    syncUrlState();
    applyFiltersAndSort();
    renderExplorerView();
  }

  function resetAllFilters() {
    state.searchQuery = '';
    state.selectedRegion = 'all';
    state.sortBy = 'name-asc';
    state.visibleLimit = PAGE_SIZE;

    els.searchInput.value = '';
    els.clearSearchBtn.hidden = true;
    els.sortSelect.value = 'name-asc';

    setRegionFilter('all');
  }

  async function hydrateCatalog(initialUrlCountryCode = '') {
    els.loadingState.hidden = false;
    els.countriesGrid.hidden = true;
    els.emptyState.hidden = true;
    els.errorState.hidden = true;
    els.paginationBar.hidden = true;
    els.fallbackBanner.hidden = true;

    const result = await window.ATLAS_API.loadCountries();

    state.allCountries = result.countries;
    state.source = result.source;
    state.countriesByCode = new Map(result.countries.map((c) => [c.code, c]));
    state.countriesByCode3 = new Map(
      result.countries.filter((c) => c.code3).map((c) => [c.code3, c])
    );

    renderStatistics();
    updateRegionCounts();
    populateCompareSelectors();

    if (result.source === 'fallback') {
      els.fallbackBanner.hidden = false;
      els.fallbackMessage.textContent = `${result.errorMessage} Estás explorando los ${numberFmt.format(
        result.countries.length
      )} países del catálogo local completo.`;
    }

    applyFiltersAndSort();
    renderExplorerView();

    if (initialUrlCountryCode && state.countriesByCode.has(initialUrlCountryCode)) {
      openCountryModal(initialUrlCountryCode);
    }
  }

  function toggleMobileMenu(forceState) {
    const isExpanded =
      typeof forceState === 'boolean'
        ? forceState
        : els.navToggle.getAttribute('aria-expanded') !== 'true';

    els.navToggle.setAttribute('aria-expanded', String(isExpanded));
    els.navToggle.setAttribute(
      'aria-label',
      isExpanded ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'
    );
    els.primaryNav.classList.toggle('is-open', isExpanded);
  }

  function initScrollFeatures() {
    if ('IntersectionObserver' in window) {
      const sections = ['inicio', 'explorar', 'curiosidades']
        .map((id) => document.getElementById(id))
        .filter(Boolean);

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const id = entry.target.id;
            els.navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
            });
          }
        },
        { rootMargin: '-35% 0px -55% 0px' }
      );

      sections.forEach((sec) => observer.observe(sec));
    }

    const updateFloatingBtn = () => {
      els.floatingTopBtn.hidden = window.scrollY < 650;
    };
    window.addEventListener('scroll', updateFloatingBtn, { passive: true });
    updateFloatingBtn();
  }

  function bindEvents() {
    els.navToggle.addEventListener('click', () => toggleMobileMenu());

    els.navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 768) toggleMobileMenu(false);
      });
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && els.primaryNav.classList.contains('is-open')) {
        toggleMobileMenu(false);
        els.navToggle.focus();
      }
    });

    els.searchInput.addEventListener('input', (event) => {
      state.searchQuery = event.target.value;
      state.visibleLimit = PAGE_SIZE;
      els.clearSearchBtn.hidden = !state.searchQuery;
      syncUrlState();
      applyFiltersAndSort();
      renderExplorerView();
    });

    els.clearSearchBtn.addEventListener('click', () => {
      state.searchQuery = '';
      state.visibleLimit = PAGE_SIZE;
      els.searchInput.value = '';
      els.clearSearchBtn.hidden = true;
      els.searchInput.focus();
      syncUrlState();
      applyFiltersAndSort();
      renderExplorerView();
    });

    els.sortSelect.addEventListener('change', (event) => {
      state.sortBy = event.target.value;
      state.visibleLimit = PAGE_SIZE;
      syncUrlState();
      applyFiltersAndSort();
      renderExplorerView();
    });

    els.continentFilters.addEventListener('click', (event) => {
      const btn = event.target.closest('.filter-pill');
      if (!btn) return;
      setRegionFilter(btn.dataset.region);
    });

    els.resetFiltersBtn.addEventListener('click', resetAllFilters);
    els.emptyResetBtn.addEventListener('click', () => {
      resetAllFilters();
      els.searchInput.focus();
    });

    els.loadMoreBtn.addEventListener('click', () => {
      state.visibleLimit += PAGE_SIZE;
      renderExplorerView();
    });

    els.countriesGrid.addEventListener('click', (event) => {
      const bookmarkBtn = event.target.closest('[data-bookmark-code]');
      if (bookmarkBtn) {
        event.stopPropagation();
        toggleSavedCountry(bookmarkBtn.dataset.bookmarkCode);
        return;
      }

      const trigger = event.target.closest('.country-card__trigger');
      if (!trigger) return;
      openCountryModal(trigger.dataset.countryCode, trigger);
    });

    const handleCuriosityOpen = (event) => {
      const actionBtn = event.target.closest('[data-open-country]');
      if (!actionBtn) return;
      openCountryModal(actionBtn.dataset.openCountry, actionBtn);
    };
    els.curiositiesFeatured.addEventListener('click', handleCuriosityOpen);
    els.curiositiesCompact.addEventListener('click', handleCuriosityOpen);

    els.heroRandomBtn.addEventListener('click', () => openRandomCountry(els.heroRandomBtn));
    els.explorerRandomBtn.addEventListener('click', () =>
      openRandomCountry(els.explorerRandomBtn)
    );
    els.modalRandomBtn.addEventListener('click', () => openRandomCountry());

    els.modalBookmarkBtn.addEventListener('click', () => {
      if (state.currentModalCode) toggleSavedCountry(state.currentModalCode);
    });

    els.modalBackBtn.addEventListener('click', () => {
      const prevCode = state.modalHistory.pop();
      if (prevCode) {
        openCountryModal(prevCode, null, { pushHistory: false });
      }
    });

    els.modalCompareBtn.addEventListener('click', () => {
      openCompareModal(state.currentModalCode, els.openerElement || els.openCompareBtn);
    });

    els.openCompareBtn.addEventListener('click', () =>
      openCompareModal('', els.openCompareBtn)
    );

    els.compareCloseBtn.addEventListener('click', closeCompareModal);
    els.compareSelectA.addEventListener('change', renderComparison);
    els.compareSelectB.addEventListener('change', renderComparison);
    els.compareSwapBtn.addEventListener('click', () => {
      const tmp = els.compareSelectA.value;
      els.compareSelectA.value = els.compareSelectB.value;
      els.compareSelectB.value = tmp;
      renderComparison();
    });

    els.compareModal.addEventListener('click', (event) => {
      if (event.target === els.compareModal) closeCompareModal();
    });
    els.compareModal.addEventListener('cancel', (event) => {
      event.preventDefault();
      closeCompareModal();
    });

    els.retryApiBtn.addEventListener('click', () => hydrateCatalog());
    els.errorRetryBtn.addEventListener('click', () => hydrateCatalog());

    els.modalCloseBtn.addEventListener('click', closeCountryModal);

    els.modalBorders.addEventListener('click', (event) => {
      const chip = event.target.closest('.border-chip[data-country-code]');
      if (!chip) return;
      openCountryModal(chip.dataset.countryCode, null, { pushHistory: true });
    });

    els.modal.addEventListener('click', (event) => {
      if (event.target === els.modal) closeCountryModal();
    });

    els.modal.addEventListener('cancel', (event) => {
      event.preventDefault();
      closeCountryModal();
    });
  }

  function initHeroVideo() {
    if (!els.heroVideo || !els.heroVideoToggle) return;

    const updateBtnState = (isPaused) => {
      els.heroVideoToggle.setAttribute('aria-pressed', String(isPaused));
      els.heroVideoToggle.setAttribute(
        'aria-label',
        isPaused ? 'Reproducir video panorámico' : 'Pausar video panorámico'
      );
    };

    const reducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      els.heroVideo.pause();
      updateBtnState(true);
    }

    els.heroVideoToggle.addEventListener('click', () => {
      if (els.heroVideo.paused) {
        els.heroVideo.play().catch(() => {});
        updateBtnState(false);
      } else {
        els.heroVideo.pause();
        updateBtnState(true);
      }
    });
  }

  function init() {
    cacheElements();
    loadSavedCountries();
    if (window.ATLAS_ICONS) {
      window.ATLAS_ICONS.hydrateIcons(document);
    }
    initHeroVideo();
    const initialCountry = readInitialUrlState();
    renderCuriosities();
    bindEvents();
    initScrollFeatures();
    hydrateCatalog(initialCountry);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
