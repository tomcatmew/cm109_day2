"use client";

import { useLang, type Lang } from "@/lib/lang";
import { en, type Messages } from "./en";
import { zh } from "./zh";

export type { Messages };

export const MESSAGES: Record<Lang, Messages> = { zh, en };

/** Interface text in the language on screen. */
export function useT(): Messages {
  return MESSAGES[useLang()];
}
