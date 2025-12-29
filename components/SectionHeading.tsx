import { ReactNode } from "react";

type SectionHeadingProps = {
  title: string;
  eyebrow?: string;
  description?: ReactNode;
};

export function SectionHeading({
  title,
  eyebrow,
  description
}: SectionHeadingProps) {
  return (
    <div className="space-y-2">
      {eyebrow ? (
        <p className="text-sm font-semibold uppercase tracking-wide text-primary-400">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-2xl font-semibold text-white md:text-3xl">{title}</h2>
      {description ? (
        <div className="text-base text-slate-300">{description}</div>
      ) : null}
    </div>
  );
}
