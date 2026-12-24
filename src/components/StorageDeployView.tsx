import React, { useRef, useState } from 'react';
import { Check, Copy, Download, FileJson, FolderSync, RotateCcw, Upload } from 'lucide-react';
import { DEPLOY_PLATFORMS } from '../data/seedContent';
import type { AppState } from '../types';
import {
  exportApplicationsCsv,
  exportOpportunitiesCsv,
  exportWeeklyLogMarkdown,
  toPersianDigits,
  triggerDownload,
} from '../utils/analytics';
import { STORAGE_KEY, validateAndMigrateState } from '../utils/storage';

interface StorageDeployViewProps {
  state: AppState;
  onImportState: (incoming: AppState, mode: 'replace' | 'merge') => void;
  onResetState: () => void;
  onNotify: (msg: string) => void;
}

export function StorageDeployView({
  state,
  onImportState,
  onResetState,
  onNotify,
}: StorageDeployViewProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importMode, setImportMode] = useState<'replace' | 'merge'>('merge');
  const [confirmReset, setConfirmReset] = useState(false);
  const [platformTab, setPlatformTab] = useState('cloudflare-pages');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [linkedFileName, setLinkedFileName] = useState<string | null>(null);

  const storageBytes = (() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY) ?? '';
      return new Blob([raw]).size;
    } catch {
      return 0;
    }
  })();

  const handleDownloadJson = () => {
    const filename = `relocation-atlas-backup-${new Date().toISOString().slice(0, 10)}.json`;
    triggerDownload(filename, JSON.stringify(state, null, 2), 'application/json;charset=utf-8');
    onNotify('فایل پشتیبان JSON دانلود شد.');
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const valid = validateAndMigrateState(parsed);
      if (!valid) {
        onNotify('ساختار فایل JSON نامعتبر است.');
        return;
      }
      onImportState(valid, importMode);
      onNotify(importMode === 'merge' ? 'اطلاعات فایل با وضعیت فعلی ادغام شد.' : 'اطلاعات از فایل پشتیبان بازیابی شد.');
    } catch {
      onNotify('خطا در خواندن فایل JSON.');
    } finally {
      e.target.value = '';
    }
  };

  // Chromium File System Access API for permanent on-disk JSON backups
  const handleSaveDirectToDisk = async () => {
    const win = window as unknown as {
      showSaveFilePicker?: (opts?: unknown) => Promise<{
        name: string;
        createWritable: () => Promise<{ write: (data: string) => Promise<void>; close: () => Promise<void> }>;
      }>;
    };
    if (!win.showSaveFilePicker) {
      handleDownloadJson();
      return;
    }
    try {
      const handle = await win.showSaveFilePicker({
        suggestedName: 'relocation-atlas-state.json',
        types: [{ description: 'JSON Backup', accept: { 'application/json': ['.json'] } }],
      });
      const writable = await handle.createWritable();
      await writable.write(JSON.stringify(state, null, 2));
      await writable.close();
      setLinkedFileName(handle.name);
      onNotify(`وضعیت مستقیماً در فایل ${handle.name} روی کامپیوتر شما ذخیره شد.`);
    } catch {
      // User cancelled picker
    }
  };

  const copyCode = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      onNotify('کد در کلیپ‌بورد کپی شد.');
      setTimeout(() => setCopiedKey((c) => (c === key ? null : c)), 1800);
    } catch {
      onNotify('کپی خودکار انجام نشد.');
    }
  };

  const activePlatform = DEPLOY_PLATFORMS.find((p) => p.id === platformTab) ?? DEPLOY_PLATFORMS[0];

  return (
    <div className="space-y-6">
      {/* Long-Term Persistence Hub */}
      <section className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              ذخیره‌سازی بلندمدت و پشتیبان‌گیری (۱۰۰٪ بدون نیاز به سرور)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              همه داده‌ها به صورت محلی روی مرورگر ذخیره می‌شوند و هرگز به سرور دیگری ارسال نمی‌شوند. برای امنیت بلندمدت (۶ تا ۱۲ ماه)، هفته‌ای یک بار پشتیبان JSON بگیرید.
            </p>
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums shrink-0 text-left">
            <div>حجم حافظه محلی: <span className="tabular-nums" dir="ltr">{toPersianDigits(Math.round(storageBytes / 1024))} KB</span></div>
            <div>نسخه ساختار: <span className="tabular-nums" dir="ltr">v{toPersianDigits(state.schemaVersion)}</span></div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
              <FileJson className="w-4 h-4 text-teal-600" />
              ذخیره مستقیم یا دانلود JSON
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              کل پیشرفت، یادداشت‌ها، درخواست‌ها، اعداد دفاع و رزومه در یک فایل JSON قابل حمل ذخیره می‌شود.
            </p>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={handleDownloadJson}
                className="w-full py-2 px-3 rounded-lg text-xs font-medium bg-teal-700 hover:bg-teal-800 text-white"
              >
                دانلود فایل پشتیبان JSON
              </button>
              <button
                type="button"
                onClick={handleSaveDirectToDisk}
                className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-medium border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <FolderSync className="w-3.5 h-3.5" />
                {linkedFileName ? `به‌روزرسانی ${linkedFileName}` : 'ذخیره مستقیم روی فایل سیستم'}
              </button>
            </div>
          </div>

          <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
              <Upload className="w-4 h-4 text-teal-600" />
              بازیابی یا ادغام پشتیبان
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              برای انتقال بین گوشی و لپ‌تاپ یا بازیابی پس از پاک‌شدن کش مرورگر، فایل JSON خود را بارگذاری کنید.
            </p>
            <div className="flex items-center gap-2 text-xs">
              <label className="flex items-center gap-1 cursor-pointer">
                <input
                  type="radio"
                  name="importMode"
                  checked={importMode === 'merge'}
                  onChange={() => setImportMode('merge')}
                />
                ادغام هوشمند
              </label>
              <label className="flex items-center gap-1 cursor-pointer">
                <input
                  type="radio"
                  name="importMode"
                  checked={importMode === 'replace'}
                  onChange={() => setImportMode('replace')}
                />
                جایگزینی کامل
              </label>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              onChange={handleImportFile}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full py-2 px-3 rounded-lg text-xs font-medium border border-teal-600/40 text-teal-700 dark:text-teal-400 hover:bg-teal-50 dark:hover:bg-teal-950/50"
            >
              انتخاب فایل پشتیبان JSON
            </button>
          </div>

          <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
              <Download className="w-4 h-4 text-teal-600" />
              خروجی فایل‌های پروژه اصلی
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              سازگار دقیق با ساختار پوشه اصلی شما در سیستم یا مخزن گیت.
            </p>
            <div className="flex flex-col gap-1.5 text-xs">
              <button
                type="button"
                onClick={() => triggerDownload('applications.csv', exportApplicationsCsv(state.applications), 'text/csv;charset=utf-8')}
                className="w-full py-1.5 px-3 rounded border border-slate-200 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-800 text-right"
              >
                دانلود <bdi dir="ltr" className="font-mono">applications.csv</bdi>
              </button>
              <button
                type="button"
                onClick={() => triggerDownload('opportunities.csv', exportOpportunitiesCsv(state.opportunities), 'text/csv;charset=utf-8')}
                className="w-full py-1.5 px-3 rounded border border-slate-200 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-800 text-right"
              >
                دانلود <bdi dir="ltr" className="font-mono">opportunities.csv</bdi>
              </button>
              <button
                type="button"
                onClick={() => triggerDownload('weekly-log.md', exportWeeklyLogMarkdown(state.weeklyLogs, state.applications), 'text/markdown;charset=utf-8')}
                className="w-full py-1.5 px-3 rounded border border-slate-200 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-800 text-right"
              >
                دانلود <bdi dir="ltr" className="font-mono">weekly/log.md</bdi>
              </button>
            </div>
          </div>
        </div>

        {/* Safe Reset Control */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
          <span className="text-slate-500 dark:text-slate-400">
            برای جلوگیری از حذف تصادفی، بازنشانی نیاز به تایید دومرحله‌ای دارد.
          </span>
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-red-700 dark:text-red-400 border border-red-200 dark:border-red-900/60 hover:bg-red-50 dark:hover:bg-red-950/30"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              بازنشانی به وضعیت اولیه (۲۳ دسامبر)
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetState();
                  setConfirmReset(false);
                  onNotify('همه داده‌ها به نسخه اولیه پروژه بازنشانی شد.');
                }}
                className="px-3 py-1.5 rounded-lg bg-red-600 text-white font-medium hover:bg-red-700"
              >
                تایید بازنشانی کامل
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700"
              >
                انصراف
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Step-by-Step Free Static Deployment Guide */}
      <section className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            آموزش مرحله به مرحله آپلود رایگان روی هاست‌های استاتیک
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
            این وب‌سایت با <bdi dir="ltr" className="font-mono">base: &apos;./&apos;</bdi> و ناوبری بر پایه Hash تنظیم شده تا بدون هیچ تنظیم سرور اضافه روی هر هاست استاتیکی اجرا شود.{' '}
            <strong className="text-amber-700 dark:text-amber-400">نکته حریم خصوصی:</strong>{' '}
            چون اطلاعات تماس و سوابق شخصی در فایل‌ها هست، پیشنهاد می‌شود مخزن GitHub را Private نگه دارید و از Cloudflare Pages یا Vercel (حتی روی پلن رایگان) استفاده کنید.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {DEPLOY_PLATFORMS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPlatformTab(p.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                platformTab === p.id
                  ? 'bg-teal-700 text-white dark:bg-teal-600'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          <div className="text-xs font-medium text-teal-700 dark:text-teal-400">
            {activePlatform.badge}
          </div>
          {activePlatform.steps.map((step, idx) => {
            const key = `${activePlatform.id}-${idx}`;
            return (
              <article
                key={key}
                className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 space-y-2.5"
              >
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{step.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{step.detail}</p>
                {step.code && (
                  <div className="relative">
                    <pre
                      dir="ltr"
                      className="p-3.5 pr-12 rounded-lg bg-slate-900 text-slate-100 text-xs font-mono overflow-x-auto leading-relaxed"
                    >
                      {step.code}
                    </pre>
                    <button
                      type="button"
                      onClick={() => copyCode(key, step.code)}
                      aria-label={`کپی دستور مرحله ${idx + 1}`}
                      className="absolute top-2.5 left-2.5 p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200"
                    >
                      {copiedKey === key ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
