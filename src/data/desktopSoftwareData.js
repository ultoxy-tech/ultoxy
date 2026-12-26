/**
 * ULTOXY TECHNOLOGIES — Flagship Desktop Software Showcase Data
 *
 * Dongre Hospital — HR & Payroll Desktop Management Suite
 * Built with an offline-first SQLite v3 engine, AES-256-GCM vault backup,
 * and zero-setup LAN browser sync for Dongre Hospital & Research Centre.
 */

const resolveAsset = (path) => {
  if (!path) return ''
  if (
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('data:')
  ) {
    return path
  }
  const base = import.meta.env.BASE_URL || '/'
  return `${base}${path.replace(/^\//, '')}`
}

const rawDongreScreens = [
  {
    id: 'dh-executive-desk',
    shortcut: 'F1',
    title: 'Executive Intelligence Desk',
    shortLabel: 'Executive Desk',
    caption:
      'Monthly performance overview showing Net Payroll Outflow, active hospital staff, attendance efficiency, 12-month trajectory, department cost split, and audited payroll ledger.',
    image: '/projects/dongre-hospital-hr/01-executive-desk.png',
    highlights: [
      'Audited & Locked Payroll State',
      '12-Month Disbursal Flow',
      'Excel (.xlsx) & PDF Export',
    ],
  },
  {
    id: 'dh-attendance-calendar',
    shortcut: 'F2',
    title: 'Day-Wise & Employee Attendance Calendar',
    shortLabel: 'Attendance Control',
    caption:
      'Interactive Mon–Sun monthly calendar letting HR click any date to toggle Present (P), Casual Leave (CL), Half Day (HD), or Leave Without Pay (LWP) with instant net salary recalculation.',
    image: '/projects/dongre-hospital-hr/02-attendance-calendar.png',
    highlights: [
      '28d / 29d / 30d / 31d Divisor',
      'Color-Coded P / CL / HD / LWP',
      'Live Payable Days Counter',
    ],
  },
  {
    id: 'dh-bulk-setup',
    shortcut: 'BULK',
    title: 'Bulk Attendance & Month Setup Studio',
    shortLabel: 'Bulk Setup Modal',
    caption:
      'Update all active hospital staff for a single holiday or configure whole-month attendance statuses in one click before saving batch changes.',
    image: '/projects/dongre-hospital-hr/03-bulk-setup-modal.png',
    highlights: [
      'Single-Date All-Staff Action',
      'Whole-Month Mass Assignment',
      'Working Days Setup & Reset',
    ],
  },
  {
    id: 'dh-salary-sheet',
    shortcut: 'F3',
    title: 'Monthly Salary Sheet & Payslip Studio',
    shortLabel: 'Salary & Payslips',
    caption:
      'Automated monthly salary register calculating per-day rate, LWP cuts, Half-Day deductions, manual bonuses or cuts with notes, Draft/Approved statuses, and Owner Final Close.',
    image: '/projects/dongre-hospital-hr/04-salary-sheet-studio.png',
    highlights: [
      'Automated Per-Day Deductions',
      'Approve All & Final Close Flow',
      'Batch Print All Payslips',
    ],
  },
  {
    id: 'dh-staff-dossier',
    shortcut: 'F4',
    title: 'Official Staff Master & Financial Dossier',
    shortLabel: 'Staff Dossier',
    caption:
      'Dedicated staff dossier modal displaying cumulative base pool, credited salary, LWP impact, monthly chart comparison, daily exception log, and increment history.',
    image: '/projects/dongre-hospital-hr/05-staff-dossier.png',
    highlights: [
      'Hospital Letterhead PDF/Excel',
      'Increment & Revision History',
      'Authorized Signatory Block',
    ],
  },
  {
    id: 'dh-financial-reports',
    shortcut: 'F8',
    title: 'Financial Reports & Export Center',
    shortLabel: 'Financial Reports',
    caption:
      'Multi-dimensional reporting across Month-Wise, Employee-Wise, and Yearly views with department/status filters and partial approval protection.',
    image: '/projects/dongre-hospital-hr/06-financial-reports.png',
    highlights: [
      'Month / Staff / Yearly Tabs',
      'Finalized History Safeguard',
      '1-Click PDF & Excel Output',
    ],
  },
  {
    id: 'dh-backup-vault',
    shortcut: 'F5',
    title: 'Encrypted Vault (.bak) & LAN Gateway',
    shortLabel: 'Vault & LAN Sync',
    caption:
      'Tamper-proof AES-256-GCM encrypted .bak / .dhbak backup and restore engine alongside a live Port 4545 browser gateway and 2-year renewal maintenance center.',
    image: '/projects/dongre-hospital-hr/07-backup-vault-lan.png',
    highlights: [
      'AES-256-GCM Binary Cipher',
      'Port 4545 Multi-Device Access',
      '2-Year Maintenance Renewal',
    ],
  },
  {
    id: 'dh-print-studio',
    shortcut: 'F6',
    title: 'A4 Print Studio & Batch Payslips',
    shortLabel: 'Print Studio',
    caption:
      'Instant print preview workspace supporting Salary Register, Attendance Sheet, Individual Slips, and Batch All-Staff Payslips with Landscape/Portrait, margin, and stamp toggles.',
    image: '/projects/dongre-hospital-hr/08-print-studio.png',
    highlights: [
      'No-Overflow Auto-Fit Scaling',
      'Letterhead & Stamp Toggles',
      'Instant PDF / Printer Output',
    ],
  },
  {
    id: 'dh-operations-manual',
    shortcut: 'F7',
    title: 'Operations Manual & Salary Formula SOP',
    shortLabel: 'Docs & Rules Guide',
    caption:
      'Built-in hospital SOP handbook explaining default Present logic, Casual Leave pay rules, LWP/Half-Day formulas, verified calculation scenarios, and per-day rate matrices.',
    image: '/projects/dongre-hospital-hr/09-operations-manual.png',
    highlights: [
      'Verified Payroll Scenarios',
      '28–31 Day Rate Matrix',
      'Module-by-Module SOP Guide',
    ],
  },
  {
    id: 'dh-portal-login',
    shortcut: 'AUTH',
    title: 'Role-Protected Hospital Portal Login',
    shortLabel: 'Secure Access',
    caption:
      'Offline SQLite-powered desktop entry portal tailored for Dongre Hospital & Research Centre with operator credentials and role-restricted financial controls.',
    image: '/projects/dongre-hospital-hr/10-portal-login.png',
    highlights: [
      'Offline Local SQLite DB',
      'Owner & Operator Role Locks',
      'Encrypted Session Access',
    ],
  },
]

export const desktopSoftwareFlagship = {
  id: 'desktop-dongre-hospital-hr',
  slug: 'dongre-hospital-hr',
  name: 'Dongre Hospital HR & Payroll System',
  shortName: 'Dongre Hospital Desktop HR',
  client: 'Dongre Hospital & Research Centre',
  category: 'Offline Desktop HR, Attendance & Payroll Suite',
  platform: 'Windows Desktop • LAN Multi-Device Server',
  architectureSpecs: [
    { code: 'F1–F8', label: 'Keyboard-Driven Modules' },
    { code: '0ms', label: 'Local SQLite v3 Engine' },
    { code: 'AES-256', label: 'Tamper-Proof .bak Vault' },
    { code: 'Port 4545', label: 'LAN Multi-Device Sync' },
  ],
  summary:
    'Bespoke desktop software engineered for hospital administration to automate 31-day attendance tracking, LWP/Casual Leave payroll math, A4 letterhead payslip printing, and encrypted disaster recovery backups without cloud latency.',
  pillars: [
    {
      id: 'pillar-payroll',
      accent: 'blue',
      kicker: 'PAYROLL PRECISION',
      title: 'Automated Salary & Audit Engine',
      description:
        'Calculates exact 28–31 day per-day rates, Casual Leave pay preservation, Half-Day/LWP deductions, bonuses, and owner-locked monthly closeouts.',
    },
    {
      id: 'pillar-attendance',
      accent: 'mint',
      kicker: 'ATTENDANCE CONTROL',
      title: 'Calendar Grid & 1-Click Bulk Setup',
      description:
        'Visual Mon–Sun calendar per employee plus single-date or whole-month bulk actions that keep payable days synchronized across registers.',
    },
    {
      id: 'pillar-print',
      accent: 'purple',
      kicker: 'DOCUMENT STUDIO',
      title: 'A4 Print Studio & .xlsx Reporting',
      description:
        'Produces audit-ready monthly financial registers, staff financial dossiers, and batch staff payslips complete with hospital letterhead and signatory stamp.',
    },
    {
      id: 'pillar-vault',
      accent: 'pink',
      kicker: 'INFRASTRUCTURE & VAULT',
      title: 'Encrypted .bak Recovery & LAN Sync',
      description:
        'Runs zero-latency locally via SQLite while compressing records into AES-256-GCM .dhbak vaults and sharing access across LAN browsers on Port 4545.',
    },
  ],
  screens: rawDongreScreens.map((screen) => ({
    ...screen,
    image: resolveAsset(screen.image),
  })),
}
