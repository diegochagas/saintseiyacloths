import { useTranslations } from "next-intl";
import TitlePlate from "@/app/components/taizen/title-plate";
import classesJson from "@/pages/api/data/classes.json";
import { ClassFacts } from "@/pages/api/classes";

interface ClassIntroProps {
  classId: string;
  facts?: ClassFacts;
}

function FactLine({ label, value }: { label: string; value?: string | number }) {
  const t = useTranslations();

  return (
    <div className="tz-leader">
      <dt>{t(label)}</dt>
      <span className="tz-dots" aria-hidden="true" />
      <dd>{value || t("unknown")}</dd>
    </div>
  );
}

function ClassFicha({ facts }: { facts?: ClassFacts }) {
  const t = useTranslations();
  const armor = facts?.armor && t.has(facts.armor) ? t(facts.armor, { count: 1 }) : undefined;

  return (
    <section className="tz-ficha">
      <h3 className="tz-ficha-label tz-display text-lg">[{t("ficha")}]</h3>
      <dl>
        <FactLine label="deity" value={facts?.deity} />
        <FactLine label="armor" value={armor} />
        <FactLine label="groupsCount" value={facts?.groups} />
        <FactLine label="schemesCount" value={facts?.schemes} />
      </dl>
    </section>
  );
}

/**
 * Opening block of a class, like the chapter openers of the encyclopedia:
 * name plate, what the class is and a sheet with its deity and armour.
 *
 * @example <ClassIntro classId="specters" facts={results.facts} />
 */
export default function ClassIntro({ classId, facts }: ClassIntroProps) {
  const t = useTranslations();
  const classEntry = classesJson.find((entry) => entry.id === classId);
  if (!classEntry) return null;
  const descriptionKey = `classInfo.${classId}`;

  return (
    <section key={classId} className="tz-page tz-flip p-4 md:p-7 grid md:grid-cols-[minmax(0,19rem)_1fr] gap-5 items-start" data-testid="class-intro">
      <div className="flex flex-col gap-2">
        <TitlePlate heading={t("class")} as="h2">
          {t(classEntry.name, { count: 2 })}
        </TitlePlate>
        <ClassFicha facts={facts} />
      </div>
      <p className="tz-serif tz-dropcap text-base md:text-lg leading-relaxed">
        {t.has(descriptionKey) ? t(descriptionKey) : t("unknown")}
      </p>
    </section>
  );
}
