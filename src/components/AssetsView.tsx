import { useState } from 'react';
import { Check, CheckCircle2, Circle, Copy, Download, Printer } from 'lucide-react';
import {
  COVER_NOTES,
  OPTIONAL_BULLETS,
  OUTREACH_TEMPLATES,
  PORTFOLIO_OPTIONS,
} from '../data/seedContent';
import type { AppState, MetricDefenseRow } from '../types';
import { markdownResumeToPlainText, toPersianDigits, triggerDownload } from '../utils/analytics';

interface AssetsViewProps {
  state: AppState;
  onUpdateResume: (md: string) => void;
  onToggleOptionalBullet: (id: string) => void;
  onUpdateMetric: (id: string, patch: Partial<MetricDefenseRow>) => void;
  onToggleAuditItem: (id: string) => void;
  onNotify: (msg: string) => void;
}

export function AssetsView({
  state,
  onUpdateResume,
  onToggleOptionalBullet,
  onUpdateMetric,
  onToggleAuditItem,
  onNotify,
}: AssetsViewProps) {
  const [tab, setTab] = useState<'resume' | 'metrics' | 'copy' | 'audits'>('resume');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Copy Studio dynamic variable replacements
  const [varName, setVarName] = useState('Hiring Manager');
  const [varCompany, setVarCompany] = useState('Manychat');
  const [varRole, setVarRole] = useState('Senior Security Engineer');
  const [varCity, setVarCity] = useState('Amsterdam');
  const [varDate, setVarDate] = useState('2026-12-23');

  const copyText = async (id: string, text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      onNotify(`${label} در کلیپ‌بورد کپی شد`);
      setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1800);
    } catch {
      onNotify('کپی خودکار مجاز نبود؛ متن را دستی انتخاب کنید.');
    }
  };

  const applyVars = (tpl: string) =>
    tpl
      .replaceAll('[Name]', varName || '[Name]')
      .replaceAll('[Company]', varCompany || '[Company]')
      .replaceAll('[Role]', varRole || '[Role]')
      .replaceAll('[City]', varCity || '[City]')
      .replaceAll('[Date]', varDate || '[Date]');

  const activeOptionalTexts = OPTIONAL_BULLETS.filter((b) =>
    state.selectedOptionalBullets.includes(b.id),
  ).map((b) => `- ${b.text}`);

  const fullResumeMd =
    activeOptionalTexts.length > 0
      ? `${state.resumeMarkdown.trim()}\n\n## Additional Verified Highlights\n\n${activeOptionalTexts.join('\n')}\n`
      : state.resumeMarkdown;

  const plainResume = markdownResumeToPlainText(fullResumeMd);
  const githubItems = state.auditItems.filter((i) => i.area === 'github');
  const linkedinItems = state.auditItems.filter((i) => i.area === 'linkedin');

  return (
    <div className="space-y-5">
      {/* Sub-navigation Tabs */}
      <section className="no-print bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-wrap items-center gap-2">
        {[
          { id: 'resume', label: 'رزومه v12 و خروجی PDF' },
          { id: 'metrics', label: 'دفاع از اعداد خام (مانع اصلی)' },
          { id: 'copy', label: 'یادداشت همراه و پیام‌ها' },
          { id: 'audits', label: 'بازبینی GitHub، لینکدین و نمونه‌کار' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id as typeof tab)}
            className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
              tab === t.id
                ? 'bg-teal-700 text-white dark:bg-teal-600'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            {t.label}
          </button>
        ))}
      </section>

      {/* Tab 1: Resume v12 Studio */}
      {tab === 'resume' && (
        <div className="space-y-5">
          <div className="no-print bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                پیش‌نویس نهایی رزومه v12 (تک‌ستونه و سازگار با ATS)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                بدون جدول، بدون شکلک، با اعداد مقیاس واقعی و افعال یکدست انگلیسی.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => copyText('res-md', fullResumeMd, 'متن Markdown رزومه')}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
              >
                {copiedId === 'res-md' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                کپی Markdown
              </button>
              <button
                type="button"
                onClick={() => copyText('res-txt', plainResume, 'نسخه متن ساده ATS')}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
              >
                {copiedId === 'res-txt' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                کپی متن ساده (ATS)
              </button>
              <button
                type="button"
                onClick={() => triggerDownload('Mohammad_Jalili_Resume_v12.md', fullResumeMd, 'text/markdown;charset=utf-8')}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                دانلود .md
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-teal-700 hover:bg-teal-800 text-white whitespace-nowrap"
              >
                <Printer className="w-3.5 h-3.5" />
                چاپ / خروجی PDF
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="no-print lg:col-span-4 bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                بولت‌های اختیاری از کارهای تاییدشده شما
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                فقط مواردی را انتخاب کنید که افشای آن‌ها آزاد است (حداکثر ۲ مورد اضافه شود).
              </p>
              <div className="space-y-2.5 pt-2">
                {OPTIONAL_BULLETS.map((b) => {
                  const checked = state.selectedOptionalBullets.includes(b.id);
                  return (
                    <label key={b.id} className="flex items-start gap-2.5 text-xs cursor-pointer">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => onToggleOptionalBullet(b.id)}
                        className="mt-0.5 rounded border-slate-300 text-teal-600 focus:ring-teal-600"
                      />
                      <span className="space-y-0.5">
                        <span className="block font-medium text-slate-900 dark:text-slate-100">{b.label}</span>
                        <span className="block text-slate-500 dark:text-slate-400 font-mono text-[11px]" dir="ltr">
                          {b.text}
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-8 print-only-resume bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-2">
              <div className="no-print flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>ویرایشگر مستقیم Markdown (خودکار ذخیره می‌شود)</span>
                <span className="font-mono tabular-nums" dir="ltr">{fullResumeMd.length} chars</span>
              </div>
              <textarea
                dir="ltr"
                value={state.resumeMarkdown}
                onChange={(e) => onUpdateResume(e.target.value)}
                rows={28}
                className="w-full p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 font-mono text-xs leading-relaxed text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Metrics Defense Playbook */}
      {tab === 'metrics' && (
        <section className="space-y-4">
          <div className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
              جدول دفاع از اعداد درصدی رزومه v11
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
              قاعده چهار پرسش: هر عددی که نتوانید توضیح دهید «چه شمردیم، قبل و بعد چه بود، مداخله چه بود، منبع کجاست» نباید در رزومه بیاید. وضعیت هر ردیف را مشخص و ذخیره کنید.
            </p>
          </div>

          <div className="space-y-4">
            {state.metricsDefense.map((row) => (
              <article
                key={row.id}
                className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{row.claim}</h3>
                    <p className="text-xs text-amber-800 dark:text-amber-300 mt-1">{row.issue}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      جایگزین امن در نبود شاهد: {row.fallback}
                    </p>
                  </div>
                  <select
                    aria-label={`وضعیت ${row.claim}`}
                    value={row.status}
                    onChange={(e) => onUpdateMetric(row.id, { status: e.target.value as MetricDefenseRow['status'] })}
                    className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs shrink-0"
                  >
                    <option value="pending">در انتظار بررسی</option>
                    <option value="verified">شاهد تایید شده</option>
                    <option value="dropped">حذف از رزومه</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
                  <input
                    type="text"
                    value={row.whatCounted}
                    onChange={(e) => onUpdateMetric(row.id, { whatCounted: e.target.value })}
                    placeholder="چه چیزی شمرده شد؟"
                    className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
                  />
                  <input
                    type="text"
                    value={row.beforeVal}
                    onChange={(e) => onUpdateMetric(row.id, { beforeVal: e.target.value })}
                    placeholder="قبل (عدد و بازه)"
                    className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
                  />
                  <input
                    type="text"
                    value={row.afterVal}
                    onChange={(e) => onUpdateMetric(row.id, { afterVal: e.target.value })}
                    placeholder="بعد (عدد و بازه)"
                    className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
                  />
                  <input
                    type="text"
                    value={row.intervention}
                    onChange={(e) => onUpdateMetric(row.id, { intervention: e.target.value })}
                    placeholder="مداخله شما"
                    className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
                  />
                  <input
                    type="text"
                    value={row.source}
                    onChange={(e) => onUpdateMetric(row.id, { source: e.target.value })}
                    placeholder="منبع (SIEM / تیکت / KSC)"
                    className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
                  />
                </div>
                <input
                  type="text"
                  dir="ltr"
                  value={row.finalBulletEn}
                  onChange={(e) => onUpdateMetric(row.id, { finalBulletEn: e.target.value })}
                  placeholder="Final English resume bullet (e.g., Reduced ... from about N1 to N2 ...)"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-xs"
                />
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Tab 3: Cover Notes & Outreach Copy Studio */}
      {tab === 'copy' && (
        <div className="space-y-6">
          {/* Dynamic Variables Bar */}
          <section className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
              شخصی‌ساز زنده پیام‌های ارتباطی (Outreach Templates)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
              <input dir="ltr" value={varName} onChange={(e) => setVarName(e.target.value)} placeholder="Name" className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" />
              <input dir="ltr" value={varCompany} onChange={(e) => setVarCompany(e.target.value)} placeholder="Company" className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" />
              <input dir="ltr" value={varRole} onChange={(e) => setVarRole(e.target.value)} placeholder="Role" className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" />
              <input dir="ltr" value={varCity} onChange={(e) => setVarCity(e.target.value)} placeholder="City" className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" />
              <input dir="ltr" value={varDate} onChange={(e) => setVarDate(e.target.value)} placeholder="Date" className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono" />
            </div>
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {OUTREACH_TEMPLATES.map((tpl) => {
              const filled = applyVars(tpl.body);
              return (
                <article key={tpl.id} className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{tpl.title}</h3>
                    <button
                      type="button"
                      onClick={() => copyText(tpl.id, filled, tpl.title)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
                    >
                      {copiedId === tpl.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      کپی
                    </button>
                  </div>
                  <p dir="ltr" className="text-xs leading-relaxed text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-950 p-3.5 rounded-lg border border-slate-100 dark:border-slate-800 font-mono whitespace-pre-wrap">
                    {filled}
                  </p>
                </article>
              );
            })}
          </section>

          <section className="space-y-4">
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">
              سه یادداشت همراه اختصاصی آماده (Manychat، Polarsteps، Bonial)
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {COVER_NOTES.map((cn) => (
                <article key={cn.id} className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white" dir="ltr">{cn.company}</h4>
                      <span className="text-[11px] text-slate-500">{cn.country}</span>
                    </div>
                    <p className="text-xs text-teal-700 dark:text-teal-400" dir="ltr">{cn.role}</p>
                    <pre dir="ltr" className="text-[11px] leading-relaxed text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-950 p-3 rounded-lg border border-slate-100 dark:border-slate-800 font-mono whitespace-pre-wrap">
                      {cn.body}
                    </pre>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(cn.id, cn.body, `یادداشت ${cn.company}`)}
                    className="w-full py-2 px-3 rounded-lg text-xs font-medium bg-teal-700 hover:bg-teal-800 text-white"
                  >
                    {copiedId === cn.id ? 'کپی شد!' : 'کپی یادداشت'}
                  </button>
                </article>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* Tab 4: GitHub & LinkedIn Audit + Portfolio Options */}
      {tab === 'audits' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {[
              { title: 'بازبینی پروفایل GitHub (jalilimmd)', items: githubItems },
              { title: 'بازبینی پروفایل لینکدین', items: linkedinItems },
            ].map((section) => {
              const done = section.items.filter((i) => i.done).length;
              return (
                <div key={section.title} className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
                  <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{section.title}</h3>
                    <span className="text-xs tabular-nums text-slate-500">
                      {toPersianDigits(done)}/{toPersianDigits(section.items.length)}
                    </span>
                  </div>
                  <ul className="divide-y divide-slate-100 dark:divide-slate-800/80">
                    {section.items.map((item) => (
                      <li key={item.id} className="p-4">
                        <button
                          type="button"
                          onClick={() => onToggleAuditItem(item.id)}
                          className="w-full flex items-start gap-3 text-right focus-visible:outline-none"
                        >
                          {item.done ? (
                            <CheckCircle2 className="w-5 h-5 mt-0.5 text-teal-600 shrink-0" />
                          ) : (
                            <Circle className="w-5 h-5 mt-0.5 text-slate-300 dark:text-slate-600 shrink-0" />
                          )}
                          <div className="space-y-1">
                            <div className={`text-sm font-medium ${item.done ? 'line-through text-slate-400' : 'text-slate-900 dark:text-white'}`}>
                              {item.finding}
                            </div>
                            <div className="text-xs text-slate-500 dark:text-slate-400">اثر: {item.impact}</div>
                            <div className="text-xs text-teal-700 dark:text-teal-400">اصلاح: {item.fix}</div>
                          </div>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <section className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
            <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-4">
              سه گزینه پیشنهادی برای اولین نمونه‌کار عمومی
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {PORTFOLIO_OPTIONS.map((pf) => (
                <article key={pf.id} className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 space-y-2 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-slate-900 dark:text-white">{pf.recommended ? 'پیشنهاد اول' : 'گزینه جایگزین'}</span>
                    <span className="text-slate-500">{pf.effort}</span>
                  </div>
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-white leading-snug">{pf.title}</h4>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{pf.why}</p>
                  <p className="text-teal-700 dark:text-teal-400">مناسب برای: {pf.fits}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
