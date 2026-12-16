import React, { useState } from 'react';
import { Check, ChevronRight, Clock, ShieldCheck, User, Users } from 'lucide-react';
import { CHECKLIST_ITEMS, ChapterKey, GUIDE_IMAGES, RoleFilter } from '../data/guideData';
import { VisualStageImage } from './VisualStageImage';

interface ChapterStartProps {
  roleFilter: RoleFilter;
  checks: Record<string, boolean>;
  onToggleCheck: (id: string) => void;
  onJumpChapter: (chapter: ChapterKey) => void;
}

export const ChapterStart: React.FC<ChapterStartProps> = ({
  roleFilter,
  checks,
  onToggleCheck,
  onJumpChapter,
}) => {
  const [timeMode, setTimeMode] = useState<'game' | 'real'>('game');
  const [selectedBadge, setSelectedBadge] = useState<'mot' | 'postponed' | 'nolimit'>('mot');

  const visibleChecklist = CHECKLIST_ITEMS.filter(
    (item) => roleFilter === 'all' || item.role === 'all' || item.role === roleFilter
  );
  const doneCount = visibleChecklist.filter((item) => Boolean(checks[item.id])).length;
  const pct = visibleChecklist.length ? Math.round((doneCount / visibleChecklist.length) * 100) : 0;

  const badgeInfo = {
    mot: {
      title: '⭐ Матч тура',
      text: 'Центральная игра тура. Даёт бонусные очки в «Прогнозах на тур», повышенный интерес к акциям дня матча на стадионе и часто разбирается в студии «Матч ТВ».',
    },
    postponed: {
      title: 'Перенесён',
      text: 'Время старта сдвинуто по календарю. Клубы, которые уже сохранили состав до переноса, не могут менять его во время паузы переноса.',
    },
    nolimit: {
      title: 'Без ограничений',
      text: 'Администратор снял для этого конкретного матча все проверки: выезд за 60 мин, заморозку состава за 10 мин, лимит легионеров, травмы, штаб и обязательные 11 игроков.',
    },
  }[selectedBadge];

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-[#d4e0d8] bg-white p-6">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#55695d]">Глава 1 · Роли в экосистеме</p>
            <h2 className="font-display mt-1 text-xl font-bold text-[#0d2f21] sm:text-2xl">
              Три режима игры в Вирт РПЛ
            </h2>
          </div>
          <p className="text-sm text-[#55695d]">
            Вход в лигу не требует обязательного клуба — играть можно с первой минуты.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          <article
            className={`flex flex-col overflow-hidden rounded-xl border ${
              roleFilter === 'fan' ? 'border-[#0d2f21] bg-[#f7fbf8]' : 'border-[#d4e0d8] bg-[#fcfdfc]'
            }`}
          >
            <VisualStageImage
              src={GUIDE_IMAGES.fan}
              alt="Зритель и прогнозист в Вирт РПЛ"
              fallbackTitle="Зритель и прогнозист"
              className="h-44 rounded-none border-0 border-b border-[#d4e0d8]"
            />
            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#55695d]">
                <User className="h-3.5 w-3.5 text-[#164b33]" />
                <span>Без кода</span>
                <span aria-hidden="true">·</span>
                <span>Автопрофиль Telegram</span>
              </div>
              <h3 className="font-display mt-2 text-base font-bold text-[#0d2f21]">
                Зритель и прогнозист
              </h3>
              <ul className="mt-3 flex-1 space-y-2 text-sm leading-relaxed text-[#304237]">
                <li>• Профиль, имя и аватар подтягиваются из Telegram автоматически.</li>
                <li>• Турнир «Прогноз на тур» на монеты (5 монет на старте) с призами в евро и Кубком.</li>
                <li>• LIVE-трансляции матчей, вопросы лучшему игроку как журналист, «Симпатии» и «Матч ТВ».</li>
              </ul>
              <button
                type="button"
                onClick={() => onJumpChapter('fan')}
                className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0d2f21] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#164b33] whitespace-nowrap"
              >
                <span>Возможности зрителя</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </article>

          <article
            className={`flex flex-col overflow-hidden rounded-xl border ${
              roleFilter === 'club' ? 'border-[#0d2f21] bg-[#f7fbf8]' : 'border-[#d4e0d8] bg-[#fcfdfc]'
            }`}
          >
            <VisualStageImage
              src={GUIDE_IMAGES.coach}
              alt="Владелец и главный тренер клуба"
              fallbackTitle="Владелец клуба"
              className="h-44 rounded-none border-0 border-b border-[#d4e0d8]"
            />
            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#55695d]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#164b33]" />
                <span>По коду XXXX-XXXX</span>
                <span aria-hidden="true">·</span>
                <span>17 вкладок</span>
              </div>
              <h3 className="font-display mt-2 text-base font-bold text-[#0d2f21]">
                Владелец клуба
              </h3>
              <ul className="mt-3 flex-1 space-y-2 text-sm leading-relaxed text-[#304237]">
                <li>• Тактика 11 игроков, замены, стандарты, речь тренера, план тренировок и премиальные.</li>
                <li>• Бюджет в €, VLF Банк (копилки и лимиты), спонсоры (Adsgram, MGRAM, Linkni) и Цели совета.</li>
                <li>• Дедлайны: выезд за 60 мин и состав за 10 мин (при нарушении — ТП 0:3).</li>
              </ul>
              <button
                type="button"
                onClick={() => onJumpChapter('deadlines')}
                className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#f0c419] px-4 py-2.5 text-sm font-bold text-[#0d2f21] transition-colors hover:bg-[#f5cf3d] whitespace-nowrap"
              >
                <span>Дедлайны и тактика</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </article>

          <article className="flex flex-col overflow-hidden rounded-xl border border-[#d4e0d8] bg-[#fcfdfc]">
            <div className="flex h-44 flex-col justify-between bg-gradient-to-br from-[#0d2f21] via-[#13422d] to-[#1a583c] p-5 text-white">
              <div className="flex items-center justify-between text-xs text-[#cde2d3]">
                <span>Клубы лиг без менеджера</span>
                <Users className="h-4 w-4 text-[#f0c419]" />
              </div>
              <div>
                <div className="text-xs font-semibold text-[#fde68a]">Статус в карточке клуба</div>
                <div className="font-display mt-1 text-lg font-bold">Без владельца (ИИ · без ТП)</div>
              </div>
              <div className="flex items-center gap-3 pt-1">
                <img src="/logos/krasnodar.svg" alt="Логотип клуба" className="h-8 w-8 object-contain" />
                <img src="/logos/zenit.svg" alt="Логотип клуба" className="h-8 w-8 object-contain" />
                <img src="/logos/cska.svg" alt="Логотип клуба" className="h-8 w-8 object-contain" />
                <span className="text-xs text-[#cbe2d3]">Автосостав и автотактика</span>
              </div>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#55695d]">
                <span>Свободные клубы</span>
                <span aria-hidden="true">·</span>
                <span>Модель ИИ</span>
              </div>
              <h3 className="font-display mt-2 text-base font-bold text-[#0d2f21]">
                Чем они отличаются от живых
              </h3>
              <ul className="mt-3 flex-1 space-y-2 text-sm leading-relaxed text-[#304237]">
                <li>• За свободный клуб стартовых 11, схему и замены автоматически подбирает ИИ.</li>
                <li>• Таким клубам не назначается техническое поражение 0:3 за опоздание с составом или выездом.</li>
                <li>• Когда администратор передаёт клуб владельцу, включается полный контроль обязательств.</li>
              </ul>
              <button
                type="button"
                onClick={() => onJumpChapter('club')}
                className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#d4e0d8] bg-white px-4 py-2.5 text-sm font-semibold text-[#0d2f21] transition-colors hover:bg-[#edf3ef] whitespace-nowrap"
              >
                <span>Кабинет «Мой клуб»</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </article>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.25fr_1fr]">
        <div className="rounded-2xl border border-[#d4e0d8] bg-white p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#55695d]">Как читать расписание</p>
              <h3 className="font-display mt-1 text-lg font-bold text-[#0d2f21]">
                Два времени каждого матча: ИГРА и РЕАЛ
              </h3>
            </div>
            <div className="inline-flex rounded-lg border border-[#d4e0d8] bg-[#edf3ef] p-1">
              <button
                type="button"
                onClick={() => setTimeMode('game')}
                className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                  timeMode === 'game' ? 'bg-[#0d2f21] text-white' : 'text-[#44594d] hover:text-[#0d2f21]'
                }`}
              >
                ИГРА (сезон)
              </button>
              <button
                type="button"
                onClick={() => setTimeMode('real')}
                className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                  timeMode === 'real' ? 'bg-[#0d2f21] text-white' : 'text-[#44594d] hover:text-[#0d2f21]'
                }`}
              >
                РЕАЛ (МСК)
              </button>
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-[#d4e0d8] bg-[#f7faf8] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#d4e0d8] pb-3 text-xs font-semibold text-[#55695d]">
              <span>РПЛ · Тур 14 · ⭐ Матч тура</span>
              <span className="font-mono-num text-[#0d2f21]">
                {timeMode === 'game'
                  ? 'ИГРА: 02.11.2026 · 19:00'
                  : 'РЕАЛ: 14.09.2026 · 20:00 МСК'}
              </span>
            </div>

            <div className="my-4 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
              <div className="flex items-center justify-end gap-2.5 text-right">
                <span className="text-base font-bold text-[#0d2f21]">Спартак</span>
                <img src="/logos/spartak.svg" alt="Спартак" className="h-9 w-9 object-contain" />
              </div>
              <div className="rounded-lg bg-[#0d2f21] px-3.5 py-1.5 font-mono-num text-sm font-bold text-white">
                VS
              </div>
              <div className="flex items-center gap-2.5">
                <img src="/logos/zenit.svg" alt="Зенит" className="h-9 w-9 object-contain" />
                <span className="text-base font-bold text-[#0d2f21]">Зенит</span>
              </div>
            </div>

            <div className="rounded-lg border border-[#d4e0d8] bg-white p-3 text-sm leading-relaxed text-[#304237]">
              {timeMode === 'game' ? (
                <span>
                  <b className="text-[#0d2f21]">Дата ИГРА</b> показывает день внутри футбольного календаря 2026/27 (осенние и весенние туры, паузы на сборные и зимние сборы). Удобно оценивать плотность календаря и время до закрытия трансферного окна.
                </span>
              ) : (
                <span>
                  <b className="text-[#0d2f21]">Дата РЕАЛ (МСК)</b> — реальное время запуска трансляции. Строго по нему считаются все три дедлайна: <b>−60 мин</b> выезд, <b>−10 мин</b> состав и <b>−2 мин</b> приём прогнозов.
                </span>
              )}
            </div>
          </div>

          <div className="mt-4">
            <p className="mb-2 text-xs font-semibold text-[#55695d]">
              Нажмите на значок из расписания, чтобы узнать его значение:
            </p>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ['mot', '⭐ Матч тура'],
                  ['postponed', 'Перенесён'],
                  ['nolimit', 'Без ограничений'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelectedBadge(key)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    selectedBadge === key
                      ? 'border-[#0d2f21] bg-[#0d2f21] text-white'
                      : 'border-[#d4e0d8] bg-[#edf3ef] text-[#0d2f21] hover:bg-[#e1ece5]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="mt-3 rounded-lg border border-[#d4e0d8] bg-[#fcfdfc] p-3.5 text-sm text-[#304237]">
              <div className="font-bold text-[#0d2f21]">{badgeInfo.title}</div>
              <p className="mt-1 leading-relaxed">{badgeInfo.text}</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-[#d4e0d8] bg-white p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-[#55695d]">Интерактив · Сохраняется локально</p>
              <h3 className="font-display mt-1 text-lg font-bold text-[#0d2f21]">
                Чек-лист первого дня
              </h3>
            </div>
            <span className="font-mono-num text-sm font-bold text-[#0d2f21]">
              {doneCount} / {visibleChecklist.length} ({pct}%)
            </span>
          </div>

          <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#e4ede7]">
            <div
              className="h-full rounded-full bg-[#164b33] transition-all duration-200"
              style={{ width: `${pct}%` }}
            />
          </div>

          <div className="mt-4 space-y-2.5">
            {visibleChecklist.map((item) => {
              const checked = Boolean(checks[item.id]);
              return (
                <div
                  key={item.id}
                  className={`flex items-start gap-3 rounded-xl border p-3 transition-colors ${
                    checked ? 'border-[#a7d7b8] bg-[#f2fbf5]' : 'border-[#d4e0d8] bg-[#fcfdfc]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onToggleCheck(item.id)}
                    aria-pressed={checked}
                    aria-label={item.title}
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                      checked
                        ? 'border-[#164b33] bg-[#164b33] text-white'
                        : 'border-[#9fb5a7] bg-white hover:border-[#0d2f21]'
                    }`}
                  >
                    {checked ? <Check className="h-3.5 w-3.5" /> : null}
                  </button>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`text-sm font-bold ${
                          checked ? 'text-[#164b33] line-through' : 'text-[#0d2f21]'
                        }`}
                      >
                        {item.title}
                      </span>
                      <span className="text-xs font-medium text-[#55695d]">
                        {item.role === 'club' ? 'Владельцу' : item.role === 'fan' ? 'Зрителю' : 'Всем'}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#55695d]">{item.desc}</p>
                    <button
                      type="button"
                      onClick={() => onJumpChapter(item.targetChapter)}
                      className="mt-1.5 inline-flex items-center gap-1 text-xs font-bold text-[#164b33] hover:underline"
                    >
                      <Clock className="h-3 w-3" />
                      <span>{item.actionLabel}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
