'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { DOC_ROUTES, normalizePathname } from '@/config/routes';
import { UiStrings } from '@/i18n/uiTranslations';

interface SidebarProps {
  t: UiStrings;
  isOpen: boolean;
  onClose: () => void;
}

function SidebarHashIcon({ active }: { active: boolean }) {
  return (
    <svg
      className={`w-4 h-4 shrink-0 transition-colors ${
        active ? 'text-[var(--dc-header-primary)]' : 'text-dc-muted group-hover:text-dc-text'
      }`}
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M10.99 3.16A1 1 0 1 0 9 2.84L8.15 8H4a1 1 0 0 0 0 2h3.82l-.67 4H3a1 1 0 1 0 0 2h3.82l-.8 4.84a1 1 0 0 0 1.97.32L8.85 16h4.97l-.8 4.84a1 1 0 0 0 1.97.32l.86-5.16H20a1 1 0 1 0 0-2h-3.82l.67-4H21a1 1 0 1 0 0-2h-3.82l.8-4.84a1 1 0 1 0-1.97-.32L15.15 8h-4.97l.8-4.84ZM14.15 14l.67-4H9.85l-.67 4h4.97Z"
      />
    </svg>
  );
}

export function Sidebar({ t, isOpen, onClose }: SidebarProps) {
  const currentPath = normalizePathname(usePathname());

  const groups: { title: string; key: 'start' | 'features' | 'dev' }[] = [
    { title: t.sidebarGettingStarted, key: 'start' },
    { title: t.sidebarFeatures, key: 'features' },
    { title: t.sidebarDevelopers, key: 'dev' },
  ];

  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm lg:hidden"
        />
      )}
      <aside
        className={`fixed top-16 left-0 bottom-0 z-40 w-64 border-r border-[var(--dc-border-subtle)] bg-dc-lower flex flex-col justify-between transition-transform duration-200 ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="px-3 py-5 overflow-y-auto">
          {groups.map((group) => {
            const links = DOC_ROUTES.filter((r) => r.group === group.key);
            return (
              <div key={group.key} className="mb-5">
                <div className="px-2 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-dc-muted">
                  {group.title}
                </div>
                <div className="space-y-0.5">
                  {links.map((link) => {
                    const active = currentPath === link.href;
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={onClose}
                        aria-current={active ? 'page' : undefined}
                        className={`group flex items-center justify-between rounded px-2 py-1.5 text-[15px] transition ${
                          active
                            ? 'bg-[var(--dc-mod-hover)] text-[var(--dc-header-primary)] font-semibold'
                            : 'font-medium text-dc-muted hover:bg-[var(--dc-mod-hover)] hover:text-[var(--dc-header-primary)]'
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <SidebarHashIcon active={active} />
                          <span className="truncate">{t[link.labelKey]}</span>
                        </span>
                        {link.badge && (
                          <span
                            className={`rounded px-1.5 py-0.5 text-[10px] font-bold leading-none ${
                              link.badge === 'LIVE'
                                ? 'bg-dc-blurple text-white'
                                : active
                                  ? 'bg-dc-blurple/25 text-dc-blurpleSoft'
                                  : 'bg-dc-lowest text-dc-muted'
                            }`}
                          >
                            {link.badge}
                          </span>
                        )}
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Discord-style User / Bot Panel */}
        <div className="border-t border-[var(--dc-border-subtle)] bg-dc-lowest px-3 py-2.5 flex items-center gap-2.5">
          <div className="relative shrink-0">
            <img src="/images/bot-avatar.png" alt="UwUhq" className="w-8 h-8 rounded-full" />
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-dc-green border-2 border-[var(--dc-bg-base-lowest)]" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-xs font-semibold text-[var(--dc-header-primary)] truncate">
              UwUhq Public
            </div>
            <div className="text-[11px] text-dc-muted truncate">MIT · discord.js v14</div>
          </div>
        </div>
      </aside>
    </>
  );
}
