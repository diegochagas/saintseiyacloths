import { ReactNode } from "react";

interface TitlePlateProps {
  /** Small line on the black plate ("Constelação de Pégaso"). */
  heading?: ReactNode;
  /** Big name in the white box ("Seiya"). */
  children: ReactNode;
  as?: "h1" | "h2";
  className?: string;
}

// The book's name plate: black ornamented top, white box with the name.
export default function TitlePlate({ heading, children, as: Tag = "h1", className = "" }: TitlePlateProps) {
  return (
    <div className={`tz-plate tz-display ${className}`}>
      {heading && <p className="tz-plate-top text-sm md:text-base leading-tight">{heading}</p>}
      <Tag className="px-4 py-2 md:py-3 text-center text-2xl md:text-3xl leading-tight break-words">
        {children}
      </Tag>
    </div>
  );
}
