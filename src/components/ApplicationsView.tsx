import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { REJECTION_DIAGNOSTICS } from '../data/seedContent';
import type { ApplicationEntry, ApplicationStatus } from '../types';
import { addDaysIso, computeApplicationFunnel, toPersianDigits } from '../utils/analytics';

interface ApplicationsViewProps {
  applications: ApplicationEntry[];
  prefill?: { opportunityId: string; company: string; title: string; country: 'NL' | 'DE'; track: string } | null;
  onClearPrefill: () => void;
  onAddApplication: (entry: ApplicationEntry) => void;
  onUpdateApplication: (id: string, patch: Partial<ApplicationEntry>) => void;
  onDeleteApplication: (id: string) => void;
}

const APP_STATUS_LABELS: Record<ApplicationStatus, string> = {
  Applied: 'ارسال‌شده',
  Screening: 'تماس اول',
  Interview: 'مصاحبه فنی',
  Offer: 'پیشنهاد کاری',
  Rejected: 'رد شده',
  'No response': 'بدون پاسخ (۲۱ روز+)',
  Withdrawn: 'کنار گذاشته',
};

export function ApplicationsView({
  applications,
  prefill,
  onClearPrefill,
  onAddApplication,
  onUpdateApplication,
  onDeleteApplication,
}: ApplicationsViewProps) {
  const today = new Date().toISOString().slice(0, 10);
  const funnel = computeApplicationFunnel(applications, today);

  const [showForm, setShowForm] = useState(Boolean(prefill));
  const [company, setCompany] = useState(prefill?.company ?? '');
  const [title, setTitle] = useState(prefill?.title ?? '');
  const [country, setCountry] = useState<'NL' | 'DE' | 'EU'>(prefill?.country ?? 'NL');
  const [track, setTrack] = useState(prefill?.track ?? 'DevSecOps');
  const [opportunityId, setOpportunityId] = useState(prefill?.opportunityId ?? '');
  const [dateApplied, setDateApplied] = useState(today);
  const [resumeVersion, setResumeVersion] = useState('v12-devsecops');
  const [howApplied, setHowApplied] = useState('company ATS');
  const [outreachContact, setOutreachContact] = useState('');
  const [notes, setNotes] = useState('');

  // Sync prefill when navigated from Opportunities
  React.useEffect(() => {
    if (prefill) {
      setCompany(prefill.company);
      setTitle(prefill.title);
      setCountry(prefill.country);
      setTrack(prefill.track);
      setOpportunityId(prefill.opportunityId);
      setShowForm(true);
    }
  }, [prefill]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !title.trim()) return;
    const id = `APP-${String(applications.length + 1).padStart(3, '0')}`;
    onAddApplication({
      id,
      dateApplied,
      opportunityId: opportunityId.trim(),
      company: company.trim(),
      title: title.trim(),
      country,
      track: track.trim() || 'AppSec',
      resumeVersion,
      howApplied,
      outreachContact: outreachContact.trim(),
      status: 'Applied',
      responseDate: '',
      nextAction: 'پیگیری کوتاه ۷ تا ۱۰ روز بعد',
      nextActionDate: addDaysIso(dateApplied, 7),
      notes: notes.trim(),
    });
    setCompany('');
    setTitle('');
    setOpportunityId('');
    setOutreachContact('');
    setNotes('');
    setShowForm(false);
    onClearPrefill();
  };

  const maxFunnel = Math.max(1, funnel.total);
  const funnelBars = [
    { label: 'ارسال‌شده', value: funnel.total },
    { label: 'پاسخ انسانی', value: funnel.humanResponses },
    { label: 'تماس اول', value: funnel.screening },
    { label: 'مصاحبه فنی', value: funnel.interview },
    { label: 'پیشنهاد کاری', value: funnel.offer },
  ];

  return (
    <div className="space-y-6">
      {/* Header & KPI Funnel */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                قیف تبدیل درخواست به پیشنهاد
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                نرخ پاسخ: {toPersianDigits(funnel.responseRate)}٪ · معیار موفقیت نرخ تبدیل است نه تعداد
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowForm((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              ثبت درخواست جدید
            </button>
          </div>

          <div className="space-y-3">
            {funnelBars.map((bar) => {
              const pct = Math.round((bar.value / maxFunnel) * 100);
              return (
                <div key={bar.label} className="grid grid-cols-12 items-center gap-3 text-xs">
                  <span className="col-span-3 text-slate-600 dark:text-slate-300">{bar.label}</span>
                  <div className="col-span-7 h-5 rounded bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-teal-600 dark:bg-teal-500 transition-all duration-300"
                      style={{ width: `${bar.value > 0 ? Math.max(6, pct) : 0}%` }}
                    />
                  </div>
                  <span className="col-span-2 text-left tabular-nums font-semibold text-slate-900 dark:text-white">
                    {toPersianDigits(bar.value)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
          <h3 className="text-base font-semibold text-slate-900 dark:text-white">
            صف پیگیری و قاعده ۲۱ روز
          </h3>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-lg bg-amber-50/80 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/70">
              <div className="text-amber-800 dark:text-amber-300">نیازمند پیگیری (۷ تا ۲۰ روز)</div>
              <div className="mt-1 text-xl font-bold tabular-nums text-amber-900 dark:text-amber-200">
                {toPersianDigits(funnel.dueFollowUps.length)}
              </div>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <div className="text-slate-600 dark:text-slate-400">گذشته از ۲۱ روز (بستن)</div>
              <div className="mt-1 text-xl font-bold tabular-nums text-slate-900 dark:text-white">
                {toPersianDigits(funnel.staleApps.length)}
              </div>
            </div>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            هر درخواست را همان روز ارسال ثبت کنید. پس از ۷ تا ۱۰ روز یک پیام کوتاه بفرستید و پس از ۲۱ روز بدون پاسخ، وضعیت را روی «بدون پاسخ» بگذارید.
          </p>
        </div>
      </section>

      {/* Add Application Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white">ثبت درخواست ارسال‌شده</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <input
              type="text"
              required
              dir="ltr"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="نام شرکت (مثلاً Manychat) *"
              className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
            />
            <input
              type="text"
              required
              dir="ltr"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="عنوان شغلی *"
              className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
            />
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value as 'NL' | 'DE' | 'EU')}
              className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
            >
              <option value="NL">هلند (NL)</option>
              <option value="DE">آلمان (DE)</option>
              <option value="EU">اروپا (Remote)</option>
            </select>
            <input
              type="date"
              dir="ltr"
              value={dateApplied}
              onChange={(e) => setDateApplied(e.target.value)}
              className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-sm"
            />
            <input
              type="text"
              dir="ltr"
              value={track}
              onChange={(e) => setTrack(e.target.value)}
              placeholder="مسیر (DevSecOps / SIEM)"
              className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
            />
            <input
              type="text"
              dir="ltr"
              value={resumeVersion}
              onChange={(e) => setResumeVersion(e.target.value)}
              placeholder="نسخه رزومه"
              className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-sm"
            />
            <input
              type="text"
              dir="ltr"
              value={howApplied}
              onChange={(e) => setHowApplied(e.target.value)}
              placeholder="روش ارسال (ATS / Referral)"
              className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
            />
            <input
              type="text"
              value={outreachContact}
              onChange={(e) => setOutreachContact(e.target.value)}
              placeholder="مخاطب پیام مستقیم"
              className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
            />
          </div>
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="یادداشت (مثلاً کلیدواژه‌های اصلی یا وضعیت ویزا)"
            className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
          />
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                onClearPrefill();
              }}
              className="px-4 py-2 rounded-lg text-xs text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              انصراف
            </button>
            <button type="submit" className="px-4 py-2 rounded-lg text-xs font-medium bg-teal-700 hover:bg-teal-800 text-white">
              ذخیره درخواست
            </button>
          </div>
        </form>
      )}

      {/* Applications Table */}
      <section className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
        {applications.length === 0 ? (
          <div className="p-10 text-center space-y-3">
            <p className="text-sm font-medium text-slate-900 dark:text-white">
              هنوز درخواست واقعی ثبت نشده است
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              سه درخواست اول هفته یک (Manychat، Polarsteps، Bonial) را از بخش «فرصت‌ها و شرکت‌ها» یا با دکمه «ثبت درخواست جدید» اضافه کنید.
            </p>
            <button
              type="button"
              onClick={() => setShowForm(true)}
              className="mt-2 px-4 py-2 rounded-lg text-xs font-medium bg-teal-700 hover:bg-teal-800 text-white"
            >
              ثبت اولین درخواست
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-right border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 text-slate-500 dark:text-slate-400">
                  <th className="py-3 px-4 whitespace-nowrap">شرکت / عنوان</th>
                  <th className="py-3 px-4 whitespace-nowrap">تاریخ ارسال</th>
                  <th className="py-3 px-4 whitespace-nowrap">پیگیری بعدی</th>
                  <th className="py-3 px-4 whitespace-nowrap">رزومه</th>
                  <th className="py-3 px-4 whitespace-nowrap">وضعیت</th>
                  <th className="py-3 px-4 whitespace-nowrap">حذف</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {applications.map((app) => (
                  <tr key={app.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30">
                    <td className="py-3 px-4">
                      <div className="font-semibold text-slate-900 dark:text-white" dir="ltr">
                        {app.company} ({app.country})
                      </div>
                      <div className="text-slate-500 dark:text-slate-400" dir="ltr">{app.title}</div>
                      {app.notes && <div className="mt-1 text-[11px] text-slate-500">{app.notes}</div>}
                    </td>
                    <td className="py-3 px-4 font-mono tabular-nums whitespace-nowrap" dir="ltr">{app.dateApplied}</td>
                    <td className="py-3 px-4 font-mono tabular-nums whitespace-nowrap" dir="ltr">{app.nextActionDate || '—'}</td>
                    <td className="py-3 px-4 font-mono whitespace-nowrap" dir="ltr">{app.resumeVersion}</td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <select
                        aria-label={`وضعیت درخواست ${app.company}`}
                        value={app.status}
                        onChange={(e) => {
                          const nextStatus = e.target.value as ApplicationStatus;
                          onUpdateApplication(app.id, {
                            status: nextStatus,
                            responseDate:
                              ['Screening', 'Interview', 'Offer', 'Rejected'].includes(nextStatus) && !app.responseDate
                                ? today
                                : app.responseDate,
                          });
                        }}
                        className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                      >
                        {(Object.keys(APP_STATUS_LABELS) as ApplicationStatus[]).map((s) => (
                          <option key={s} value={s}>
                            {APP_STATUS_LABELS[s]}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onDeleteApplication(app.id)}
                        aria-label={`حذف درخواست ${app.company}`}
                        className="p-1.5 rounded text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Rejection Pattern Diagnostics */}
      <section className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">
          راهنمای خواندن الگوی رد شدن (هر ماه بازبینی شود)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          {REJECTION_DIAGNOSTICS.map((d) => (
            <div key={d.signal} className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 space-y-1">
              <div className="font-semibold text-slate-900 dark:text-white">{d.signal}</div>
              <div className="text-slate-500 dark:text-slate-400">معنای محتمل: {d.cause}</div>
              <div className="text-teal-700 dark:text-teal-400 font-medium">اقدام اصلاحی: {d.action}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
