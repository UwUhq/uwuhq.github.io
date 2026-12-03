'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { DOC_ROUTES, normalizePathname } from '@/config/routes';
import { useDocs } from '@/context/DocsContext';

export function PagePager() {
  const pathname = normalizePathname(usePathname());
  const { lang, t } = useDocs();

  const currentIndex = DOC_ROUTES.findIndex((r) => r.href === pathname);
  if (currentIndex === -1) return null;

  const prev = currentIndex > 0 ? DOC_ROUTES[currentIndex - 1] : null;
  const next = currentIndex < DOC_ROUTES.length - 1 ? DOC_ROUTES[currentIndex + 1] : null;
  const isFr = lang === 'fr';

  return (
    <nav
      aria-label="Page pagination"
      className="mt-12 pt-6 border-t border-[var(--dc-border-subtle)] grid grid-cols-1 sm:grid-cols-2 gap-3"
    >
      {prev ? (
        <Link
          href={prev.href}
          className="group rounded-lg border border-[var(--dc-border-subtle)] bg-dc-surface p-4 flex items-center justify-between hover:border-dc-blurple/60 transition"
        >
          <div className="min-w-0">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-dc-muted flex items-center gap-1">
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>{isFr ? 'Précédent' : 'Previous'}</span>
            </div>
            <div className="text-sm font-semibold text-[var(--dc-header-primary)] group-hover:text-dc-blurpleSoft truncate mt-0.5">
              # {t[prev.labelKey]}
            </div>
          </div>
        </Link>
      ) : (
        <div className="hidden sm:block" />
      )}

      {next && (
        <Link
          href={next.href}
          className="group rounded-lg border border-[var(--dc-border-subtle)] bg-dc-surface p-4 flex items-center justify-end text-right hover:border-dc-blurple/60 transition"
        >
          <div className="min-w-0">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-dc-muted flex items-center justify-end gap-1">
              <span>{isFr ? 'Suivant' : 'Next'}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
            <div className="text-sm font-semibold text-[var(--dc-header-primary)] group-hover:text-dc-blurpleSoft truncate mt-0.5">
              # {t[next.labelKey]}
            </div>
          </div>
        </Link>
      )}
    </nav>
  );
}
