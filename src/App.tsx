import { useEffect, useState } from 'react';
import { CHAPTERS, ChapterKey, GUIDE_IMAGES, RoleFilter } from './data/guideData';
import { ChapterStart } from './components/ChapterStart';
import { ChapterDeadlines } from './components/ChapterDeadlines';
import { ChapterClub } from './components/ChapterClub';
import { ChapterFan } from './components/ChapterFan';
import { ChapterFaq, ChapterLeagues } from './components/ChapterLeaguesFaq';
import { VisualStageImage } from './components/VisualStageImage';

const CHECKLIST_STORAGE_KEY = 'virtrpl_guide_checks_v2';

export default function App() {
  const [activeChapter, setActiveChapter] = useState<ChapterKey>('start');
  const [roleFilter, setRoleFilter] = useState<RoleFilter>('all');
  const [checks, setChecks] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checks));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [checks]);

  const handleToggleCheck = (id: string) => {
    setChecks((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleJumpChapter = (chapter: ChapterKey) => {
    setActiveChapter(chapter);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const topNavChapters: ChapterKey[] = ['start', 'deadlines', 'club', 'fan', 'leagues'];

  return (
    <div className="min-h-screen bg-[#f4f7f5] text-[#112219]">
      <header className="sticky top-0 z-30 border-b border-[#d4e0d8] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
          <a
            href="#top"
            onClick={(ev) => {
              ev.preventDefault();
              handleJumpChapter('start');
            }}
            className="font-display text-base font-bold tracking-tight text-[#0d2f21] whitespace-nowrap shrink-0"
          >
            Вирт РПЛ
          </a>

          <nav className="hidden items-center gap-6 md:flex" aria-label="Главы гида">
            {topNavChapters.map((key) => {
              const meta = CHAPTERS.find((c) => c.key === key)!;
              const isActive = activeChapter === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleJumpChapter(key)}
                  className={`border-b-2 py-1 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'border-[#0d2f21] text-[#0d2f21]'
                      : 'border-transparent text-[#55695d] hover:text-[#0d2f21]'
                  }`}
                >
                  {meta.navLabel}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => handleJumpChapter('faq')}
            className="rounded-lg bg-[#0d2f21] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#164b33] whitespace-nowrap shrink-0"
          >
            Вопросы и FAQ
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6">
        <section className="grid items-stretch gap-6 rounded-2xl border border-[#1e6042] bg-gradient-to-br from-[#0d2f21] to-[#164b33] p-6 text-white lg:grid-cols-[1.25fr_1fr] lg:p-8">
          <div className="flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#cbe2d3]">
              <span>Вирт РПЛ и Кубок России</span>
              <span aria-hidden="true">·</span>
              <span>Сезон 2026/27</span>
              <span aria-hidden="true">·</span>
              <span>Полный интерактивный гид</span>
            </div>

            <h1 className="font-display mt-2 text-2xl font-bold leading-tight text-white text-balance sm:text-3xl">
              Наглядная инструкция по всем возможностям симулятора
            </h1>

            <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-[#e3efe7]">
              Разбор всех ролей, реальных сроков, 17 вкладок «Моего клуба», конструктора прогнозов на монеты, 10 разделов статистики, пирамиды лиг и скрытых игровых механик без воды.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <span className="text-xs font-semibold text-[#cbe2d3]">Показать фокус:</span>
              <div className="inline-flex rounded-lg border border-white/20 bg-black/20 p-1">
                {(
                  [
                    ['all', 'Вся инструкция'],
                    ['fan', 'Я зритель'],
                    ['club', 'Я владелец клуба'],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setRoleFilter(key)}
                    className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                      roleFilter === key
                        ? 'bg-[#f0c419] text-[#0d2f21]'
                        : 'text-[#e3efe7] hover:text-white'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <VisualStageImage
            src={GUIDE_IMAGES.hero}
            alt="Стадион Вирт РПЛ перед матчем"
            fallbackTitle="Арена Вирт РПЛ"
            className="min-h-[210px] border-white/20"
          />
        </section>

        <section className="mt-5 grid gap-2 sm:grid-cols-3 lg:grid-cols-6" role="tablist" aria-label="Разделы инструкции">
          {CHAPTERS.map((ch) => {
            const active = activeChapter === ch.key;
            return (
              <button
                key={ch.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveChapter(ch.key)}
                className={`flex flex-col items-start rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                  active
                    ? 'border-[#0d2f21] bg-[#0d2f21] text-white'
                    : 'border-[#d4e0d8] bg-white text-[#0d2f21] hover:bg-[#edf3ef]'
                }`}
              >
                <span
                  className={`text-[11px] font-bold ${
                    active ? 'text-[#f0c419]' : 'text-[#55695d]'
                  }`}
                >
                  {ch.stepLabel}
                </span>
                <span className="mt-0.5 text-xs font-bold leading-snug">{ch.navLabel}</span>
              </button>
            );
          })}
        </section>

        <div className="mt-6">
          {activeChapter === 'start' && (
            <ChapterStart
              roleFilter={roleFilter}
              checks={checks}
              onToggleCheck={handleToggleCheck}
              onJumpChapter={handleJumpChapter}
            />
          )}
          {activeChapter === 'deadlines' && (
            <ChapterDeadlines onJumpChapter={handleJumpChapter} />
          )}
          {activeChapter === 'club' && <ChapterClub onJumpChapter={handleJumpChapter} />}
          {activeChapter === 'fan' && <ChapterFan onJumpChapter={handleJumpChapter} />}
          {activeChapter === 'leagues' && <ChapterLeagues onJumpChapter={handleJumpChapter} />}
          {activeChapter === 'faq' && <ChapterFaq onJumpChapter={handleJumpChapter} />}
        </div>
      </main>

      <footer className="mt-10 border-t border-[#d4e0d8] bg-white py-5">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-3 px-4 text-xs text-[#55695d] sm:px-6">
          <span>Интерактивное руководство по Вирт РПЛ и Кубку России</span>
          <span>6 глав · 17 вкладок клуба · 10 разделов статистики · 5 лиг и Кубок</span>
        </div>
      </footer>
    </div>
  );
}
