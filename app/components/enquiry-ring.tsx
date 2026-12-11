import { ArrowUpRight } from "lucide-react";

export function EnquiryRing({ placement }: { placement: "why" | "footer" }) {
  const pathId = `${placement}-enquiry-circle`;

  return (
    <a className={`enquiry-ring ${placement}-enquire`} href="#contact" aria-label="Enquire now" data-reveal>
      <svg className="enquiry-ring-text" viewBox="0 0 144 144" aria-hidden="true" focusable="false">
        <defs>
          <path id={pathId} d="M 72 14 A 58 58 0 1 1 72 130 A 58 58 0 1 1 72 14" />
        </defs>
        <text textAnchor="middle">
          {["12.5%", "37.5%", "62.5%", "87.5%"].map((offset) => (
            <textPath key={offset} href={`#${pathId}`} startOffset={offset}>Enquire Now •</textPath>
          ))}
        </text>
      </svg>
      <span className="enquiry-ring-icon"><ArrowUpRight size={25} aria-hidden="true" /></span>
    </a>
  );
}
