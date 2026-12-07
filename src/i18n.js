/**
 * Dependency-free UI messages. The UI language follows the user's locale, not the address
 * country. English is the default and the fallback for any missing locale or key.
 */

const en = {
  streetLabel: 'Street',
  hnrLabel: 'House No.',
  zipLabel: 'ZIP Code',
  zipLabelIntl: 'ZIP / Postal Code',
  cityLabel: 'City',
  countryLabel: 'Country',
  submitButton: 'Submit',
  placeholder: 'Start typing an address...',
  autocompleteAriaLabel: 'Address search',
  loading: 'Searching addresses...',
  noOptionsShort: 'Type at least {min} characters to search',
  noOptions: 'No matching addresses found',
  ariaFocus: '{label}, option {index} of {count}',
  ariaSelected: '{label} selected',
  ariaGuidance:
    'Type to search addresses, use arrow keys to choose, Enter to select',
  screenReaderStatus: 'Results available: {count}',
  errorEmptyAddress: 'Empty address was passed to verify function',
  errorMissingApiKey: 'Missing API key',
  errorInvalidCountryCode: 'Missing or invalid country code',
  errorNoAddressFound: 'No address found',
  errorUnexpectedAutocomplete: 'Unexpected autocomplete response',
  errorAutocomplete: 'Autocomplete error',
  errorUnsupportedCountry: 'Unsupported country code: {code}',
  errorRateLimit: 'Too many requests: rate limit exceeded',
  errorRequestFailed: 'Request failed with status {status}',
  errorNonJson: 'Unexpected non-JSON response from the address API',
  resultTitle: 'Results',
  resultAddress: 'Address',
  resultFlag: 'Flag',
  resultRating: 'Overall rating',
  flag0: 'Address not found',
  flag1: 'Address found, no correction',
  flag2: 'Address found with corrections',
  flag3: 'Street not found, ZIP code and city valid',
  country: {
    AT: 'Austria',
    BE: 'Belgium',
    CH: 'Switzerland',
    CZ: 'Czech Republic',
    DE: 'Germany',
    FR: 'France',
    NL: 'Netherlands',
    SK: 'Slovakia'
  }
}

const de = {
  streetLabel: 'Straße',
  hnrLabel: 'Hausnummer',
  zipLabel: 'PLZ',
  zipLabelIntl: 'PLZ',
  cityLabel: 'Ort',
  countryLabel: 'Land',
  submitButton: 'Absenden',
  placeholder: 'Adresse eingeben...',
  autocompleteAriaLabel: 'Adresssuche',
  loading: 'Adressen werden gesucht...',
  noOptionsShort: 'Mindestens {min} Zeichen für die Suche eingeben',
  noOptions: 'Keine passenden Adressen gefunden',
  ariaFocus: '{label}, Option {index} von {count}',
  ariaSelected: '{label} ausgewählt',
  ariaGuidance:
    'Zum Suchen tippen, mit den Pfeiltasten wählen, mit Enter bestätigen',
  screenReaderStatus: 'Verfügbare Ergebnisse: {count}',
  errorEmptyAddress: 'Es wurde eine leere Adresse an verify übergeben',
  errorMissingApiKey: 'API-Schlüssel fehlt',
  errorInvalidCountryCode: 'Ländercode fehlt oder ist ungültig',
  errorNoAddressFound: 'Keine Adresse gefunden',
  errorUnexpectedAutocomplete: 'Unerwartete Antwort der Adresssuche',
  errorAutocomplete: 'Fehler bei der Adresssuche',
  errorUnsupportedCountry: 'Nicht unterstützter Ländercode: {code}',
  errorRateLimit: 'Zu viele Anfragen: Anfragelimit überschritten',
  errorRequestFailed: 'Anfrage fehlgeschlagen mit Status {status}',
  errorNonJson: 'Unerwartete Nicht-JSON-Antwort der Adress-API',
  resultTitle: 'Ergebnis',
  resultAddress: 'Adresse',
  resultFlag: 'Status',
  resultRating: 'Gesamtbewertung',
  flag0: 'Adresse nicht gefunden',
  flag1: 'Adresse gefunden, keine Korrektur',
  flag2: 'Adresse gefunden, mit Korrekturen',
  flag3: 'Straße nicht gefunden, PLZ und Ort gültig',
  country: {
    AT: 'Österreich',
    BE: 'Belgien',
    CH: 'Schweiz',
    CZ: 'Tschechien',
    DE: 'Deutschland',
    FR: 'Frankreich',
    NL: 'Niederlande',
    SK: 'Slowakei'
  }
}

const fr = {
  streetLabel: 'Rue',
  hnrLabel: 'Numéro',
  zipLabel: 'Code postal',
  zipLabelIntl: 'Code postal',
  cityLabel: 'Ville',
  countryLabel: 'Pays',
  submitButton: 'Valider',
  placeholder: 'Commencez à saisir une adresse...',
  autocompleteAriaLabel: "Recherche d'adresse",
  loading: "Recherche d'adresses...",
  noOptionsShort:
    'Saisissez au moins {min} caractères pour lancer la recherche',
  noOptions: 'Aucune adresse correspondante',
  ariaFocus: '{label}, option {index} sur {count}',
  ariaSelected: '{label} sélectionnée',
  ariaGuidance:
    'Saisissez pour rechercher, utilisez les flèches pour choisir, Entrée pour sélectionner',
  screenReaderStatus: 'Résultats disponibles : {count}',
  errorEmptyAddress: 'Une adresse vide a été transmise à la fonction verify',
  errorMissingApiKey: 'Clé API manquante',
  errorInvalidCountryCode: 'Code pays manquant ou invalide',
  errorNoAddressFound: 'Aucune adresse trouvée',
  errorUnexpectedAutocomplete:
    "Réponse inattendue de l'autocomplétion d'adresses",
  errorAutocomplete: "Erreur d'autocomplétion",
  errorUnsupportedCountry: 'Code pays non pris en charge : {code}',
  errorRateLimit: 'Trop de requêtes : limite de débit dépassée',
  errorRequestFailed: 'Échec de la requête avec le statut {status}',
  errorNonJson: "Réponse inattendue (non JSON) de l'API d'adresses",
  resultTitle: 'Résultat',
  resultAddress: 'Adresse',
  resultFlag: 'Statut',
  resultRating: 'Note globale',
  flag0: 'Adresse introuvable',
  flag1: 'Adresse trouvée, aucune correction',
  flag2: 'Adresse trouvée avec corrections',
  flag3: 'Rue introuvable, code postal et ville valides',
  country: {
    AT: 'Autriche',
    BE: 'Belgique',
    CH: 'Suisse',
    CZ: 'Tchéquie',
    DE: 'Allemagne',
    FR: 'France',
    NL: 'Pays-Bas',
    SK: 'Slovaquie'
  }
}

const it = {
  streetLabel: 'Via',
  hnrLabel: 'Numero civico',
  zipLabel: 'CAP',
  zipLabelIntl: 'CAP',
  cityLabel: 'Località',
  countryLabel: 'Paese',
  submitButton: 'Invia',
  placeholder: 'Inizia a digitare un indirizzo...',
  autocompleteAriaLabel: 'Ricerca indirizzo',
  loading: 'Ricerca degli indirizzi...',
  noOptionsShort: 'Digita almeno {min} caratteri per cercare',
  noOptions: 'Nessun indirizzo corrispondente trovato',
  ariaFocus: '{label}, opzione {index} di {count}',
  ariaSelected: '{label} selezionato',
  ariaGuidance:
    'Digita per cercare, usa le frecce per scegliere, Invio per selezionare',
  screenReaderStatus: 'Risultati disponibili: {count}',
  errorEmptyAddress: 'È stato passato un indirizzo vuoto alla funzione verify',
  errorMissingApiKey: 'Chiave API mancante',
  errorInvalidCountryCode: 'Codice paese mancante o non valido',
  errorNoAddressFound: 'Nessun indirizzo trovato',
  errorUnexpectedAutocomplete: "Risposta imprevista dall'autocompletamento",
  errorAutocomplete: "Errore dell'autocompletamento",
  errorUnsupportedCountry: 'Codice paese non supportato: {code}',
  errorRateLimit: 'Troppe richieste: limite di frequenza superato',
  errorRequestFailed: 'Richiesta non riuscita con stato {status}',
  errorNonJson: "Risposta imprevista (non JSON) dall'API degli indirizzi",
  resultTitle: 'Risultato',
  resultAddress: 'Indirizzo',
  resultFlag: 'Stato',
  resultRating: 'Valutazione complessiva',
  flag0: 'Indirizzo non trovato',
  flag1: 'Indirizzo trovato, nessuna correzione',
  flag2: 'Indirizzo trovato con correzioni',
  flag3: 'Via non trovata, CAP e località validi',
  country: {
    AT: 'Austria',
    BE: 'Belgio',
    CH: 'Svizzera',
    CZ: 'Cechia',
    DE: 'Germania',
    FR: 'Francia',
    NL: 'Paesi Bassi',
    SK: 'Slovacchia'
  }
}

const nl = {
  streetLabel: 'Straat',
  hnrLabel: 'Huisnummer',
  zipLabel: 'Postcode',
  zipLabelIntl: 'Postcode',
  cityLabel: 'Plaats',
  countryLabel: 'Land',
  submitButton: 'Verzenden',
  placeholder: 'Begin met het typen van een adres...',
  autocompleteAriaLabel: 'Adres zoeken',
  loading: 'Adressen zoeken...',
  noOptionsShort: 'Typ minstens {min} tekens om te zoeken',
  noOptions: 'Geen passende adressen gevonden',
  ariaFocus: '{label}, optie {index} van {count}',
  ariaSelected: '{label} geselecteerd',
  ariaGuidance:
    'Typ om te zoeken, kies met de pijltjestoetsen, selecteer met Enter',
  screenReaderStatus: 'Beschikbare resultaten: {count}',
  errorEmptyAddress: 'Er is een leeg adres aan de functie verify doorgegeven',
  errorMissingApiKey: 'API-sleutel ontbreekt',
  errorInvalidCountryCode: 'Landcode ontbreekt of is ongeldig',
  errorNoAddressFound: 'Geen adres gevonden',
  errorUnexpectedAutocomplete: 'Onverwacht antwoord van de adressuggesties',
  errorAutocomplete: 'Fout bij adressuggesties',
  errorUnsupportedCountry: 'Niet-ondersteunde landcode: {code}',
  errorRateLimit: 'Te veel verzoeken: limiet overschreden',
  errorRequestFailed: 'Verzoek mislukt met status {status}',
  errorNonJson: 'Onverwacht antwoord (geen JSON) van de adres-API',
  resultTitle: 'Resultaat',
  resultAddress: 'Adres',
  resultFlag: 'Status',
  resultRating: 'Totaalscore',
  flag0: 'Adres niet gevonden',
  flag1: 'Adres gevonden, geen correctie',
  flag2: 'Adres gevonden met correcties',
  flag3: 'Straat niet gevonden, postcode en plaats geldig',
  country: {
    AT: 'Oostenrijk',
    BE: 'België',
    CH: 'Zwitserland',
    CZ: 'Tsjechië',
    DE: 'Duitsland',
    FR: 'Frankrijk',
    NL: 'Nederland',
    SK: 'Slowakije'
  }
}

const cs = {
  streetLabel: 'Ulice',
  hnrLabel: 'Číslo popisné',
  zipLabel: 'PSČ',
  zipLabelIntl: 'PSČ',
  cityLabel: 'Obec',
  countryLabel: 'Země',
  submitButton: 'Odeslat',
  placeholder: 'Začněte psát adresu...',
  autocompleteAriaLabel: 'Vyhledávání adresy',
  loading: 'Vyhledávám adresy...',
  noOptionsShort: 'Pro vyhledání zadejte alespoň {min} znaky',
  noOptions: 'Nebyly nalezeny žádné odpovídající adresy',
  ariaFocus: '{label}, možnost {index} z {count}',
  ariaSelected: '{label} vybráno',
  ariaGuidance: 'Pište pro vyhledání, šipkami vyberte, klávesou Enter potvrďte',
  screenReaderStatus: 'Dostupné výsledky: {count}',
  errorEmptyAddress: 'Funkci verify byla předána prázdná adresa',
  errorMissingApiKey: 'Chybí klíč API',
  errorInvalidCountryCode: 'Kód země chybí nebo je neplatný',
  errorNoAddressFound: 'Adresa nebyla nalezena',
  errorUnexpectedAutocomplete: 'Neočekávaná odpověď našeptávače adres',
  errorAutocomplete: 'Chyba našeptávače adres',
  errorUnsupportedCountry: 'Nepodporovaný kód země: {code}',
  errorRateLimit: 'Příliš mnoho požadavků: překročen limit',
  errorRequestFailed: 'Požadavek selhal se stavem {status}',
  errorNonJson: 'Neočekávaná odpověď (ne JSON) z adresního API',
  resultTitle: 'Výsledek',
  resultAddress: 'Adresa',
  resultFlag: 'Stav',
  resultRating: 'Celkové hodnocení',
  flag0: 'Adresa nenalezena',
  flag1: 'Adresa nalezena, bez opravy',
  flag2: 'Adresa nalezena s opravami',
  flag3: 'Ulice nenalezena, PSČ a obec jsou platné',
  country: {
    AT: 'Rakousko',
    BE: 'Belgie',
    CH: 'Švýcarsko',
    CZ: 'Česko',
    DE: 'Německo',
    FR: 'Francie',
    NL: 'Nizozemsko',
    SK: 'Slovensko'
  }
}

const sk = {
  streetLabel: 'Ulica',
  hnrLabel: 'Súpisné číslo',
  zipLabel: 'PSČ',
  zipLabelIntl: 'PSČ',
  cityLabel: 'Obec',
  countryLabel: 'Krajina',
  submitButton: 'Odoslať',
  placeholder: 'Začnite písať adresu...',
  autocompleteAriaLabel: 'Vyhľadávanie adresy',
  loading: 'Vyhľadávam adresy...',
  noOptionsShort: 'Na vyhľadávanie zadajte aspoň {min} znaky',
  noOptions: 'Nenašli sa žiadne zodpovedajúce adresy',
  ariaFocus: '{label}, možnosť {index} z {count}',
  ariaSelected: '{label} vybrané',
  ariaGuidance:
    'Píšte na vyhľadávanie, šípkami vyberte, klávesom Enter potvrďte',
  screenReaderStatus: 'Dostupné výsledky: {count}',
  errorEmptyAddress: 'Funkcii verify bola odovzdaná prázdna adresa',
  errorMissingApiKey: 'Chýba kľúč API',
  errorInvalidCountryCode: 'Kód krajiny chýba alebo je neplatný',
  errorNoAddressFound: 'Adresa sa nenašla',
  errorUnexpectedAutocomplete: 'Neočakávaná odpoveď našepkávača adries',
  errorAutocomplete: 'Chyba našepkávača adries',
  errorUnsupportedCountry: 'Nepodporovaný kód krajiny: {code}',
  errorRateLimit: 'Príliš veľa požiadaviek: prekročený limit',
  errorRequestFailed: 'Požiadavka zlyhala so stavom {status}',
  errorNonJson: 'Neočakávaná odpoveď (nie JSON) z adresného API',
  resultTitle: 'Výsledok',
  resultAddress: 'Adresa',
  resultFlag: 'Stav',
  resultRating: 'Celkové hodnotenie',
  flag0: 'Adresa sa nenašla',
  flag1: 'Adresa nájdená, bez opravy',
  flag2: 'Adresa nájdená s opravami',
  flag3: 'Ulica sa nenašla, PSČ a obec sú platné',
  country: {
    AT: 'Rakúsko',
    BE: 'Belgicko',
    CH: 'Švajčiarsko',
    CZ: 'Česko',
    DE: 'Nemecko',
    FR: 'Francúzsko',
    NL: 'Holandsko',
    SK: 'Slovensko'
  }
}

/** Messages per language. Exported so apps can inspect or extend them. */
export const messages = { en, de, fr, it, nl, cs, sk }

/** Supported UI languages (language subtags). */
export const supportedLocales = Object.keys(messages)

export const DEFAULT_LOCALE = 'en'

/**
 * Maps any locale ('de-CH', 'fr_BE', 'IT') to a supported language, or 'en'.
 * @param {string?} locale
 * @returns {string}
 */
export const resolveLocale = (locale) => {
  if (typeof locale !== 'string') return DEFAULT_LOCALE
  const language = locale.trim().toLowerCase().split(/[-_]/)[0]
  return Object.prototype.hasOwnProperty.call(messages, language)
    ? language
    : DEFAULT_LOCALE
}

/**
 * Looks up a message, falling back to English, then to the key. `{name}` placeholders are
 * replaced from `vars`.
 * @param {string?} locale
 * @param {string} key
 * @param {Object?} vars
 * @returns {string}
 */
export const t = (locale, key, vars) => {
  let text = messages[resolveLocale(locale)][key]
  if (typeof text !== 'string') text = en[key]
  if (typeof text !== 'string') return key
  return text.replace(/\{(\w+)\}/g, (match, name) =>
    vars && vars[name] !== undefined ? String(vars[name]) : match
  )
}

/**
 * Translated country name for an ISO code; falls back to English, then to the code itself.
 * @param {string} code - AT, BE, CH, CZ, DE, FR, NL or SK
 * @param {string?} locale
 * @returns {string}
 */
export const getCountryName = (code, locale) => {
  const upper = String(code || '').toUpperCase()
  const names = messages[resolveLocale(locale)].country || {}
  return names[upper] || en.country[upper] || code
}

/**
 * Translated text for the Flag (0-3) returned by verify. Returns null for unknown flags.
 * @param {number} flag
 * @param {string?} locale
 * @returns {string|null}
 */
export const getFlagText = (flag, locale) =>
  Object.prototype.hasOwnProperty.call(en, `flag${flag}`)
    ? t(locale, `flag${flag}`)
    : null
