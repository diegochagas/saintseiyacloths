import coversJson from "@/pages/api/data/covers.json";
import historyJson from "@/pages/api/data/history.json";
import midiasJson from "@/pages/api/data/midias.json";
import saintsJson from "@/pages/api/data/saints.json";

// Where each story of csv/data/history.csv sits in the correlation diagram, after the
// official "Diagrama correlativo das obras relacionadas de Saint Seiya"
// (saintseiya-official.com museum, 2016), extended to every story the site covers.
export type DiagramEraId =
  | "eraMyth"
  | "eraPreviousHolyWar"
  | "eraCurrent"
  | "eraAfterHolyWar"
  | "eraNewGeneration"
  | "eraOtherUniverses";

interface DiagramPlacement {
  era: DiagramEraId;
  /** Message key of the arrow label linking the work to the original manga. */
  relation: string;
}

export const DIAGRAM_ERAS: { id: DiagramEraId; color: string }[] = [
  { id: "eraMyth", color: "#a16207" },
  { id: "eraPreviousHolyWar", color: "#b59a1c" },
  { id: "eraCurrent", color: "#0e9aa7" },
  { id: "eraAfterHolyWar", color: "#7c9a16" },
  { id: "eraNewGeneration", color: "#5b5fe0" },
  { id: "eraOtherUniverses", color: "#6b7280" },
];

/** History id of the original manga, the red block every arrow starts from. */
export const ORIGINAL_MANGA_ID = "1";

const PLACEMENTS: Record<string, DiagramPlacement> = {
  "18": { era: "eraMyth", relation: "relOrigins" },
  "19": { era: "eraMyth", relation: "relGuideBook" },
  "4": { era: "eraPreviousHolyWar", relation: "relLegitimateSequel" },
  "6": { era: "eraPreviousHolyWar", relation: "relSameSettingOtherStory" },
  "7": { era: "eraPreviousHolyWar", relation: "relSideStory" },
  "43": { era: "eraPreviousHolyWar", relation: "relSideStory" },
  "15": { era: "eraPreviousHolyWar", relation: "relAnimation" },
  "45": { era: "eraPreviousHolyWar", relation: "relAudioDrama" },
  "9": { era: "eraCurrent", relation: "relYearsBefore" },
  "8": { era: "eraCurrent", relation: "relYearsBefore" },
  "31": { era: "eraCurrent", relation: "relSideStory" },
  "34": { era: "eraCurrent", relation: "relSideStory" },
  "42": { era: "eraCurrent", relation: "relRevisedEdition" },
  "12": { era: "eraCurrent", relation: "relAnimation" },
  "21": { era: "eraCurrent", relation: "relMovie" },
  "22": { era: "eraCurrent", relation: "relMovie" },
  "23": { era: "eraCurrent", relation: "relMovie" },
  "24": { era: "eraCurrent", relation: "relMovie" },
  "13": { era: "eraCurrent", relation: "relOva" },
  "14": { era: "eraCurrent", relation: "relFallenGoldSaints" },
  "5": { era: "eraCurrent", relation: "relParallelStory" },
  "17": { era: "eraCurrent", relation: "relParallelStory" },
  "27": { era: "eraCurrent", relation: "relNovel" },
  "28": { era: "eraCurrent", relation: "relNovel" },
  "38": { era: "eraCurrent", relation: "relBetweenSagas" },
  "35": { era: "eraCurrent", relation: "relGame" },
  "3": { era: "eraCurrent", relation: "relGame" },
  "25": { era: "eraAfterHolyWar", relation: "relAfterHades" },
  "2": { era: "eraAfterHolyWar", relation: "relAfterHades" },
  "39": { era: "eraAfterHolyWar", relation: "relSpinOff" },
  "10": { era: "eraAfterHolyWar", relation: "relYearsLater" },
  "36": { era: "eraAfterHolyWar", relation: "relYearsLater" },
  "16": { era: "eraNewGeneration", relation: "relDecadesLater" },
  "11": { era: "eraNewGeneration", relation: "relDecadesLater" },
  "37": { era: "eraNewGeneration", relation: "relGame" },
  "26": { era: "eraOtherUniverses", relation: "relCgRetelling" },
  "30": { era: "eraOtherUniverses", relation: "relCgRetelling" },
  "20": { era: "eraOtherUniverses", relation: "relLiveAction" },
  "44": { era: "eraOtherUniverses", relation: "relLiveAction" },
  "46": { era: "eraOtherUniverses", relation: "relWesternAdaptation" },
  "29": { era: "eraOtherUniverses", relation: "relGame" },
  "40": { era: "eraOtherUniverses", relation: "relGame" },
  "41": { era: "eraOtherUniverses", relation: "relGame" },
  "47": { era: "eraOtherUniverses", relation: "relGame" },
  "33": { era: "eraOtherUniverses", relation: "relActionFigures" },
  "0": { era: "eraOtherUniverses", relation: "relNeverReleased" },
};

export interface DiagramWork {
  id: string;
  name: string;
  media: string;
  release: string;
  relation: string;
  schemes: number;
  /** Path under public/ of the cover (csv/data/covers.csv); undefined when the site has none. */
  cover?: string;
}

function schemesCount(historyId: string): number {
  return saintsJson.filter((saint) => saint.historySaint === historyId || saint.historyCloth === historyId).length;
}

function toDiagramWork(entry: (typeof historyJson)[number], relation: string): DiagramWork {
  const media = midiasJson.find((midia) => midia.id === entry.midia)?.name;
  if (!media) throw new Error(`history ${entry.id} has unknown media "${entry.midia}": expected an id of midias.csv`);
  return {
    id: entry.id,
    name: entry.name,
    media,
    release: entry.release,
    relation,
    schemes: schemesCount(entry.id),
    cover: coversJson.find((row) => row.history === entry.id)?.cover,
  };
}

/**
 * The original manga block of the diagram.
 *
 * @example getOriginalManga().schemes // 151
 */
export function getOriginalManga(): DiagramWork {
  const entry = historyJson.find((item) => item.id === ORIGINAL_MANGA_ID);
  if (!entry) throw new Error(`history id "${ORIGINAL_MANGA_ID}" (original manga) is missing from history.csv`);
  return toDiagramWork(entry, "relOriginalWork");
}

/**
 * Every story but the original manga, grouped by era and sorted by release year.
 * A story missing from PLACEMENTS is an error: the data-integrity suite relies on it
 * so a new history.csv row can't silently stay out of the diagram.
 *
 * @example getDiagramEras()[1].works.map((work) => work.name) // ["nextDimension", "theLostCanvas", …]
 */
export function getDiagramEras(): { id: DiagramEraId; color: string; works: DiagramWork[] }[] {
  const works = historyJson
    .filter((entry) => entry.id !== ORIGINAL_MANGA_ID)
    .map((entry) => {
      const placement = PLACEMENTS[entry.id];
      if (!placement) {
        throw new Error(`history "${entry.name}" (id ${entry.id}) has no era: add it to PLACEMENTS in diagram-eras.ts`);
      }
      return { era: placement.era, work: toDiagramWork(entry, placement.relation) };
    });

  return DIAGRAM_ERAS.map((era) => ({
    ...era,
    works: works
      .filter((item) => item.era === era.id)
      .map((item) => item.work)
      .sort((a, b) => Number(a.release || 9999) - Number(b.release || 9999)),
  }));
}
