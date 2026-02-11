import Link from 'next/link';
import type { Route } from 'next';
import { SectionPage } from '@/components/layout/SectionPage';

const sections: Array<{ href: Route; label: string }> = [
  { href: '/catalog', label: 'Каталог' },
  { href: '/dashboard', label: 'Кабинет пользователя' },
  { href: '/instructor', label: 'Instructor Studio' },
  { href: '/users', label: 'Admin Console (Users)' },
  { href: '/api/health', label: 'Health API' }
];

export default function HomePage() {
  return (
    <SectionPage
      title="AI Academy Platform"
      description="Стартовый каркас файлов и маршрутов под Vercel (Next.js App Router)."
    >
      {sections.map((item) => (
        <div key={item.href} className="card">
          <h3>{item.label}</h3>
          <Link href={item.href}>Открыть →</Link>
        </div>
      ))}
    </SectionPage>
  );
}
