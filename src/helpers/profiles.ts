import profilesJson from "@/pages/api/data/profiles.json";

/** One row of csv/data/profiles.csv: the language-neutral part of a character's [Ficha]. */
export interface CharacterProfile {
  character: string;
  age: string;
  ageNote: string;
  height: string;
  weight: string;
  birthday: string;
  blood: string;
  stats: string;
  source: string;
  /** Path under public/ of the character portrait; empty when there is none. */
  portrait: string;
  /** History key of the work the portrait comes from (credit line). */
  portraitSource: string;
}

/** The five axes of the "Habilidades de luta" radar, in the book's order. */
export const FIGHTING_AXES = ["punch", "kick", "weaponTechnique", "psychicBlows", "throwing"] as const;

const profilesByCharacter = new Map<string, CharacterProfile>(
  (profilesJson as CharacterProfile[]).map((profile) => [profile.character, profile]),
);

/**
 * Profile of a character, undefined when the encyclopedia has no sheet for it.
 *
 * @example getCharacterProfile("379")?.height // "1.65"
 */
export function getCharacterProfile(characterId?: string): CharacterProfile | undefined {
  if (!characterId) return undefined;
  return profilesByCharacter.get(characterId);
}

/**
 * Radar values (1 to 5) parsed from the "5,3,2,2,3" stats column; empty when the
 * character has no radar in the source.
 *
 * @example parseFightingStats("5,3,2,2,3") // [5, 3, 2, 2, 3]
 */
export function parseFightingStats(stats?: string): number[] {
  if (!stats) return [];
  const values = stats.split(",").map((value) => Number(value));
  if (values.length !== FIGHTING_AXES.length || values.some((value) => !(value >= 1 && value <= 5))) {
    throw new Error(`invalid fighting stats "${stats}": expected five numbers from 1 to 5, like "5,3,2,2,3"`);
  }
  return values;
}

/**
 * "MM-DD" as a localized day and month ("1 de dezembro"); undefined for an empty value.
 *
 * @example formatBirthday("12-01", "en") // "December 1"
 */
export function formatBirthday(birthday: string, locale: string): string | undefined {
  if (!birthday) return undefined;
  const [month, day] = birthday.split("-").map(Number);
  // 2000 is a leap year, so 02-29 stays valid.
  const date = new Date(Date.UTC(2000, month - 1, day));
  return new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", timeZone: "UTC" }).format(date);
}
