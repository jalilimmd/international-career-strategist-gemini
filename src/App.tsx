import { useEffect, useState } from 'react';
import { ApplicationsView } from './components/ApplicationsView';
import { AssetsView } from './components/AssetsView';
import { BacklogView } from './components/BacklogView';
import { Layout } from './components/Layout';
import { MarketVisaView } from './components/MarketVisaView';
import { OpportunitiesView } from './components/OpportunitiesView';
import { OverviewView } from './components/OverviewView';
import { RoadmapExitView } from './components/RoadmapExitView';
import { StorageDeployView } from './components/StorageDeployView';
import { WeeklyView } from './components/WeeklyView';
import type {
  AppState,
  ApplicationEntry,
  BacklogTask,
  DiscoveredJob,
  ExitPlanConfig,
  MetricDefenseRow,
  Opportunity,
  ViewId,
  WeeklyLogEntry,
} from './types';
import { computeApplicationFunnel, triggerDownload } from './utils/analytics';
import {
  createBaselineState,
  loadStateFromStorage,
  mergeImportedState,
  saveStateToStorage,
} from './utils/storage';

const VALID_VIEWS: ViewId[] = [
  'overview',
  'roadmap',
  'backlog',
  'opportunities',
  'applications',
  'weekly',
  'assets',
  'market',
  'storage',
];

function getInitialView(): ViewId {
  const hash = window.location.hash.replace('#', '') as ViewId;
  return VALID_VIEWS.includes(hash) ? hash : 'overview';
}

export default function App() {
  const [state, setState] = useState<AppState>(() => loadStateFromStorage());
  const [activeView, setActiveView] = useState<ViewId>(getInitialView);
  const [toast, setToast] = useState<string | null>(null);
  const [appPrefill, setAppPrefill] = useState<{
    opportunityId: string;
    company: string;
    title: string;
    country: 'NL' | 'DE';
    track: string;
  } | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2800);
  };

  // Sync Tailwind v4 .dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.theme]);

  // Persist every change immediately to localStorage
  useEffect(() => {
    saveStateToStorage(state);
  }, [state]);

  // Hash-based navigation for zero-config GitHub Pages / CF Pages / Vercel deep links
  useEffect(() => {
    const onHashChange = () => {
      setActiveView(getInitialView());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (view: ViewId) => {
    setActiveView(view);
    window.location.hash = view;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const updateState = (updater: (prev: AppState) => AppState) => {
    setState((prev) => ({
      ...updater(prev),
      lastSavedAt: new Date().toISOString(),
    }));
  };

  const handleToggleTheme = () => {
    updateState((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  };

  const handleToggleTaskDone = (taskId: string) => {
    updateState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) =>
        t.id === taskId ? { ...t, status: t.status === 'done' ? 'todo' : 'done' } : t,
      ),
    }));
  };

  const handleUpdateTask = (id: string, patch: Partial<BacklogTask>) => {
    updateState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) => (t.id === id ? { ...t, ...patch } : t)),
    }));
  };

  const handleAddTask = (task: BacklogTask) => {
    updateState((prev) => ({
      ...prev,
      tasks: [task, ...prev.tasks],
    }));
    notify('کار جدید به بک‌لاگ اضافه شد.');
  };

  const handleDeleteTask = (id: string) => {
    updateState((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((t) => t.id !== id),
    }));
    notify('کار حذف شد.');
  };

  const handleQuickApply = (opp: Opportunity) => {
    setAppPrefill({
      opportunityId: opp.id,
      company: opp.company,
      title: opp.title,
      country: opp.country,
      track: opp.track,
    });
    navigate('applications');
  };

  const handlePromoteDiscovered = (job: DiscoveredJob) => {
    const newId = `NEW-${state.opportunities.length + 1}`;
    const country = job.country === 'NL' ? 'NL' : 'DE';
    const newOpp: Opportunity = {
      id: newId,
      priority: 2,
      track: 'AppSec / Security',
      score: 7,
      title: job.title,
      company: job.company,
      country,
      city: job.location || country,
      workMode: 'نامشخص',
      level: 'Senior',
      salaryInfo: 'در آگهی نیامده',
      sponsorshipEvidence: 'نیاز به بررسی اسپانسر / IND',
      indSponsor: 'بررسی نشده',
      posted: job.firstSeen,
      verifiedOn: new Date().toISOString().slice(0, 10),
      sourceUrl: job.url,
      officialUrl: '',
      youMatch: 'نیازمند ارزیابی با چک‌لیست ۵ دقیقه‌ای',
      youMiss: 'نیازمند بررسی شرح شغلی',
      status: 'TO REVIEW',
    };
    updateState((prev) => ({
      ...prev,
      opportunities: [newOpp, ...prev.opportunities],
      discoveredJobs: prev.discoveredJobs.map((d) =>
        d.url === job.url ? { ...d, promoted: true } : d,
      ),
    }));
    notify(`${job.company} به فرصت‌های تاییدشده اضافه شد.`);
  };

  const handleAddApplication = (entry: ApplicationEntry) => {
    updateState((prev) => ({
      ...prev,
      applications: [entry, ...prev.applications],
    }));
    notify(`درخواست ${entry.company} ثبت شد.`);
  };

  const handleUpdateApplication = (id: string, patch: Partial<ApplicationEntry>) => {
    updateState((prev) => ({
      ...prev,
      applications: prev.applications.map((a) => (a.id === id ? { ...a, ...patch } : a)),
    }));
  };

  const handleDeleteApplication = (id: string) => {
    updateState((prev) => ({
      ...prev,
      applications: prev.applications.filter((a) => a.id !== id),
    }));
    notify('درخواست حذف شد.');
  };

  const handleToggleExitItem = (id: string) => {
    updateState((prev) => ({
      ...prev,
      exitChecklist: prev.exitChecklist.map((i) => (i.id === id ? { ...i, done: !i.done } : i)),
    }));
  };

  const handleUpdateExitConfig = (patch: Partial<ExitPlanConfig>) => {
    updateState((prev) => ({
      ...prev,
      exitConfig: { ...prev.exitConfig, ...patch },
    }));
  };

  const handleToggleCompressed = () => {
    updateState((prev) => ({
      ...prev,
      compressedWeekMode: !prev.compressedWeekMode,
    }));
  };

  const handleToggleBlock = (id: string) => {
    updateState((prev) => ({
      ...prev,
      scheduleBlocks: prev.scheduleBlocks.map((b) =>
        b.id === id ? { ...b, doneThisWeek: !b.doneThisWeek } : b,
      ),
    }));
  };

  const handleResetWeekBlocks = () => {
    updateState((prev) => ({
      ...prev,
      scheduleBlocks: prev.scheduleBlocks.map((b) => ({ ...b, doneThisWeek: false })),
    }));
    notify('چک‌لیست هفته جدید آماده شد.');
  };

  const handleAddWeeklyLog = (entry: WeeklyLogEntry) => {
    updateState((prev) => ({
      ...prev,
      weeklyLogs: [entry, ...prev.weeklyLogs],
    }));
    notify('گزارش هفتگی ثبت شد.');
  };

  const handleUpdateResume = (md: string) => {
    updateState((prev) => ({ ...prev, resumeMarkdown: md }));
  };

  const handleToggleOptionalBullet = (id: string) => {
    updateState((prev) => {
      const exists = prev.selectedOptionalBullets.includes(id);
      return {
        ...prev,
        selectedOptionalBullets: exists
          ? prev.selectedOptionalBullets.filter((x) => x !== id)
          : [...prev.selectedOptionalBullets, id],
      };
    });
  };

  const handleUpdateMetric = (id: string, patch: Partial<MetricDefenseRow>) => {
    updateState((prev) => ({
      ...prev,
      metricsDefense: prev.metricsDefense.map((m) => (m.id === id ? { ...m, ...patch } : m)),
    }));
  };

  const handleToggleAuditItem = (id: string) => {
    updateState((prev) => ({
      ...prev,
      auditItems: prev.auditItems.map((a) => (a.id === id ? { ...a, done: !a.done } : a)),
    }));
  };

  const handleImportState = (incoming: AppState, mode: 'replace' | 'merge') => {
    if (mode === 'replace') {
      setState({ ...incoming, lastSavedAt: new Date().toISOString() });
    } else {
      setState((prev) => mergeImportedState(prev, incoming));
    }
  };

  const handleResetState = () => {
    const fresh = createBaselineState();
    setState(fresh);
  };

  const handleQuickExport = () => {
    const filename = `relocation-atlas-backup-${new Date().toISOString().slice(0, 10)}.json`;
    triggerDownload(filename, JSON.stringify(state, null, 2), 'application/json;charset=utf-8');
    notify('پشتیبان JSON دانلود شد.');
  };

  const doneTasks = state.tasks.filter((t) => t.status === 'done').length;
  const funnel = computeApplicationFunnel(state.applications);

  return (
    <Layout
      activeView={activeView}
      onSelectView={navigate}
      theme={state.theme}
      onToggleTheme={handleToggleTheme}
      lastSavedAt={state.lastSavedAt}
      doneTasks={doneTasks}
      totalTasks={state.tasks.length}
      appsCount={state.applications.length}
      dueFollowUpsCount={funnel.dueFollowUps.length}
      onQuickExport={handleQuickExport}
    >
      {activeView === 'overview' && (
        <OverviewView
          state={state}
          onNavigate={navigate}
          onToggleTaskDone={handleToggleTaskDone}
        />
      )}
      {activeView === 'roadmap' && (
        <RoadmapExitView
          state={state}
          onToggleExitItem={handleToggleExitItem}
          onUpdateExitConfig={handleUpdateExitConfig}
        />
      )}
      {activeView === 'backlog' && (
        <BacklogView
          tasks={state.tasks}
          onUpdateTask={handleUpdateTask}
          onAddTask={handleAddTask}
          onDeleteTask={handleDeleteTask}
        />
      )}
      {activeView === 'opportunities' && (
        <OpportunitiesView
          opportunities={state.opportunities}
          targets={state.targets}
          discoveredJobs={state.discoveredJobs}
          onQuickApply={handleQuickApply}
          onPromoteDiscovered={handlePromoteDiscovered}
        />
      )}
      {activeView === 'applications' && (
        <ApplicationsView
          applications={state.applications}
          prefill={appPrefill}
          onClearPrefill={() => setAppPrefill(null)}
          onAddApplication={handleAddApplication}
          onUpdateApplication={handleUpdateApplication}
          onDeleteApplication={handleDeleteApplication}
        />
      )}
      {activeView === 'weekly' && (
        <WeeklyView
          state={state}
          onToggleCompressed={handleToggleCompressed}
          onToggleBlock={handleToggleBlock}
          onResetWeekBlocks={handleResetWeekBlocks}
          onAddWeeklyLog={handleAddWeeklyLog}
        />
      )}
      {activeView === 'assets' && (
        <AssetsView
          state={state}
          onUpdateResume={handleUpdateResume}
          onToggleOptionalBullet={handleToggleOptionalBullet}
          onUpdateMetric={handleUpdateMetric}
          onToggleAuditItem={handleToggleAuditItem}
          onNotify={notify}
        />
      )}
      {activeView === 'market' && <MarketVisaView />}
      {activeView === 'storage' && (
        <StorageDeployView
          state={state}
          onImportState={handleImportState}
          onResetState={handleResetState}
          onNotify={notify}
        />
      )}

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-5 left-5 z-50 px-4 py-2.5 rounded-lg bg-slate-900 text-white dark:bg-teal-600 text-xs font-medium shadow-lg"
        >
          {toast}
        </div>
      )}
    </Layout>
  );
}
