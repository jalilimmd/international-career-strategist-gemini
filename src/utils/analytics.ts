import type {
  AppState,
  ApplicationEntry,
  BacklogTask,
  ExitChecklistItem,
  ExitPlanConfig,
  Opportunity,
  WeeklyLogEntry,
  WorkstreamCode,
} from '../types';

export function addDaysIso(dateIso: string, days: number): string {
  const base = dateIso ? new Date(`${dateIso}T00:00:00Z`) : new Date();
  if (Number.isNaN(base.getTime())) return '';
  base.setUTCDate(base.getUTCDate() + days);
  return base.toISOString().slice(0, 10);
}

export function addMonthsIso(dateIso: string, months: number): string {
  const base = dateIso ? new Date(`${dateIso}T00:00:00Z`) : new Date();
  if (Number.isNaN(base.getTime())) return '';
  base.setUTCMonth(base.getUTCMonth() + months);
  return base.toISOString().slice(0, 10);
}

export function diffDaysIso(fromIso: string, toIso: string): number {
  const a = new Date(`${fromIso}T00:00:00Z`).getTime();
  const b = new Date(`${toIso}T00:00:00Z`).getTime();
  if (Number.isNaN(a) || Number.isNaN(b)) return 0;
  return Math.round((b - a) / 86400000);
}

export function toPersianDigits(val: number | string): string {
  const digits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return String(val).replace(/\d/g, (d) => digits[Number(d)]);
}

export function computeBacklogStats(tasks: BacklogTask[]) {
  const total = tasks.length;
  const done = tasks.filter((t) => t.status === 'done').length;
  const inProgress = tasks.filter((t) => t.status === 'in_progress').length;
  const blocked = tasks.filter((t) => t.status === 'blocked').length;
  const p0Total = tasks.filter((t) => t.priority === 'P0').length;
  const p0Done = tasks.filter((t) => t.priority === 'P0' && t.status === 'done').length;
  const sprint1Total = tasks.filter((t) => t.sprintWeek === 1).length;
  const sprint1Done = tasks.filter((t) => t.sprintWeek === 1 && t.status === 'done').length;

  const byWorkstream = {} as Record<WorkstreamCode, { total: number; done: number; pct: number }>;
  const codes: WorkstreamCode[] = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'PM'];
  for (const code of codes) {
    const sub = tasks.filter((t) => t.workstream === code);
    const subDone = sub.filter((t) => t.status === 'done').length;
    byWorkstream[code] = {
      total: sub.length,
      done: subDone,
      pct: sub.length ? Math.round((subDone / sub.length) * 100) : 0,
    };
  }

  return {
    total,
    done,
    inProgress,
    blocked,
    todo: total - done - inProgress - blocked,
    pct: total ? Math.round((done / total) * 100) : 0,
    p0Total,
    p0Done,
    sprint1Total,
    sprint1Done,
    byWorkstream,
  };
}

export function computeApplicationFunnel(apps: ApplicationEntry[], todayIso = new Date().toISOString().slice(0, 10)) {
  const total = apps.length;
  const humanResponses = apps.filter(
    (a) => Boolean(a.responseDate) || ['Screening', 'Interview', 'Offer', 'Rejected'].includes(a.status),
  ).length;
  const screening = apps.filter((a) => ['Screening', 'Interview', 'Offer'].includes(a.status)).length;
  const interview = apps.filter((a) => ['Interview', 'Offer'].includes(a.status)).length;
  const offer = apps.filter((a) => a.status === 'Offer').length;
  const rejected = apps.filter((a) => a.status === 'Rejected').length;
  const noResponse = apps.filter((a) => a.status === 'No response').length;

  const dueFollowUps = apps.filter((a) => {
    if (a.status !== 'Applied') return false;
    const elapsed = diffDaysIso(a.dateApplied, todayIso);
    return elapsed >= 7 && elapsed < 21;
  });

  const staleApps = apps.filter((a) => {
    if (a.status !== 'Applied') return false;
    return diffDaysIso(a.dateApplied, todayIso) >= 21;
  });

  const responseRate = total > 0 ? Math.round((humanResponses / total) * 100) : 0;

  return {
    total,
    humanResponses,
    screening,
    interview,
    offer,
    rejected,
    noResponse,
    responseRate,
    dueFollowUps,
    staleApps,
  };
}

export function computeOpportunityScore(
  skillFit: number,
  levelFit: number,
  visaPath: number,
  freshness: number,
): number {
  const clamped =
    Math.min(4, Math.max(0, skillFit)) +
    Math.min(2, Math.max(0, levelFit)) +
    Math.min(2, Math.max(0, visaPath)) +
    Math.min(2, Math.max(0, freshness));
  return clamped;
}

export function computeExitTimeline(config: ExitPlanConfig, checklist: ExitChecklistItem[]) {
  const offerDate = config.targetOfferDate || '2027-03-15';
  const resignationDate = addDaysIso(offerDate, 7);
  const lastWorkingDay = addMonthsIso(resignationDate, config.noticePeriodMonths);
  // Visa processing estimate: NL MVV ~3-4 weeks after sponsor filing; DE TLScontact uncertain
  const targetVisaApproval = config.primaryCountry === 'NL' ? addDaysIso(offerDate, 28) : addDaysIso(offerDate, 90);
  const targetRelocationDate =
    targetVisaApproval > lastWorkingDay ? addDaysIso(targetVisaApproval, 10) : addDaysIso(lastWorkingDay, 7);

  const readinessItems = checklist.filter((i) => i.group === 'readiness');
  const readinessDone = readinessItems.filter((i) => i.done).length;
  const criticalItems = readinessItems.filter((i) => i.critical);
  const criticalDone = criticalItems.filter((i) => i.done).length;

  const docsItems = checklist.filter((i) => i.group === 'family_docs');
  const docsDone = docsItems.filter((i) => i.done).length;

  const handoverItems = checklist.filter((i) => i.group === 'handover');
  const handoverDone = handoverItems.filter((i) => i.done).length;

  const totalRunwayEur = config.savingsMonths * config.monthlyExpenseEur;
  const meetsVisaThreshold =
    config.primaryCountry === 'NL' ? config.salaryTargetEur >= 71304 : config.salaryTargetEur >= 50700;

  return {
    offerDate,
    resignationDate,
    lastWorkingDay,
    targetVisaApproval,
    targetRelocationDate,
    readinessPct: readinessItems.length ? Math.round((readinessDone / readinessItems.length) * 100) : 0,
    readinessDone,
    readinessTotal: readinessItems.length,
    criticalDone,
    criticalTotal: criticalItems.length,
    safeToResign: criticalItems.length > 0 && criticalDone === criticalItems.length,
    docsDone,
    docsTotal: docsItems.length,
    handoverDone,
    handoverTotal: handoverItems.length,
    totalRunwayEur,
    meetsVisaThreshold,
  };
}

export function escapeCsvCell(value: unknown): string {
  const s = String(value ?? '');
  if (/[",\n\r]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export function exportApplicationsCsv(apps: ApplicationEntry[]): string {
  const header = [
    'application_id',
    'date_applied',
    'opportunity_id',
    'company',
    'title',
    'country',
    'track',
    'resume_version',
    'how_applied',
    'outreach_contact',
    'status',
    'response_date',
    'next_action',
    'next_action_date',
    'notes',
  ].join(',');

  const lines = apps.map((a) =>
    [
      a.id,
      a.dateApplied,
      a.opportunityId,
      a.company,
      a.title,
      a.country,
      a.track,
      a.resumeVersion,
      a.howApplied,
      a.outreachContact,
      a.status,
      a.responseDate,
      a.nextAction,
      a.nextActionDate,
      a.notes,
    ]
      .map(escapeCsvCell)
      .join(','),
  );
  return [header, ...lines].join('\n');
}

export function exportOpportunitiesCsv(opps: Opportunity[]): string {
  const header = [
    'id',
    'priority',
    'track',
    'score',
    'title',
    'company',
    'country',
    'city',
    'work_mode',
    'level',
    'salary_info',
    'sponsorship_evidence',
    'ind_sponsor',
    'posted',
    'verified_on',
    'source_url',
    'official_url',
    'you_match',
    'you_miss',
    'status',
  ].join(',');

  const lines = opps.map((o) =>
    [
      o.id,
      o.priority,
      o.track,
      o.score,
      o.title,
      o.company,
      o.country,
      o.city,
      o.workMode,
      o.level,
      o.salaryInfo,
      o.sponsorshipEvidence,
      o.indSponsor,
      o.posted,
      o.verifiedOn,
      o.sourceUrl,
      o.officialUrl,
      o.youMatch,
      o.youMiss,
      o.status,
    ]
      .map(escapeCsvCell)
      .join(','),
  );
  return [header, ...lines].join('\n');
}

export function exportWeeklyLogMarkdown(logs: WeeklyLogEntry[], apps: ApplicationEntry[]): string {
  const header = `# یادداشت هفتگی و شاخص‌ها

| هفته (پایان) | مجموع درخواست | پیام مستقیم | آگهی مرورشده | ساعت |
|---|---|---|---|---|
`;
  const rows = logs
    .map(
      (l) => `| ${l.weekEnd} | ${apps.length} | ${l.directMessages} | ${l.jobsReviewed} | ${l.hoursSpent} |`,
    )
    .join('\n');

  const blocks = logs
    .map(
      (l) => `## هفته منتهی به ${l.weekEnd}
\`\`\`
درخواست این هفته: ${l.appliedThisWeek}
پاسخ‌های دریافتی و مرحله: ${l.responses}
یک چیز یاد گرفتم: ${l.learned}
هفته‌ی آینده: ${l.nextWeek}
زمان صرف‌شده: ${l.hoursSpent} ساعت
\`\`\``,
    )
    .join('\n\n');

  return `${header}${rows}\n\n${blocks}\n`;
}

export function markdownResumeToPlainText(md: string): string {
  return md
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/^- /gm, '• ')
    .replace(/`([^`]+)`/g, '$1')
    .trim();
}

export function estimateNetSalaryInfo(grossAnnual: number, country: 'NL' | 'DE') {
  if (country === 'NL') {
    const threshold2026 = 71304; // €5,942 × 12
    const meetsThreshold = grossAnnual >= threshold2026;
    // Rough indicative effective tax rates (excluding official payroll tables)
    const approxEffectiveTaxWithRuling = 0.255; // ~27% ruling from 2027
    const approxEffectiveTaxNoRuling = 0.365;
    const netMonthlyWithRuling = Math.round((grossAnnual * (1 - approxEffectiveTaxWithRuling)) / 12);
    const netMonthlyNoRuling = Math.round((grossAnnual * (1 - approxEffectiveTaxNoRuling)) / 12);
    return {
      threshold: threshold2026,
      meetsThreshold,
      netMonthlyPrimary: netMonthlyWithRuling,
      netMonthlyAlt: netMonthlyNoRuling,
      note: 'برآورد تقریبی با طرح ۲۷٪ (سال ۲۰۲۷)؛ برای عدد دقیق از thetax.nl استفاده کنید.',
    };
  }
  const threshold = 50700; // Blaue Karte EU 2026 general (IT shortage €45,934.20)
  const meetsThreshold = grossAnnual >= threshold;
  const approxEffectiveTaxClass3 = 0.31; // married single-earner estimate
  const approxEffectiveTaxClass1 = 0.40;
  return {
    threshold,
    meetsThreshold,
    netMonthlyPrimary: Math.round((grossAnnual * (1 - approxEffectiveTaxClass3)) / 12),
    netMonthlyAlt: Math.round((grossAnnual * (1 - approxEffectiveTaxClass1)) / 12),
    note: 'برآورد تقریبی آلمان (کلاس مالیاتی ۳ متاهل در برابر کلاس ۱ مجرد).',
  };
}

export function triggerDownload(filename: string, content: string, mimeType = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function summarizeStateForBadge(state: AppState) {
  return {
    tasksDone: state.tasks.filter((t) => t.status === 'done').length,
    appsCount: state.applications.length,
    oppsCount: state.opportunities.length,
  };
}
