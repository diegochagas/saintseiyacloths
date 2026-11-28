/**
 * Integrity of the encyclopedia layer added on top of the scheme catalogue:
 * character sheets (profiles.csv + messages profiles.*), class descriptions
 * (messages classInfo.*) and the correlation diagram (every story has an era).
 */
import fs from "node:fs";
import path from "node:path";
import { getDiagramEras, getOriginalManga } from "@/app/diagram/diagram-eras";
import { getCharacterProfile, parseFightingStats } from "@/helpers/profiles";

type Row = Record<string, string>;

const dataDir = path.join(process.cwd(), "src/pages/api/data");
const load = (name: string): Row[] => JSON.parse(fs.readFileSync(path.join(dataDir, `${name}.json`), "utf8"));
const messagesOf = (locale: string) =>
  JSON.parse(fs.readFileSync(path.join(process.cwd(), "messages", `${locale}.json`), "utf8"));

const profiles = load("profiles");
const characters = new Set(load("characters").map((row) => row.id));
const locales = ["en", "pt", "es", "fr"];

describe("character profiles", () => {
  it("every profile points to an existing character, once", () => {
    const unknown = profiles.filter((profile) => !characters.has(profile.character)).map((profile) => profile.character);
    expect(unknown).toEqual([]);
    expect(new Set(profiles.map((profile) => profile.character)).size).toBe(profiles.length);
  });

  it("numbers, birthday and blood type have the expected shape", () => {
    const malformed = profiles.filter(
      (profile) =>
        !/^(\d+)?$/.test(profile.age) ||
        !/^(\d\.\d\d( ~ \d\.\d\d)?)?$/.test(profile.height) ||
        !/^(\d+)?$/.test(profile.weight) ||
        !/^((0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01]))?$/.test(profile.birthday) ||
        !/^(A|B|AB|O)?$/.test(profile.blood),
    );
    expect(malformed.map((profile) => profile.character)).toEqual([]);
  });

  it("every portrait exists in public/ and names the work it comes from", () => {
    const history = new Set(load("history").map((row) => row.name));
    const broken = profiles.filter(
      (profile) =>
        profile.portrait &&
        (!fs.existsSync(path.join(process.cwd(), "public", profile.portrait)) || !history.has(profile.portraitSource)),
    );
    expect(broken.map((profile) => profile.portrait)).toEqual([]);
  });

  it("fighting stats are empty or five values from 1 to 5", () => {
    profiles.forEach((profile) => expect(() => parseFightingStats(profile.stats)).not.toThrow());
  });

  it.each(locales)("%s has a bio for every profile and no text for unknown characters", (locale) => {
    const texts = messagesOf(locale).profiles as Record<string, { bio?: string }>;
    expect(profiles.filter((profile) => !texts[profile.character]?.bio).map((profile) => profile.character)).toEqual([]);
    expect(Object.keys(texts).filter((id) => !getCharacterProfile(id))).toEqual([]);
  });
});

describe("class descriptions", () => {
  it.each(locales)("%s describes every class", (locale) => {
    const classInfo = messagesOf(locale).classInfo as Record<string, string>;
    const missing = load("classes").filter((cls) => !classInfo[cls.id]).map((cls) => cls.id);
    expect(missing).toEqual([]);
  });
});

describe("correlation diagram", () => {
  it("places every story of history.csv exactly once", () => {
    const placed = [getOriginalManga().id, ...getDiagramEras().flatMap((era) => era.works.map((work) => work.id))];
    expect([...placed].sort()).toEqual(load("history").map((row) => row.id).sort());
  });

  it("every cover belongs to a story, once, and its file exists", () => {
    const covers = load("covers");
    const stories = new Set(load("history").map((row) => row.id));
    const broken = covers.filter(
      (row) => !stories.has(row.history) || !fs.existsSync(path.join(process.cwd(), "public", row.cover)),
    );
    expect(broken).toEqual([]);
    expect(new Set(covers.map((row) => row.history)).size).toBe(covers.length);
  });

  it.each(locales)("%s translates every era and relation label", (locale) => {
    const messages = messagesOf(locale);
    const keys = getDiagramEras().flatMap((era) => [era.id, `${era.id}Description`, ...era.works.map((work) => work.relation)]);
    expect(keys.filter((key) => !messages[key])).toEqual([]);
  });
});
