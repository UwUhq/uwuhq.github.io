'use client';

import { UiStrings } from '@/i18n/uiTranslations';

interface SidebarProps {
  t: UiStrings;
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ t, isOpen, onClose }: SidebarProps) {
  const groups = [
    {
      title: t.sidebarGettingStarted,
      links: [
        { href: '#overview', label: t.sidebarOverview },
        { href: '#installation', label: t.sidebarInstall },
        { href: '#emojis', label: t.sidebarEmojis, badge: '67' },
      ],
    },
    {
      title: t.sidebarFeatures,
      links: [
        { href: '#previews', label: t.sidebarPreviews, badge: 'UI' },
        { href: '#commands', label: t.sidebarCommands, badge: '59' },
        { href: '#antiraid', label: t.sidebarAntiraid, badge: '26' },
        { href: '#tempvoice', label: t.sidebarTempvoice, badge: '12' },
      ],
    },
    {
      title: t.sidebarDevelopers,
      links: [
        { href: '#architecture', label: t.sidebarArch },
        { href: '#localization', label: t.sidebarI18n, badge: 'i18n' },
      ],
    },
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
        className={`fixed top-16 left-0 bottom-0 z-40 w-64 border-r border-white/10 bg-uwu-surface px-4 py-6 overflow-y-auto transition-transform duration-200 ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {groups.map((group) => (
          <div key={group.title} className="mb-6">
            <div className="px-2.5 pb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {group.title}
            </div>
            <div className="space-y-1">
              {group.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={onClose}
                  className="flex items-center justify-between rounded-lg px-2.5 py-2 text-sm text-slate-300 hover:bg-white/5 hover:text-white transition"
                >
                  <span>{link.label}</span>
                  {link.badge && (
                    <span className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-slate-300">
                      {link.badge}
                    </span>
                  )}
                </a>
              ))}
            </div>
          </div>
        ))}
      </aside>
    </>
  );
}
