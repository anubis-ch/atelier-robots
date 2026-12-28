// La langue choisie : ?lang=en dans l'adresse, puis le choix enregistré, puis la langue du navigateur. Voir traduction.mjs.
export const LANGUE = globalThis.LANGUE || 'fr', LOC = { fr: 'fr-CH', en: 'en-GB', es: 'es-ES', it: 'it-IT', de: 'de-CH' }[LANGUE], VOIX = { fr: 'fr-FR', en: 'en-US', es: 'es-ES', it: 'it-IT', de: 'de-DE' }[LANGUE], VIR = LANGUE === 'en' ? '.' : ',';
export const LANGUES = [['fr', 'Français'], ['en', 'English'], ['es', 'Español'], ['it', 'Italiano'], ['de', 'Deutsch']];
export const voix = () => { const v = globalThis.speechSynthesis?.getVoices().filter(v => v.lang.startsWith(LANGUE)) || []; return v.find(v => v.lang === LOC) || v[0] || null; };
