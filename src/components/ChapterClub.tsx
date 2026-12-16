import React, { useState } from 'react';
import { Bell, Building2, Calculator, Landmark, Shield } from 'lucide-react';
import { CLUB_HEADER_PARTS, CLUB_TABS, ClubTabGroup, ChapterKey } from '../data/guideData';

interface ChapterClubProps {
  onJumpChapter: (chapter: ChapterKey) => void;
}

export const ChapterClub: React.FC<ChapterClubProps> = ({ onJumpChapter }) => {
  const [selectedPartId, setSelectedPartId] = useState<string>('owner');
  const [tabGroup, setTabGroup] = useState<ClubTabGroup>('all');
  const [selectedTabId, setSelectedTabId] = useState<string>('matches');
  const [eurInput, setEurInput] = useState<string>('10000');

  const selectedPart =
    CLUB_HEADER_PARTS.find((p) => p.id === selectedPartId) || CLUB_HEADER_PARTS[0];

  const filteredTabs = CLUB_TABS.filter((t) => tabGroup === 'all' || t.group === tabGroup);
  const activeTab =
    filteredTabs.find((t) => t.id === selectedTabId) || filteredTabs[0] || CLUB_TABS[0];

  const eurVal = Math.max(0, Number(eurInput) || 0);
  const rubVal = Math.round(eurVal * 105);

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-[#d4e0d8] bg-white p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-[#55695d]">Глава 3 · Интерактивная анатомия</p>
            <h2 className="font-display mt-1 text-xl font-bold text-[#0d2f21] sm:text-2xl">
              Шапка клуба: нажмите на любой показатель
            </h2>
          </div>
          <span className="text-xs font-medium text-[#55695d]">
            Клик по имени игрока, тренера или арены открывает полное досье
          </span>
        </div>

        <div className="mt-4 rounded-xl border border-[#d4e0d8] bg-[#f7faf8] p-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <img src="/logos/cska.svg" alt="Пример логотипа клуба" className="h-14 w-14 object-contain" />
              <div>
                <div className="font-display text-lg font-bold text-[#0d2f21]">ПФК ЦСКА (пример)</div>
                <div className="mt-0.5 text-xs font-medium text-[#55695d]">
                  РПЛ · Москва · Главный тренер: кликабельное досье
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSelectedPartId('bell')}
              className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                selectedPartId === 'bell'
                  ? 'border-[#0d2f21] bg-[#0d2f21] text-white'
                  : 'border-[#d4e0d8] bg-white text-[#0d2f21] hover:bg-[#edf3ef]'
              }`}
            >
              <Bell className="h-3.5 w-3.5" />
              <span>Уведомления (3)</span>
            </button>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {CLUB_HEADER_PARTS.filter((p) => p.id !== 'bell').map((part) => {
              const active = part.id === selectedPart.id;
              return (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => setSelectedPartId(part.id)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap tabular-nums ${
                    active
                      ? 'border-[#0d2f21] bg-[#0d2f21] text-white'
                      : 'border-[#d4e0d8] bg-white text-[#0d2f21] hover:bg-[#edf3ef]'
                  }`}
                >
                  {part.chip}
                </button>
              );
            })}
          </div>

          <div className="mt-4 rounded-xl border border-[#d4e0d8] bg-white p-4">
            <div className="text-xs font-semibold text-[#164b33]">{selectedPart.chip}</div>
            <h3 className="font-display mt-0.5 text-base font-bold text-[#0d2f21]">
              {selectedPart.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#304237]">{selectedPart.desc}</p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-[#d4e0d8] bg-white p-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#55695d]">Полный навигатор · 17 вкладок кабинета</p>
            <h2 className="font-display mt-1 text-xl font-bold text-[#0d2f21]">
              Все разделы внутри «Моего клуба»
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5 rounded-lg border border-[#d4e0d8] bg-[#edf3ef] p-1">
            {(
              [
                ['all', 'Все (17)'],
                ['team', 'Команда и матчи'],
                ['stadium', 'Стадион и выезд'],
                ['finance', 'Финансы и Совет'],
                ['market', 'Рынок и дисциплина'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setTabGroup(key)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                  tabGroup === key
                    ? 'bg-[#0d2f21] text-white'
                    : 'text-[#44594d] hover:text-[#0d2f21]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-[1.05fr_1.2fr]">
          <div className="grid gap-2 sm:grid-cols-2">
            {filteredTabs.map((tab) => {
              const active = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedTabId(tab.id)}
                  className={`flex flex-col items-start rounded-xl border p-3 text-left transition-colors ${
                    active
                      ? 'border-[#0d2f21] bg-[#0d2f21] text-white'
                      : 'border-[#d4e0d8] bg-[#fcfdfc] text-[#0d2f21] hover:bg-[#edf3ef]'
                  }`}
                >
                  <span className="text-sm font-bold">{tab.label}</span>
                  <span
                    className={`mt-1 text-xs leading-snug ${
                      active ? 'text-[#d4e5da]' : 'text-[#55695d]'
                    }`}
                  >
                    {tab.shortRole}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-[#d4e0d8] bg-[#f7faf8] p-5">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#164b33]">
                <Shield className="h-3.5 w-3.5" />
                <span>Раздел кабинета «Мой клуб»</span>
              </div>
              <h3 className="font-display mt-1 text-xl font-bold text-[#0d2f21]">{activeTab.label}</h3>
              <p className="mt-1 text-sm font-medium text-[#44594d]">{activeTab.shortRole}</p>

              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#24362c]">
                {activeTab.details.map((line, i) => (
                  <li key={i} className="rounded-lg border border-[#d4e0d8] bg-white p-3">
                    {line}
                  </li>
                ))}
              </ul>
            </div>

            {activeTab.highlightTip ? (
              <div className="mt-4 rounded-xl border border-[#e5d5a3] bg-[#fffbeb] px-4 py-3 text-xs font-semibold text-[#92400e]">
                Важно: {activeTab.highlightTip}
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#d4e0d8] bg-white p-6">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#55695d]">
            <Landmark className="h-4 w-4 text-[#164b33]" />
            <span>Точное устройство финансового центра</span>
          </div>
          <h3 className="font-display mt-1 text-lg font-bold text-[#0d2f21]">
            Что реально есть в «🏦 VLF Банк»
          </h3>
          <p className="mt-1 text-sm text-[#55695d]">
            В VLF Банке нет кредитов или депозитов — это аналитический и резервный центр клуба:
          </p>
          <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
            <div className="rounded-xl border border-[#d4e0d8] bg-[#fcfdfc] p-3">
              <div className="text-sm font-bold text-[#0d2f21]">Копилки (резервы)</div>
              <p className="mt-1 text-xs text-[#55695d]">
                Откладывайте средства на конкретную цель (например, трансфер или сбор) и возвращайте их на счёт при необходимости.
              </p>
            </div>
            <div className="rounded-xl border border-[#d4e0d8] bg-[#fcfdfc] p-3">
              <div className="text-sm font-bold text-[#0d2f21]">Лимиты и аудит здоровья</div>
              <p className="mt-1 text-xs text-[#55695d]">
                Контроль максимальных трат по категориям, календарь обязательств и оценка финансовой устойчивости.
              </p>
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-[#d4e0d8] bg-[#f7faf8] p-4">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0d2f21]">
              <Calculator className="h-3.5 w-3.5 text-[#164b33]" />
              <span>Калькулятор курса VLF (1 € = 105 ₽)</span>
            </div>
            <div className="mt-2.5 flex flex-wrap items-center gap-3">
              <label className="flex items-center gap-2 text-xs font-semibold text-[#44594d]">
                <span>Евро (€):</span>
                <input
                  type="number"
                  min={0}
                  value={eurInput}
                  onChange={(ev) => setEurInput(ev.target.value)}
                  className="w-32 rounded-lg border border-[#c6d6cc] bg-white px-2.5 py-1.5 font-mono-num text-sm font-bold text-[#0d2f21]"
                />
              </label>
              <span className="text-sm font-bold text-[#55695d]">=</span>
              <span className="font-mono-num text-base font-bold text-[#164b33]">
                {rubVal.toLocaleString('ru-RU')} ₽
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-[#d4e0d8] bg-white p-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#55695d]">
              <Building2 className="h-4 w-4 text-[#164b33]" />
              <span>Бюджет, спонсоры и трансферные тонкости</span>
            </div>
            <h3 className="font-display mt-1 text-lg font-bold text-[#0d2f21]">
              На что ещё обратить внимание владельцу
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#304237]">
              <li>
                • <b>Спонсоры:</b> помимо контрактов и бонусов РФС, бюджет можно честно пополнять через <b>Adsgram</b>, безлимитный <b>⚡ MGRAM</b> и задания <b>Linkni</b>.
              </li>
              <li>
                • <b>«✏️ Поставить на карандаш»:</b> работает и на трансферном рынке игроков, и на рынке тренеров — удобно вести шорт-лист кандидатов.
              </li>
              <li>
                • <b>Отложенные сделки и кулдаун:</b> договорённости с зарубежными или местными клубами можно зафиксировать заранее до открытия ТО; у перешедших игроков действует трансферный кулдаун.
              </li>
              <li>
                • <b>Товарищеские матчи:</b> можно гибко настроить длительность таймов, число замен, серию пенальти, VAR и режим закрытого спарринга.
              </li>
            </ul>
          </div>
          <div className="mt-5 flex justify-between gap-3">
            <button
              type="button"
              onClick={() => onJumpChapter('deadlines')}
              className="rounded-lg border border-[#d4e0d8] bg-white px-4 py-2 text-xs font-bold text-[#0d2f21] hover:bg-[#edf3ef] whitespace-nowrap"
            >
              ← Дедлайны и тактика
            </button>
            <button
              type="button"
              onClick={() => onJumpChapter('fan')}
              className="rounded-lg bg-[#0d2f21] px-4 py-2 text-xs font-bold text-white hover:bg-[#164b33] whitespace-nowrap"
            >
              Глава 4: Прогнозы, LIVE и Статистика →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
