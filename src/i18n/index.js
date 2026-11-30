import hr from './hr.js'
import en from './en.js'
import it from './it.js'
import * as placesHr from '../data/locations.js'
import * as placesEn from '../data/locations.en.js'
import * as placesIt from '../data/locations.it.js'

export const LANGS = ['hr', 'en', 'it']
const texts = { hr, en, it }
const places = { hr: placesHr, en: placesEn, it: placesIt }

// Hrvatski je na korijenu domene, ostali jezici pod /en i /it.
export const homePath = (lang) => (lang === 'hr' ? '/' : `/${lang}`)
export const placePath = (lang, slug) => (lang === 'hr' ? `/${slug}` : `/${lang}/${slug}`)
export const privacyPath = (lang) => (lang === 'hr' ? '/privatnost.html' : `/${lang}/privacy.html`)
export const langFromPath = (path) => path.match(/^\/(en|it)(\/|$)/)?.[1] || 'hr'

export const getContent = (lang) => ({
  lang,
  t: texts[lang],
  locations: places[lang].locations,
  croatia: places[lang].croatia
})
