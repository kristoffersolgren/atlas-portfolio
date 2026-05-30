type SectionLabelProps = {
  children: React.ReactNode;
  /** Optional index readout, e.g. "01 — 04". */
  index?: string;
  className?: string;
};

/** Mono eyebrow label with an optional index, per Contra/Savee/Open. */
export function SectionLabel({ children, index, className }: SectionLabelProps) {
  return (
    <div className={`label-mono flex items-center gap-3 ${className ?? ""}`}>
      <span>{children}</span>
      {index && (
        <>
          <span aria-hidden className="text-faint">
            /
          </span>
          <span className="text-faint">{index}</span>
        </>
      )}
    </div>
  );
}
