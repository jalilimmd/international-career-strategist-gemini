import React, { useState } from 'react';
import {
  Briefcase,
  CalendarClock,
  CheckSquare,
  Compass,
  FileText,
  Globe2,
  HardDriveDownload,
  LayoutDashboard,
  Menu,
  Moon,
  Route,
  Sun,
  X,
} from 'lucide-react';
import type { ViewId } from '../types';
import { toPersianDigits } from '../utils/analytics';

interface LayoutProps {
  activeView: ViewId;
  onSelectView: (view: ViewId) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  lastSavedAt: string;
  doneTasks: number;
  totalTasks: number;
  appsCount: number;
  dueFollowUpsCount: number;
  onQuickExport: () => void;
  children: React.ReactNode;
}

const NAV_ITEMS: Array<{ id: ViewId; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'overview', label: 'نمای کلی', icon: LayoutDashboard },
  { id: 'roadmap', label: 'ترک کار و انتقال', icon: Route },
  { id: 'backlog', label: 'بک‌لاگ اجرایی', icon: CheckSquare },
  { id: 'opportunities', label: 'فرصت‌ها و شرکت‌ها', icon: Compass },
  { id: 'applications', label: 'پیگیری درخواست‌ها', icon: Briefcase },
  { id: 'weekly', label: 'برنامه هفتگی', icon: CalendarClock },
  { id: 'assets', label: 'رزومه و الگوها', icon: FileText },
  { id: 'market', label: 'بازار و ویزا', icon: Globe2 },
  { id: 'storage', label: 'ذخیره و انتشار', icon: HardDriveDownload },
];

export function Layout({
  activeView,
  onSelectView,
  theme,
  onToggleTheme,
  lastSavedAt,
  doneTasks,
  totalTasks,
  appsCount,
  dueFollowUpsCount,
  onQuickExport,
  children,
}: LayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const currentLabel = NAV_ITEMS.find((n) => n.id === activeView)?.label ?? 'نمای کلی';
  const progressPct = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;

  const formattedSaved = lastSavedAt
    ? new Date(lastSavedAt).toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' })
    : 'ذخیره‌شده';

  const handleSelect = (id: ViewId) => {
    onSelectView(id);
    setMobileOpen(false);
  };

  return (
    <div className="min-h-screen flex bg-[#F4F6F8] dark:bg-[#0B1120] text-slate-900 dark:text-slate-100">
      {/* Desktop Sidebar */}
      <aside className="no-print hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 border-l border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] sticky top-0 h-screen">
        <div className="px-5 py-5 border-b border-slate-100 dark:border-slate-800/80">
          <div className="flex items-center justify-between gap-2">
            <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap">
              مسیر انتقال
            </h1>
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            محمد جلیلی · هلند و آلمان
          </p>
        </div>

        <nav aria-label="منوی اصلی" className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                  active
                    ? 'bg-teal-50 text-teal-800 dark:bg-teal-950/60 dark:text-teal-300'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-teal-700 dark:text-teal-400' : 'text-slate-400'}`} />
                  <span className="truncate">{item.label}</span>
                </span>
                {item.id === 'applications' && appsCount > 0 && (
                  <span className="text-xs tabular-nums text-slate-500 dark:text-slate-400">
                    {toPersianDigits(appsCount)}
                    {dueFollowUpsCount > 0 ? ` (${toPersianDigits(dueFollowUpsCount)} پیگیری)` : ''}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-100 dark:border-slate-800/80 space-y-3">
          <div>
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1.5">
              <span>پیشرفت بک‌لاگ</span>
              <span className="tabular-nums">{toPersianDigits(progressPct)}٪</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-teal-600 dark:bg-teal-500 rounded-full transition-transform duration-300 origin-right"
                style={{ transform: `scaleX(${progressPct / 100})` }}
              />
            </div>
            <div className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
              {toPersianDigits(doneTasks)} از {toPersianDigits(totalTasks)} کار انجام‌شده
            </div>
          </div>

          <button
            type="button"
            onClick={onQuickExport}
            className="w-full py-2 px-3 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
          >
            پشتیبان‌گیری سریع JSON
          </button>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="no-print fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/50"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-72 max-w-[82vw] bg-white dark:bg-[#0F172A] h-full flex flex-col border-l border-slate-200 dark:border-slate-800 shadow-xl">
            <div className="flex items-center justify-between px-4 py-4 border-b border-slate-100 dark:border-slate-800">
              <span className="text-base font-bold text-slate-900 dark:text-white">مسیر انتقال</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="بستن منو"
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium ${
                      active
                        ? 'bg-teal-50 text-teal-800 dark:bg-teal-950/60 dark:text-teal-300'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="no-print sticky top-0 z-30 h-14 bg-white/95 dark:bg-[#0F172A]/95 backdrop-blur border-b border-slate-200 dark:border-slate-800 px-4 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="باز کردن منو"
              className="lg:hidden p-2 -mr-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="text-slate-400 dark:text-slate-500 hidden sm:inline whitespace-nowrap">پروژه</span>
              <span className="text-slate-300 dark:text-slate-700 hidden sm:inline">/</span>
              <h2 className="font-semibold text-slate-900 dark:text-white truncate">{currentLabel}</h2>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden sm:inline text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap tabular-nums">
              ذخیره محلی: {formattedSaved}
            </span>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'تغییر به پوسته روشن' : 'تغییر به پوسته تیره'}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => onSelectView('applications')}
              className="hidden md:inline-flex items-center px-3.5 py-2 rounded-lg text-xs font-medium bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white transition-colors whitespace-nowrap shrink-0"
            >
              ثبت درخواست جدید
            </button>
          </div>
        </header>

        <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {children}
        </main>
      </div>
    </div>
  );
}
