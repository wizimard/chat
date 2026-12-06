import { createI18n } from 'vue-i18n'

import en from './en.json'
import ru from './ru.json'

export type MessageSchema = typeof en

export const SUPPORTED_LOCALES = ['en', 'ru'] as const
export type AppLocale = (typeof SUPPORTED_LOCALES)[number]

export const DEFAULT_LOCALE: AppLocale = 'en'
const STORAGE_KEY = 'app-locale'

export function isSupportedLocale(value: unknown): value is AppLocale {
    return typeof value === 'string' && (SUPPORTED_LOCALES as readonly string[]).includes(value)
}

/**
 * Detects the user's language:
 * 1. previously saved choice (localStorage)
 * 2. browser preferred languages (navigator.languages / navigator.language)
 * 3. default locale
 */
export function detectLocale(): AppLocale {
    try {
        const saved = localStorage.getItem(STORAGE_KEY)
        if (isSupportedLocale(saved)) return saved
    } catch {
        // localStorage may be unavailable (private mode, SSR, etc.)
    }

    if (typeof navigator !== 'undefined') {
        const candidates = navigator.languages?.length ? navigator.languages : [navigator.language]
        for (const lang of candidates) {
            const base = lang?.toLowerCase().split('-')[0]
            if (isSupportedLocale(base)) return base
        }
    }

    return DEFAULT_LOCALE
}

const initialLocale = detectLocale()

export const i18n = createI18n<[MessageSchema], AppLocale, false>({
    legacy: false,
    locale: initialLocale,
    fallbackLocale: DEFAULT_LOCALE,
    messages: { en, ru },
})

function applyDocumentLang(locale: AppLocale) {
    if (typeof document !== 'undefined') {
        document.documentElement.setAttribute('lang', locale)
    }
}

applyDocumentLang(initialLocale)

export function setLocale(locale: AppLocale) {
    i18n.global.locale.value = locale
    applyDocumentLang(locale)
    try {
        localStorage.setItem(STORAGE_KEY, locale)
    } catch {
        // ignore storage errors
    }
}
