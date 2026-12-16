import React, { useState } from 'react';
import { BarChart3, Mic, Radio, Trophy } from 'lucide-react';
import { ChapterKey, GUIDE_IMAGES, PUBLIC_FEATURES, STATS_TABS } from '../data/guideData';
import { VisualStageImage } from './VisualStageImage';

interface ChapterFanProps {
  onJumpChapter: (chapter: ChapterKey) => void;
}

type CouponPick = 'p1' | 'draw' | 'exact' | 'total';

export const ChapterFan: React.FC<ChapterFanProps> = ({ onJumpChapter }) => {
  const [pick, setPick] = useState<CouponPick>('p1');
  const [stake, setStake] = useState<number>(2);
  const [activeStatsTab, setActiveStatsTab] = useState<string>('ind');
  const [questionDraft, setQuestionDraft] = useState<string>(
    'Что почувствовали, когда забили решающий мяч на 76-й минуте?'
  );
  const [questionsAsked, setQuestionsAsked] = useState<string[]>([
    'Болельщик @alex_k: «Как команда перестроилась во втором тайме?» → Ответ: «Тренер попросил выше прессинговать фланги — это сразу дало результат.»',
  ]);

  const oddMap: Record<CouponPick, { label: string; odd: number; motBonus: number }> = {
    p1: { label: 'Победа Спартака (П1)', odd: 1.95, motBonus: 2 },
    draw: { label: 'Ничья (Х)', odd: 3.4, motBonus: 2 },
    exact: { label: 'Точный счёт 2:1', odd: 7.2, motBonus: 3 },
    total: { label: 'Тотал больше 2.5', odd: 1.85, motBonus: 2 },
  };

  const cur = oddMap[pick];
  const payoutCoins = Math.round(stake * cur.odd * 100) / 100;
  const basePts = Math.max(1, Math.round(stake * cur.odd * 1.5));

  const currentStatsDoc = STATS_TABS.find((t) => t.id === activeStatsTab) || STATS_TABS[0];

  const handleAskQuestion = (ev: React.FormEvent) => {
    ev.preventDefault();
    const text = questionDraft.trim();
    if (!text || questionsAsked.length >= 3) return;
    setQuestionsAsked((prev) => [
      ...prev,
      `Вы (журналист): «${text}» → Ответ игрока: «Спасибо за вопрос! Вся команда билась до свистка, эта победа — для наших трибун.»`,
    ]);
    setQuestionDraft('');
  };

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-[#d4e0d8] bg-white p-6">
        <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
          <VisualStageImage
            src={GUIDE_IMAGES.fan}
            alt="Прогноз на тур и эфиры для всех пользователей"
            caption="Доступно сразу после открытия бота без кода клуба"
            fallbackTitle="Прогноз на тур"
            className="h-52 lg:h-full"
          />
          <div>
            <p className="text-xs font-semibold text-[#55695d]">
              Глава 4 · Прогнозы на монеты (не VLF Coins)
            </p>
            <h2 className="font-display mt-1 text-xl font-bold text-[#0d2f21] sm:text-2xl">
              Как устроен раздел «🎯 Прогноз на тур»
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#304237]">
              Как только вы открыли Mini App в Telegram, ваш профиль и кошелёк прогнозиста уже готовы. Ставки делаются в игровых <b>монетах (мон.)</b>:
            </p>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              <div className="rounded-xl border border-[#d4e0d8] bg-[#f7faf8] p-3 text-xs leading-relaxed text-[#304237]">
                <b className="text-[#0d2f21]">5 монет на старте + пополнение:</b> баланс пополняется через 3 блока <b>Adsgram</b> (сброс каждые 24 часа), безлимитный <b>⚡ MGRAM</b> и задания <b>Linkni</b>.
              </div>
              <div className="rounded-xl border border-[#d4e0d8] bg-[#f7faf8] p-3 text-xs leading-relaxed text-[#304237]">
                <b className="text-[#0d2f21]">Дедлайн — за 2 минуты до матча:</b> в каждом матче открыто <b>5 групп рынков</b> (Форы и Тоталы, ИТ и Комбо, Таймы, Статистика и События, Точный счёт).
              </div>
              <div className="rounded-xl border border-[#d4e0d8] bg-[#f7faf8] p-3 text-xs leading-relaxed text-[#304237]">
                <b className="text-[#0d2f21]">4 таблицы «Лиги прогнозов»:</b> рейтинги по угадыванию, по неугадыванию, по КПД (%) и по набранным очкам.
              </div>
              <div className="rounded-xl border border-[#d4e0d8] bg-[#f7faf8] p-3 text-xs leading-relaxed text-[#304237]">
                <b className="text-[#0d2f21]">Призы Топ-3 сезона:</b> 1 место — <b>€1 250 000 + 10 мон. + 🏆 Кубок</b> · 2 место — <b>€500 000 + 5 мон.</b> · 3 место — <b>€250 000 + 3 мон.</b>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-5 rounded-xl border border-[#d4e0d8] bg-[#f7faf8] p-5 lg:grid-cols-[1fr_1.1fr]">
          <div className="rounded-xl border border-[#1e6042] bg-[#0d2f21] p-4 text-white">
            <div className="flex items-center justify-between text-xs text-[#fde68a]">
              <span className="inline-flex items-center gap-1.5 font-bold">
                <Radio className="h-3.5 w-3.5" />
                <span>LIVE · 76&apos; · ⭐ Матч тура</span>
              </span>
              <span className="font-mono-num text-[#cde2d3]">xG 1.94 – 1.18</span>
            </div>

            <div className="my-4 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
              <div className="flex items-center justify-end gap-2">
                <span className="text-sm font-bold">Спартак</span>
                <img src="/logos/spartak.svg" alt="Спартак" className="h-8 w-8 object-contain" />
              </div>
              <div className="rounded-lg bg-white/10 px-3 py-1 font-mono-num text-xl font-bold text-[#f0c419]">
                2 : 1
              </div>
              <div className="flex items-center gap-2">
                <img src="/logos/cska.svg" alt="ЦСКА" className="h-8 w-8 object-contain" />
                <span className="text-sm font-bold">ЦСКА</span>
              </div>
            </div>

            <p className="rounded-lg bg-black/25 p-3 text-xs leading-relaxed text-[#e3efe7]">
              <b>🎙️ Комментатор:</b> «Мощнейший выстрел под перекладину — и мяч в сетке! Трибуны ревут, а игроки готовятся к концовке.»
            </p>
          </div>

          <div className="rounded-xl border border-[#d4e0d8] bg-white p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-bold text-[#0d2f21]">Интерактивный купон (монеты)</span>
              <div className="flex items-center gap-1">
                {[1, 2, 5, 10].map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setStake(v)}
                    className={`rounded-md border px-2.5 py-1 font-mono-num text-xs font-bold transition-colors ${
                      stake === v
                        ? 'border-[#0d2f21] bg-[#0d2f21] text-white'
                        : 'border-[#d4e0d8] bg-[#edf3ef] text-[#0d2f21] hover:bg-[#e1ece5]'
                    }`}
                  >
                    {v} м.
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {(
                [
                  ['p1', 'П1', '1.95'],
                  ['draw', 'Х', '3.40'],
                  ['exact', 'Счёт 2:1', '7.20'],
                  ['total', 'ТБ 2.5', '1.85'],
                ] as const
              ).map(([key, title, odd]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setPick(key)}
                  className={`flex flex-col items-center rounded-lg border px-2 py-2 text-center transition-colors ${
                    pick === key
                      ? 'border-[#0d2f21] bg-[#0d2f21] text-white'
                      : 'border-[#d4e0d8] bg-[#fcfdfc] text-[#0d2f21] hover:bg-[#edf3ef]'
                  }`}
                >
                  <span className="text-[11px] font-semibold opacity-80">{title}</span>
                  <span className="font-mono-num text-sm font-bold">×{odd}</span>
                </button>
              ))}
            </div>

            <div className="mt-3 rounded-lg border border-[#a7d7b8] bg-[#f0fdf4] p-3 text-xs text-[#14532d]">
              <div>
                Выбор: <b>{cur.label}</b> · Ставка: <b className="font-mono-num">{stake} мон.</b>
              </div>
              <div className="mt-1">
                Выплата при заходе:{' '}
                <b className="font-mono-num">+{payoutCoins} мон.</b> и{' '}
                <b className="font-mono-num">
                  +{basePts} очк. (+{cur.motBonus} бонус «Матч тура»)
                </b>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#d4e0d8] bg-white p-6">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#55695d]">
            <Mic className="h-4 w-4 text-[#164b33]" />
            <span>Интерактив на странице матча (#/match/...)</span>
          </div>
          <h3 className="font-display mt-1 text-lg font-bold text-[#0d2f21]">
            Интервью и вопросы лучшему игроку как журналист
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[#44594d]">
            Во вкладке матча <b>«🎙️ Интервью и MOTM»</b> публикуются ответы тренеров до игры, флеш-интервью в перерыве и после матча. Любой пользователь может задать лучшему игроку матча до <b>3 вопросов</b> (через Adsgram или безлимитно через MGRAM).
          </p>

          <div className="mt-4 space-y-2">
            {questionsAsked.map((q, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-[#d4e0d8] bg-[#f7faf8] p-3 text-xs leading-relaxed text-[#24362c]"
              >
                {q}
              </div>
            ))}
          </div>

          <form onSubmit={handleAskQuestion} className="mt-3 flex flex-wrap gap-2">
            <input
              type="text"
              value={questionDraft}
              onChange={(ev) => setQuestionDraft(ev.target.value)}
              placeholder="Ваш вопрос лучшему игроку матча..."
              disabled={questionsAsked.length >= 3}
              className="min-w-[200px] flex-1 rounded-lg border border-[#c6d6cc] bg-white px-3 py-2 text-xs text-[#0d2f21]"
            />
            <button
              type="submit"
              disabled={questionsAsked.length >= 3 || !questionDraft.trim()}
              className="rounded-lg bg-[#0d2f21] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#164b33] disabled:opacity-50 whitespace-nowrap"
            >
              {questionsAsked.length >= 3
                ? 'Лимит 3/3 исчерпан'
                : `Задать вопрос (${questionsAsked.length}/3)`}
            </button>
          </form>
        </div>

        <div className="rounded-2xl border border-[#d4e0d8] bg-white p-6">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#55695d]">
            <BarChart3 className="h-4 w-4 text-[#164b33]" />
            <span>Путеводитель по разделу #/leaders</span>
          </div>
          <h3 className="font-display mt-1 text-lg font-bold text-[#0d2f21]">
            Все 10 вкладок «📊 Статистики»
          </h3>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {STATS_TABS.map((t) => {
              const active = t.id === currentStatsDoc.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveStatsTab(t.id)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                    active
                      ? 'border-[#0d2f21] bg-[#0d2f21] text-white'
                      : 'border-[#d4e0d8] bg-[#edf3ef] text-[#0d2f21] hover:bg-[#e1ece5]'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
          <div className="mt-4 rounded-xl border border-[#d4e0d8] bg-[#f7faf8] p-4">
            <div className="font-display text-base font-bold text-[#0d2f21]">
              {currentStatsDoc.label}
            </div>
            <p className="mt-1 text-sm text-[#44594d]">{currentStatsDoc.summary}</p>
            <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[#24362c]">
              {currentStatsDoc.highlights.map((h, i) => (
                <li key={i}>• {h}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-[#d4e0d8] bg-white p-6">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-[#55695d]">Все остальные разделы меню</p>
            <h3 className="font-display mt-1 text-lg font-bold text-[#0d2f21]">
              Что ещё открыто каждому пользователю
            </h3>
          </div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#164b33]">
            <Trophy className="h-4 w-4" />
            <span>Полная экосистема лиги</span>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {PUBLIC_FEATURES.map((feat) => (
            <article
              key={feat.title}
              className="rounded-xl border border-[#d4e0d8] bg-[#fcfdfc] p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#55695d]">
                <span>{feat.badge}</span>
                <span className="font-mono-num text-[#164b33]">{feat.route}</span>
              </div>
              <h4 className="font-display mt-1 text-base font-bold text-[#0d2f21]">{feat.title}</h4>
              <p className="mt-1 text-sm text-[#44594d]">{feat.summary}</p>
              <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[#24362c]">
                {feat.bullets.map((b, i) => (
                  <li key={i}>• {b}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-5 flex justify-between gap-3">
          <button
            type="button"
            onClick={() => onJumpChapter('club')}
            className="rounded-lg border border-[#d4e0d8] bg-white px-4 py-2 text-xs font-bold text-[#0d2f21] hover:bg-[#edf3ef] whitespace-nowrap"
          >
            ← Кабинет клуба
          </button>
          <button
            type="button"
            onClick={() => onJumpChapter('leagues')}
            className="rounded-lg bg-[#0d2f21] px-4 py-2 text-xs font-bold text-white hover:bg-[#164b33] whitespace-nowrap"
          >
            Глава 5: Пирамида лиг и Кубок →
          </button>
        </div>
      </section>
    </div>
  );
};
