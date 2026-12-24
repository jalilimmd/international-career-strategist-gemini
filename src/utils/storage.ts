import { SEED_TASKS } from '../data/seedBacklog';
import {
  RESUME_V12_DEFAULT,
  SEED_AUDIT_ITEMS,
  SEED_EXIT_CHECKLIST,
  SEED_EXIT_CONFIG,
  SEED_METRICS_DEFENSE,
  SEED_SCHEDULE,
} from '../data/seedContent';
import { SEED_DISCOVERED_JOBS, SEED_OPPORTUNITIES, SEED_TARGETS } from '../data/seedJobs';
import type { AppState } from '../types';

export const STORAGE_KEY = 'relocation_atlas_state_v1';
export const CURRENT_SCHEMA_VERSION = 1;

export function createBaselineState(): AppState {
  return {
    schemaVersion: CURRENT_SCHEMA_VERSION,
    lastSavedAt: '2026-12-23T10:00:00.000Z',
    theme: 'light',
    compressedWeekMode: false,
    tasks: structuredClone(SEED_TASKS),
    opportunities: structuredClone(SEED_OPPORTUNITIES),
    targets: structuredClone(SEED_TARGETS),
    discoveredJobs: structuredClone(SEED_DISCOVERED_JOBS),
    applications: [],
    weeklyLogs: [],
    metricsDefense: structuredClone(SEED_METRICS_DEFENSE),
    auditItems: structuredClone(SEED_AUDIT_ITEMS),
    exitChecklist: structuredClone(SEED_EXIT_CHECKLIST),
    exitConfig: structuredClone(SEED_EXIT_CONFIG),
    scheduleBlocks: structuredClone(SEED_SCHEDULE),
    resumeMarkdown: RESUME_V12_DEFAULT,
    selectedOptionalBullets: [],
    activeAlerts: [],
  };
}

export function validateAndMigrateState(raw: unknown): AppState | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Partial<AppState>;
  if (!Array.isArray(obj.tasks) || !Array.isArray(obj.opportunities)) {
    return null;
  }

  const base = createBaselineState();
  return {
    ...base,
    ...obj,
    schemaVersion: CURRENT_SCHEMA_VERSION,
    tasks: obj.tasks,
    opportunities: obj.opportunities,
    targets: Array.isArray(obj.targets) ? obj.targets : base.targets,
    discoveredJobs: Array.isArray(obj.discoveredJobs) ? obj.discoveredJobs : base.discoveredJobs,
    applications: Array.isArray(obj.applications) ? obj.applications : base.applications,
    weeklyLogs: Array.isArray(obj.weeklyLogs) ? obj.weeklyLogs : base.weeklyLogs,
    metricsDefense: Array.isArray(obj.metricsDefense) ? obj.metricsDefense : base.metricsDefense,
    auditItems: Array.isArray(obj.auditItems) ? obj.auditItems : base.auditItems,
    exitChecklist: Array.isArray(obj.exitChecklist) ? obj.exitChecklist : base.exitChecklist,
    exitConfig: obj.exitConfig && typeof obj.exitConfig === 'object' ? { ...base.exitConfig, ...obj.exitConfig } : base.exitConfig,
    scheduleBlocks: Array.isArray(obj.scheduleBlocks) ? obj.scheduleBlocks : base.scheduleBlocks,
    resumeMarkdown: typeof obj.resumeMarkdown === 'string' && obj.resumeMarkdown.length > 50 ? obj.resumeMarkdown : base.resumeMarkdown,
    selectedOptionalBullets: Array.isArray(obj.selectedOptionalBullets) ? obj.selectedOptionalBullets : [],
    activeAlerts: Array.isArray(obj.activeAlerts) ? obj.activeAlerts : [],
  };
}

export function loadStateFromStorage(): AppState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createBaselineState();
    const parsed = JSON.parse(raw);
    return validateAndMigrateState(parsed) ?? createBaselineState();
  } catch {
    return createBaselineState();
  }
}

export function saveStateToStorage(state: AppState): { ok: boolean; error?: string; byteSize: number } {
  try {
    const serialized = JSON.stringify(state);
    window.localStorage.setItem(STORAGE_KEY, serialized);
    return { ok: true, byteSize: new Blob([serialized]).size };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'خطا در ذخیره‌سازی محلی مرورگر',
      byteSize: 0,
    };
  }
}

export function mergeImportedState(current: AppState, incoming: AppState): AppState {
  const oppMap = new Map(current.opportunities.map((o) => [o.id, o]));
  for (const o of incoming.opportunities) oppMap.set(o.id, o);

  const appMap = new Map(current.applications.map((a) => [a.id, a]));
  for (const a of incoming.applications) appMap.set(a.id, a);

  const taskMap = new Map(current.tasks.map((t) => [t.id, t]));
  for (const t of incoming.tasks) taskMap.set(t.id, t);

  const logMap = new Map(current.weeklyLogs.map((l) => [l.id, l]));
  for (const l of incoming.weeklyLogs) logMap.set(l.id, l);

  return {
    ...current,
    ...incoming,
    tasks: Array.from(taskMap.values()),
    opportunities: Array.from(oppMap.values()),
    applications: Array.from(appMap.values()),
    weeklyLogs: Array.from(logMap.values()),
    lastSavedAt: new Date().toISOString(),
  };
}
