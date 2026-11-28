import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { SaintProps } from "@/pages/api/classes";
import { getSaintRecordName } from "@/helpers";
import Image from "next/image";

interface ClassesProps {
  saints: SaintProps[];
}

function LatestSchemeCard({ saint }: { saint: SaintProps }) {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <li className="tz-page tz-rise p-2">
      <Link className="w-full group" href={`/classes/${saint.id}`}>
        <div className="my-2.5">
          <h4 className="tz-display text-lg text-center">
            {getSaintRecordName(saint, locale, t)}
          </h4>
        </div>
        <figure className="tz-panel m-3 overflow-hidden">
          <Image
            className="w-full h-36 object-contain group-hover:scale-110 duration-300"
            src={saint.image}
            width={547}
            height={400}
            alt={t("saintClothScheme")}
          />
        </figure>
        <div className="flex justify-between">
          <span className="uppercase block bg-black text-white text-sm font-bold px-2 py-0.5">
            {t(saint.history?.midia?.name)}
          </span>

          {/* <span className="font-semibold text-sm">{date}</span> */}
        </div>
        <div className="my-2.5">
          <h4 className="text-xl font-semibold text-center">
            {t(saint.history?.name) || t("unknown")}
            {/* {saint.character?.name || t("unknown")} */}
          </h4>
        </div>
      </Link>
    </li>
  );
}

export default function Classes({ saints }: ClassesProps) {
  const t = useTranslations();

  return (
    <section className="max-w-7xl mt-20">
      <h2 className="tz-display tz-rise uppercase text-3xl sm:text-6xl lg:text-7xl px-3">
        {t("latestSchemes")}
      </h2>

      <ul className="p-5 w-full grid md:grid-cols-2 xl:grid-cols-4 gap-4 max-w-7xl">
        {saints.map((saint) => (
          <LatestSchemeCard key={saint.id} saint={saint} />
        ))}
      </ul>

      <Link
        className="block text-center w-56 font-bold text-yellow-500 hover:text-black uppercase bg-black hover:bg-yellow-500 py-3 mt-9 mb-20 mx-auto"
        href="/classes"
      >
        {t("more")}
      </Link>
    </section>
  );
}
