import { useMemo, useState } from 'react';
import { ExternalLink, Plus, Search } from 'lucide-react';
import type { DiscoveredJob, Opportunity, TargetCompany } from '../types';
import { computeOpportunityScore, toPersianDigits } from '../utils/analytics';

interface OpportunitiesViewProps {
  opportunities: Opportunity[];
  targets: TargetCompany[];
  discoveredJobs: DiscoveredJob[];
  onQuickApply: (opp: Opportunity) => void;
  onPromoteDiscovered: (job: DiscoveredJob) => void;
}

export function OpportunitiesView({
  opportunities,
  targets,
  discoveredJobs,
  onQuickApply,
  onPromoteDiscovered,
}: OpportunitiesViewProps) {
  const [tab, setTab] = useState<'opps' | 'targets' | 'discovered' | 'scorer'>('opps');
  const [query, setQuery] = useState('');
  const [countryFilter, setCountryFilter] = useState<string>('ALL');
  const [sponsorOnly, setSponsorOnly] = useState(false);
  const [expandedOppId, setExpandedOppId] = useState<string | null>(null);

  // 5-Step Evaluator State
  const [skillFit, setSkillFit] = useState(3);
  const [levelFit, setLevelFit] = useState(2);
  const [visaPath, setVisaPath] = useState(2);
  const [freshness, setFreshness] = useState(2);
  const evalScore = computeOpportunityScore(skillFit, levelFit, visaPath, freshness);

  const filteredOpps = useMemo(() => {
    const q = query.trim().toLowerCase();
    return opportunities.filter((o) => {
      if (countryFilter !== 'ALL' && o.country !== countryFilter) return false;
      if (sponsorOnly && !o.indSponsor.startsWith('Y') && !o.sponsorshipEvidence.toLowerCase().includes('visa sponsorship')) return false;
      if (q) {
        const hay = `${o.id} ${o.company} ${o.title} ${o.track} ${o.city} ${o.youMatch}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [opportunities, query, countryFilter, sponsorOnly]);

  const filteredTargets = useMemo(() => {
    const q = query.trim().toLowerCase();
    return targets.filter((t) => {
      if (countryFilter !== 'ALL' && !t.country.includes(countryFilter)) return false;
      if (sponsorOnly && !t.indSponsor.startsWith('Y')) return false;
      if (q) {
        const hay = `${t.company} ${t.category} ${t.indSponsor} ${t.note}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [targets, query, countryFilter, sponsorOnly]);

  const filteredDiscovered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return discoveredJobs.filter((j) => {
      if (countryFilter !== 'ALL' && j.country !== countryFilter) return false;
      if (q) {
        const hay = `${j.company} ${j.title} ${j.location} ${j.board}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [discoveredJobs, query, countryFilter]);

  return (
    <div className="space-y-5">
      {/* Tabs & Search */}
      <section className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'opps', label: `فرصت‌های تاییدشده (${toPersianDigits(opportunities.length)})` },
            { id: 'targets', label: `شرکت‌های هدف (${toPersianDigits(targets.length)})` },
            { id: 'discovered', label: `خروجی کشف آگهی (${toPersianDigits(discoveredJobs.length)})` },
            { id: 'scorer', label: 'چک‌لیست امتیازدهی آگهی' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as typeof tab)}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                tab === t.id
                  ? 'bg-teal-700 text-white dark:bg-teal-600'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab !== 'scorer' && (
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="جست‌وجوی نام شرکت، عنوان شغل، شهر..."
                className="w-full pr-9 pl-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>

            <select
              aria-label="فیلتر کشور"
              value={countryFilter}
              onChange={(e) => setCountryFilter(e.target.value)}
              className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
            >
              <option value="ALL">همه کشورها</option>
              <option value="NL">هلند (NL)</option>
              <option value="DE">آلمان (DE)</option>
              <option value="EU">اروپا (Greenhouse)</option>
            </select>

            {tab !== 'discovered' && (
              <label className="inline-flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer whitespace-nowrap">
                <input
                  type="checkbox"
                  checked={sponsorOnly}
                  onChange={(e) => setSponsorOnly(e.target.checked)}
                  className="rounded border-slate-300 text-teal-600 focus:ring-teal-600"
                />
                فقط اسپانسر تاییدشده / IND
              </label>
            )}
          </div>
        )}
      </section>

      {/* Tab 1: Opportunities */}
      {tab === 'opps' && (
        <section className="space-y-3">
          {filteredOpps.length === 0 ? (
            <div className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center text-sm text-slate-500">
              آگهی با این فیلتر پیدا نشد.
            </div>
          ) : (
            filteredOpps.map((opp) => {
              const open = expandedOppId === opp.id;
              return (
                <article
                  key={opp.id}
                  className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-5"
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-mono font-semibold text-teal-700 dark:text-teal-400">{opp.id}</span>
                        <span>·</span>
                        <span>لایه {toPersianDigits(opp.priority)}</span>
                        <span>·</span>
                        <span>{opp.country === 'NL' ? `هلند (${opp.city})` : `آلمان (${opp.city})`}</span>
                        <span>·</span>
                        <span className="tabular-nums font-semibold text-slate-900 dark:text-white">
                          نمره {toPersianDigits(opp.score)}/۱۰
                        </span>
                        <span>·</span>
                        <span>{opp.status}</span>
                      </div>
                      <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                        <bdi dir="ltr">{opp.company} — {opp.title}</bdi>
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        <strong>شاهد ویزا:</strong> {opp.sponsorshipEvidence}
                        {opp.salaryInfo !== 'در آگهی نیامده' && ` · حقوق: ${opp.salaryInfo}`}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setExpandedOppId(open ? null : opp.id)}
                        className="px-3 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
                      >
                        {open ? 'بستن جزئیات' : 'تحلیل تطبیق'}
                      </button>
                      <button
                        type="button"
                        onClick={() => onQuickApply(opp)}
                        className="px-3 py-2 rounded-lg text-xs font-medium bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white whitespace-nowrap"
                      >
                        ثبت در درخواست‌ها
                      </button>
                      {opp.sourceUrl && (
                        <a
                          href={opp.sourceUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`باز کردن لینک ${opp.company}`}
                          className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-teal-700 hover:bg-slate-50 dark:hover:bg-slate-800"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>

                  {open && (
                    <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
                      <div>
                        <div className="font-semibold text-emerald-700 dark:text-emerald-400 mb-1">هم‌خوانی‌های شما</div>
                        <p className="text-slate-600 dark:text-slate-300">{opp.youMatch}</p>
                      </div>
                      <div>
                        <div className="font-semibold text-amber-700 dark:text-amber-400 mb-1">شکاف‌های مهارتی / ریسک‌ها</div>
                        <p className="text-slate-600 dark:text-slate-300">{opp.youMiss}</p>
                      </div>
                      {opp.angle && (
                        <div className="md:col-span-2">
                          <div className="font-semibold text-slate-900 dark:text-white mb-1">زاویه پیشنهادی درخواست</div>
                          <p className="text-slate-600 dark:text-slate-300">{opp.angle}</p>
                        </div>
                      )}
                    </div>
                  )}
                </article>
              );
            })
          )}
        </section>
      )}

      {/* Tab 2: 57 Targets */}
      {tab === 'targets' && (
        <section className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-right border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <th className="py-3 px-4 whitespace-nowrap">شرکت</th>
                  <th className="py-3 px-4 whitespace-nowrap">کشور</th>
                  <th className="py-3 px-4 whitespace-nowrap">حوزه</th>
                  <th className="py-3 px-4 whitespace-nowrap">وضعیت اسپانسر IND</th>
                  <th className="py-3 px-4 whitespace-nowrap">اولویت</th>
                  <th className="py-3 px-4 min-w-[240px]">یادداشت</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 text-xs">
                {filteredTargets.map((t) => (
                  <tr key={t.company} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30">
                    <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white whitespace-nowrap">
                      <bdi dir="ltr">{t.company}</bdi>
                    </td>
                    <td className="py-3 px-4 font-mono whitespace-nowrap">{t.country}</td>
                    <td className="py-3 px-4 text-slate-600 dark:text-slate-300 whitespace-nowrap">{t.category}</td>
                    <td className={`py-3 px-4 whitespace-nowrap font-medium ${t.indSponsor.startsWith('Y') ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400'}`}>
                      <bdi dir="ltr">{t.indSponsor}</bdi>
                    </td>
                    <td className="py-3 px-4 font-mono tabular-nums whitespace-nowrap">P{t.priority}</td>
                    <td className="py-3 px-4 text-slate-600 dark:text-slate-300">{t.note || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Tab 3: Discovered Jobs */}
      {tab === 'discovered' && (
        <section className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
            خروجی اسکریپت <bdi dir="ltr" className="font-mono">discover_jobs.py</bdi>؛ آگهی‌های واجد شرایط را به لیست «فرصت‌های تاییدشده» منتقل کنید.
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-right border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 text-slate-500 dark:text-slate-400">
                  <th className="py-3 px-4">عنوان شغلی</th>
                  <th className="py-3 px-4 whitespace-nowrap">شرکت</th>
                  <th className="py-3 px-4 whitespace-nowrap">مکان / برد</th>
                  <th className="py-3 px-4 whitespace-nowrap">عملیات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {filteredDiscovered.map((job) => (
                  <tr key={job.url} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30">
                    <td className="py-3 px-4 font-medium text-slate-900 dark:text-white" dir="ltr">
                      <a href={job.url} target="_blank" rel="noreferrer" className="hover:text-teal-700 dark:hover:text-teal-400 hover:underline">
                        {job.title}
                      </a>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap" dir="ltr">{job.company}</td>
                    <td className="py-3 px-4 whitespace-nowrap text-slate-500 dark:text-slate-400">
                      <bdi dir="ltr">{job.country} · {job.location} ({job.board})</bdi>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      {job.promoted ? (
                        <span className="text-emerald-700 dark:text-emerald-400 font-medium">در فرصت‌ها ثبت شده</span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onPromoteDiscovered(job)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-teal-600/40 text-teal-700 dark:text-teal-400 hover:bg-teal-50 dark:hover:bg-teal-950/50 transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          افزودن به فرصت‌ها
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Tab 4: 5-step Job Evaluator */}
      {tab === 'scorer' && (
        <section className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-6 max-w-2xl space-y-5">
          <div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">
              چک‌لیست امتیازدهی ۵ دقیقه‌ای آگهی تازه
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              نمره کل از ۱۰: هم‌خوانی مهارت (۴)، تناسب سطح (۲)، مسیر ویزا (۲)، تازگی آگهی (۲).
            </p>
          </div>

          <div className="space-y-4">
            {[
              { label: 'هم‌خوانی مهارت با تجربه تولیدی شما (۰ تا ۴)', max: 4, value: skillFit, setter: setSkillFit },
              { label: 'تناسب سطح (Senior / Lead دست‌اندرکار) (۰ تا ۲)', max: 2, value: levelFit, setter: setLevelFit },
              { label: 'مسیر ویزا و اسپانسر IND / آگهی صریح (۰ تا ۲)', max: 2, value: visaPath, setter: setVisaPath },
              { label: 'تازگی آگهی (زیر ۱۴ روز = ۲) (۰ تا ۲)', max: 2, value: freshness, setter: setFreshness },
            ].map((item) => (
              <div key={item.label} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-700 dark:text-slate-300">{item.label}</span>
                  <span className="font-semibold tabular-nums text-teal-700 dark:text-teal-400">
                    {toPersianDigits(item.value)} / {toPersianDigits(item.max)}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={item.max}
                  value={item.value}
                  onChange={(e) => item.setter(Number(e.target.value))}
                  className="w-full accent-teal-600"
                />
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">نمره نهایی آگهی</div>
              <div className="text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
                {toPersianDigits(evalScore)} / ۱۰
              </div>
            </div>
            <div className={`text-sm font-semibold ${evalScore >= 8 ? 'text-emerald-700 dark:text-emerald-400' : evalScore >= 6 ? 'text-amber-700 dark:text-amber-400' : 'text-red-700 dark:text-red-400'}`}>
              {evalScore >= 8 ? 'لایه اول: این هفته درخواست بدهید' : evalScore >= 6 ? 'لایه دوم / زیر نظر' : 'فعلاً رد کنید'}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
