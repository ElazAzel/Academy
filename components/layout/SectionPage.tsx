import type { ReactNode } from 'react';

type SectionPageProps = {
  title: string;
  description: string;
  children?: ReactNode;
};

export function SectionPage({ title, description, children }: SectionPageProps) {
  return (
    <main>
      <h1>{title}</h1>
      <p className="muted">{description}</p>
      {children ? <section className="grid">{children}</section> : null}
    </main>
  );
}
