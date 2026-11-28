import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import AdBanner from "@/app/components/adbanner";
import Catchphrase from "@/app/components/taizen/catchphrase";
import Ficha from "@/app/components/taizen/ficha";
import FightingSkills from "@/app/components/taizen/fighting-skills";
import Reveal from "@/app/components/taizen/reveal";
import TitlePlate from "@/app/components/taizen/title-plate";
import { getSaintRecordName } from "@/helpers";
import { CharacterProfile, getCharacterProfile, parseFightingStats } from "@/helpers/profiles";
import { SaintProps } from "@/pages/api/classes";
import DetailsList from "./details-list";
import MediaBadges from "./media-badges";
import SaintStory from "./saint-story";
import SchemeFigure from "./scheme-figure";
import ShareBanner from "./share-banner";
import VersionsGallery from "./versions-gallery";

interface SaintDetailsProps {
  saint: SaintProps;
  url: string;
}

interface SpreadPageProps extends SaintDetailsProps {
  profile?: CharacterProfile;
}

// Text of the character's sheet (messages: profiles.<characterId>.<field>), if any.
function useProfileText(saint: SaintProps, field: string): string | undefined {
  const t = useTranslations();
  const key = `profiles.${saint.character?.id}.${field}`;
  return saint.character?.id && t.has(key) ? t(key) : undefined;
}

// The character art that stands beside the text in the book, with its origin as caption.
function Portrait({ profile, name }: { profile: CharacterProfile; name: string }) {
  const t = useTranslations();

  return (
    <figure className="tz-rise mx-auto w-44 sm:w-full" data-testid="portrait">
      <Image className="tz-panel w-full h-auto" src={profile.portrait} width={356} height={520} alt={name} />
      <figcaption className="tz-caption text-2xs mt-1">{t(profile.portraitSource)}</figcaption>
    </figure>
  );
}

function StoryWithPortrait({ saint, profile }: Omit<SpreadPageProps, "url">) {
  if (!profile?.portrait) return <SaintStory saint={saint} />;

  return (
    <div className="grid sm:grid-cols-[11rem_1fr] gap-5 items-start">
      <Portrait profile={profile} name={saint.name ?? ""} />
      <SaintStory saint={saint} />
    </div>
  );
}

// Left page of the spread: name plate, fighting skills, sheet, story and the scheme.
function ProfilePage({ saint, profile }: SpreadPageProps) {
  const t = useTranslations();
  const locale = useLocale();
  const quote = useProfileText(saint, "quote");
  const fighting = useProfileText(saint, "fighting");
  const heading = saint.group?.name ? t(saint.group.name, { count: 1 }) : undefined;

  return (
    <section className="p-4 md:p-7 flex flex-col gap-5 min-w-0">
      <div className="grid sm:grid-cols-[minmax(0,15rem)_1fr] gap-3 items-start">
        <TitlePlate heading={heading}>{getSaintRecordName(saint, locale, t)}</TitlePlate>
        <FightingSkills stats={parseFightingStats(profile?.stats)} description={fighting} />
      </div>
      <MediaBadges saint={saint} />
      <StoryWithPortrait saint={saint} profile={profile} />
      <Ficha characterId={saint.character?.id} profile={profile} />
      <div>
        <SchemeFigure saint={saint} />
        {quote && <Catchphrase className="max-w-[19rem] mt-3 mx-auto">{quote}</Catchphrase>}
      </div>
    </section>
  );
}

// Right page: every scheme of the character, the catalogue details and sharing.
function CataloguePage({ saint, url, profile }: SpreadPageProps) {
  const t = useTranslations();
  const page = profile?.source?.startsWith("taizen:") ? profile.source.split(":")[1] : undefined;

  return (
    <section className="p-4 md:p-7 flex flex-col gap-6 min-w-0 border-t-2 lg:border-t-0 lg:border-l-2 border-black/70 bg-neutral-100">
      <Reveal>
        <VersionsGallery saint={saint} />
      </Reveal>
      <AdBanner dataAdSlot="1835086184" />
      <Reveal>
        <DetailsList saint={saint} />
      </Reveal>
      {page && <p className="text-2xs italic text-neutral-600">{t("sourceTaizen", { page })}</p>}
      <AdBanner dataAdSlot="7861476475" />
      <ShareBanner saint={saint} url={url} />
    </section>
  );
}

export default function SaintDetails({ saint, url }: SaintDetailsProps) {
  const profile = getCharacterProfile(saint.character?.id);

  return (
    <article className="tz-page tz-flip max-w-6xl mx-auto grid lg:grid-cols-2" data-testid="saint-spread">
      <ProfilePage saint={saint} url={url} profile={profile} />
      <CataloguePage saint={saint} url={url} profile={profile} />
    </article>
  );
}
