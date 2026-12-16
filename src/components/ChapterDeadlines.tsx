import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Clock, Plane, ShieldAlert, Sparkles } from 'lucide-react';
import { ChapterKey, GUIDE_IMAGES, TIMELINE_STAGES } from '../data/guideData';
import { VisualStageImage } from './VisualStageImage';

interface ChapterDeadlinesProps {
  onJumpChapter: (chapter: ChapterKey) => void;
}

type PitchScenario = 'valid' | 'legion' | 'nogk';

interface PitchPlayer {
  pos: string;
  num: string;
  name: string;
  kind: 'ru' | 'eaeu' | 'leg';
}

export const ChapterDeadlines: React.FC<ChapterDeadlinesProps> = ({ onJumpChapter }) => {
  const [activeStageId, setActiveStageId] = useState<string>('minus60');
  const [pitchScenario, setPitchScenario] = useState<PitchScenario>('valid');

  const activeStage = TIMELINE_STAGES.find((s) => s.id === activeStageId) || TIMELINE_STAGES[0];

  const isLegionErr = pitchScenario === 'legion';
  const isNoGkErr = pitchScenario === 'nogk';

  const rows: PitchPlayer[][] = [
    [
      { pos: 'ЛВ', num: '11', name: 'Маркиньос', kind: 'leg' },
      { pos: 'ЦФ', num: '9', name: 'Угальде', kind: 'leg' },
      { pos: 'ПВ', num: '7', name: 'Солари', kind: 'leg' },
    ],
    [
      { pos: 'ЦП', num: '8', name: 'Барко', kind: 'leg' },
      { pos: 'ОП', num: '18', name: isLegionErr ? 'Фернандеш' : 'Умяров', kind: isLegionErr ? 'leg' : 'ru' },
      { pos: 'АП', num: '10', name: 'Мартинс', kind: 'leg' },
    ],
    [
      { pos: 'ЛЗ', num: '2', name: 'Рябчук', kind: 'leg' },
      { pos: 'ЦЗ', num: '4', name: isLegionErr ? 'Кайо' : 'Джику (РФ)', kind: isLegionErr ? 'leg' : 'ru' },
      { pos: 'ЦЗ', num: '6', name: 'Алип (КЗ)', kind: 'eaeu' },
      { pos: 'ПЗ', num: '97', name: 'Денисов', kind: 'ru' },
    ],
    [{ pos: 'ВР', num: '98', name: 'Максименко', kind: 'ru' }],
  ];

  const legionCount = rows.flat().filter((p) => p.kind === 'leg').length;

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-[#d4e0d8] bg-white p-6">
        <div className="mb-4">
          <p className="text-xs font-semibold text-[#55695d]">Глава 2 · Интерактивная шкала времени</p>
          <h2 className="font-display mt-1 text-xl font-bold text-[#0d2f21] sm:text-2xl">
            Пять контрольных точек до стартового свистка (по МСК)
          </h2>
          <p className="mt-1 text-sm text-[#55695d]">
            Нажмите на любой этап шкалы, чтобы увидеть точные требования и последствия.
          </p>
        </div>

        <div className="grid gap-2 sm:grid-cols-5">
          {TIMELINE_STAGES.map((stage) => {
            const active = stage.id === activeStage.id;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveStageId(stage.id)}
                className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-colors ${
                  active
                    ? 'border-[#0d2f21] bg-[#0d2f21] text-white'
                    : 'border-[#d4e0d8] bg-[#f7faf8] text-[#0d2f21] hover:bg-[#edf3ef]'
                }`}
              >
                <span
                  className={`font-mono-num text-xs font-bold ${
                    active ? 'text-[#f0c419]' : 'text-[#164b33]'
                  }`}
                >
                  {stage.offsetLabel}
                </span>
                <span className="mt-1 text-sm font-bold leading-snug">{stage.title}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 grid gap-5 rounded-xl border border-[#d4e0d8] bg-[#fcfdfc] p-5 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#55695d]">
              <span className="font-mono-num text-[#0d2f21]">{activeStage.offsetLabel}</span>
              <span aria-hidden="true">·</span>
              <span>Кого касается: {activeStage.audience}</span>
            </div>
            <h3 className="font-display mt-1.5 text-lg font-bold text-[#0d2f21]">{activeStage.title}</h3>
            <p className="mt-1 text-sm text-[#44594d]">{activeStage.summary}</p>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#24362c]">
              {activeStage.rules.map((r, i) => (
                <li key={i}>• {r}</li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-[#e5d5a3] bg-[#fffbeb] p-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-[#92400e]">
                <AlertTriangle className="h-4 w-4 shrink-0" />
                <span>Что будет при нарушении / завершении</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#5c3d0c]">{activeStage.penaltyOrOutcome}</p>
            </div>
            <div className="mt-4 border-t border-[#f3e3b2] pt-3 text-xs font-medium text-[#785311]">
              Исключение: если у матча пометка «Без ограничений», проверки сняты.
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.15fr_1fr]">
        <div className="rounded-2xl border border-[#d4e0d8] bg-white p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-[#55695d]">Интерактивный симулятор проверки состава</p>
              <h3 className="font-display mt-1 text-lg font-bold text-[#0d2f21]">
                Схема 4-3-3 и лимит легионеров 12+7
              </h3>
            </div>
            <div className="flex flex-wrap gap-1.5 rounded-lg border border-[#d4e0d8] bg-[#edf3ef] p-1">
              {(
                [
                  ['valid', 'Всё верно (6 лег.)'],
                  ['legion', '8 легионеров'],
                  ['nogk', 'Без вратаря'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setPitchScenario(key)}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                    pitchScenario === key
                      ? 'bg-[#0d2f21] text-white'
                      : 'text-[#44594d] hover:text-[#0d2f21]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div
            className={`mt-4 flex items-start gap-2.5 rounded-xl border p-3.5 text-sm ${
              pitchScenario === 'valid'
                ? 'border-[#a7d7b8] bg-[#f0fdf4] text-[#14532d]'
                : 'border-[#fca5a5] bg-[#fef2f2] text-[#7f1d1d]'
            }`}
          >
            {pitchScenario === 'valid' ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803d]" />
            ) : (
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#b91c1c]" />
            )}
            <div>
              <div className="font-bold">
                {pitchScenario === 'valid'
                  ? `Состав валиден · ${legionCount}/7 легионеров на поле`
                  : isLegionErr
                    ? `Нарушение лимита · ${legionCount} легионеров из 7 разрешённых`
                    : 'Критическая ошибка · Нет вратаря в старте (ТП 0:3)'}
              </div>
              <p className="mt-0.5 text-xs leading-relaxed">
                {pitchScenario === 'valid'
                  ? 'Алип (Казахстан, ЕАЭС) не занимает слот легионера. На поле 11 игроков, 1 ВР, допуск получен.'
                  : isLegionErr
                    ? 'В РПЛ и Первой лиге на поле допускается максимум 7 легионеров одновременно (и до 12 в сезонной заявке).'
                    : 'В стартовом составе обязательно должен стоять вратарь и ровно 11 доступных футболистов.'}
              </p>
            </div>
          </div>

          <div className="relative mt-4 overflow-hidden rounded-xl border border-[#1a583c] bg-gradient-to-b from-[#175c3a] via-[#1c6d45] to-[#165335] p-4 text-white">
            <div className="pointer-events-none absolute inset-3 rounded border border-white/25" />
            <div className="pointer-events-none absolute inset-x-3 top-1/2 border-t border-white/25" />
            <div className="relative z-10 space-y-3">
              {rows.map((row, rowIdx) => (
                <div key={rowIdx} className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4">
                  {row.map((p) => {
                    const isMissingGk = isNoGkErr && p.pos === 'ВР';
                    const isBad = isMissingGk || (isLegionErr && p.kind === 'leg');
                    const jerseyBg = isMissingGk
                      ? 'bg-red-700 border-red-300'
                      : p.kind === 'eaeu'
                        ? 'bg-[#0284c7] border-[#bae6fd]'
                        : p.kind === 'leg'
                          ? 'bg-[#d97706] border-[#fde68a]'
                          : 'bg-[#0d2f21] border-[#86efac]';
                    const natTag = p.kind === 'eaeu' ? 'ЕАЭС' : p.kind === 'leg' ? 'ЛЕГ' : 'РФ';
                    return (
                      <div
                        key={p.pos + p.name}
                        className={`flex w-[84px] flex-col items-center rounded-lg px-1.5 py-1.5 text-center ${
                          isBad ? 'bg-red-950/60 ring-1 ring-red-300' : 'bg-black/20'
                        }`}
                      >
                        <div
                          className={`flex h-8 w-8 items-center justify-center rounded-full border font-mono-num text-xs font-bold ${jerseyBg}`}
                        >
                          {isMissingGk ? '!' : p.num}
                        </div>
                        <div className="mt-1 w-full truncate text-[11px] font-bold">
                          {isMissingGk ? 'Нет ВР!' : p.name}
                        </div>
                        <div className="text-[10px] text-white/80">
                          {p.pos} · {natTag}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-[#44594d]">
            <span>• <b className="text-[#0d2f21]">РФ:</b> лимит не занимает (кроме заигранных за чужую сборную)</span>
            <span>• <b className="text-[#0284c7]">ЕАЭС и Беларусь:</b> не считаются легионерами</span>
            <span>• <b className="text-[#b45309]">Легионер:</b> макс. 12 в заявке и 7 на поле</span>
          </div>
        </div>

        <div className="space-y-5">
          <div className="rounded-2xl border border-[#d4e0d8] bg-white p-5">
            <div className="grid gap-4 sm:grid-cols-[170px_1fr]">
              <VisualStageImage
                src={GUIDE_IMAGES.away}
                alt="Выездная логистика команды"
                fallbackTitle="Выездная логистика"
                className="h-36 sm:h-full"
              />
              <div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#55695d]">
                  <Plane className="h-3.5 w-3.5 text-[#164b33]" />
                  <span>Виджет «Таймер правок» и Выезд</span>
                </div>
                <h3 className="font-display mt-1 text-base font-bold text-[#0d2f21]">
                  Нижний угол экрана всегда подскажет
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#44594d]">
                  У владельца клуба в правом нижнем углу висит плашка с обратным отсчётом до ближайших блокировок.
                </p>

                <div className="mt-3 rounded-xl border border-[#1e6042] bg-[#0d2f21] p-3 text-white">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#f0c419]">
                    <Clock className="h-3.5 w-3.5" />
                    <span>Таймер правок · Дедлайны клуба</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-xs">
                    <span className="text-[#d4e5da]">Выезд в Краснодар</span>
                    <span className="font-mono-num font-bold text-[#fde68a]">42:15 (60 мин)</span>
                  </div>
                  <div className="mt-1 flex items-center justify-between text-xs">
                    <span className="text-[#d4e5da]">Состав на игру</span>
                    <span className="font-mono-num font-bold text-white">01:32:15 (10 мин)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#d4e0d8] bg-white p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#55695d]">
              <Sparkles className="h-3.5 w-3.5 text-[#164b33]" />
              <span>Что настраивается в «Матчи и тактика» кроме 11 игроков</span>
            </div>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              <div className="rounded-xl border border-[#d4e0d8] bg-[#f7faf8] p-3">
                <div className="text-sm font-bold text-[#0d2f21]">🔄 Сценарии замен</div>
                <p className="mt-1 text-xs leading-relaxed text-[#44594d]">
                  Задайте до 12 запасных и автоматические замены по минуте и текущему счёту (например, при отставании).
                </p>
              </div>
              <div className="rounded-xl border border-[#d4e0d8] bg-[#f7faf8] p-3">
                <div className="text-sm font-bold text-[#0d2f21]">⭐ Исполнители стандартов</div>
                <p className="mt-1 text-xs leading-relaxed text-[#44594d]">
                  Капитан, пенальтист, ближние/дальние штрафные (под левую/правую) и подающие угловых.
                </p>
              </div>
              <div className="rounded-xl border border-[#d4e0d8] bg-[#f7faf8] p-3">
                <div className="text-sm font-bold text-[#0d2f21]">🗣️ Речь и 🏋️ План</div>
                <p className="mt-1 text-xs leading-relaxed text-[#44594d]">
                  Мотивационная установка тренера и тренировочный фокус к конкретному сопернику (скрыты от чужих глаз).
                </p>
              </div>
              <div className="rounded-xl border border-[#d4e0d8] bg-[#f7faf8] p-3">
                <div className="text-sm font-bold text-[#0d2f21]">💰 Премиальные на матч</div>
                <p className="mt-1 text-xs leading-relaxed text-[#44594d]">
                  Денежные бонусы из бюджета за победу, сухарь, точный счёт, гол, пас, дубль, MOTM или оценку ≥ 7.5.
                </p>
              </div>
            </div>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={() => onJumpChapter('club')}
                className="rounded-lg bg-[#0d2f21] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#164b33] whitespace-nowrap"
              >
                Глава 3: Все 17 вкладок «Моего клуба» →
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
