import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow?: string;
  number?: string;
  title: string;
  description?: ReactNode;
  align?: "left" | "center";
};

export function SectionHeading({ eyebrow, number, title, description, align = "left" }: SectionHeadingProps) {
  return (
    <div className={`mb-10 ${align === "center" ? "mx-auto text-center" : ""}`}>
      <p className="mb-4 font-mono text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-accent)]">
        {number && <span className="mr-3 text-[var(--color-text-faint)]">{number}</span>}
        {eyebrow || "Selected section"}
      </p>
      <h2 className="max-w-3xl text-3xl font-bold leading-[1.08] tracking-[-0.035em] text-[var(--color-text)] sm:text-5xl">{title}</h2>
      {description && (
        <p className={`mt-4 text-base font-sans leading-relaxed text-[var(--color-text-muted)] ${align === "center" ? "max-w-2xl mx-auto" : "max-w-2xl"}`}>
          {description}
        </p>
      )}
    </div>
  );
}
