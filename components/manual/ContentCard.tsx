import { ReactNode } from "react";

type ContentCardProps = {
  id?: string;
  title: string;
  description?: string;
  children: ReactNode;
};

export default function ContentCard({
  id,
  title,
  description,
  children,
}: ContentCardProps) {
  return (
    <article
      id={id}
      className="min-w-0 scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/60 sm:p-6"
    >
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
        {description ? (
          <p className="mt-1 text-sm leading-6 text-slate-600">{description}</p>
        ) : null}
      </div>
      <div className="space-y-3 text-sm leading-7 text-slate-700">{children}</div>
    </article>
  );
}
