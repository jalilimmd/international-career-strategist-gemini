import { CheckCircle2, Circle, ShieldAlert, ShieldCheck } from 'lucide-react';
import type { AppState, ExitPlanConfig } from '../types';
import { computeExitTimeline, estimateNetSalaryInfo, toPersianDigits } from '../utils/analytics';

interface RoadmapExitViewProps {
  state: AppState;
  onToggleExitItem: (id: string) => void;
  onUpdateExitConfig: (patch: Partial<ExitPlanConfig>) => void;
}

const PHASES = [
  { id: 1, range: 'هفته ۱ تا ۲', title: 'آماده‌سازی و شروع ارسال', detail: 'رزومه v12، GitHub، لینکدین، ثبت صف TLScontact و درخواست به ۷ شرکت لایه اول.' },
  { id: 2, range: 'هفته ۳ تا ۶', title: 'جریان پایدار و نمونه‌کار', detail: '۲ تا ۳ درخواست در هفته، مخزن CVE watchlist، آزمایشگاه AWS و داستان‌های STAR.' },
  { id: 3, range: 'هفته ۶ تا ۱۰', title: 'مصاحبه‌های فنی و مذاکره', detail: 'تماس اول، مصاحبه فنی، طرح پرسش IND / ۸۱a و مذاکره حقوق بالای آستانه.' },
  { id: 4, range: 'پس از پیشنهاد', title: 'قرارداد و ثبت ویزا', detail: 'امضای قرارداد رسمی، تشکیل پرونده MVV هلند (یا ۸۱a آلمان) و ترجمه مدارک خانواده.' },
  { id: 5, range: '۲ تا ۳ ماه مهلت', title: 'ترک ایمن کار و تحویل', detail: 'اعلام استعفا فقط بعد از قرارداد و تایید مسیر ویزا؛ مستندسازی Splunk/PAM و دریافت نامه سابقه کار.' },
  { id: 6, range: 'مقصد نهایی', title: 'استقرار خانواده در اروپا', detail: 'پرواز ۳ نفره، ثبت‌نام شهرداری (BSN/Anmeldung)، حساب بانکی و شروع نقش جدید.' },
];

export function RoadmapExitView({ state, onToggleExitItem, onUpdateExitConfig }: RoadmapExitViewProps) {
  const { exitConfig, exitChecklist } = state;
  const timeline = computeExitTimeline(exitConfig, exitChecklist);
  const nlEst = estimateNetSalaryInfo(exitConfig.salaryTargetEur, 'NL');
  const deEst = estimateNetSalaryInfo(exitConfig.salaryTargetEur, 'DE');

  const readinessItems = exitChecklist.filter((i) => i.group === 'readiness');
  const familyDocs = exitChecklist.filter((i) => i.group === 'family_docs');
  const handoverItems = exitChecklist.filter((i) => i.group === 'handover');

  return (
    <div className="space-y-6">
      {/* Phase Roadmap Bar */}
      <section className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              نقشه راه ۶ مرحله‌ای از امروز تا استقرار در اروپا
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              هیچ استعفایی پیش از عبور از «دروازه ایمن ترک کار» (قرارداد رسمی + تایید مسیر ویزا + ذخیره مالی) توصیه نمی‌شود.
            </p>
          </div>
          <div className={`inline-flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-lg border whitespace-nowrap ${
            timeline.safeToResign
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-950/50 dark:border-emerald-800 dark:text-emerald-300'
              : 'bg-amber-50 border-amber-200 text-amber-800 dark:bg-amber-950/40 dark:border-amber-800 dark:text-amber-300'
          }`}>
            {timeline.safeToResign ? <ShieldCheck className="w-4 h-4" /> : <ShieldAlert className="w-4 h-4" />}
            <span>
              {timeline.safeToResign
                ? 'شرایط بحرانی استعفا تکمیل است'
                : `${toPersianDigits(timeline.criticalDone)} از ${toPersianDigits(timeline.criticalTotal)} شرط بحرانی تکمیل`}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {PHASES.map((phase, idx) => (
            <div
              key={phase.id}
              className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50"
            >
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-2">
                <span className="font-semibold text-teal-700 dark:text-teal-400">مرحله {toPersianDigits(idx + 1)}</span>
                <span>{phase.range}</span>
              </div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{phase.title}</h3>
              <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{phase.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Notice Period & Exit Calculator */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
          <div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">
              شبیه‌ساز زمان‌بندی ترک کار و انتقال
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              با تغییر تاریخ هدف پیشنهاد کاری، کشور اولویت اول و مهلت ترک کار، تقویم استعفا و جابه‌جایی فوراً محاسبه می‌شود.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block text-xs space-y-1.5">
              <span className="font-medium text-slate-700 dark:text-slate-300">تاریخ هدف دریافت پیشنهاد (Offer)</span>
              <input
                type="date"
                dir="ltr"
                value={exitConfig.targetOfferDate}
                onChange={(e) => onUpdateExitConfig({ targetOfferDate: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-mono text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </label>

            <label className="block text-xs space-y-1.5">
              <span className="font-medium text-slate-700 dark:text-slate-300">کشور مقصد اصلی</span>
              <select
                value={exitConfig.primaryCountry}
                onChange={(e) => onUpdateExitConfig({ primaryCountry: e.target.value as 'NL' | 'DE' })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
              >
                <option value="NL">هلند (MVV فعال، ~۴ هفته)</option>
                <option value="DE">آلمان (صف TLScontact / ۸۱a)</option>
              </select>
            </label>

            <label className="block text-xs space-y-1.5">
              <span className="font-medium text-slate-700 dark:text-slate-300">مهلت ترک کار (Notice Period — ماه)</span>
              <input
                type="number"
                min={1}
                max={6}
                value={exitConfig.noticePeriodMonths}
                onChange={(e) => onUpdateExitConfig({ noticePeriodMonths: Number(e.target.value) || 2 })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-mono tabular-nums text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </label>

            <label className="block text-xs space-y-1.5">
              <span className="font-medium text-slate-700 dark:text-slate-300">ذخیره مالی (ماه)</span>
              <input
                type="number"
                min={1}
                max={24}
                value={exitConfig.savingsMonths}
                onChange={(e) => onUpdateExitConfig({ savingsMonths: Number(e.target.value) || 1 })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-mono tabular-nums text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </label>

            <label className="block text-xs space-y-1.5">
              <span className="font-medium text-slate-700 dark:text-slate-300">هزینه ماهانه خانواده ۳ نفره (یورو)</span>
              <input
                type="number"
                min={1000}
                step={100}
                value={exitConfig.monthlyExpenseEur}
                onChange={(e) => onUpdateExitConfig({ monthlyExpenseEur: Number(e.target.value) || 3000 })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-mono tabular-nums text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </label>

            <label className="block text-xs space-y-1.5">
              <span className="font-medium text-slate-700 dark:text-slate-300">هدف حقوق ناخالص سالانه (یورو)</span>
              <input
                type="number"
                min={40000}
                step={1000}
                value={exitConfig.salaryTargetEur}
                onChange={(e) => onUpdateExitConfig({ salaryTargetEur: Number(e.target.value) || 75000 })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-mono tabular-nums text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </label>
          </div>

          {/* Computed Visual Timeline */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: 'اعلام استعفا (۷ روز بعد)', date: timeline.resignationDate },
              { label: 'برآورد تایید ویزا', date: timeline.targetVisaApproval },
              { label: 'آخرین روز کاری', date: timeline.lastWorkingDay },
              { label: 'پرواز و استقرار هدف', date: timeline.targetRelocationDate },
            ].map((node) => (
              <div key={node.label} className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">{node.label}</div>
                <div className="mt-1 font-mono text-sm font-semibold tabular-nums text-slate-900 dark:text-white" dir="ltr">
                  {node.date}
                </div>
              </div>
            ))}
          </div>

          <div className="text-xs text-slate-600 dark:text-slate-300 flex flex-wrap items-center justify-between gap-2 pt-2">
            <span className="tabular-nums">
              نقدینگی هدف برای {toPersianDigits(exitConfig.savingsMonths)} ماه:
              <strong className="mx-1 font-mono text-slate-900 dark:text-white" dir="ltr">
                €{timeline.totalRunwayEur.toLocaleString('en-US')}
              </strong>
            </span>
            <span className={timeline.meetsVisaThreshold ? 'text-emerald-700 dark:text-emerald-400 font-medium' : 'text-red-700 dark:text-red-400 font-medium'}>
              {timeline.meetsVisaThreshold
                ? 'حقوق هدف بالای آستانه ویزای کشور اصلی است'
                : 'هشدار: حقوق هدف زیر آستانه ویزا است'}
            </span>
          </div>
        </div>

        {/* Financial & Visa Threshold Comparison */}
        <div className="lg:col-span-5 bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
          <h3 className="text-base font-semibold text-slate-900 dark:text-white">
            برآورد حقوق خالص و آستانه ویزا
          </h3>

          <div className="space-y-4">
            <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-slate-900 dark:text-white">هلند (HSM بالای ۳۰ سال)</span>
                <span className={`text-xs font-medium ${nlEst.meetsThreshold ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-400'}`}>
                  {nlEst.meetsThreshold ? 'بالای آستانه' : 'زیر آستانه'}
                </span>
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                آستانه ۲۰۲۶ بدون عیدی: <bdi dir="ltr" className="font-mono">€71,304/yr (€5,942/mo)</bdi>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
                <div>
                  <div className="text-slate-500 dark:text-slate-400">با طرح ۲۷٪ (تقریبی)</div>
                  <div className="font-mono font-bold text-base tabular-nums text-teal-700 dark:text-teal-400" dir="ltr">
                    €{nlEst.netMonthlyPrimary.toLocaleString('en-US')}/mo
                  </div>
                </div>
                <div>
                  <div className="text-slate-500 dark:text-slate-400">بدون معافیت (تقریبی)</div>
                  <div className="font-mono font-semibold text-base tabular-nums text-slate-700 dark:text-slate-200" dir="ltr">
                    €{nlEst.netMonthlyAlt.toLocaleString('en-US')}/mo
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-slate-900 dark:text-white">آلمان (Blaue Karte EU)</span>
                <span className={`text-xs font-medium ${deEst.meetsThreshold ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-400'}`}>
                  {deEst.meetsThreshold ? 'بالای آستانه' : 'زیر آستانه'}
                </span>
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                آستانه ۲۰۲۶ عادی: <bdi dir="ltr" className="font-mono">€50,700/yr</bdi> · IT: <bdi dir="ltr" className="font-mono">€45,934/yr</bdi>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
                <div>
                  <div className="text-slate-500 dark:text-slate-400">کلاس ۳ متاهل (تقریبی)</div>
                  <div className="font-mono font-bold text-base tabular-nums text-teal-700 dark:text-teal-400" dir="ltr">
                    €{deEst.netMonthlyPrimary.toLocaleString('en-US')}/mo
                  </div>
                </div>
                <div>
                  <div className="text-slate-500 dark:text-slate-400">کلاس ۱ مجرد (تقریبی)</div>
                  <div className="font-mono font-semibold text-base tabular-nums text-slate-700 dark:text-slate-200" dir="ltr">
                    €{deEst.netMonthlyAlt.toLocaleString('en-US')}/mo
                  </div>
                </div>
              </div>
            </div>

            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              کف ثبت‌شده در واقعیت‌های شما: <bdi dir="ltr" className="font-mono">€65,000</bdi> در سال. توجه کنید در هلند، آستانه مجوز خودش کف واقعی است. برای محاسبه دقیق از{' '}
              <a href="https://thetax.nl/" target="_blank" rel="noreferrer" className="text-teal-700 dark:text-teal-400 underline">
                thetax.nl
              </a>{' '}
              استفاده کنید.
            </p>
          </div>
        </div>
      </section>

      {/* Passport & Anabin Tracking */}
      <section className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
        <h3 className="text-base font-semibold text-slate-900 dark:text-white">
          پرونده اسناد حیاتی خانواده (گذرنامه، anabin و صف ویزا)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <label className="block text-xs space-y-1.5">
            <span className="text-slate-600 dark:text-slate-400">انقضای گذرنامه محمد</span>
            <input
              type="date"
              dir="ltr"
              value={exitConfig.passportSelfExpiry}
              onChange={(e) => onUpdateExitConfig({ passportSelfExpiry: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-sm"
            />
          </label>
          <label className="block text-xs space-y-1.5">
            <span className="text-slate-600 dark:text-slate-400">انقضای گذرنامه همسر</span>
            <input
              type="date"
              dir="ltr"
              value={exitConfig.passportSpouseExpiry}
              onChange={(e) => onUpdateExitConfig({ passportSpouseExpiry: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-sm"
            />
          </label>
          <label className="block text-xs space-y-1.5">
            <span className="text-slate-600 dark:text-slate-400">انقضای گذرنامه فرزند ۳ ساله</span>
            <input
              type="date"
              dir="ltr"
              value={exitConfig.passportChildExpiry}
              onChange={(e) => onUpdateExitConfig({ passportChildExpiry: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-sm"
            />
          </label>
          <label className="block text-xs space-y-1.5">
            <span className="text-slate-600 dark:text-slate-400">وضعیت anabin: دانشگاه امام رضا</span>
            <input
              type="text"
              value={exitConfig.anabinImamReza}
              onChange={(e) => onUpdateExitConfig({ anabinImamReza: e.target.value })}
              placeholder="مثلاً H+ یا نیاز به ZAB"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
            />
          </label>
          <label className="block text-xs space-y-1.5">
            <span className="text-slate-600 dark:text-slate-400">وضعیت anabin: دانشگاه آزاد مشهد</span>
            <input
              type="text"
              value={exitConfig.anabinAzadMashhad}
              onChange={(e) => onUpdateExitConfig({ anabinAzadMashhad: e.target.value })}
              placeholder="مثلاً H+/- (شروع ZAB)"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
            />
          </label>
          <label className="block text-xs space-y-1.5">
            <span className="text-slate-600 dark:text-slate-400">کد پیگیری TLScontact تهران</span>
            <input
              type="text"
              dir="ltr"
              value={exitConfig.tlsRegistrationRef}
              onChange={(e) => onUpdateExitConfig({ tlsRegistrationRef: e.target.value })}
              placeholder="Ref #..."
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-sm"
            />
          </label>
        </div>
      </section>

      {/* Three Interactive Checklists */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {[
          { title: 'دروازه ایمن ترک کار', done: timeline.readinessDone, total: timeline.readinessTotal, items: readinessItems },
          { title: 'اسناد خانواده و مهاجرت', done: timeline.docsDone, total: timeline.docsTotal, items: familyDocs },
          { title: 'استعفا و تحویل کار فعلی', done: timeline.handoverDone, total: timeline.handoverTotal, items: handoverItems },
        ].map((col) => (
          <div key={col.title} className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden flex flex-col">
            <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{col.title}</h3>
              <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                {toPersianDigits(col.done)}/{toPersianDigits(col.total)}
              </span>
            </div>
            <ul className="divide-y divide-slate-100 dark:divide-slate-800/80 flex-1">
              {col.items.map((item) => (
                <li key={item.id} className="p-4">
                  <button
                    type="button"
                    onClick={() => onToggleExitItem(item.id)}
                    className="w-full flex items-start gap-3 text-right focus-visible:outline-none group"
                  >
                    {item.done ? (
                      <CheckCircle2 className="w-5 h-5 mt-0.5 text-teal-600 shrink-0" />
                    ) : (
                      <Circle className="w-5 h-5 mt-0.5 text-slate-300 dark:text-slate-600 group-hover:text-teal-600 shrink-0" />
                    )}
                    <div className="min-w-0">
                      <div className={`text-sm font-medium leading-snug ${item.done ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-900 dark:text-slate-100'}`}>
                        {item.title}
                        {item.critical && !item.done && (
                          <span className="mr-2 text-[11px] font-medium text-red-700 dark:text-red-400">
                            (حیاتی)
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                        {item.detail}
                      </p>
                      <div className="mt-1 text-[11px] text-slate-400 dark:text-slate-500">
                        مسئول: {item.owner}
                      </div>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </div>
  );
}
