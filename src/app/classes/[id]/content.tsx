import Link from "next/link";
import { useTranslations } from "next-intl";
import AdBanner from "@/app/components/adbanner";
import ClassSpread from "@/app/components/taizen/class-rail";
import { SaintProps } from "@/pages/api/classes";
import SaintDetails from "./saint-details";
import SaintNotFound from "./saint-not-found";

interface ContentProps {
  saint: SaintProps;
  error: unknown;
  url: string;
}

export default function Content({ saint, error, url }: ContentProps) {
  const t = useTranslations();
  const hasSaint = !error && Boolean(saint);

  return (
    <div className="tz-paper w-full pt-24 md:pt-40 pb-16 flex flex-col items-center">
      <ClassSpread activeClass={hasSaint ? saint.group?.class : undefined}>
        {hasSaint ? <SaintDetails saint={saint} url={url} /> : <SaintNotFound />}

        <Link
          className="tz-display block text-center w-64 text-yellow-500 hover:text-black uppercase bg-black hover:bg-yellow-500 py-3 mt-10 mx-auto transition-colors"
          href={hasSaint ? `/classes?q=${saint.group?.class}&p=1` : "/classes"}
        >
          {t("backToClasses")}
        </Link>
      </ClassSpread>

      <AdBanner dataAdSlot="9118717820" className="mt-16" />
    </div>
  );
}
