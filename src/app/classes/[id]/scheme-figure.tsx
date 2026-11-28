import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { getClothName } from "@/helpers";
import { SaintProps } from "@/pages/api/classes";

export default function SchemeFigure({ saint }: { saint: SaintProps }) {
  const t = useTranslations();
  const locale = useLocale();
  const caption = getClothName({
    name: saint.cloth?.name ?? "",
    locale,
    cls: saint.group?.cloth ? t(saint.group.cloth, { count: 1 }) : "",
    rank: saint.rank ? t(saint.rank) : "",
    version: saint.version ? t(saint.version) : "",
  });

  return (
    <figure className="flex flex-col items-center w-full">
      {/* 404px = the 400px web copy plus the 2px frame (e2e/scheme-image.spec.ts). */}
      <Image
        className="border-2 border-black bg-white w-full h-auto sm:w-auto sm:h-[404px] sm:max-w-full sm:object-contain"
        src={saint.image}
        width={536}
        height={400}
        alt={t("saintClothScheme")}
        priority
      />
      <figcaption className="tz-strip tz-display mt-2 text-center">
        {t("schemeDiagram")}
        <small className="block font-semibold capitalize normal-case">{caption}</small>
      </figcaption>
    </figure>
  );
}
