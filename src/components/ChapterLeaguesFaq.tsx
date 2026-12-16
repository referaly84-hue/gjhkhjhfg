import React, { useState } from 'react';
import { ChevronDown, RefreshCw, Wifi } from 'lucide-react';
import { ChapterKey, FAQ_ITEMS, LEAGUE_TIERS } from '../data/guideData';

interface ChapterLeaguesProps {
  onJumpChapter: (chapter: ChapterKey) => void;
}

export const ChapterLeagues: React.FC<ChapterLeaguesProps> = ({ onJumpChapter }) => {
  const zones = [
    {
      pos: 1,
      logo: '/logos/krasnodar.svg',
      club: 'Краснодар (пример)',
      zone: 'Золотая полоса · Чемпионство / Прямое золото',
      bg: 'bg-[#fef9c3]',
      text: 'text-[#854d0e]',
    },
    {
      pos: 2,
      logo: '/logos/zenit.svg',
      club: 'Зенит (пример)',
      zone: 'Зелёная полоса · Повышение в классе (1–2 место ФНЛ / 2А)',
      bg: 'bg-[#dcfce7]',
      text: 'text-[#166534]',
    },
    {
      pos: 13,
      logo: '/logos/pari-nn.svg',
      club: 'Пари НН (пример)',
      zone: 'Оранжевая полоса · Стыковые матчи',
      bg: 'bg-[#ffedd5]',
      text: 'text-[#9a3412]',
    },
    {
      pos: 16,
      logo: '/logos/sochi.svg',
      club: 'Сочи (пример)',
      zone: 'Красная полоса · Вылет в лигу ниже',
      bg: 'bg-[#fee2e2]',
      text: 'text-[#991b1b]',
    },
  ];

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-[#d4e0d8] bg-white p-6">
        <p className="text-xs font-semibold text-[#55695d]">Глава 5 · Таблицы и регламент</p>
        <h2 className="font-display mt-1 text-xl font-bold text-[#0d2f21] sm:text-2xl">
          Пирамида российских лиг и цветовые зоны таблицы
        </h2>
        <p className="mt-1 text-sm text-[#55695d]">
          Слева от каждой команды в турнирной таблице отображается цветная метка зоны:
        </p>

        <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
          {zones.map((z) => (
            <div
              key={z.pos}
              className={`flex items-center gap-3 rounded-xl border border-[#d4e0d8] p-3 ${z.bg}`}
            >
              <span className={`font-mono-num w-6 text-center text-sm font-bold ${z.text}`}>
                {z.pos}
              </span>
              <img src={z.logo} alt={z.club} className="h-7 w-7 object-contain" />
              <div className="min-w-0">
                <div className={`text-xs font-bold ${z.text}`}>{z.zone}</div>
                <div className="text-xs text-[#304237]">{z.club}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 grid gap-3.5 md:grid-cols-2">
          {LEAGUE_TIERS.map((tier) => (
            <div
              key={tier.id}
              className="flex items-start gap-3.5 rounded-xl border border-[#d4e0d8] bg-[#fcfdfc] p-4"
            >
              <img
                src={tier.logo}
                alt={tier.name}
                className="h-11 w-11 shrink-0 rounded-lg border border-[#d4e0d8] bg-white p-1.5 object-contain"
              />
              <div>
                <div className="text-xs font-semibold text-[#55695d]">{tier.meta}</div>
                <h3 className="font-display mt-0.5 text-base font-bold text-[#0d2f21]">
                  {tier.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#304237]">{tier.rules}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-[#d4e0d8] bg-white p-6">
        <p className="text-xs font-semibold text-[#55695d]">Кубковые турниры сезона</p>
        <h2 className="font-display mt-1 text-xl font-bold text-[#0d2f21]">
          Схема Кубка России и Суперкубка
        </h2>

        <div className="mt-4 grid items-center gap-4 lg:grid-cols-[1fr_auto_1fr]">
          <div className="space-y-3">
            <div className="flex items-center gap-3.5 rounded-xl border border-[#d4e0d8] bg-[#f7faf8] p-4">
              <img src="/logos/leagues/cup.svg" alt="Путь РПЛ" className="h-10 w-10 object-contain" />
              <div>
                <div className="text-sm font-bold text-[#0d2f21]">Путь РПЛ</div>
                <p className="mt-0.5 text-xs text-[#44594d]">
                  4 группы (A, B, C, D) → Плей-офф на вылет в 2 матча. Выбывшие опускаются в Путь регионов.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 rounded-xl border border-[#d4e0d8] bg-[#f7faf8] p-4">
              <img
                src="/logos/leagues/2lb.svg"
                alt="Путь регионов"
                className="h-10 w-10 object-contain"
              />
              <div>
                <div className="text-sm font-bold text-[#0d2f21]">Путь регионов</div>
                <p className="mt-0.5 text-xs text-[#44594d]">
                  Квалификация и одноматчевый плей-офф для клубов всех лиг (включая Медиалигу) и выбывших из Пути РПЛ.
                </p>
              </div>
            </div>
          </div>

          <div className="hidden text-center font-display text-2xl font-bold text-[#164b33] lg:block">
            →
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-3.5 rounded-xl border border-[#e5d5a3] bg-[#fffbeb] p-4">
              <img
                src="/logos/leagues/cup-trophy.svg"
                alt="Суперфинал"
                className="h-10 w-10 object-contain"
              />
              <div>
                <div className="text-sm font-bold text-[#0d2f21]">🏆 Суперфинал Кубка России</div>
                <p className="mt-0.5 text-xs text-[#5c3d0c]">
                  Победитель Пути РПЛ встречается с победителем Пути регионов в главном финале турнира.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 rounded-xl border border-[#d4e0d8] bg-[#f7faf8] p-4">
              <img
                src="/logos/leagues/supercup.svg"
                alt="Суперкубок России"
                className="h-10 w-10 object-contain"
              />
              <div>
                <div className="text-sm font-bold text-[#0d2f21]">⚔️ Суперкубок России</div>
                <p className="mt-0.5 text-xs text-[#44594d]">
                  Чемпион РПЛ против обладателя Кубка России перед стартом нового сезона.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-5 flex justify-between gap-3">
          <button
            type="button"
            onClick={() => onJumpChapter('fan')}
            className="rounded-lg border border-[#d4e0d8] bg-white px-4 py-2 text-xs font-bold text-[#0d2f21] hover:bg-[#edf3ef] whitespace-nowrap"
          >
            ← Прогнозы и эфиры
          </button>
          <button
            type="button"
            onClick={() => onJumpChapter('faq')}
            className="rounded-lg bg-[#0d2f21] px-4 py-2 text-xs font-bold text-white hover:bg-[#164b33] whitespace-nowrap"
          >
            Глава 6: Лайфхаки и частые вопросы →
          </button>
        </div>
      </section>
    </div>
  );
};

interface ChapterFaqProps {
  onJumpChapter: (chapter: ChapterKey) => void;
}

export const ChapterFaq: React.FC<ChapterFaqProps> = ({ onJumpChapter }) => {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    'get-code': true,
    'two-dates': true,
    'vlf-bank': true,
  });

  const toggle = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6">
      <section className="grid gap-4 lg:grid-cols-2">
        <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#1e6042] bg-[#0d2f21] p-5 text-white">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#f0c419]">
              <RefreshCw className="h-4 w-4" />
              <span>Лайфхак №1 · Сброс кэша в Telegram</span>
            </div>
            <h3 className="font-display mt-1 text-base font-bold">
              Залипла старая версия интерфейса?
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#d4e5da]">
              В правом нижнем углу экрана полупрозрачно указана версия (например, <code>v1.0.1</code>). Сделайте по ней <b>двойной тап</b> (два быстрых нажатия подряд) — кэш Mini App мгновенно очистится и загрузится обновление.
            </p>
          </div>
          <div className="shrink-0 rounded-xl border border-white/25 bg-black/30 px-3.5 py-2.5 text-center font-mono-num text-xs font-bold text-[#f0c419]">
            v1.0.1
            <div className="mt-0.5 text-[10px] font-normal text-[#cde2d3]">тап ×2</div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#d4e0d8] bg-white p-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#164b33]">
              <Wifi className="h-4 w-4" />
              <span>Лайфхак №2 · Проблемы с LIVE-эфиром</span>
            </div>
            <h3 className="font-display mt-1 text-base font-bold text-[#0d2f21]">
              Не грузится трансляция или расписание?
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#44594d]">
              Чаще всего поток режет активный VPN или устаревший кэш Telegram. Отключите VPN (или смените сервер) и сделайте двойной тап по номеру версии.
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-[#d4e0d8] bg-white p-6">
        <p className="text-xs font-semibold text-[#55695d]">Глава 6 · Ответы на 10 главных вопросов</p>
        <h2 className="font-display mt-1 text-xl font-bold text-[#0d2f21] sm:text-2xl">
          Частые вопросы и тонкие правила симулятора
        </h2>

        <div className="mt-4 divide-y divide-[#d4e0d8] rounded-xl border border-[#d4e0d8] bg-[#fcfdfc]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = Boolean(openIds[item.id]);
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => toggle(item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left transition-colors hover:bg-[#f2f7f4]"
                >
                  <span className="text-sm font-bold text-[#0d2f21]">{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#164b33] transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen ? (
                  <div className="px-4 pb-4 text-sm leading-relaxed text-[#304237]">{item.a}</div>
                ) : null}
              </div>
            );
          })}
        </div>

        <div className="mt-5 flex justify-between gap-3">
          <button
            type="button"
            onClick={() => onJumpChapter('leagues')}
            className="rounded-lg border border-[#d4e0d8] bg-white px-4 py-2 text-xs font-bold text-[#0d2f21] hover:bg-[#edf3ef] whitespace-nowrap"
          >
            ← Лиги и Кубок
          </button>
          <button
            type="button"
            onClick={() => onJumpChapter('start')}
            className="rounded-lg bg-[#0d2f21] px-4 py-2 text-xs font-bold text-white hover:bg-[#164b33] whitespace-nowrap"
          >
            Вернуться к Главе 1 ↑
          </button>
        </div>
      </section>
    </div>
  );
};
