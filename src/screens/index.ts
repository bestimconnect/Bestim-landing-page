// The app screenshots (v2, light). Imported (not read from /public) so every file gets a
// content-based address: replace a file and the new one shows at once, no stale cache.
// home/voice/add/expenses/passport: store captures (assets/store/new-1.1.0/source/shots).
// reminders/health/deleted/share: the v2 design captures (design-v2/landing/screens, frame cropped off).
import type { StaticImageData } from "next/image";

import arHome from "./ar/home.webp";
import arVoice from "./ar/voice.webp";
import arAdd from "./ar/add.webp";
import arExpenses from "./ar/expenses.webp";
import arPassport from "./ar/passport.webp";
import arReminders from "./ar/reminders.webp";
import arHealth from "./ar/health.webp";
import arDeleted from "./ar/deleted.webp";
import arShare from "./ar/share.webp";
import enHome from "./en/home.webp";
import enVoice from "./en/voice.webp";
import enAdd from "./en/add.webp";
import enExpenses from "./en/expenses.webp";
import enPassport from "./en/passport.webp";
import enReminders from "./en/reminders.webp";
import enHealth from "./en/health.webp";
import enDeleted from "./en/deleted.webp";
import enShare from "./en/share.webp";

const screens = {
  ar: { home: arHome, voice: arVoice, add: arAdd, expenses: arExpenses, passport: arPassport, reminders: arReminders, health: arHealth, deleted: arDeleted, share: arShare },
  en: { home: enHome, voice: enVoice, add: enAdd, expenses: enExpenses, passport: enPassport, reminders: enReminders, health: enHealth, deleted: enDeleted, share: enShare },
};

export type ScreenName = keyof (typeof screens)["ar"];
export const screen = (lang: "ar" | "en", name: ScreenName): StaticImageData => screens[lang][name];
