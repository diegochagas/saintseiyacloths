import AdBannerContent from "./content";

interface AdBannerProps {
  dataAdSlot: string;
  className?: string;
}

export default function AdBanner({
  dataAdSlot,
  className = "",
}: AdBannerProps) {
  return (
    // No background: an unfilled slot must not show as a blank white block on the paper.
    <section className={`max-w-7xl w-full ${className}`}>
      {process.env.NODE_ENV === "production" ? (
        <AdBannerContent
          dataAdFormat="auto"
          dataFullWidthResponsive={true}
          dataAdSlot={dataAdSlot}
        />
      ) : (
        // Dev stand-in for the ad, outlined and labelled so it reads as a placeholder.
        <div
          className="h-24 border-2 border-dashed border-black/30 flex items-center justify-center text-xs uppercase text-black/40"
          data-testid="ad-banner"
        >
          ad slot {dataAdSlot}
        </div>
      )}
    </section>
  );
}
