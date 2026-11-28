import { useTranslations } from "next-intl";
import { SaintProps } from "@/pages/api/classes";

// A paragraph per line break; the first one opens with the book's drop cap.
function StoryParagraphs({ text, dropCap }: { text: string; dropCap: boolean }) {
  return (
    <>
      {text.split("\n").map((paragraph, index) => (
        <p key={paragraph} className={`my-2 ${dropCap && index === 0 ? "tz-dropcap" : ""}`}>
          {paragraph}
        </p>
      ))}
    </>
  );
}

function useStoryTexts(saint: SaintProps) {
  const t = useTranslations();
  const bioKey = `profiles.${saint.character?.id}.bio`;
  const hasBio = Boolean(saint.character?.id) && t.has(bioKey);

  return {
    bio: hasBio ? t(bioKey) : undefined,
    curiosities: saint.curiosities ? t(`curiosities.${saint.id}`) : undefined,
  };
}

/**
 * The character's story: the encyclopedia bio (profiles.<characterId>.bio) followed by
 * the curiosities of this scheme, or "unknown" when the site has neither.
 *
 * @example <SaintStory saint={saint} />
 */
export default function SaintStory({ saint }: { saint: SaintProps }) {
  const t = useTranslations();
  const { bio, curiosities } = useStoryTexts(saint);

  return (
    <div className="tz-serif text-[0.95rem] leading-relaxed" data-testid="saint-story">
      {saint.history?.name && <h2 className="tz-strip tz-display mb-1">{t(saint.history.name)}</h2>}
      {bio && <StoryParagraphs text={bio} dropCap />}
      {curiosities && <StoryParagraphs text={curiosities} dropCap={!bio} />}
      {!bio && !curiosities && <p className="my-2 tz-dropcap">{t("unknown")}</p>}
    </div>
  );
}
