export function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <a className={`brand${footer ? " brand--footer" : ""}`} href="#home" aria-label="P.C. Chemicals & Minerals home">
      <span className="brand-initials" aria-hidden="true">P.C.</span>
      <span className="brand-name" aria-hidden="true">
        <strong>Chemicals</strong>
        <span>&amp; Minerals</span>
      </span>
    </a>
  );
}
