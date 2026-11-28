import { useLocale, useTranslations } from "next-intl";
import { CharacterProfile, formatBirthday } from "@/helpers/profiles";

interface FichaProps {
  characterId?: string;
  profile?: CharacterProfile;
}

interface FichaRow {
  label: string;
  value?: string;
}

// A row whose label and value don't fit one line of the box puts the value on its
// own line under the label (technique lists, long place names).
const ROW_CHARACTERS = 34;

function FichaLine({ label, value }: FichaRow) {
  const t = useTranslations();
  const title = t(label);
  const isLong = title.length + (value?.length ?? 0) > ROW_CHARACTERS;

  return (
    <div className={`tz-leader ${isLong ? "tz-leader-long" : ""}`}>
      <dt>{title}</dt>
      <span className="tz-dots" aria-hidden="true" />
      <dd>{value || t("unknown")}</dd>
    </div>
  );
}

// Localized text of the sheet (birthplace, training, techniques) lives in messages
// under profiles.<characterId>; a missing key is shown as "unknown".
function useProfileText(characterId?: string) {
  const t = useTranslations();

  return (field: string): string | undefined => {
    const key = `profiles.${characterId}.${field}`;
    return characterId && t.has(key) ? t(key) : undefined;
  };
}

function ageLabel(profile: CharacterProfile | undefined, t: (key: string, values?: { age: string }) => string) {
  if (!profile?.age) return undefined;
  const years = t("yearsOld", { age: profile.age });
  return profile.ageNote ? `${years} (${t(profile.ageNote)})` : years;
}

/**
 * The [Ficha] box: always the same eight rows, "unknown" where the source has nothing.
 *
 * @example <Ficha characterId="379" profile={getCharacterProfile("379")} />
 */
export default function Ficha({ characterId, profile }: FichaProps) {
  const t = useTranslations();
  const locale = useLocale();
  const text = useProfileText(characterId);
  const rows: FichaRow[] = [
    { label: "age", value: ageLabel(profile, t) },
    { label: "height", value: profile?.height && `${profile.height} m` },
    { label: "weight", value: profile?.weight && `${profile.weight} kg` },
    { label: "birthday", value: profile && formatBirthday(profile.birthday, locale) },
    { label: "bloodType", value: profile?.blood },
    { label: "birthplace", value: text("birthplace") },
    { label: "trainingPlace", value: text("training") },
    { label: "secretTechniques", value: text("techniques") },
  ];

  return (
    <section className="tz-ficha" data-testid="ficha">
      <h3 className="tz-ficha-label tz-display text-lg">[{t("ficha")}]</h3>
      <dl>
        {rows.map((row) => (
          <FichaLine key={row.label} {...row} />
        ))}
      </dl>
    </section>
  );
}
