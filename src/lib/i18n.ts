import "server-only";

import esMessages from "../messages/es.json";
import enMessages from "../messages/en.json";

const messages = { es: esMessages, en: enMessages } as const;

export type Locale = keyof typeof messages;
export type Messages = (typeof messages)[Locale];

export const locales: Locale[] = ["es", "en"];
export const defaultLocale: Locale = "es";

export function hasLocale(locale: string): locale is Locale {
  return locale in messages;
}

export function getMessages(locale: Locale): Messages {
  return messages[locale];
}
