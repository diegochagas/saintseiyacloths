// The jagged balloon with the character's tagline ("Seu cosmo inflamado acende...").
export default function Catchphrase({ children, className = "" }: { children: string; className?: string }) {
  return (
    <div className={`tz-burst-wrap tz-pop ${className}`}>
      <p className="tz-burst tz-display text-base md:text-xl">{children}</p>
    </div>
  );
}
