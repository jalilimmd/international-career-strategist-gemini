export type ViewId =
  | 'overview'
  | 'roadmap'
  | 'backlog'
  | 'opportunities'
  | 'applications'
  | 'weekly'
  | 'assets'
  | 'market'
  | 'storage';

export type TaskPriority = 'P0' | 'P1' | 'P2' | 'P3';
export type TaskStatus = 'todo' | 'in_progress' | 'blocked' | 'done';

export type WorkstreamCode =
  | 'A'
  | 'B'
  | 'C'
  | 'D'
  | 'E'
  | 'F'
  | 'G'
  | 'H'
  | 'I'
  | 'PM';

export interface BacklogTask {
  id: string;
  code: string;
  workstream: WorkstreamCode;
  title: string;
  description: string;
  priority: TaskPriority;
  durationMinutes: number;
  prerequisite: string;
  output: string;
  doneCriteria: string;
  status: TaskStatus;
  recurring?: 'weekly' | 'monthly' | 'rule';
  sprintWeek?: 1 | 2;
  note?: string;
}

export interface Opportunity {
  id: string;
  priority: number;
  track: string;
  score: number;
  title: string;
  company: string;
  country: 'NL' | 'DE';
  city: string;
  workMode: string;
  level: string;
  salaryInfo: string;
  sponsorshipEvidence: string;
  indSponsor: string;
  posted: string;
  verifiedOn: string;
  sourceUrl: string;
  officialUrl: string;
  youMatch: string;
  youMiss: string;
  status: string;
  angle?: string;
}

export interface TargetCompany {
  company: string;
  country: string;
  category: string;
  indSponsor: string;
  hiringSignal: string;
  priority: number;
  note: string;
}

export interface DiscoveredJob {
  firstSeen: string;
  country: string;
  board: string;
  title: string;
  company: string;
  location: string;
  url: string;
  promoted?: boolean;
  dismissed?: boolean;
}

export type ApplicationStatus =
  | 'Applied'
  | 'Screening'
  | 'Interview'
  | 'Offer'
  | 'Rejected'
  | 'No response'
  | 'Withdrawn';

export interface ApplicationEntry {
  id: string;
  dateApplied: string;
  opportunityId: string;
  company: string;
  title: string;
  country: 'NL' | 'DE' | 'EU';
  track: string;
  resumeVersion: string;
  howApplied: string;
  outreachContact: string;
  status: ApplicationStatus;
  responseDate: string;
  nextAction: string;
  nextActionDate: string;
  notes: string;
}

export interface WeeklyLogEntry {
  id: string;
  weekEnd: string;
  appliedThisWeek: string;
  responses: string;
  learned: string;
  nextWeek: string;
  hoursSpent: number;
  jobsReviewed: number;
  directMessages: number;
}

export interface MetricDefenseRow {
  id: string;
  claim: string;
  issue: string;
  evidenceNeeded: string;
  fallback: string;
  whatCounted: string;
  beforeVal: string;
  afterVal: string;
  intervention: string;
  source: string;
  finalBulletEn: string;
  status: 'pending' | 'verified' | 'dropped';
}

export interface AuditItem {
  id: string;
  area: 'github' | 'linkedin' | 'resume';
  finding: string;
  impact: string;
  fix: string;
  priority: 'فوری' | 'مهم' | 'متوسط';
  done: boolean;
}

export interface ExitChecklistItem {
  id: string;
  group: 'readiness' | 'family_docs' | 'handover';
  title: string;
  detail: string;
  owner: string;
  done: boolean;
  critical?: boolean;
}

export interface ExitPlanConfig {
  targetOfferDate: string;
  noticePeriodMonths: number;
  savingsMonths: number;
  monthlyExpenseEur: number;
  salaryFloorEur: number;
  salaryTargetEur: number;
  primaryCountry: 'NL' | 'DE';
  passportSelfExpiry: string;
  passportSpouseExpiry: string;
  passportChildExpiry: string;
  anabinImamReza: string;
  anabinAzadMashhad: string;
  tlsRegistrationRef: string;
  relocationNotes: string;
}

export interface ScheduleBlock {
  id: string;
  day: string;
  title: string;
  minutes: number;
  compressedMinutes: number;
  task: string;
  output: string;
  doneThisWeek: boolean;
}

export interface AppState {
  schemaVersion: number;
  lastSavedAt: string;
  theme: 'light' | 'dark';
  compressedWeekMode: boolean;
  tasks: BacklogTask[];
  opportunities: Opportunity[];
  targets: TargetCompany[];
  discoveredJobs: DiscoveredJob[];
  applications: ApplicationEntry[];
  weeklyLogs: WeeklyLogEntry[];
  metricsDefense: MetricDefenseRow[];
  auditItems: AuditItem[];
  exitChecklist: ExitChecklistItem[];
  exitConfig: ExitPlanConfig;
  scheduleBlocks: ScheduleBlock[];
  resumeMarkdown: string;
  selectedOptionalBullets: string[];
  activeAlerts: Array<{
    id: string;
    source: string;
    query: string;
    date: string;
  }>;
}
