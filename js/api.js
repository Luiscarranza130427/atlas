/**
 * ATLAS — Explora el mundo
 * Cliente de integración con datos reales de países (ApiCountries + REST Countries Flag CDN)
 * con normalización al español y respaldo local automático.
 */
(() => {
  'use strict';

  const API_ENDPOINT = 'https://countries.dev/countries';
  const FLAG_CDN_BASE = 'https://flags.restcountries.com/v5';
  const FLAG_FALLBACK_BASE = 'https://flagcdn.com';
  const REQUEST_TIMEOUT_MS = 8500;

  const regionNamesEs =
    typeof Intl !== 'undefined' && Intl.DisplayNames
      ? new Intl.DisplayNames(['es'], { type: 'region' })
      : null;
  const languageNamesEs =
    typeof Intl !== 'undefined' && Intl.DisplayNames
      ? new Intl.DisplayNames(['es'], { type: 'language' })
      : null;
  const currencyNamesEs =
    typeof Intl !== 'undefined' && Intl.DisplayNames
      ? new Intl.DisplayNames(['es'], { type: 'currency' })
      : null;

  function capitalize(text) {
    if (!text) return '';
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  function safeDisplayName(formatter, code) {
    if (!formatter || !code) return '';
    try {
      const result = formatter.of(code);
      return result && result !== code ? result : '';
    } catch {
      return '';
    }
  }

  function getCountryFlagUrls(code) {
    const slug = String(code || '').trim().toLowerCase();
    if (!slug) {
      return {
        card: '',
        modal: '',
        fallbackCard: '',
        fallbackModal: ''
      };
    }
    return {
      card: `${FLAG_CDN_BASE}/w320/${slug}.png`,
      modal: `${FLAG_CDN_BASE}/w640/${slug}.png`,
      fallbackCard: `${FLAG_FALLBACK_BASE}/w320/${slug}.png`,
      fallbackModal: `${FLAG_FALLBACK_BASE}/w640/${slug}.png`
    };
  }

  function resolveCountryNameEs(raw) {
    const code = String(raw.alpha2Code || raw.cca2 || '').toUpperCase();
    const cldr = safeDisplayName(regionNamesEs, code);
    if (cldr) return cldr;
    if (raw.translations?.es) return raw.translations.es;
    if (raw.translations?.spa?.common) return raw.translations.spa.common;
    return raw.name?.common || raw.name || code;
  }

  function resolveCapitalEs(rawCapital) {
    const value = Array.isArray(rawCapital) ? rawCapital[0] : rawCapital;
    if (!value) return 'Sin capital registrada';
    return window.ATLAS_DATA.CAPITAL_LABELS_ES[value] || value;
  }

  function resolveLanguagesEs(rawLanguages) {
    const { LANGUAGE_OVERRIDES_ES } = window.ATLAS_DATA;
    if (!rawLanguages) return ['Sin datos registrados'];

    const items = Array.isArray(rawLanguages)
      ? rawLanguages
      : Object.entries(rawLanguages).map(([iso, name]) => ({ iso639_2: iso, name }));

    const resolved = items
      .map((lang) => {
        const iso = lang.iso639_1 || lang.iso639_2 || '';
        const override = LANGUAGE_OVERRIDES_ES[iso] || LANGUAGE_OVERRIDES_ES[lang.name];
        if (override) return override;
        const localized = safeDisplayName(languageNamesEs, iso);
        return capitalize(localized || lang.name || iso);
      })
      .filter(Boolean);

    return resolved.length ? [...new Set(resolved)] : ['Sin datos registrados'];
  }

  function resolveCurrenciesEs(rawCurrencies) {
    const { CURRENCY_OVERRIDES_ES } = window.ATLAS_DATA;
    if (!rawCurrencies) return ['Sin moneda oficial'];

    const items = Array.isArray(rawCurrencies)
      ? rawCurrencies
      : Object.entries(rawCurrencies).map(([code, info]) => ({ code, ...info }));

    const resolved = items
      .map((curr) => {
        const code = String(curr.code || '').trim();
        const cleanCode = code.replace(/\[.*?\]/g, '');
        const override = CURRENCY_OVERRIDES_ES[code];
        const localized = override || safeDisplayName(currencyNamesEs, cleanCode) || curr.name || cleanCode;
        const label = capitalize(localized);
        const symbol = curr.symbol ? ` · ${curr.symbol}` : '';
        return cleanCode ? `${label} (${cleanCode}${symbol})` : label;
      })
      .filter(Boolean);

    return resolved.length ? [...new Set(resolved)] : ['Sin moneda oficial'];
  }

  function normalizeCountry(raw, isFallback = false) {
    const { REGION_LABELS_ES, SUBREGION_LABELS_ES } = window.ATLAS_DATA;
    const code = String(raw.code || raw.alpha2Code || raw.cca2 || '').toUpperCase();
    const code3 = String(raw.code3 || raw.alpha3Code || raw.cca3 || '').toUpperCase();
    const flags = getCountryFlagUrls(code);

    if (isFallback) {
      return {
        ...raw,
        flagPng: flags.card,
        flagLargePng: flags.modal,
        flagFallbackPng: flags.fallbackCard,
        flagLargeFallbackPng: flags.fallbackModal,
        mapsUrl:
          Array.isArray(raw.latlng) && raw.latlng.length === 2
            ? `https://www.openstreetmap.org/?mlat=${raw.latlng[0]}&mlon=${raw.latlng[1]}#map=5/${raw.latlng[0]}/${raw.latlng[1]}`
            : ''
      };
    }

    const region = REGION_LABELS_ES[raw.region] || 'Otros territorios';
    const subregion = SUBREGION_LABELS_ES[raw.subregion] || raw.subregion || region;
    const latlng =
      Array.isArray(raw.latlng) && raw.latlng.length === 2
        ? [Number(raw.latlng[0]), Number(raw.latlng[1])]
        : null;

    const nameEs = resolveCountryNameEs(raw);
    const nativeName = String(raw.nativeName || '').trim();

    return {
      code,
      code3,
      name: nameEs,
      officialName: raw.translations?.spa?.official || '',
      nativeName: nativeName && nativeName.toLowerCase() !== nameEs.toLowerCase() ? nativeName : '',
      capital: resolveCapitalEs(raw.capital),
      region,
      subregion,
      population: Number(raw.population) || 0,
      area: Number(raw.area) || 0,
      languages: resolveLanguagesEs(raw.languages),
      currencies: resolveCurrenciesEs(raw.currencies),
      latlng,
      timezones: Array.isArray(raw.timezones) ? raw.timezones : [],
      borders: Array.isArray(raw.borders) ? raw.borders : [],
      flagPng: flags.card,
      flagLargePng: flags.modal,
      flagFallbackPng: flags.fallbackCard,
      flagLargeFallbackPng: flags.fallbackModal,
      mapsUrl:
        raw.maps?.openStreetMaps ||
        (latlng
          ? `https://www.openstreetmap.org/?mlat=${latlng[0]}&mlon=${latlng[1]}#map=5/${latlng[0]}/${latlng[1]}`
          : '')
    };
  }

  function getFallbackCountries() {
    return window.ATLAS_DATA.FALLBACK_COUNTRIES.map((item) => normalizeCountry(item, true));
  }

  async function fetchLiveCountries() {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const response = await fetch(API_ENDPOINT, {
        method: 'GET',
        headers: { Accept: 'application/json' },
        signal: controller.signal
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const payload = await response.json();
      const rawList = Array.isArray(payload) ? payload : payload?.data?.objects || [];
      if (!rawList.length) {
        throw new Error('Respuesta vacía de la API');
      }

      return rawList
        .map((item) => normalizeCountry(item, false))
        .filter((country) => country.code && country.name);
    } finally {
      window.clearTimeout(timer);
    }
  }

  async function loadCountries() {
    try {
      const countries = await fetchLiveCountries();
      return {
        countries,
        source: 'api',
        errorMessage: ''
      };
    } catch (error) {
      const reason =
        error?.name === 'AbortError'
          ? 'La consulta excedió el tiempo de espera.'
          : 'No fue posible conectar con el servicio remoto de países.';

      return {
        countries: getFallbackCountries(),
        source: 'fallback',
        errorMessage: reason
      };
    }
  }

  window.ATLAS_API = Object.freeze({
    loadCountries,
    getFallbackCountries,
    getCountryFlagUrls
  });
})();
