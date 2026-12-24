import { ArrowLeft, CheckCircle2, Circle, ExternalLink } from 'lucide-react';
import { WORKSTREAM_META } from '../data/seedBacklog';
import type { AppState, ViewId, WorkstreamCode } from '../types';
import {
  computeApplicationFunnel,
  computeBacklogStats,
  computeExitTimeline,
  toPersianDigits,
} from '../utils/analytics';

interface OverviewViewProps {
  state: AppState;
  onNavigate: (view: ViewId) => void;
  onToggleTaskDone: (taskId: string) => void;
}

export function OverviewView({ state, onNavigate, onToggleTaskDone }: OverviewViewProps) {
  const stats = computeBacklogStats(state.tasks);
  const funnel = computeApplicationFunnel(state.applications);
  const exit = computeExitTimeline(state.exitConfig, state.exitChecklist);

  const urgentSprintTasks = state.tasks
    .filter((t) => t.sprintWeek === 1 && t.status !== 'done')
    .slice(0, 6);

  const topOpportunities = state.opportunities
    .filter((o) => o.priority === 1 && o.status.includes('TO APPLY'))
    .slice(0, 5);

  const wsOrder: WorkstreamCode[] = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'PM'];
  const weeklyHoursDone = state.scheduleBlocks
    .filter((b) => b.doneThisWeek)
    .reduce((acc, b) => acc + (state.compressedWeekMode ? b.compressedMinutes : b.minutes), 0);
  const weeklyHoursTotal = state.scheduleBlocks
    .reduce((acc, b) => acc + (state.compressedWeekMode ? b.compressedMinutes : b.minutes), 0);

  return (
    <div className="space-y-6">
      {/* Executive Welcome / Hero Block */}
      <section className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
              شروع پروژه: ۲ دی ۱۴۰۵ (۲۳ دسامبر ۲۰۲۶) · هدف: Senior Security Engineer
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight [text-wrap:balance]">
              مرکز فرماندهی مهاجرت کاری و ترک ایمن شغل
            </h1>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              تمرکز اول روی هلند (کانال ویزای MVV فعال در تهران) و آلمان با شرکت‌های دارای نهاد هلندی یا رویه ۸۱a است.
              تمام تغییرات شما به‌صورت خودکار و طولانی‌مدت در مرورگر ذخیره می‌شود و از بخش «ذخیره و انتشار» می‌توانید فایل پشتیبان و خروجی CSV/Markdown بگیرید.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('roadmap')}
              className="px-4 py-2.5 rounded-lg text-sm font-medium bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white transition-colors whitespace-nowrap"
            >
              مدیریت ترک کار و انتقال
            </button>
            <button
              type="button"
              onClick={() => onNavigate('storage')}
              className="px-4 py-2.5 rounded-lg text-sm font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
            >
              راهنمای آپلود رایگان
            </button>
          </div>
        </div>
      </section>

      {/* Primary KPI Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <div className="text-xs text-slate-500 dark:text-slate-400">پیشرفت کل بک‌لاگ</div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-bold tabular-nums text-slate-900 dark:text-white">
              {toPersianDigits(stats.pct)}٪
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {toPersianDigits(stats.done)} / {toPersianDigits(stats.total)}
            </span>
          </div>
          <div className="mt-3 text-xs text-slate-600 dark:text-slate-300 tabular-nums">
            فوری (P0): {toPersianDigits(stats.p0Done)} از {toPersianDigits(stats.p0Total)} تکمیل شده
          </div>
        </div>

        <div className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <div className="text-xs text-slate-500 dark:text-slate-400">درخواست‌های ارسال‌شده</div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-bold tabular-nums text-slate-900 dark:text-white">
              {toPersianDigits(funnel.total)}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              هدف هفته ۴: ۱۲
            </span>
          </div>
          <div className="mt-3 text-xs text-slate-600 dark:text-slate-300 tabular-nums">
            نرخ پاسخ: {toPersianDigits(funnel.responseRate)}٪ · در انتظار پیگیری: {toPersianDigits(funnel.dueFollowUps.length)}
          </div>
        </div>

        <div className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <div className="text-xs text-slate-500 dark:text-slate-400">آگهی‌های آماده اقدام (لایه ۱)</div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-bold tabular-nums text-slate-900 dark:text-white">
              {toPersianDigits(state.opportunities.filter((o) => o.priority === 1).length)}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              از {toPersianDigits(state.opportunities.length)} فرصت تاییدشده
            </span>
          </div>
          <div className="mt-3 text-xs text-slate-600 dark:text-slate-300 tabular-nums">
            اسپانسرهای هدف: {toPersianDigits(state.targets.filter((t) => t.indSponsor.startsWith('Y')).length)} شرکت IND
          </div>
        </div>

        <div className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <div className="text-xs text-slate-500 dark:text-slate-400">آمادگی ترک ایمن شغل</div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-bold tabular-nums text-slate-900 dark:text-white">
              {toPersianDigits(exit.readinessPct)}٪
            </span>
            <span className={`text-xs font-medium ${exit.safeToResign ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-400'}`}>
              {exit.safeToResign ? 'شرایط استعفا کامل' : 'در حال آماده‌سازی'}
            </span>
          </div>
          <div className="mt-3 text-xs text-slate-600 dark:text-slate-300 tabular-nums" dir="ltr">
            <span className="inline-block text-right w-full" dir="rtl">
              تاریخ هدف انتقال: <bdi dir="ltr" className="font-mono">{exit.targetRelocationDate}</bdi>
            </span>
          </div>
        </div>
      </section>

      {/* Main Split Grid: Sprint 1 Next Actions & Tier 1 Opportunities */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Urgent Week 1 Actions */}
        <div className="lg:col-span-7 bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                اولویت‌های اسپرینت هفته اول
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                {toPersianDigits(stats.sprint1Done)} از {toPersianDigits(stats.sprint1Total)} کار هفته اول انجام شده
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('backlog')}
              className="inline-flex items-center gap-1 text-xs font-medium text-teal-700 dark:text-teal-400 hover:underline whitespace-nowrap"
            >
              همه کارها
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
          </div>

          {urgentSprintTasks.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">
              تمام کارهای هفته اول تکمیل شده است. به اسپرینت هفته دوم در بک‌لاگ بروید.
            </div>
          ) : (
            <ul className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {urgentSprintTasks.map((task) => (
                <li
                  key={task.id}
                  className="px-5 py-3.5 flex items-start justify-between gap-4 hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => onToggleTaskDone(task.id)}
                    className="flex items-start gap-3 text-right min-w-0 flex-1 group focus-visible:outline-none"
                    aria-label={`تغییر وضعیت ${task.title}`}
                  >
                    {task.status === 'done' ? (
                      <CheckCircle2 className="w-5 h-5 mt-0.5 text-teal-600 shrink-0" />
                    ) : (
                      <Circle className="w-5 h-5 mt-0.5 text-slate-300 dark:text-slate-600 group-hover:text-teal-600 shrink-0 transition-colors" />
                    )}
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                        {task.title}
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span>{task.code}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{toPersianDigits(task.durationMinutes)} دقیقه</span>
                        {task.status === 'in_progress' && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-amber-700 dark:text-amber-400 font-medium">در جریان</span>
                          </>
                        )}
                      </div>
                    </div>
                  </button>
                  <span className="text-xs font-mono text-slate-400 dark:text-slate-500 shrink-0">
                    {task.priority}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Tier 1 Jobs Shortcut */}
        <div className="lg:col-span-5 bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                فرصت‌های فوری هفته اول
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                بالاترین تطابق مهارتی و امکان ویزا
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('opportunities')}
              className="inline-flex items-center gap-1 text-xs font-medium text-teal-700 dark:text-teal-400 hover:underline whitespace-nowrap"
            >
              لیست کامل
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
          </div>
          <ul className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {topOpportunities.map((job) => (
              <li key={job.id} className="px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-sm font-medium text-slate-900 dark:text-white">
                    <bdi dir="ltr" className="truncate">{job.company}</bdi>
                    <span className="text-slate-300 dark:text-slate-700">·</span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 shrink-0">
                      {job.country === 'NL' ? 'هلند' : 'آلمان'}
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5" dir="ltr">
                    {job.title}
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-xs tabular-nums font-semibold text-teal-700 dark:text-teal-400">
                    {toPersianDigits(job.score)}/۱۰
                  </span>
                  <a
                    href={job.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`باز کردن آگهی ${job.company}`}
                    className="p-1.5 rounded-md text-slate-400 hover:text-teal-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Workstream Progress Grid + Weekly Snapshot */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-8 bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <div className="flex items-center justify-between gap-4 mb-4">
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">
              پیشرفت به تفکیک محورهای پروژه (A تا PM)
            </h3>
            <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              مجموع {toPersianDigits(stats.total)} اقدام
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
            {wsOrder.map((code) => {
              const meta = WORKSTREAM_META[code];
              const ws = stats.byWorkstream[code];
              return (
                <div key={code}>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-200">
                      <bdi dir="ltr" className="font-mono text-slate-400">{code}</bdi>
                      <span>{meta.short}</span>
                    </span>
                    <span className="tabular-nums text-slate-500 dark:text-slate-400">
                      {toPersianDigits(ws.done)}/{toPersianDigits(ws.total)} ({toPersianDigits(ws.pct)}٪)
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-teal-600 dark:bg-teal-500 rounded-full transition-transform duration-300 origin-right"
                      style={{ transform: `scaleX(${ws.pct / 100})` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Active Blockers & Rhythm */}
        <div className="lg:col-span-4 bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between gap-5">
          <div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-3">
              موانع فعلی و وضعیت کلیدی
            </h3>
            <div className="space-y-3 text-sm">
              <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="font-medium text-amber-800 dark:text-amber-300 text-xs mb-1">
                  تنها مانع رزومه v12
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  تکمیل جدول دفاع از ۷ ادعای درصدی در تب «رزومه و الگوها» (هر مورد بی‌شاهد حذف می‌شود).
                </p>
              </div>
              <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="font-medium text-slate-900 dark:text-slate-100 text-xs mb-1">
                  ریتم هفتگی فعلی
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                  انجام‌شده این هفته: {toPersianDigits(weeklyHoursDone)} از {toPersianDigits(weeklyHoursTotal)} دقیقه
                  ({state.compressedWeekMode ? 'حالت فشرده ۳ ساعته' : 'حالت عادی ۴ ساعت و ۲۰ دقیقه'})
                </p>
              </div>
              <div>
                <div className="font-medium text-slate-900 dark:text-slate-100 text-xs mb-1">
                  تصمیم ثبت‌شده درباره هوش مصنوعی
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  نقشه راه ۲۴ هفته‌ای امنیت AI تا پایان هفته ۸ متوقف است تا درخواست‌ها جلو بیفتند.
                </p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('assets')}
            className="w-full py-2.5 px-4 rounded-lg text-xs font-medium bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-slate-100 transition-colors"
          >
            باز کردن رزومه v12 و دفاع از اعداد
          </button>
        </div>
      </section>
    </div>
  );
}
