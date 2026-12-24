import type {
  AuditItem,
  ExitChecklistItem,
  ExitPlanConfig,
  MetricDefenseRow,
  ScheduleBlock,
} from '../types';

export const RESUME_V12_DEFAULT = `# Mohammad Jalili

**Senior Security Engineer | DevSecOps · Application Security · SIEM & Detection**

Mashhad, Iran | +98 915 992 8122 | jalili.mmd@gmail.com | linkedin.com/in/jalilimhmd | github.com/jalilimmd

Open to relocation to the Netherlands or Germany (requires employer-sponsored work authorization) | Available for on-site or hybrid roles | Notice period: 2–3 months

## Summary

Security engineer with 10 years of experience in fintech, hosting and enterprise IT. I currently own security engineering at a fintech platform: a production Splunk cluster on Kubernetes, security controls in CI/CD, vulnerability management, privileged access and incident response. I built Splunk-based SIEM environments at three earlier companies, including a SOC with Splunk Enterprise Security, and I have led penetration tests and threat modelling for APIs, GraphQL services and identity flows. I am looking for a hands-on senior role in DevSecOps, application security, or detection and response.

## Core Skills

- **DevSecOps and AppSec:** SAST (SonarQube), DAST (Acunetix), SCA (Trivy), SBOM generation, dependency and secret scanning, CI/CD security, threat modelling, penetration test management (REST, GraphQL, Keycloak, API gateways), WAF (ModSecurity), OWASP
- **Detection and response:** Splunk Enterprise, Splunk Enterprise Security, log management and onboarding (HTTP Event Collector, Universal Forwarders), detection rules and dashboards, incident response, root-cause analysis, blameless post-mortems
- **Infrastructure and container security:** Kubernetes hardening, container security, Linux and Windows hardening, Ansible, Docker, Helm, VMware vSphere and Horizon, Hyper-V, Proxmox, OpenStack, Microsoft Azure (fundamentals)
- **Identity and access:** JumpServer PAM, RBAC, least privilege, MFA, SSO, session auditing
- **Vulnerability management:** Nessus, CVE monitoring against NVD, remediation tracking, email security (SPF, DKIM, DMARC)
- **Network and endpoint security:** FortiGate, pfSense, Kerio Control, Kaspersky Security Center, Bitdefender, DLP, disk encryption
- **Governance:** ISO/IEC 27001 and PCI DSS gap assessment, security roadmaps, security awareness

## Experience

### Senior Cybersecurity Engineer, PayRad Smart Solutions (Remote)
01/2026 – Present

- Run a production Splunk Enterprise cluster on Kubernetes (Splunk Operator, SmartStore on S3). Onboarded Kubernetes audit, CDN and VPN logs over HEC with Ansible-deployed Universal Forwarders. Redesigned retention and archiving, which stopped storage growth of about 1 TiB per month and recovered about 500 GiB.
- Lead incident response, root-cause analysis and blameless post-mortems for production incidents, including SIEM cluster outages and PAM failures, and added auto-remediation for recurring failures.
- Operate a highly available JumpServer PAM cluster (HAProxy, DR site, RDP applet hosts) that handles about 350 SSH, RDP and database sessions per week with RBAC, least privilege and full session auditing.
- Manage infrastructure vulnerabilities with Nessus and maintain a CVE watchlist for about 280 production Kubernetes components, each mapped to an NVD CPE. Assessed email security (SPF, DKIM, DMARC) and drove remediation.
- Built security into CI/CD pipelines with Trivy (SCA), SBOM generation, SonarQube (SAST) and Acunetix (DAST).
- Scoped and led penetration tests of fintech APIs, GraphQL services, Keycloak identity flows and API gateways. Validated findings and coordinated fixes with product and engineering teams.
- Ran threat modelling for the API gateway and the data analytics platform, enforced least-privilege S3 bucket policies as code, and reviewed the migration of Helm secrets to HashiCorp Vault.
- Wrote the company security roadmap and an executive briefing (DevSecOps, Kubernetes hardening, SSO/MFA, ISO 27001 and PCI DSS gap assessment) and launched a security awareness programme.

### Cybersecurity Engineer, PayPing (Tehran, Iran)
04/2023 – 12/2025

- Integrated Trivy (SCA) and SonarQube (SAST) into CI/CD pipelines so that vulnerabilities are found during development.
- Designed a clustered, multi-site Splunk environment for high-volume fintech data and built the dashboards used for security monitoring.
- Led the response to DDoS and SMS-flooding attacks and reduced their impact by tuning CDN protection rules and enforcing rate limiting.
- Ran DAST against applications and Nessus scans against infrastructure, and tracked remediation.
- Introduced MFA, PAM (JumpServer) and role-based access control for critical systems.
- Aligned the security infrastructure with the Shaparak security framework for payment services.

### Cybersecurity Consultant, AmootSoft (Remote, part-time)
04/2025 – 07/2025

- Threat-modelled a voice-based OTP service for banking clients before deployment.
- Advised operations teams on jump servers and secure credential storage, replacing shared access with least-privilege access.
- Coached engineers on secure coding and Linux DLP policies.

### Infrastructure and Security Consultant, Abrish (Mashhad, Iran, part-time)
01/2023 – 03/2025

- Assessed infrastructure risk for clients and delivered a prioritised remediation roadmap.

### SOC Engineer, OMPFinex (Tehran, Iran)
09/2022 – 04/2023

- Built a SOC from the ground up by deploying Splunk Enterprise and Splunk Enterprise Security on-premises and centralising log management.

### Security Engineer, GreenWeb Holding / Iran Server (Mashhad, Iran)
09/2020 – 09/2022

- Architected an on-premises Splunk deployment for centralised monitoring and threat detection.
- Hardened Linux and Windows server fleets and deployed layered defence (ModSecurity WAF, CXS, ClamAV, F-Secure).
- Ran incident response and forensic investigations for compromised customer services, including web shells.
- Automated configuration management with Ansible so that hardening stayed consistent across the fleet.

### Cloud and Infrastructure Engineer, Abrish (Mashhad, Iran)
07/2019 – 09/2020

- Built private cloud environments on OpenStack and VMware, including GPU-backed VDI for remote desktops and e-learning labs.
- Implemented VMware vSAN storage and Veeam backup for critical services.

### Security Engineer, Ferdowsi University of Mashhad (Mashhad, Iran)
06/2019 – 08/2020

- Managed endpoint security for more than 6,000 endpoints with Kaspersky Security Center (web and application control).

### Network and Security Engineer Team Lead, Nojan Rayaneh (Mashhad, Iran)
05/2016 – 05/2019

- Led endpoint-security services for more than 150 government and private organisations. Deployed Kaspersky, Bitdefender and Symantec solutions with ransomware protection, application control, DLP and full-disk encryption.
- Designed and secured networks with FortiGate, Kerio and pfSense firewalls and monitored them with PRTG and SolarWinds.
- Built virtualised environments on VMware and Hyper-V on HP server and SAN hardware, with Veeam backup.

### Freelance Instructor and Network Engineer (Mashhad, Iran)
05/2018 – 05/2020

- Delivered more than 500 hours of training (Kaspersky Security Center and Endpoint Security, MCSA, MCITP, HP server solutions) and built VMware, Hyper-V and Windows Server environments (Active Directory, DNS, DHCP, CA, WSUS, IIS, DFS).

## Education

- MEng, Information Security, Imam Reza International University, Mashhad, Iran, 2017
- BEng, Information Technology, Azad University of Mashhad, Mashhad, Iran, 2015

## Languages

- Persian (native), English (professional working proficiency, B2)

## Certifications

- Microsoft Certified: Azure Fundamentals (AZ-900), Microsoft, 2024
- Kaspersky Lab Certified Professional, Kaspersky, 2015
- Kaspersky Lab Certified Systems Engineer, Kaspersky, 2015

## Training

- Splunk: Infrastructure Overview, Enterprise Installation and Configuration, 7.x Fundamentals Part 1 (2021)
- Docker Training Course for the Absolute Beginner, KodeKloud (2023)
- Ethical Hacking (CEH v9) and Windows Server 2008 administration (MCITP) courses, ITCERTS (2013–2014)
`;

export const OPTIONAL_BULLETS = [
  {
    id: 'opt-cilium',
    label: 'دروازه ارزیابی NetworkPolicy (مناسب Bonial، Enpal، Zalando)',
    text: 'Designed a security evaluation gate for Kubernetes NetworkPolicy rollouts on Cilium (pre-flight checks, control run, soak period) and approved each namespace before production changes.',
  },
  {
    id: 'opt-s3',
    label: 'سیاست دسترسی S3 (مناسب Enpal، Bonial)',
    text: 'Wrote least-privilege S3-compatible bucket policies as code for about 50 buckets, replacing shared full-access roles with per-user permissions and a drift check.',
  },
  {
    id: 'opt-sbom',
    label: 'SBOM و Dependency-Track (مناسب Bonial، Manychat)',
    text: 'Introduced SBOM and CBOM governance with Trivy and Dependency-Track, tracking findings in Jira.',
  },
  {
    id: 'opt-ai-guardrails',
    label: 'گاردریل ابزارهای کدنویسی هوش مصنوعی (مناسب Moss، Manychat)',
    text: 'Defined client-side guardrails for AI coding agents used by developers: secret-egress prevention before prompts leave the machine and approval gates for production-changing actions.',
  },
  {
    id: 'opt-attack-map',
    label: 'نقشه سطح حمله (مناسب SBM Offshore، Polarsteps)',
    text: 'Built an evidence-based network and exposure map (about 470 nodes, 3,200 flows, 27 findings) from cloud inventory, firewall exports and traffic data, and turned it into a prioritised remediation backlog.',
  },
  {
    id: 'opt-scripting',
    label: 'اسکریپت‌نویسی Python و Bash (فقط در صورت تایید)',
    text: 'Wrote Python and Bash tooling for log analysis, CVE matching and CI/CD security checks.',
  },
];

export const SEED_METRICS_DEFENSE: MetricDefenseRow[] = [
  {
    id: 'm-1',
    claim: 'کاهش ۷۰٪ حادثه با Splunk ES در OMPFinex',
    issue: '«حادثه» تعریف نشده؛ نصب SIEM معمولاً کشف بیشتر می‌دهد نه حادثه کمتر.',
    evidenceNeeded: 'دفتر حادثه یا شمار تیکت در دو بازه هم‌طول',
    fallback: 'بنویسید چه ساخته شد: شمار منبع لاگ، correlation search و داشبورد.',
    whatCounted: '', beforeVal: '', afterVal: '', intervention: '', source: '', finalBulletEn: '',
    status: 'pending',
  },
  {
    id: 'm-2',
    claim: '۸۰٪ کنترل بیشتر روی شبکه',
    issue: '«کنترل» قابل شمارش نیست.',
    evidenceNeeded: 'ندارد',
    fallback: 'بنویسید لاگ‌های N سرور و دستگاه در یک SIEM متمرکز شد.',
    whatCounted: '', beforeVal: '', afterVal: '', intervention: '', source: '', finalBulletEn: '',
    status: 'pending',
  },
  {
    id: 'm-3',
    claim: 'کاهش ۶۵٪ سطح حمله با hardening (GreenWeb)',
    issue: 'معیار سطح حمله تعریف نشده است.',
    evidenceNeeded: 'شمار سرویس باز یا یافته اسکن قبل و بعد',
    fallback: 'بنویسید N سرور hardening شد و K یافته بسته شد.',
    whatCounted: '', beforeVal: '', afterVal: '', intervention: '', source: '', finalBulletEn: '',
    status: 'pending',
  },
  {
    id: 'm-4',
    claim: 'کاهش ۳۰٪ حادثه مشتری در Iran Server',
    issue: 'تعریف حادثه و بازه مقایسه نامشخص است.',
    evidenceNeeded: 'شمار حادثه مشتری در دو بازه هم‌طول',
    fallback: 'پوشش لاگ و ارتقای زمان کشف.',
    whatCounted: '', beforeVal: '', afterVal: '', intervention: '', source: '', finalBulletEn: '',
    status: 'pending',
  },
  {
    id: 'm-5',
    claim: 'کاهش ۸۵٪ بدافزار در دانشگاه فردوسی',
    issue: 'منبع گزارش روشن نیست.',
    evidenceNeeded: 'گزارش Kaspersky Security Center در دو بازه',
    fallback: 'مدیریت امنیت ۶٬۰۰۰ endpoint با کنترل وب و برنامه.',
    whatCounted: '', beforeVal: '', afterVal: '', intervention: '', source: '', finalBulletEn: '',
    status: 'pending',
  },
  {
    id: 'm-6',
    claim: 'کاهش تخمینی ۸۰٪ حادثه و ۶۰٪ نشت داده در ۱۵۰ سازمان (Nojan)',
    issue: '«تخمینی» در مصاحبه مشکل‌ساز است؛ جمع‌زدن روی ۱۵۰ مشتری قابل دفاع نیست.',
    evidenceNeeded: 'گزارش DLP در دو بازه (اگر موجود است)',
    fallback: 'استقرار DLP و رمزنگاری دیسک در ۱۵۰ سازمان.',
    whatCounted: '', beforeVal: '', afterVal: '', intervention: '', source: '', finalBulletEn: '',
    status: 'pending',
  },
  {
    id: 'm-7',
    claim: '۶۵٪ بهبود کارایی با مجازی‌سازی',
    issue: 'معیار کارایی تعریف نشده است.',
    evidenceNeeded: 'زمان راه‌اندازی یا بار CPU قبل و بعد',
    fallback: 'حذف کامل از رزومه.',
    whatCounted: '', beforeVal: '', afterVal: '', intervention: '', source: '', finalBulletEn: '',
    status: 'pending',
  },
];

export const COVER_NOTES = [
  {
    id: 'cn-manychat',
    company: 'Manychat',
    role: 'Senior Security Engineer (Application Security)',
    country: 'هلند · آمستردام',
    body: `Dear Manychat team,

I am applying for the Senior Security Engineer (Application Security) role. I have ten years in security and currently own security engineering at a fintech platform: threat modelling for an API gateway and a data platform, penetration tests of GraphQL and Keycloak flows, and vulnerability remediation across engineering teams.

What made me apply is securing the AI tools engineers use. I work with coding agents and MCP servers daily and have written our internal guardrails for them: data access, tool permissions and untrusted inputs. My CI/CD security background is Trivy, SonarQube and Acunetix; I have not run Semgrep or GitHub Advanced Security in production.

I live in Iran and would relocate to Amsterdam with visa sponsorship. I can start in two to three months.

Kind regards,
Mohammad Jalili`,
  },
  {
    id: 'cn-polarsteps',
    company: 'Polarsteps',
    role: 'Security Engineer (First in-house)',
    country: 'هلند · آمستردام',
    body: `Dear Polarsteps team,

I am applying for the Security Engineer role. It reads like the job I already do: owning security at a company, from the roadmap and threat modelling to the tools in CI and incident response.

Over ten years I have built Splunk-based SIEM environments at three companies, including a SOC, embedded Trivy, SonarQube and Acunetix into CI/CD, and coordinated penetration tests of APIs and GraphQL services. I use Claude Code and MCP servers daily, so helping a team adopt AI tooling safely is work I have already done internally. One gap: my cloud background is private cloud and basic Azure, not AWS.

I live in Iran and would relocate to Amsterdam with visa sponsorship. I can start in two to three months.

Kind regards,
Mohammad Jalili`,
  },
  {
    id: 'cn-bonial',
    company: 'Bonial (Axel Springer)',
    role: 'Security Engineer - DevSecOps',
    country: 'آلمان · برلین',
    body: `Dear Bonial team,

I am applying for the Security Engineer DevSecOps role. Your description of a team that builds security into the platform with code and pull requests, instead of a gate at the end of the pipeline, matches how I have worked for the past three years.

At PayRad I maintain Trivy, SonarQube and Acunetix in CI/CD with SBOM generation, run threat modelling and security reviews for an API gateway, and help secure a production Kubernetes cluster. Earlier I built Splunk-based monitoring and led incident response, so the on-call rotation is familiar ground. I also use AI-assisted development tools daily and have defined guardrails for their use.

I live in Iran and would relocate to Berlin with visa sponsorship, which your posting offers. I can start in two to three months.

Kind regards,
Mohammad Jalili`,
  },
];

export const OUTREACH_TEMPLATES = [
  {
    id: 'ot-recruiter',
    title: 'پیام به Recruiter یا مدیر استخدام (پس از ارسال)',
    body: `Hi [Name], I applied for [Role] yesterday. I have ten years in security and currently run security engineering at a fintech platform: Splunk on Kubernetes, SAST/DAST/SCA in CI/CD, and incident response. I would need visa sponsorship and can relocate to [City] in two to three months. Would you be open to a short call? Thanks for your time.`,
  },
  {
    id: 'ot-referral',
    title: 'درخواست Referral از کارمند شرکت هدف',
    body: `Hi [Name], I saw that [Company] is hiring a [Role]. I have worked in security engineering for ten years (Splunk, DevSecOps, incident response in fintech) and would like to apply. Before I do, may I ask two questions: is the team open to candidates who need visa sponsorship, and who is the hiring manager? I would be glad to send my CV if you are comfortable referring me. No problem if not.`,
  },
  {
    id: 'ot-followup',
    title: 'پیگیری پس از ۷ تا ۱۰ روز بدون پاسخ',
    body: `Hi [Name], a short follow-up on my application for [Role] sent on [Date]. I remain very interested, and I can share a short write-up on running Splunk on Kubernetes if that is useful. Thank you.`,
  },
  {
    id: 'ot-nl-ind',
    title: 'پرسش در تماس اول با کارفرمای هلندی (IND)',
    body: `Could you tell me whether [Company] is a recognised sponsor with the IND, and whether this role's salary meets the highly skilled migrant threshold? I would need that route, and I want to make sure I am not taking the process somewhere it cannot go.`,
  },
  {
    id: 'ot-de-81a',
    title: 'پرسش با کارفرمای آلمانی (صف تهران و بند 81a)',
    body: `I need to flag one thing early: national visa appointments at the German embassy in Tehran are currently issued through a waiting list with no published timeline. Two options might help. Does [Company] have a Dutch or other EU entity that could employ me for the same role? And would you consider the accelerated skilled-worker procedure under section 81a of the Residence Act, which has a separate appointment list?`,
  },
];

export const SEED_AUDIT_ITEMS: AuditItem[] = [
  // GitHub
  { id: 'gh-1', area: 'github', finding: 'README پیش‌فرض با جمله "learning Cloud basics"', impact: 'تناقض شدید با عنوان Senior Security Engineer', fix: 'نوشتن README سه‌خطی حرفه‌ای + راه تماس', priority: 'فوری', done: false },
  { id: 'gh-2', area: 'github', finding: 'مکان پروفایل Amsterdam است ولی رزومه Mashhad', impact: 'ناسازگاری و ریسک بی‌اعتمادی در بررسی', fix: 'مکان واقعی (Mashhad, Iran) و اشاره به relocation در bio', priority: 'فوری', done: false },
  { id: 'gh-3', area: 'github', finding: '۲۰ مخزن عمومی که بیشتر fork و ابزارهای دور زدن فیلترند', impact: 'پیام غیرحرفه‌ای برای مدیر استخدام اروپایی', fix: 'آرشیو یا مخفی‌کردن forkها و سنجاق‌کردن ۱ تا ۳ مخزن امنیتی', priority: 'فوری', done: false },
  { id: 'gh-4', area: 'github', finding: 'فیلد bio خالی، بدون مخزن سنجاق‌شده و غلط املایی automatation', impact: 'ظاهر نیمه‌کاره پروفایل', fix: 'نوشتن bio یک‌خطی و حذف غلط املایی', priority: 'فوری', done: false },
  { id: 'gh-5', area: 'github', finding: 'مخازن jalilimmd.github.io و Security-Checks-for-Webservers ناتمام‌اند', impact: 'از دست دادن فرصت اولین نمونه‌کار', fix: 'تمیزکردن README و سنجاق‌کردن', priority: 'مهم', done: false },
  { id: 'gh-6', area: 'github', finding: 'لینک jalili.carrd.co در بررسی باز نشد', impact: 'لینک مرده در پروفایل', fix: 'بررسی وضعیت یا حذف لینک', priority: 'متوسط', done: false },

  // LinkedIn
  { id: 'li-1', area: 'linkedin', finding: 'تیتر شعارگونه بدون کلیدواژه جست‌وجو', impact: 'فقط ۲۰ بار دیده‌شدن در جست‌وجوی هفته گذشته', fix: 'جایگزینی با: Senior Security Engineer | DevSecOps, AppSec & SIEM (Splunk)...', priority: 'فوری', done: false },
  { id: 'li-2', area: 'linkedin', finding: 'بخش About نوشته "over 8 years" ولی رزومه ۱۰ سال است', impact: 'ناسازگاری مستقیم با رزومه', fix: 'جایگزینی با متن ۳ بندی جدید (۱۰ سال سابقه)', priority: 'فوری', done: false },
  { id: 'li-3', area: 'linkedin', finding: 'عنوان فعلی متفاوت با رزومه', impact: 'ناهماهنگی در بررسی سوابق', fix: 'یکسان‌سازی به Senior Cybersecurity Engineer', priority: 'مهم', done: false },
  { id: 'li-4', area: 'linkedin', finding: 'Open to work ناقص است و نیاز به ویزا ذکر نشده', impact: 'هدر رفتن تماس‌های نامرتبط', fix: '۵ شهر هدف: Amsterdam, Berlin, Munich, Hamburg, Cologne + توضیح نیاز به ویزا', priority: 'مهم', done: false },
  { id: 'li-5', area: 'linkedin', finding: 'فعالیت یک سال گذشته عمدتاً بازنشر بوده', impact: 'نشانه‌ی تخصص برای سطح سینیور دیده نمی‌شود', fix: 'انتشار ماهی یک پست فنی کوتاه از هفته ۴', priority: 'متوسط', done: false },
  { id: 'li-6', area: 'linkedin', finding: 'فهرست گواهینامه‌ها شفاف و با نام صادرکننده است (۱۰ مورد)', impact: 'نقطه قوت پروفایل', fix: 'حفظ بدون تغییر (CEH v9 فقط با ذکر ITCERTS)', priority: 'متوسط', done: true },
];

export const SEED_EXIT_CHECKLIST: ExitChecklistItem[] = [
  // Safe Exit Readiness Gate
  { id: 'ex-1', group: 'readiness', title: 'امضای قرارداد رسمی کار با کارفرمای اسپانسر', detail: 'پیش از هرگونه اعلام استعفا، قرارداد نهایی با حقوق بالای آستانه (هلند €71,304 یا آلمان €50,700) امضا شده باشد.', owner: 'محمد', done: false, critical: true },
  { id: 'ex-2', group: 'readiness', title: 'تایید مسیر ویزا و ثبت درخواست MVV / 81a', detail: 'برای هلند: تایید قرار داشتن شرکت در فهرست IND و شروع پرونده MVV. برای آلمان: پیش‌تایید ZAV / بند 81a یا انتقال قرارداد به نهاد هلندی.', owner: 'کارفرما / محمد', done: false, critical: true },
  { id: 'ex-3', group: 'readiness', title: 'ذخیره نقدینگی انتقال و ۳ ماه نخست خانواده', detail: 'تامین هزینه پرواز ۳ نفره، ودیعه مسکن (معمولاً ۲ ماه اجاره)، وسایل اولیه و هزینه ثبت‌نام‌های اولیه.', owner: 'خانواده', done: false, critical: true },
  { id: 'ex-4', group: 'readiness', title: 'بررسی و تایید تاریخ شروع واقعی (۲ تا ۳ ماه پس از امضا)', detail: 'هماهنگی مکتوب مهلت ترک کار فعلی با تاریخ شروع قرارداد جدید و بازه صدور چسب ویزا.', owner: 'محمد / HR جدید', done: false },
  { id: 'ex-5', group: 'readiness', title: 'محاسبه حقوق خالص و توافق بر برنامه مالی خانواده', detail: 'مقایسه هزینه زندگی آمستردام یا برلین برای خانواده ۳ نفره (با در نظر گرفتن کاهش معافیت ۳۰٪ هلند به ۲۷٪ در ۲۰۲۷).', owner: 'خانواده', done: false },

  // Family & Immigration Docs
  { id: 'fd-1', group: 'family_docs', title: 'کنترل اعتبار گذرنامه (محمد، همسر، فرزند)', detail: 'حداقل ۱۸ ماه اعتبار باقی‌مانده؛ ثبت تاریخ انقضای هر ۳ گذرنامه.', owner: 'محمد', done: true },
  { id: 'fd-2', group: 'family_docs', title: 'بررسی anabin و شروع گواهی ZAB (در صورت نیاز آلمان)', detail: 'دانشگاه بین‌المللی امام رضا و دانشگاه آزاد مشهد (زمان پردازش ۳ تا ۶ ماه).', owner: 'محمد', done: false, critical: true },
  { id: 'fd-3', group: 'family_docs', title: 'ترجمه رسمی و تایید دانشنامه‌ها و ریزنمرات', detail: 'تایید دادگستری و وزارت امور خارجه (و لگالایز سفارت حسب کشور).', owner: 'دارالترجمه', done: false },
  { id: 'fd-4', group: 'family_docs', title: 'ترجمه رسمی گواهی ازدواج (برای مجوز همراه همسر)', detail: 'در هلند درخواست همسر و فرزند معمولاً هم‌زمان با MVV اصلی ارسال می‌شود.', owner: 'دارالترجمه', done: false },
  { id: 'fd-5', group: 'family_docs', title: 'ترجمه رسمی شناسنامه و گواهی تولد فرزند ۳ ساله', detail: 'شامل سوابق واکسیناسیون برای مهدکودک/درمان در اروپا.', owner: 'دارالترجمه', done: false },
  { id: 'fd-6', group: 'family_docs', title: 'گواهی عدم سوءپیشینه (VOG / Police Clearance)', detail: 'ترجمه رسمی و بررسی اعتبار زمانی پیش از تحویل.', owner: 'محمد / همسر', done: false },
  { id: 'fd-7', group: 'family_docs', title: 'ثبت‌نام لیست انتظار TLScontact تهران', detail: 'برای باز نگه داشتن گزینه آلمان بدون اتلاف وقت.', owner: 'محمد', done: false },

  // Job Exit & Handover (2–3 months notice)
  { id: 'ho-1', group: 'handover', title: 'تهیه نامه رسمی استعفا و توافق بر تاریخ آخرین روز کاری', detail: 'ارسال فقط پس از امضای قرارداد جدید و تایید اولیه ویزا.', owner: 'محمد', done: false, critical: true },
  { id: 'ho-2', group: 'handover', title: 'مستندسازی معماری کلاستر Splunk روی Kubernetes', detail: 'راهنمای SmartStore، HEC، retention policy و عیب‌یابی برای نفر جایگزین.', owner: 'محمد', done: false },
  { id: 'ho-3', group: 'handover', title: 'مستندسازی JumpServer PAM، CI/CD و CVE watchlist', detail: 'تحویل چک‌لیست نگهداری و رویه‌های Incident Response.', owner: 'محمد', done: false },
  { id: 'ho-4', group: 'handover', title: 'پاک‌سازی امن و انتقال دسترسی‌ها و کلیدهای سرویس', detail: 'چرخش اعتبارنامه‌های مشترک و لغو دسترسی‌های شخصی در روز پایانی.', owner: 'محمد / DevOps', done: false },
  { id: 'ho-5', group: 'handover', title: 'دریافت نامه سابقه کار انگلیسی (Reference Letter)', detail: 'با تاریخ دقیق، عنوان شغلی و شرح کوتاه مسئولیت‌ها برای سوابق اروپایی.', owner: 'HR فعلی', done: false },
  { id: 'ho-6', group: 'handover', title: 'حفظ ارتباط حرفه‌ای و خداحافظی محترمانه با تیم', detail: 'لینکدین و recommendation از مدیر یا همکاران کلیدی.', owner: 'محمد', done: false },
];

export const SEED_EXIT_CONFIG: ExitPlanConfig = {
  targetOfferDate: '2027-03-15',
  noticePeriodMonths: 2,
  savingsMonths: 4,
  monthlyExpenseEur: 3200,
  salaryFloorEur: 65000,
  salaryTargetEur: 85000,
  primaryCountry: 'NL',
  passportSelfExpiry: '',
  passportSpouseExpiry: '',
  passportChildExpiry: '',
  anabinImamReza: 'در حال بررسی',
  anabinAzadMashhad: 'در حال بررسی',
  tlsRegistrationRef: '',
  relocationNotes: 'هلند اولویت اول است (سفارت تهران برای MVV فعال است؛ حدود ۱۰ روز کاری). آلمان اولویت دوم و با تمرکز بر شرکت‌های دارای نهاد هلندی یا بند 81a.',
};

export const SEED_SCHEDULE: ScheduleBlock[] = [
  { id: 'sch-sat', day: 'شنبه', title: 'غربالگری آگهی‌ها', minutes: 45, compressedMinutes: 30, task: 'اجرای discover_jobs.py، مرور خبرنامه، سنجش آگهی‌های تازه و ۱۰ دقیقه تعامل لینکدین', output: 'آگهی‌های تازه در فرصت‌ها', doneThisWeek: false },
  { id: 'sch-mon', day: 'دوشنبه', title: 'درخواست اول هفته', minutes: 60, compressedMinutes: 60, task: 'تنظیم رزومه، بازنویسی یادداشت همراه، ارسال و ثبت در CRM', output: '۱ ردیف در درخواست‌ها', doneThisWeek: false },
  { id: 'sch-tue', day: 'سه‌شنبه', title: 'دارایی‌های حرفه‌ای', minutes: 60, compressedMinutes: 60, task: 'هفته ۱ تا ۴: رزومه، لینکدین، GitHub. بعدتر: نمونه‌کار یا آزمایشگاه ابر', output: 'پیشرفت ۱ کار بک‌لاگ', doneThisWeek: false },
  { id: 'sch-thu', day: 'پنجشنبه', title: 'درخواست دوم و پیام', minutes: 75, compressedMinutes: 0, task: 'یک درخواست دیگر، یک پیام مستقیم به مدیر استخدام و پیگیری‌های ۷ روزه', output: '۱ درخواست + ۱ پیام', doneThisWeek: false },
  { id: 'sch-fri', day: 'جمعه', title: 'مرور و ثبت شاخص‌ها', minutes: 20, compressedMinutes: 15, task: 'ثبت ۵ خط یادداشت هفتگی، ساعت صرف‌شده و پاسخ‌های دریافتی', output: 'ردیف جدید در گزارش هفتگی', doneThisWeek: false },
];

export const SKILL_DEMAND_DATA = [
  { skill: 'ابر عمومی (AWS / Azure / GCP)', demand: 13, total: 17, status: 'gap', label: 'ضعیف — بزرگ‌ترین شکاف' },
  { skill: 'تشخیص، SIEM و پاسخ به حادثه', demand: 12, total: 17, status: 'strong', label: 'قوی (Splunk روی K8s)' },
  { skill: 'زبان اسکریپت (Python / Go / Bash)', demand: 10, total: 17, status: 'medium', label: 'متوسط — در رزومه کم‌رنگ' },
  { skill: 'امنیت AI و LLM', demand: 8, total: 17, status: 'building', label: 'در حال شکل‌گیری' },
  { skill: 'امنیت CI/CD (SAST/DAST/SCA)', demand: 7, total: 17, status: 'strong', label: 'قوی' },
  { skill: 'مهارت Threat Modelling', demand: 7, total: 17, status: 'strong', label: 'قوی' },
  { skill: 'امنیت Kubernetes و Container', demand: 5, total: 17, status: 'strong', label: 'قوی' },
  { skill: 'ابزار IaC و Terraform', demand: 5, total: 17, status: 'gap', label: 'ضعیف' },
  { skill: 'EDR / XDR و هویت SaaS', demand: 4, total: 17, status: 'gap', label: 'ضعیف' },
  { skill: 'مدرک دانشگاهی', demand: 1, total: 17, status: 'strong', label: 'دارید (ارشد امنیت)' },
  { skill: 'گواهینامه (به‌عنوان شرط الزامی)', demand: 0, total: 17, status: 'strong', label: 'فعلاً نیاز به هزینه نیست' },
];

export const EXPERIENCE_TIERS = [
  {
    tier: 'تجربه تولیدی (مالکیت عملیاتی)',
    confidence: 'اطمینان بالا',
    items: 'کلاستر Splunk Enterprise روی Kubernetes (Operator و SmartStore)، ورود لاگ با HEC، Universal Forwarder با Ansible، سیاست نگهداری لاگ؛ Splunk ES و راه‌اندازی SOC؛ پاسخ به حادثه و post-mortem؛ JumpServer PAM (HA، RBAC، audit جلسه)؛ مدیریت آسیب‌پذیری با Nessus و CVE watchlist؛ Trivy، SonarQube، Acunetix و SBOM در CI/CD؛ مدیریت pentest؛ threat modelling؛ امنیت ایمیل؛ hardening لینوکس و ویندوز؛ VMware، Hyper-V، Proxmox، OpenStack؛ FortiGate، pfSense، Kerio؛ Kaspersky و Bitdefender؛ DLP؛ رهبری تیم ۲۰۱۶ تا ۲۰۱۹.',
  },
  {
    tier: 'تجربه پروژه‌ای یا کم‌عمق',
    confidence: 'اطمینان متوسط',
    items: 'امنیت Kubernetes (NetworkPolicy با Cilium، Helm، انتقال secrets به Vault)، سیاست least-privilege برای S3، Docker، ELK و Graylog، تست Keycloak و GraphQL، Microsoft Azure (دارای AZ-900 بدون استفاده تولیدی به‌علت تحریم)، WAF متن‌باز (Coraza با APISIX)، Dependency-Track، guardrail برای ابزارهای کدنویسی هوش مصنوعی.',
  },
  {
    tier: 'دانش نظری یا در حال یادگیری',
    confidence: 'صادقانه بگویید ندارید',
    items: 'امنیت LLM و agent در مقیاس تولید، AWS و GCP، Terraform، EDR و XDR، Python و Go در سطح کد تولیدی، زبان آلمانی و هلندی.',
  },
];

export const PORTFOLIO_OPTIONS = [
  {
    id: 'pf-1',
    title: 'تولیدکننده CVE Watchlist برای imageهای Kubernetes',
    why: 'دقیقاً مشابه کار واقعی شما؛ کوچک، تمام‌شدنی و مرتبط با موضوع supply chain و SBOM.',
    effort: '۲ جلسه ۹۰ دقیقه‌ای',
    fits: 'Bonial، SBM Offshore، Polarsteps',
    recommended: true,
  },
  {
    id: 'pf-2',
    title: 'اسکن‌کننده نشت secret در لایه‌های cache ساخت و لاگ',
    why: 'نمایش عملی DevSecOps که کمتر کسی نمونه عمومی دارد.',
    effort: '۳ جلسه',
    fits: 'Bonial، Manychat، Enpal',
    recommended: false,
  },
  {
    id: 'pf-3',
    title: 'یادداشت طراحی Splunk روی Kubernetes (نگهداری و آرشیو)',
    why: 'تجربه بسیار کمیاب با کد کم و اسکریپت برآورد حجم.',
    effort: '۱ جلسه نوشتن',
    fits: '1GLOBAL، Moss، Zalando',
    recommended: false,
  },
];

export const SOURCES_LIST = [
  { id: 1, title: 'جدول مبالغ موردنیاز IND برای ۲۰۲۶ (HSM و Blue Card)', tag: 'تایید', group: 'ویزا', url: 'https://ind.nl/en/required-amounts-income-requirements' },
  { id: 2, title: 'صفحه مجوز کار kennismigrant در IND', tag: 'تایید', group: 'ویزا', url: 'https://ind.nl/en/residence-permits/work/highly-skilled-migrant' },
  { id: 3, title: 'فهرست عمومی اسپانسرهای IND (به‌روزرسانی ۱ دسامبر ۲۰۲۶)', tag: 'تایید', group: 'ویزا', url: 'https://ind.nl/en/public-register-recognised-sponsors/public-register-work' },
  { id: 4, title: 'درخواست MVV در ایران (سفارت هلند تهران — ۱۰ روز کاری)', tag: 'تایید', group: 'ویزا', url: 'https://www.netherlandsworldwide.nl/visa-the-netherlands/mvv-long-stay/apply-iran' },
  { id: 6, title: 'طرح مالیاتی ۳۰٪ هلند (کاهش به ۲۷٪ از ۲۰۲۷)', tag: 'تایید', group: 'مالیات', url: 'https://business.gov.nl/staff/employing-staff/the-expat-scheme-30-percent-ruling-in-the-netherlands/' },
  { id: 8, title: 'سامانه وقت وزارت خارجه آلمان برای تهران (TLScontact)', tag: 'تایید', group: 'ویزا', url: 'https://service2.diplo.de/rktermin/extern/choose_realmList.do?locationCode=tehe&request_locale=en' },
  { id: 9, title: 'وضعیت صف ویزای تهران (۲۳٬۷۰۰ نفر منتظر)', tag: 'گزارش', group: 'ویزا', url: 'https://schengennotify.tech/articles/germany-visa-appointment-tehran' },
  { id: 13, title: 'آستانه حقوق Blaue Karte در ۲۰۲۶ (€50,700 / €45,934.20)', tag: 'گزارش', group: 'ویزا', url: 'https://triad-vision.de/de/guides/blaue-karte-eu' },
  { id: 16, title: 'تحریم‌های اتحادیه اروپا علیه ایران (آیین‌نامه ۲۰۲۵/۱۹۷۵)', tag: 'تایید', group: 'تحریم', url: 'https://www.bafa.de/DE/Aussenwirtschaft/Ausfuhrkontrolle/Embargos/Iran/Restriktive_Massnahmen_Iran/restriktive_massnahmen_iran_node.html' },
  { id: 18, title: 'حقوق مشاغل فناوری برلین (Entgeltatlas)', tag: 'گزارش', group: 'حقوق', url: 'https://tech-gehalt.de/tech-gehalt-berlin/' },
  { id: 20, title: 'حقوق مهندس امنیت در هلند ۲۰۲۶ (Senior: €70k–99k)', tag: 'گزارش', group: 'حقوق', url: 'https://chaseitrecruitment.nl/tools/salaris/security-engineer/' },
  { id: 24, title: 'آگهی‌های انگلیسی‌زبان امنیت سایبری در آلمان (۱۱۲ آگهی)', tag: 'تایید', group: 'آگهی', url: 'https://www.englishjobsingermany.com/germany/security' },
  { id: 25, title: 'آگهی‌های انگلیسی‌زبان امنیت سایبری در هلند (۶۴ آگهی)', tag: 'تایید', group: 'آگهی', url: 'https://www.englishjobsinnetherlands.com/netherlands/security' },
  { id: 51, title: 'افزونه رایگان پرکردن فرم Simplify Copilot', tag: 'تایید', group: 'ابزار', url: 'https://simplify.jobs/copilot' },
  { id: 66, title: 'ماشین‌حساب حقوق خالص هلند (thetax.nl)', tag: 'تایید', group: 'مالیات', url: 'https://thetax.nl/' },
];

export const REJECTION_DIAGNOSTICS = [
  { signal: 'هیچ پاسخی نمی‌آید', cause: 'فیلتر اول: مکان و مجوز کار، یا تطبیق کلیدواژه', action: 'مکان و وضعیت ویزا را صریح بنویسید؛ کلیدواژه‌های تیتر و خلاصه را با آگهی هماهنگ کنید.' },
  { signal: 'پیام recruiter می‌آید ولی تماس اول نه', cause: 'انتظار حقوق یا زمان‌بندی جابه‌جایی', action: 'در پاسخ اول بازه حقوق و آمادگی برای تماس ویدیویی را شفاف اعلام کنید.' },
  { signal: 'تماس اول هست، مصاحبه فنی نه', cause: 'روایت یا ابهام درباره ویزا', action: 'ضبط‌های معرفی را مرور کنید؛ پاسخ وضعیت ویزا را کوتاه و مطمئن بگویید.' },
  { signal: 'مصاحبه فنی هست، پیشنهاد نه', cause: 'کمبود یک مهارت مشخص فنی', action: 'همان مهارت را به بک‌لاگ اضافه و در یادداشت بعدی با شاهد جدید پوشش دهید.' },
];

export const DEPLOY_PLATFORMS = [
  {
    id: 'github-pages',
    name: 'GitHub Pages',
    badge: 'رایگان · ساده‌ترین برای کد در GitHub',
    steps: [
      {
        title: '۱. ساخت مخزن (Repository) جدید در GitHub',
        detail: 'به github.com بروید و یک مخزن جدید (مثلاً relocation-atlas) بسازید. اگر می‌خواهید اطلاعات پیش‌فرض شخصی شما عمومی دیده نشود، مخزن را Private کنید و از Cloudflare Pages یا Vercel روی پلن رایگان استفاده کنید.',
        code: '',
      },
      {
        title: '۲. آپلود کد پروژه به GitHub',
        detail: 'در پوشه پروژه روی کامپیوتر خود دستورات زیر را اجرا کنید (اگر Git ندارید می‌توانید فایل‌ها را مستقیماً از طریق Add file → Upload files آپلود کنید):',
        code: `git init
git add .
git commit -m "Initial relocation dashboard"
git branch -M main
git remote add origin https://github.com/<USERNAME>/relocation-atlas.git
git push -u origin main`,
      },
      {
        title: '۳. افزودن فایل انتشار خودکار GitHub Actions',
        detail: 'در مسیر .github/workflows/deploy.yml یک فایل بسازید و محتوای زیر را داخلش قرار دهید. این فایل به‌صورت خودکار پروژه را build و روی GitHub Pages منتشر می‌کند.',
        code: `name: Deploy to GitHub Pages
on:
  push:
    branches: ["main"]
permissions:
  contents: read
  pages: write
  id-token: write
jobs:
  deploy:
    environment:
      name: github-pages
      url: \${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm install
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist
      - id: deployment
        uses: actions/deploy-pages@v4`,
      },
      {
        title: '۴. فعال‌کردن Pages در تنظیمات مخزن',
        detail: 'در مخزن به Settings → Pages بروید و زیر Source گزینه GitHub Actions را انتخاب کنید. پس از ۱ تا ۲ دقیقه لینک سایت شما آماده است: https://<USERNAME>.github.io/relocation-atlas/',
        code: '',
      },
    ],
  },
  {
    id: 'cloudflare-pages',
    name: 'Cloudflare Pages',
    badge: 'پیشنهادی · رایگان حتی برای مخزن Private',
    steps: [
      {
        title: '۱. آپلود پروژه روی یک مخزن Private در GitHub',
        detail: 'به دلیل وجود اطلاعات شخصی کاریابی، Cloudflare Pages گزینه عالی است چون حتی با مخزن Private در اکانت رایگان GitHub کار می‌کند و لینک با دامنه pages.dev می‌سازد.',
        code: '',
      },
      {
        title: '۲. اتصال به Cloudflare Pages',
        detail: 'وارد dash.cloudflare.com شوید، به Workers & Pages → Create → Pages → Connect to Git بروید و مخزن relocation-atlas را انتخاب کنید.',
        code: '',
      },
      {
        title: '۳. تنظیم دستورات Build',
        detail: 'مقادیر زیر را وارد کنید و روی Save and Deploy بزنید:',
        code: `Framework preset: Vite
Build command: npm run build
Build output directory: dist`,
      },
      {
        title: '۴. اختیاری: محافظت با رمز (Cloudflare Access)',
        detail: 'در داشبورد Cloudflare می‌توانید به Zero Trust → Access بروید و دسترسی به سایت را فقط به ایمیل خودتان (jalili.mmd@gmail.com) محدود کنید تا کاملاً خصوصی بماند!',
        code: '',
      },
    ],
  },
  {
    id: 'vercel',
    name: 'Vercel',
    badge: 'رایگان · سریع‌ترین راه‌اندازی',
    steps: [
      {
        title: '۱. ورود به Vercel و انتخاب مخزن',
        detail: 'وارد vercel.com شوید و با حساب GitHub لاگین کنید. روی Add New → Project کلیک کنید و مخزن پروژه (Public یا Private) را Import کنید.',
        code: '',
      },
      {
        title: '۲. بررسی تنظیمات Vite',
        detail: 'Vercel به‌صورت خودکار Vite را تشخیص می‌دهد. مطمئن شوید مقادیر زیر درست است:',
        code: `Framework Preset: Vite
Build Command: npm run build
Output Directory: dist`,
      },
      {
        title: '۳. انتشار و آپدیت خودکار',
        detail: 'روی Deploy بزنید. در کمتر از ۶۰ ثانیه سایت روی vercel.app بالا می‌آید. هر زمان تغییرات جدیدی در GitHub push کنید، Vercel خودکار نسخه تازه را منتشر می‌کند.',
        code: '',
      },
      {
        title: '۴. روش جایگزین بدون Git (CLI)',
        detail: 'می‌توانید روی سیستم خود npm run build بزنید و با CLI منتشر کنید:',
        code: `npm install -g vercel
npm run build
vercel --prod`,
      },
    ],
  },
];
