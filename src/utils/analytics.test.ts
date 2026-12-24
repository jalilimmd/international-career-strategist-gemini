import assert from 'node:assert/strict';
import test from 'node:test';
import {
  addDaysIso,
  addMonthsIso,
  computeApplicationFunnel,
  computeBacklogStats,
  computeExitTimeline,
  computeOpportunityScore,
  escapeCsvCell,
  estimateNetSalaryInfo,
  exportApplicationsCsv,
  markdownResumeToPlainText,
} from './analytics';
import { createBaselineState, mergeImportedState, validateAndMigrateState } from './storage';

test('date helpers compute follow-up and notice period correctly', () => {
  assert.equal(addDaysIso('2026-12-23', 7), '2026-12-30');
  assert.equal(addMonthsIso('2027-03-22', 2), '2027-05-22');
});

test('computeBacklogStats accurately aggregates progress and workstreams', () => {
  const base = createBaselineState();
  const stats = computeBacklogStats(base.tasks);
  assert.equal(stats.total, base.tasks.length);
  assert.equal(stats.done, 3); // A-01, B-05, C-01
  assert.equal(stats.byWorkstream.A.done, 1);
  assert.equal(stats.byWorkstream.C.done, 1);
});

test('computeApplicationFunnel tracks follow-up queue and stale apps', () => {
  const apps = [
    {
      id: 'APP-1', dateApplied: '2026-12-10', opportunityId: 'NL-01', company: 'Manychat',
      title: 'Senior Security Engineer', country: 'NL' as const, track: 'AppSec',
      resumeVersion: 'v12', howApplied: 'ATS', outreachContact: '', status: 'Applied' as const,
      responseDate: '', nextAction: 'Follow up', nextActionDate: '2026-12-17', notes: '',
    },
    {
      id: 'APP-2', dateApplied: '2026-12-01', opportunityId: 'DE-01', company: 'Bonial',
      title: 'DevSecOps', country: 'DE' as const, track: 'DevSecOps',
      resumeVersion: 'v12', howApplied: 'ATS', outreachContact: '', status: 'Screening' as const,
      responseDate: '2026-12-05', nextAction: 'Prepare stories', nextActionDate: '2026-12-24', notes: '',
    },
    {
      id: 'APP-3', dateApplied: '2026-11-25', opportunityId: 'NL-02', company: 'Polarsteps',
      title: 'Security Engineer', country: 'NL' as const, track: 'AppSec',
      resumeVersion: 'v12', howApplied: 'ATS', outreachContact: '', status: 'Applied' as const,
      responseDate: '', nextAction: 'Close', nextActionDate: '2026-12-16', notes: '',
    },
  ];
  const funnel = computeApplicationFunnel(apps, '2026-12-23');
  assert.equal(funnel.total, 3);
  assert.equal(funnel.humanResponses, 1);
  assert.equal(funnel.screening, 1);
  assert.equal(funnel.dueFollowUps.length, 1);
  assert.equal(funnel.dueFollowUps[0].id, 'APP-1');
  assert.equal(funnel.staleApps.length, 1);
  assert.equal(funnel.staleApps[0].id, 'APP-3');
});

test('computeOpportunityScore clamps each criterion cleanly', () => {
  assert.equal(computeOpportunityScore(4, 2, 2, 2), 10);
  assert.equal(computeOpportunityScore(9, 5, -1, 2), 8);
});

test('computeExitTimeline marks safeToResign only when all critical gates are done', () => {
  const base = createBaselineState();
  const initial = computeExitTimeline(base.exitConfig, base.exitChecklist);
  assert.equal(initial.safeToResign, false);
  assert.equal(initial.meetsVisaThreshold, true);

  const completedChecklist = base.exitChecklist.map((item) =>
    item.group === 'readiness' && item.critical ? { ...item, done: true } : item,
  );
  const ready = computeExitTimeline(base.exitConfig, completedChecklist);
  assert.equal(ready.safeToResign, true);
});

test('CSV escaping and export follow RFC 4180', () => {
  assert.equal(escapeCsvCell('Berlin, Germany'), '"Berlin, Germany"');
  assert.equal(escapeCsvCell('He said "hi"'), '"He said ""hi"""');
  const csv = exportApplicationsCsv([
    {
      id: 'APP-1', dateApplied: '2026-12-23', opportunityId: 'NL-01', company: 'Manychat',
      title: 'Senior, Security', country: 'NL', track: 'AppSec', resumeVersion: 'v12',
      howApplied: 'ATS', outreachContact: 'Jane', status: 'Applied', responseDate: '',
      nextAction: 'Follow up', nextActionDate: '2026-12-30', notes: 'Line 1\nLine 2',
    },
  ]);
  assert.ok(csv.includes('"Senior, Security"'));
  assert.ok(csv.includes('"Line 1\nLine 2"'));
});

test('salary estimator enforces NL and DE 2026 thresholds', () => {
  assert.equal(estimateNetSalaryInfo(65000, 'NL').meetsThreshold, false);
  assert.equal(estimateNetSalaryInfo(72000, 'NL').meetsThreshold, true);
  assert.equal(estimateNetSalaryInfo(65000, 'DE').meetsThreshold, true);
  assert.equal(estimateNetSalaryInfo(49000, 'DE').meetsThreshold, false);
});

test('validateAndMigrateState rejects invalid payloads and preserves valid edits', () => {
  assert.equal(validateAndMigrateState(null), null);
  assert.equal(validateAndMigrateState({ hello: 'world' }), null);
  const base = createBaselineState();
  base.tasks[0].note = 'updated note';
  const migrated = validateAndMigrateState(base);
  assert.ok(migrated);
  assert.equal(migrated.tasks[0].note, 'updated note');
});

test('mergeImportedState combines records without dropping existing items', () => {
  const current = createBaselineState();
  current.applications.push({
    id: 'APP-1', dateApplied: '2026-12-23', opportunityId: 'NL-01', company: 'Manychat',
    title: 'AppSec', country: 'NL', track: 'AppSec', resumeVersion: 'v12', howApplied: 'ATS',
    outreachContact: '', status: 'Applied', responseDate: '', nextAction: '', nextActionDate: '', notes: '',
  });
  const incoming = createBaselineState();
  incoming.applications.push({
    id: 'APP-2', dateApplied: '2026-12-24', opportunityId: 'DE-01', company: 'Bonial',
    title: 'DevSecOps', country: 'DE', track: 'DevSecOps', resumeVersion: 'v12', howApplied: 'ATS',
    outreachContact: '', status: 'Applied', responseDate: '', nextAction: '', nextActionDate: '', notes: '',
  });
  const merged = mergeImportedState(current, incoming);
  assert.equal(merged.applications.length, 2);
});

test('markdownResumeToPlainText strips headings and bold markers cleanly', () => {
  const plain = markdownResumeToPlainText('## Summary\n**Senior Engineer**\n- Splunk');
  assert.equal(plain, 'Summary\nSenior Engineer\n• Splunk');
});
