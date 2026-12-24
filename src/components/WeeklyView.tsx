import React, { useState } from 'react';
import { CheckCircle2, Circle, Plus } from 'lucide-react';
import type { AppState, WeeklyLogEntry } from '../types';
import { computeApplicationFunnel, toPersianDigits } from '../utils/analytics';

interface WeeklyViewProps {
  state: AppState;
  onToggleCompressed: () => void;
  onToggleBlock: (id: string) => void;
  onResetWeekBlocks: () => void;
  onAddWeeklyLog: (entry: WeeklyLogEntry) => void;
}

export function WeeklyView({
  state,
  onToggleCompressed,
  onToggleBlock,
  onResetWeekBlocks,
  onAddWeeklyLog,
}: WeeklyViewProps) {
  const funnel = computeApplicationFunnel(state.applications);
  const [weekEnd, setWeekEnd] = useState(new Date().toISOString().slice(0, 10));
  const [appliedThisWeek, setAppliedThisWeek] = useState('');
  const [responses, setResponses] = useState('');
  const [learned, setLearned] = useState('');
  const [nextWeek, setNextWeek] = useState('');
  const [hoursSpent, setHoursSpent] = useState(4);
  const [jobsReviewed, setJobsReviewed] = useState(15);
  const [directMessages, setDirectMessages] = useState(2);

  const totalMinutes = state.scheduleBlocks.reduce(
    (s, b) => s + (state.compressedWeekMode ? b.compressedMinutes : b.minutes),
    0,
  );
  const doneMinutes = state.scheduleBlocks
    .filter((b) => b.doneThisWeek)
    .reduce((s, b) => s + (state.compressedWeekMode ? b.compressedMinutes : b.minutes), 0);

  const handleSaveLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!appliedThisWeek.trim() && !learned.trim()) return;
    onAddWeeklyLog({
      id: `LOG-${Date.now()}`,
      weekEnd,
      appliedThisWeek: appliedThisWeek.trim() || '—',
      responses: responses.trim() || '—',
      learned: learned.trim() || '—',
      nextWeek: nextWeek.trim() || '—',
      hoursSpent: Number(hoursSpent) || 0,
      jobsReviewed: Number(jobsReviewed) || 0,
      directMessages: Number(directMessages) || 0,
    });
    setAppliedThisWeek('');
    setResponses('');
    setLearned('');
    setNextWeek('');
  };

  const kpiTargets = [
    { label: 'درخواست باکیفیت', current: funnel.total, w4: 12, w8: 25 },
    { label: 'نرخ پاسخ انسانی (٪)', current: funnel.responseRate, w4: 'اندازه‌گیری', w8: '≥ ۲۰٪' },
    { label: 'تماس اول (Screening)', current: funnel.screening, w4: 2, w8: 5 },
    { label: 'مصاحبه فنی', current: funnel.interview, w4: 1, w8: 3 },
  ];

  return (
    <div className="space-y-6">
      {/* Weekly Rhythm */}
      <section className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              ریتم هفتگی اجرایی ({toPersianDigits(totalMinutes)} دقیقه در هفته)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
              انجام‌شده این هفته: {toPersianDigits(doneMinutes)} از {toPersianDigits(totalMinutes)} دقیقه · در هفته‌های شلوغ درخواست را قطع نکنید، یادگیری را قطع کنید.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleCompressed}
              className="px-3 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              {state.compressedWeekMode ? 'تغییر به حالت عادی (۴س۲۰د)' : 'حالت فشرده (۳ ساعت)'}
            </button>
            <button
              type="button"
              onClick={onResetWeekBlocks}
              className="px-3 py-2 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              شروع هفته جدید
            </button>
          </div>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800/80 border-t border-slate-100 dark:border-slate-800">
          {state.scheduleBlocks.map((block) => {
            const mins = state.compressedWeekMode ? block.compressedMinutes : block.minutes;
            if (mins === 0) return null;
            return (
              <div key={block.id} className="py-3.5 flex items-start justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onToggleBlock(block.id)}
                  className="flex items-start gap-3 text-right flex-1 min-w-0 group focus-visible:outline-none"
                >
                  {block.doneThisWeek ? (
                    <CheckCircle2 className="w-5 h-5 mt-0.5 text-teal-600 shrink-0" />
                  ) : (
                    <Circle className="w-5 h-5 mt-0.5 text-slate-300 dark:text-slate-600 group-hover:text-teal-600 shrink-0" />
                  )}
                  <div className="min-w-0">
                    <div className={`text-sm font-medium ${block.doneThisWeek ? 'line-through text-slate-400' : 'text-slate-900 dark:text-white'}`}>
                      {block.day} · {block.title}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{block.task}</p>
                    <p className="text-[11px] text-teal-700 dark:text-teal-400 mt-0.5">خروجی: {block.output}</p>
                  </div>
                </button>
                <span className="text-xs tabular-nums text-slate-500 dark:text-slate-400 shrink-0">
                  {toPersianDigits(mins)} دقیقه
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* KPI Targets */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiTargets.map((kpi) => (
          <div key={kpi.label} className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
            <div className="text-xs text-slate-500 dark:text-slate-400">{kpi.label}</div>
            <div className="mt-2 text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
              {toPersianDigits(kpi.current)}
            </div>
            <div className="mt-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              هفته ۴: {toPersianDigits(kpi.w4)} · هفته ۸: {toPersianDigits(kpi.w8)}
            </div>
          </div>
        ))}
      </section>

      {/* Friday Weekly Log Creator */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form onSubmit={handleSaveLog} className="lg:col-span-6 bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
          <h3 className="text-base font-semibold text-slate-900 dark:text-white">
            ثبت یادداشت ۵ خطی جمعه (خروجی weekly/log.md)
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <label className="col-span-2 sm:col-span-1 space-y-1">
              <span className="text-slate-500">پایان هفته</span>
              <input
                type="date"
                dir="ltr"
                value={weekEnd}
                onChange={(e) => setWeekEnd(e.target.value)}
                className="w-full px-2 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono"
              />
            </label>
            <label className="space-y-1">
              <span className="text-slate-500">ساعت</span>
              <input
                type="number"
                step={0.5}
                value={hoursSpent}
                onChange={(e) => setHoursSpent(Number(e.target.value))}
                className="w-full px-2 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono"
              />
            </label>
            <label className="space-y-1">
              <span className="text-slate-500">آگهی مرور</span>
              <input
                type="number"
                value={jobsReviewed}
                onChange={(e) => setJobsReviewed(Number(e.target.value))}
                className="w-full px-2 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono"
              />
            </label>
            <label className="space-y-1">
              <span className="text-slate-500">پیام مستقیم</span>
              <input
                type="number"
                value={directMessages}
                onChange={(e) => setDirectMessages(Number(e.target.value))}
                className="w-full px-2 py-1.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono"
              />
            </label>
          </div>
          <input
            type="text"
            value={appliedThisWeek}
            onChange={(e) => setAppliedThisWeek(e.target.value)}
            placeholder="درخواست‌های این هفته (نام شرکت‌ها)"
            className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
          />
          <input
            type="text"
            value={responses}
            onChange={(e) => setResponses(e.target.value)}
            placeholder="پاسخ‌های دریافتی و مرحله"
            className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
          />
          <input
            type="text"
            value={learned}
            onChange={(e) => setLearned(e.target.value)}
            placeholder="یک چیزی که این هفته یاد گرفتم"
            className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
          />
          <input
            type="text"
            value={nextWeek}
            onChange={(e) => setNextWeek(e.target.value)}
            placeholder="تمرکز هفته آینده"
            className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium bg-teal-700 hover:bg-teal-800 text-white"
          >
            <Plus className="w-4 h-4" />
            ثبت گزارش هفته
          </button>
        </form>

        <div className="lg:col-span-6 bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-4">
            تاریخچه گزارش‌های هفتگی
          </h3>
          {state.weeklyLogs.length === 0 ? (
            <p className="text-xs text-slate-500 dark:text-slate-400 py-8 text-center">
              هنوز یادداشتی ثبت نشده است. اولین مرور هفتگی جمعه را اینجا ثبت کنید.
            </p>
          ) : (
            <div className="space-y-4">
              {state.weeklyLogs.map((log) => (
                <article key={log.id} className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 text-xs space-y-1.5">
                  <div className="flex items-center justify-between font-semibold text-slate-900 dark:text-white">
                    <span dir="ltr" className="font-mono">{log.weekEnd}</span>
                    <span className="tabular-nums text-slate-500">{toPersianDigits(log.hoursSpent)} ساعت · {toPersianDigits(log.jobsReviewed)} آگهی</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300"><strong>درخواست‌ها:</strong> {log.appliedThisWeek}</p>
                  <p className="text-slate-600 dark:text-slate-300"><strong>پاسخ‌ها:</strong> {log.responses}</p>
                  <p className="text-slate-600 dark:text-slate-300"><strong>درس هفته:</strong> {log.learned}</p>
                  <p className="text-teal-700 dark:text-teal-400"><strong>هفته بعد:</strong> {log.nextWeek}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
