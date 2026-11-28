import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { getHistory } from "@/helpers";
import { SaintProps } from "@/pages/api/classes";

function VersionPanel({ version, isCurrent, index }: { version: SaintProps; isCurrent: boolean; index: number }) {
  const t = useTranslations();
  const label = `${version.version ? `(${t(version.version)}) ` : ""}${getHistory(t, version.history)}`;

  return (
    <li className="tz-rise" style={{ "--tz-i": index } as React.CSSProperties}>
      <Link className="block group" href={`/classes/${version.id}`} aria-current={isCurrent ? "page" : undefined}>
        <figure>
          <div className="tz-panel tz-panel-hover overflow-hidden" aria-current={isCurrent ? "true" : undefined}>
            <Image
              className="w-full h-28 sm:h-32 object-contain"
              src={version.image}
              width={536}
              height={400}
              alt={`${t("saintClothScheme")}: ${label}`}
            />
          </div>
          <figcaption className="tz-caption text-2xs sm:text-xs leading-tight mt-1 font-semibold">{label}</figcaption>
        </figure>
      </Link>
    </li>
  );
}

/**
 * Every scheme of the same character as manga panels; the open one is highlighted.
 * A character with a single scheme still gets the section, with that one panel.
 *
 * @example <VersionsGallery saint={saint} />
 */
export default function VersionsGallery({ saint }: { saint: SaintProps }) {
  const t = useTranslations();
  const versions = saint.others?.length ? saint.others : [saint];

  return (
    <section data-testid="versions-gallery">
      <h2 className="tz-pill tz-display text-base mb-3">
        {t("allVersions")} ({versions.length})
      </h2>
      <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-3">
        {versions.map((version, index) => (
          <VersionPanel key={version.id} version={version} isCurrent={version.id === saint.id} index={Math.min(index, 12)} />
        ))}
      </ul>
    </section>
  );
}
