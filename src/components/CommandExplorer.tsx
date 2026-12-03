'use client';

import { useState } from 'react';
import botData from '@/data/botData.json';
import { LangCode, UiStrings } from '@/i18n/uiTranslations';

interface CommandExplorerProps {
  lang: LangCode;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  t: UiStrings;
}

export function CommandExplorer({ lang, searchQuery, onSearchChange, t }: CommandExplorerProps) {
  const [category, setCategory] = useState<string>('all');

  const q = searchQuery.trim().toLowerCase();
  const filtered = botData.commands.filter((cmd) => {
    if (category !== 'all' && cmd.category !== category) return false;
    if (!q) return true;
    const desc = (
      (cmd.descriptions as Record<string, string>)[lang] ||
      cmd.descriptions.en ||
      ''
    ).toLowerCase();
    return (
      cmd.name.toLowerCase().includes(q) ||
      cmd.usage.toLowerCase().includes(q) ||
      desc.includes(q) ||
      cmd.aliases.some((a) => a.toLowerCase().includes(q)) ||
      cmd.permission.some((p) => p.toLowerCase().includes(q))
    );
  });

  const categories = [
    { id: 'all', label: `${t.allCategories} (59)` },
    { id: 'utility', label: 'Utility (18)' },
    { id: 'moderator', label: 'Moderator (23)' },
    { id: 'administrator', label: 'Administrator (12)' },
    { id: 'owner', label: 'Owner (6)' },
  ];

  return (
    <section id="commands" className="py-12 border-b border-[var(--dc-border-subtle)]">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
        <div>
          <h2 className="text-2xl font-bold text-[var(--dc-header-primary)] mb-1.5">
            {t.commandsTitle}
          </h2>
          <p className="text-dc-muted text-sm">{t.commandsDesc}</p>
        </div>
        <span className="rounded bg-dc-blurple/20 px-3 py-1 text-xs font-bold text-dc-blurpleSoft">
          {filtered.length} / {botData.commands.length}
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={`rounded px-3 py-1.5 text-xs font-semibold border transition ${
                category === cat.id
                  ? 'bg-dc-blurple text-white border-dc-blurple'
                  : 'bg-dc-lower text-dc-text border-[var(--dc-border-subtle)] hover:bg-[var(--dc-mod-hover)]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <input
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={t.filterPlaceholder}
          className="w-full sm:w-64 rounded border border-[var(--dc-border-subtle)] bg-dc-lowest px-3 py-1.5 text-sm text-[var(--dc-header-primary)] placeholder:text-dc-muted focus:outline-none focus:border-dc-blurple"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {filtered.length === 0 ? (
          <div className="col-span-full rounded-lg border border-dashed border-[var(--dc-border-subtle)] bg-dc-surface p-8 text-center text-sm text-dc-muted">
            No matching commands found.
          </div>
        ) : (
          filtered.map((cmd) => (
            <div
              key={cmd.name}
              className="rounded-lg border border-[var(--dc-border-subtle)] bg-dc-surface p-4 flex flex-col gap-2 hover:border-dc-blurple/60 transition"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="discord-slash-command-name font-mono text-xs font-semibold">
                  /{cmd.name}
                </span>
                <span className="rounded bg-dc-lowest px-2 py-0.5 text-[11px] font-semibold uppercase text-dc-muted">
                  {cmd.category}
                </span>
              </div>
              <p className="text-sm text-dc-text">
                {(cmd.descriptions as Record<string, string>)[lang] || cmd.descriptions.en}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-2 mt-auto">
                <span className="rounded bg-dc-lowest px-2 py-0.5 font-mono text-[11px] text-dc-muted">
                  {cmd.usage}
                </span>
                {cmd.context && (
                  <span className="rounded bg-dc-blurple/20 px-2 py-0.5 text-[11px] font-semibold text-dc-blurpleSoft">
                    Context Menu
                  </span>
                )}
                {cmd.dm && (
                  <span className="rounded bg-dc-green/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">
                    DM
                  </span>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
