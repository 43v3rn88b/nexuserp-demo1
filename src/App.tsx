// @ts-nocheck
import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Building2,
  Users,
  TrendingUp,
  Briefcase,
  DollarSign,
  CheckCircle2,
  Clock,
  AlertCircle,
  Bell,
  Download,
  FileSpreadsheet,
  FileText,
  Send,
  Plus,
  Check,
  X,
  Camera,
  MapPin,
  Calendar,
  ArrowUpRight,
  ChevronRight,
  ShieldCheck,
  Award,
  BarChart3,
  PieChart,
  Layers,
  ClipboardList,
  LogOut,
  Lock,
  KeyRound,
  RotateCcw,
  Eye,
  Upload,
  Image as ImageIcon,
  Sun,
  Moon,
} from 'lucide-react';

// ============================================================================
// INITIAL SEED DATA & INDIVIDUAL EMPLOYEE ACCOUNTS (RBAC + PHOTO AVATARS)
// ============================================================================

const makePortraitAvatar = (bgHex, shirtHex, hairHex, initials) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bgHex}"/>
        <stop offset="100%" stop-color="#0f172a"/>
      </linearGradient>
    </defs>
    <rect width="120" height="120" rx="28" fill="url(#g)"/>
    <circle cx="60" cy="44" r="21" fill="#f1c27d"/>
    <path d="M39 40 C39 22, 81 22, 81 40 C78 30, 42 30, 39 40 Z" fill="${hairHex}"/>
    <path d="M24 114 C24 84, 96 84, 96 114 Z" fill="${shirtHex}"/>
    <rect x="68" y="84" width="44" height="26" rx="8" fill="#0f172a" fill-opacity="0.72"/>
    <text x="90" y="101" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="700" fill="#ffffff">${initials}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

const EMPLOYEE_ACCOUNTS = [
  {
    id: 'EMP-001',
    name: 'Evelyn Vance',
    email: 'evelyn.vance@nexuserp.io',
    password: 'ceo2026',
    role: 'CEO',
    jobTitle: 'Chief Executive Officer',
    department: 'Executive Board',
    allowedTabs: ['CEO'],
    avatar: 'EV',
    defaultAvatarUrl: makePortraitAvatar('#4f46e5', '#312e81', '#1e1b4b', 'EV'),
    badgeClass: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    accentColor: 'indigo',
  },
  {
    id: 'EMP-002',
    name: 'Marcus Thorne',
    email: 'marcus.thorne@nexuserp.io',
    password: 'mgr2026',
    role: 'Manager',
    jobTitle: 'Operations & Department Manager',
    department: 'Operations Management',
    allowedTabs: ['Manager'],
    avatar: 'MT',
    defaultAvatarUrl: makePortraitAvatar('#2563eb', '#1e3a8a', '#0f172a', 'MT'),
    badgeClass: 'bg-blue-100 text-blue-800 border-blue-200',
    accentColor: 'blue',
  },
  {
    id: 'EMP-003',
    name: 'Clara Oswald',
    email: 'clara.oswald@nexuserp.io',
    password: 'sales2026',
    role: 'Sales & Marketing',
    jobTitle: 'Senior Account Executive',
    department: 'Sales & Marketing',
    allowedTabs: ['Sales & Marketing'],
    avatar: 'CO',
    defaultAvatarUrl: makePortraitAvatar('#059669', '#064e3b', '#3f2e21', 'CO'),
    badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    accentColor: 'emerald',
  },
  {
    id: 'EMP-004',
    name: 'Devon Brooks',
    email: 'devon.brooks@nexuserp.io',
    password: 'mkt2026',
    role: 'Sales & Marketing',
    jobTitle: 'Marketing & Lead Specialist',
    department: 'Sales & Marketing',
    allowedTabs: ['Sales & Marketing'],
    avatar: 'DB',
    defaultAvatarUrl: makePortraitAvatar('#0d9488', '#134e4a', '#1c1917', 'DB'),
    badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    accentColor: 'emerald',
  },
  {
    id: 'EMP-005',
    name: 'Maya Lin',
    email: 'maya.lin@nexuserp.io',
    password: 'am2026',
    role: 'AM Reporters',
    jobTitle: 'Field Operations Reporter (North)',
    department: 'AM Reporters',
    allowedTabs: ['AM Reporters'],
    avatar: 'ML',
    defaultAvatarUrl: makePortraitAvatar('#d97706', '#78350f', '#090d16', 'ML'),
    badgeClass: 'bg-amber-100 text-amber-800 border-amber-200',
    accentColor: 'amber',
  },
  {
    id: 'EMP-006',
    name: 'Liam Vance',
    email: 'liam.vance@nexuserp.io',
    password: 'am2026',
    role: 'AM Reporters',
    jobTitle: 'Field Operations Reporter (South)',
    department: 'AM Reporters',
    allowedTabs: ['AM Reporters'],
    avatar: 'LV',
    defaultAvatarUrl: makePortraitAvatar('#ea580c', '#7c2d12', '#292524', 'LV'),
    badgeClass: 'bg-amber-100 text-amber-800 border-amber-200',
    accentColor: 'amber',
  },
  {
    id: 'EMP-007',
    name: 'Priya Nair',
    email: 'priya.nair@nexuserp.io',
    password: 'fin2026',
    role: 'Finance',
    jobTitle: 'Lead Financial Controller',
    department: 'Finance',
    allowedTabs: ['Finance'],
    avatar: 'PN',
    defaultAvatarUrl: makePortraitAvatar('#e11d48', '#881337', '#18181b', 'PN'),
    badgeClass: 'bg-rose-100 text-rose-800 border-rose-200',
    accentColor: 'rose',
  },
];

const INITIAL_CUSTOMERS = [
  {
    id: 'CUST-101',
    name: 'Apex Global Logistics',
    contact: 'R. Alvarez',
    email: 'procurement@apexglobal.io',
    stage: 'Confirmed',
    amount: 48000,
    paidAmount: 48000,
    ownerId: 'EMP-003',
    owner: 'Clara Oswald',
    date: '2026-11-04',
  },
  {
    id: 'CUST-102',
    name: 'Northstar Retail Group',
    contact: 'M. Tan',
    email: 'mtan@northstar.com',
    stage: 'Confirmed',
    amount: 62500,
    paidAmount: 40000,
    ownerId: 'EMP-003',
    owner: 'Clara Oswald',
    date: '2026-11-11',
  },
  {
    id: 'CUST-103',
    name: 'Horizon Medical Corp',
    contact: 'Dr. L. Cruz',
    email: 'lcruz@horizonmed.org',
    stage: 'Confirmed',
    amount: 85000,
    paidAmount: 50000,
    ownerId: 'EMP-003',
    owner: 'Clara Oswald',
    date: '2026-11-18',
  },
  {
    id: 'CUST-104',
    name: 'Vanguard Builders Inc.',
    contact: 'K. Lim',
    email: 'klim@vanguardbuild.co',
    stage: 'Proposal',
    amount: 34000,
    paidAmount: 0,
    ownerId: 'EMP-003',
    owner: 'Clara Oswald',
    date: '2026-11-22',
  },
  {
    id: 'CUST-105',
    name: 'BlueWave Hospitality',
    contact: 'S. Gomez',
    email: 'sgomez@bluewave.ph',
    stage: 'Sales Lead',
    amount: 29500,
    paidAmount: 0,
    ownerId: 'EMP-004',
    owner: 'Devon Brooks',
    date: '2026-11-24',
  },
  {
    id: 'CUST-106',
    name: 'Metro Foods Distribution',
    contact: 'J. Bautista',
    email: 'jbautista@metrofoods.com',
    stage: 'New Inquiry',
    amount: 41000,
    paidAmount: 0,
    ownerId: 'EMP-004',
    owner: 'Devon Brooks',
    date: '2026-11-26',
  },
];

const INITIAL_MARKETING_CAMPAIGNS = [
  {
    id: 'MKT-01',
    name: 'Q4 Enterprise Cloud Webinar',
    channel: 'LinkedIn & Email',
    leadsGenerated: 46,
    spend: 3200,
    status: 'Active',
  },
  {
    id: 'MKT-02',
    name: 'Regional Trade Expo Booth',
    channel: 'In-Person Event',
    leadsGenerated: 62,
    spend: 5800,
    status: 'Completed',
  },
  {
    id: 'MKT-03',
    name: 'Search Intent Retargeting',
    channel: 'Google Ads',
    leadsGenerated: 31,
    spend: 2400,
    status: 'Active',
  },
];

const INITIAL_EXPENSES = [
  {
    id: 'EXP-201',
    category: 'Payroll',
    description: 'November Bi-Weekly Staff & Field Payroll',
    amount: 54000,
    status: 'Paid',
    date: '2026-11-15',
  },
  {
    id: 'EXP-202',
    category: 'Operations',
    description: 'Cloud Infrastructure & Enterprise Licenses',
    amount: 8400,
    status: 'Paid',
    date: '2026-11-10',
  },
  {
    id: 'EXP-203',
    category: 'Marketing',
    description: 'Q4 Trade Expo & Digital Ad Spend',
    amount: 11400,
    status: 'Paid',
    date: '2026-11-12',
  },
  {
    id: 'EXP-204',
    category: 'Accounts Payable',
    description: 'Fleet Logistics & Field Equipment Supplier',
    amount: 14200,
    status: 'Payable Due',
    date: '2026-11-28',
  },
];

const generateSampleFieldPhoto = (label, location) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="280" viewBox="0 0 480 280">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#1e3a8a"/>
        <stop offset="100%" stop-color="#0f172a"/>
      </linearGradient>
    </defs>
    <rect width="480" height="280" fill="url(#sky)"/>
    <rect x="36" y="64" width="140" height="166" rx="6" fill="#334155" stroke="#64748b" stroke-width="2"/>
    <rect x="196" y="42" width="160" height="188" rx="6" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>
    <rect x="52" y="84" width="28" height="22" fill="#38bdf8" opacity="0.8"/>
    <rect x="92" y="84" width="28" height="22" fill="#38bdf8" opacity="0.8"/>
    <rect x="132" y="84" width="28" height="22" fill="#38bdf8" opacity="0.8"/>
    <rect x="216" y="66" width="34" height="26" fill="#fbbf24" opacity="0.85"/>
    <rect x="262" y="66" width="34" height="26" fill="#fbbf24" opacity="0.85"/>
    <rect x="308" y="66" width="34" height="26" fill="#fbbf24" opacity="0.85"/>
    <rect x="0" y="230" width="480" height="50" fill="#020617"/>
    <circle cx="420" cy="48" r="18" fill="#10b981"/>
    <path d="M412 48 L418 54 L430 42" stroke="#ffffff" stroke-width="3" fill="none"/>
    <text x="20" y="253" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#f8fafc">${label}</text>
    <text x="20" y="270" font-family="Arial, sans-serif" font-size="11" fill="#94a3b8">GPS Verified: ${location} • NexusERP Field Cam</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

const INITIAL_AM_REPORTS = [
  {
    id: 'AMR-301',
    reporterId: 'EMP-005',
    reporter: 'Maya Lin',
    territory: 'North District',
    date: '2026-11-26',
    period: 'Daily',
    checkIn: '08:02 AM',
    assignment: 'Site Audit — Northstar Retail Branch #4',
    accomplishment: 'Completed inventory shelf audit & POS terminal verification.',
    photoAttached: true,
    photoName: 'northstar_branch4_audit.svg',
    photoUrl: generateSampleFieldPhoto('Northstar Retail Branch #4 Audit', 'North District Sector 4'),
    status: 'Verified',
  },
  {
    id: 'AMR-302',
    reporterId: 'EMP-006',
    reporter: 'Liam Vance',
    territory: 'South Harbor',
    date: '2026-11-26',
    period: 'Daily',
    checkIn: '08:15 AM',
    assignment: 'Client Onboarding — Horizon Medical Supply Hub',
    accomplishment: 'Delivered compliance signage & captured warehouse photos.',
    photoAttached: true,
    photoName: 'horizon_warehouse_delivery.svg',
    photoUrl: generateSampleFieldPhoto('Horizon Medical Hub Delivery', 'South Harbor Logistics Zone'),
    status: 'Submitted',
  },
  {
    id: 'AMR-303',
    reporterId: 'EMP-005',
    reporter: 'Maya Lin',
    territory: 'North District',
    date: '2026-11-21',
    period: 'Weekly',
    checkIn: '07:55 AM',
    assignment: 'Weekly Regional Retail Coverage (14 Sites)',
    accomplishment: '100% route completion with zero compliance discrepancies.',
    photoAttached: true,
    photoName: 'weekly_route_summary.svg',
    photoUrl: generateSampleFieldPhoto('Weekly 14-Site Route Verification', 'North District HQ'),
    status: 'Verified',
  },
];

const INITIAL_TASKS = [
  {
    id: 'TSK-401',
    title: 'Finalize Horizon Medical Phase 2 Contract',
    assigneeId: 'EMP-003',
    assignee: 'Clara Oswald',
    department: 'Sales & Marketing',
    priority: 'High',
    dueDate: '2026-11-28',
    status: 'In Progress',
  },
  {
    id: 'TSK-402',
    title: 'Verify South Harbor Field Photo Documentation',
    assigneeId: 'EMP-006',
    assignee: 'Liam Vance',
    department: 'AM Reporters',
    priority: 'Medium',
    dueDate: '2026-11-27',
    status: 'Completed',
  },
  {
    id: 'TSK-403',
    title: 'Reconcile Northstar Partial Invoice Balance',
    assigneeId: 'EMP-007',
    assignee: 'Priya Nair',
    department: 'Finance',
    priority: 'High',
    dueDate: '2026-11-29',
    status: 'In Progress',
  },
];

const INITIAL_APPROVALS = [
  {
    id: 'APP-501',
    department: 'Manager Consolidated',
    period: 'Weekly',
    submittedBy: 'Marcus Thorne (Operations Manager)',
    title: 'Week 47 Consolidated Operations & Field Summary',
    summary:
      'All 14 North & South territory field sites audited. Sales pipeline up 18% WoW; 3 confirmed contracts totaling PHP 195,500.',
    timestamp: 'Today, 09:30 AM',
    status: 'Pending CEO Approval',
  },
  {
    id: 'APP-502',
    department: 'Finance',
    period: 'Monthly',
    submittedBy: 'Priya Nair (Finance Lead)',
    title: 'November Preliminary Cash Flow & Payroll Disbursement',
    summary:
      'Collected PHP 138,000 of PHP 195,500 confirmed sales. Operating expenses within 92% of monthly budget.',
    timestamp: 'Yesterday, 04:45 PM',
    status: 'Pending CEO Approval',
  },
];

const INITIAL_NOTIFICATIONS = [
  {
    id: 'NOTIF-1',
    type: 'approval',
    text: 'Marcus Thorne submitted Week 47 Consolidated Operations Report for CEO review.',
    time: '18 mins ago',
    unread: true,
  },
  {
    id: 'NOTIF-2',
    type: 'finance',
    text: 'Horizon Medical Corp remitted PHP 50,000 partial payment (PHP 35,000 balance remaining).',
    time: '2 hours ago',
    unread: true,
  },
  {
    id: 'NOTIF-3',
    type: 'field',
    text: 'AM Reporter Maya Lin checked in at North District & uploaded field audit photos.',
    time: '4 hours ago',
    unread: false,
  },
];

const HISTORICAL_MONTHLY_SERIES = [
  { month: 'Jun', sales: 142000, expenses: 76000 },
  { month: 'Jul', sales: 158000, expenses: 81000 },
  { month: 'Aug', sales: 151000, expenses: 79000 },
  { month: 'Sep', sales: 174000, expenses: 84500 },
  { month: 'Oct', sales: 186000, expenses: 86000 },
];

const STORAGE_KEY = 'nexuserp_rbac_state_v4';
const THEME_STORAGE_KEY = 'nexuserp_theme_dark_v1';

// ============================================================================
// UTILITY FUNCTIONS & PURE-JS WYSIWYG VECTOR PDF 1.4 GENERATOR
// ============================================================================

const formatCurrency = (val) =>
  new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    maximumFractionDigits: 0,
  }).format(Number(val) || 0);

const sanitizePdfText = (str) =>
  String(str ?? '')
    .replace(/₱/g, 'PHP ')
    .replace(/[^\x20-\x7E]/g, '-')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');

const fitText = (str, maxChars) => {
  const clean = String(str ?? '').replace(/₱/g, 'PHP ');
  if (clean.length <= maxChars) return clean;
  return `${clean.slice(0, Math.max(1, maxChars - 2))}..`;
};

const wrapWords = (text, maxChars) => {
  const words = String(text ?? '')
    .replace(/₱/g, 'PHP ')
    .split(/\s+/);
  const lines = [];
  let current = '';
  words.forEach((word) => {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  });
  if (current) lines.push(current);
  return lines.length ? lines : [''];
};

function downloadBinaryPDF(filename, report) {
  /** @type {string[]} */
  const ops = [];
  const pageWidth = 595;
  const pageHeight = 842;
  const marginX = 40;
  const contentWidth = pageWidth - marginX * 2;

  const pdfText = (x, y, text, size = 10, font = 'F1', rgb = [0.06, 0.09, 0.16]) => {
    ops.push(
      `BT /${font} ${size} Tf ${rgb[0].toFixed(2)} ${rgb[1].toFixed(2)} ${rgb[2].toFixed(
        2
      )} rg 1 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)} Tm (${sanitizePdfText(text)}) Tj ET`
    );
  };

  const pdfRightText = (rightX, y, text, size = 9, font = 'F1', rgb = [0.2, 0.25, 0.33]) => {
    const clean = String(text ?? '').replace(/₱/g, 'PHP ');
    const approxWidth = clean.length * size * 0.49;
    pdfText(Math.max(marginX, rightX - approxWidth), y, clean, size, font, rgb);
  };

  const pdfRect = (x, yBottom, w, h, fillRgb = null, strokeRgb = [0.85, 0.88, 0.92]) => {
    ops.push('q');
    if (fillRgb) {
      ops.push(`${fillRgb[0].toFixed(2)} ${fillRgb[1].toFixed(2)} ${fillRgb[2].toFixed(2)} rg`);
    }
    if (strokeRgb) {
      ops.push(
        `0.75 w ${strokeRgb[0].toFixed(2)} ${strokeRgb[1].toFixed(2)} ${strokeRgb[2].toFixed(
          2
        )} RG`
      );
    }
    ops.push(`${x.toFixed(1)} ${yBottom.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)} re`);
    if (fillRgb && strokeRgb) ops.push('B');
    else if (fillRgb) ops.push('f');
    else ops.push('S');
    ops.push('Q');
  };

  const pdfLine = (x1, y1, x2, y2, strokeRgb = [0.85, 0.88, 0.92], width = 0.75) => {
    ops.push(
      `q ${width} w ${strokeRgb[0].toFixed(2)} ${strokeRgb[1].toFixed(2)} ${strokeRgb[2].toFixed(
        2
      )} RG ${x1.toFixed(1)} ${y1.toFixed(1)} m ${x2.toFixed(1)} ${y2.toFixed(1)} l S Q`
    );
  };

  let cursorY = pageHeight - 48;
  pdfText(marginX, cursorY, 'NEXUSERP ENTERPRISE MANAGEMENT SYSTEM', 8.5, 'F2', [0.31, 0.27, 0.9]);
  pdfText(marginX, cursorY - 20, report.title, 16, 'F2', [0.06, 0.09, 0.16]);
  pdfText(marginX, cursorY - 35, report.subtitle, 9.5, 'F1', [0.39, 0.45, 0.55]);

  pdfRightText(
    pageWidth - marginX,
    cursorY,
    `Prepared By: ${report.generatedBy}`,
    8.5,
    'F2',
    [0.12, 0.16, 0.23]
  );
  pdfRightText(
    pageWidth - marginX,
    cursorY - 13,
    `Role: ${report.roleTitle}`,
    8.5,
    'F1',
    [0.28, 0.33, 0.41]
  );
  pdfRightText(
    pageWidth - marginX,
    cursorY - 26,
    `Date: ${report.generatedDate}`,
    8.5,
    'F1',
    [0.28, 0.33, 0.41]
  );

  cursorY -= 48;
  pdfLine(marginX, cursorY, pageWidth - marginX, cursorY, [0.85, 0.88, 0.92], 0.8);

  cursorY -= 22;
  pdfText(marginX, cursorY, 'KEY METRICS SUMMARY', 8.5, 'F2', [0.39, 0.45, 0.55]);
  cursorY -= 10;

  const colGap = 12;
  const cardWidth = (contentWidth - colGap) / 2;
  const cardHeight = 36;

  for (let i = 0; i < report.kpis.length; i += 2) {
    const rowTop = cursorY;
    const rowBottom = rowTop - cardHeight;

    [report.kpis[i], report.kpis[i + 1]].forEach((kpiText, colIdx) => {
      if (!kpiText) return;
      const cardX = marginX + colIdx * (cardWidth + colGap);
      pdfRect(cardX, rowBottom, cardWidth, cardHeight, [0.97, 0.98, 0.99], [0.85, 0.88, 0.92]);
      const wrapped = wrapWords(kpiText, 44);
      if (wrapped.length === 1) {
        pdfText(cardX + 10, rowTop - 21, wrapped[0], 9, 'F2', [0.12, 0.16, 0.23]);
      } else {
        pdfText(cardX + 10, rowTop - 15, wrapped[0], 8.5, 'F2', [0.12, 0.16, 0.23]);
        pdfText(cardX + 10, rowTop - 27, wrapped[1], 8.5, 'F2', [0.12, 0.16, 0.23]);
      }
    });

    cursorY = rowBottom - 8;
  }

  cursorY -= 14;
  pdfText(marginX, cursorY, 'DETAILED RECORDS INCLUDED IN EXPORT', 8.5, 'F2', [0.39, 0.45, 0.55]);
  cursorY -= 10;

  const totalWeight = report.colWidths.reduce((sum, w) => sum + w, 0);
  const pixelWidths = report.colWidths.map((w) => (w / totalWeight) * contentWidth);
  const headerHeight = 24;
  const lineHeight = 11.5;
  const maxVisibleRows = Math.min(report.displayRows.length, 16);
  const visibleRows = report.displayRows.slice(0, maxVisibleRows);

  // Pre-wrap each cell across columns so full text renders cleanly without truncation
  const preparedRows = visibleRows.map((row) => {
    const cellLines = row.map((cellVal, idx) => {
      const colW = pixelWidths[idx];
      const maxChars = Math.max(6, Math.floor((colW - 14) / 4.7));
      return wrapWords(String(cellVal ?? ''), maxChars);
    });
    const maxLineCount = Math.max(1, ...cellLines.map((lines) => lines.length));
    const rowHeight = Math.max(24, maxLineCount * lineHeight + 12);
    return { cellLines, rowHeight };
  });

  const tableTotalHeight =
    headerHeight + preparedRows.reduce((sum, item) => sum + item.rowHeight, 0);

  pdfRect(
    marginX,
    cursorY - tableTotalHeight,
    contentWidth,
    tableTotalHeight,
    [1, 1, 1],
    [0.82, 0.86, 0.9]
  );

  pdfRect(
    marginX,
    cursorY - headerHeight,
    contentWidth,
    headerHeight,
    [0.95, 0.96, 0.98],
    [0.82, 0.86, 0.9]
  );

  let cellX = marginX;
  report.headers.forEach((header, idx) => {
    const colW = pixelWidths[idx];
    const maxChars = Math.max(4, Math.floor((colW - 12) / 5.1));
    const label = fitText(header, maxChars);
    if (report.rightAlignCols && report.rightAlignCols.includes(idx)) {
      pdfRightText(cellX + colW - 8, cursorY - 15, label, 8.5, 'F2', [0.2, 0.25, 0.33]);
    } else {
      pdfText(cellX + 8, cursorY - 15, label, 8.5, 'F2', [0.2, 0.25, 0.33]);
    }
    cellX += colW;
  });

  cursorY -= headerHeight;

  preparedRows.forEach(({ cellLines, rowHeight }) => {
    pdfLine(
      marginX,
      cursorY - rowHeight,
      pageWidth - marginX,
      cursorY - rowHeight,
      [0.9, 0.92, 0.95],
      0.6
    );
    let rx = marginX;
    cellLines.forEach((lines, idx) => {
      const colW = pixelWidths[idx];
      const isBoldCol = idx === 0;
      lines.forEach((lineText, lineIdx) => {
        const textY = cursorY - 14 - lineIdx * lineHeight;
        if (report.rightAlignCols && report.rightAlignCols.includes(idx)) {
          pdfRightText(
            rx + colW - 8,
            textY,
            lineText,
            8.5,
            isBoldCol ? 'F2' : 'F1',
            [0.12, 0.16, 0.23]
          );
        } else {
          pdfText(
            rx + 8,
            textY,
            lineText,
            8.5,
            isBoldCol ? 'F2' : 'F1',
            [0.12, 0.16, 0.23]
          );
        }
      });
      rx += colW;
    });
    cursorY -= rowHeight;
  });

  pdfLine(marginX, 54, pageWidth - marginX, 54, [0.85, 0.88, 0.92], 0.7);
  pdfText(
    marginX,
    40,
    'Confidential - Generated via NexusERP RBAC Reporting Engine',
    8,
    'F1',
    [0.45, 0.51, 0.6]
  );
  pdfRightText(pageWidth - marginX, 40, 'Page 1 of 1', 8, 'F1', [0.45, 0.51, 0.6]);

  const streamContent = ops.join('\n');

  const objects = [];
  objects.push('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj');
  objects.push('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj');
  objects.push(
    `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj`
  );
  objects.push(
    `4 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj`
  );
  objects.push('5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj');
  objects.push('6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj');

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (let i = 0; i < objects.length; i++) {
    offsets.push(pdf.length);
    pdf += `${objects[i]}\n`;
  }

  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  const blob = new Blob([pdf], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function downloadCSV(filename, headers, rows) {
  const escapeCell = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
  const csvLines = [
    headers.map(escapeCell).join(','),
    ...rows.map((r) => r.map(escapeCell).join(',')),
  ].join('\n');

  const blob = new Blob([csvLines], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

// ============================================================================
// CUSTOM ANIMATION & DARK/LIGHT THEME STYLE INJECTOR
// ============================================================================

function AnimationStyles() {
  return (
    <style>{`
      /* Full-Viewport Reset for Default Vite index.css (#root max-width & body centering) */
      html, body, #root {
        width: 100% !important;
        max-width: 100% !important;
        min-height: 100vh !important;
        margin: 0 !important;
        padding: 0 !important;
        display: block !important;
        text-align: left !important;
      }

      @keyframes fadeSlideUp {
        0% {
          opacity: 0;
          transform: translateY(14px);
        }
        100% {
          opacity: 1;
          transform: translateY(0);
        }
      }
      @keyframes scaleIn {
        0% {
          opacity: 0;
          transform: scale(0.96);
        }
        100% {
          opacity: 1;
          transform: scale(1);
        }
      }
      @keyframes barGrow {
        0% {
          transform: scaleY(0);
        }
        100% {
          transform: scaleY(1);
        }
      }
      .animate-fade-slide-up {
        animation: fadeSlideUp 0.42s cubic-bezier(0.16, 1, 0.3, 1) both;
      }
      .animate-scale-in {
        animation: scaleIn 0.28s cubic-bezier(0.16, 1, 0.3, 1) both;
      }
      .animate-bar-grow {
        transform-origin: bottom;
        animation: barGrow 0.65s cubic-bezier(0.16, 1, 0.3, 1) both;
      }
      .card-hover-lift {
        transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.22s ease, border-color 0.22s ease;
      }
      .card-hover-lift:hover {
        transform: translateY(-2px);
        box-shadow: 0 10px 25px -5px rgba(15, 23, 42, 0.08), 0 8px 10px -6px rgba(15, 23, 42, 0.04);
      }

      /* Dark Mode Global Surface & Form Controls Overrides */
      .dark .bg-white {
        background-color: #0f172a !important;
      }
      .dark .bg-slate-50,
      .dark .bg-slate-50\\/60,
      .dark .bg-slate-50\\/70,
      .dark .bg-slate-50\\/80 {
        background-color: #1e293b !important;
      }
      .dark .bg-slate-100 {
        background-color: #1e293b !important;
      }
      .dark .border-slate-200,
      .dark .border-slate-200\\/90,
      .dark .border-slate-200\\/70,
      .dark .border-slate-300,
      .dark .border-slate-100 {
        border-color: #334155 !important;
      }
      .dark .divide-slate-100 > :not([hidden]) ~ :not([hidden]) {
        border-color: #1e293b !important;
      }
      .dark .text-slate-900 {
        color: #f8fafc !important;
      }
      .dark .text-slate-800 {
        color: #e2e8f0 !important;
      }
      .dark .text-slate-700 {
        color: #cbd5e1 !important;
      }
      .dark .text-slate-600 {
        color: #94a3b8 !important;
      }
      .dark .text-slate-500 {
        color: #94a3b8 !important;
      }
      .dark .text-white {
        color: #ffffff !important;
      }
      .dark input,
      .dark select,
      .dark textarea {
        background-color: #1e293b !important;
        color: #f8fafc !important;
        border-color: #334155 !important;
      }
      .dark .hover\\:bg-slate-50:hover,
      .dark .hover\\:bg-slate-50\\/80:hover,
      .dark .hover\\:bg-slate-100:hover {
        background-color: #1e293b !important;
      }
      .dark.bg-slate-950,
      .dark .bg-slate-950,
      .dark .bg-slate-950\\/70 {
        background-color: #020617 !important;
      }
      .dark .bg-slate-900,
      .dark .bg-slate-900\\/90 {
        background-color: #0f172a !important;
      }
    `}</style>
  );
}

// ============================================================================
// INDIVIDUAL EMPLOYEE LOGIN PORTAL (STRICT RBAC ENTRY POINT)
// ============================================================================

function LoginPortalScreen({
  employees,
  getEmployeeAvatar,
  darkMode,
  onToggleDarkMode,
  onLogin,
  onResetDemo,
  toast,
}) {
  const [selectedId, setSelectedId] = useState(employees[0].id);
  const [emailInput, setEmailInput] = useState(employees[0].email);
  const [passwordInput, setPasswordInput] = useState(employees[0].password);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSelectPreset = (emp) => {
    setSelectedId(emp.id);
    setEmailInput(emp.email);
    setPasswordInput(emp.password);
    setErrorMsg('');
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const matched = employees.find(
      (emp) =>
        emp.email.toLowerCase() === emailInput.trim().toLowerCase() &&
        emp.password === passwordInput
    );
    if (!matched) {
      setErrorMsg('Invalid employee email or password. Select an employee card to auto-fill.');
      return;
    }
    setErrorMsg('');
    onLogin(matched.id);
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-200 flex flex-col justify-center py-10 px-4 sm:px-8 ${
        darkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-100 text-slate-900'
      }`}
    >
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-2xl border border-slate-700 flex items-center gap-3 max-w-md animate-scale-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-sm font-medium">{toast}</span>
        </div>
      )}

      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fade-slide-up">
        {/* Left Column: Organizational Hierarchy & Employee Directory */}
        <div className="lg:col-span-7 space-y-5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1
                  className={`text-2xl font-extrabold tracking-tight ${
                    darkMode ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  NexusERP Business Management System
                </h1>
                <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                  Role-Based Access Control (RBAC) • Individual Employee Authentication Portal
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onToggleDarkMode}
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className={`p-2.5 rounded-xl border transition shrink-0 ${
                darkMode
                  ? 'bg-slate-900 border-slate-800 text-amber-300 hover:bg-slate-800'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 shadow-sm'
              }`}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>

          <div
            className={`p-4 rounded-2xl border space-y-2.5 ${
              darkMode
                ? 'bg-slate-900/90 border-slate-800'
                : 'bg-white border-slate-200 shadow-sm'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`text-xs font-bold uppercase tracking-wider ${
                  darkMode ? 'text-indigo-400' : 'text-indigo-600'
                }`}
              >
                Individual Employee Accounts (Select to Test Role Scope)
              </span>
              <div className="flex items-center gap-2">
                <span
                  className={`px-2 py-0.5 rounded-full border text-[10px] font-semibold ${
                    darkMode
                      ? 'bg-amber-500/15 border-amber-500/30 text-amber-300'
                      : 'bg-amber-50 border-amber-200 text-amber-800'
                  }`}
                >
                  One-Click Sign In: Testing Purposes Only
                </span>
                <button
                  type="button"
                  onClick={onResetDemo}
                  className={`inline-flex items-center gap-1 text-[11px] ${
                    darkMode
                      ? 'text-slate-400 hover:text-white'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  <RotateCcw className="w-3 h-3" /> Reset Demo Data
                </button>
              </div>
            </div>

            <div
              className={`p-2.5 rounded-xl border text-[11px] flex items-start gap-2 ${
                darkMode
                  ? 'bg-amber-500/10 border-amber-500/25 text-amber-200/90'
                  : 'bg-amber-50 border-amber-200 text-amber-900'
              }`}
            >
              <AlertCircle
                className={`w-4 h-4 shrink-0 mt-0.5 ${
                  darkMode ? 'text-amber-400' : 'text-amber-600'
                }`}
              />
              <span>
                <strong>Stage 1 Prototype Notice:</strong> One-click sign-in buttons and pre-filled
                credentials below are provided strictly for testing and demonstration purposes only.
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              {employees.map((emp) => {
                const isSelected = emp.id === selectedId;
                return (
                  <div
                    key={emp.id}
                    onClick={() => handleSelectPreset(emp)}
                    className={`p-3 rounded-xl border transition cursor-pointer flex items-center justify-between gap-2 card-hover-lift ${
                      isSelected
                        ? darkMode
                          ? 'bg-indigo-600/20 border-indigo-500 shadow-md'
                          : 'bg-indigo-50/90 border-indigo-500 shadow-sm'
                        : darkMode
                        ? 'bg-slate-950/70 border-slate-800 hover:border-slate-700'
                        : 'bg-slate-50/80 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={getEmployeeAvatar(emp)}
                        alt={emp.name}
                        className={`w-10 h-10 rounded-xl object-cover border shrink-0 ${
                          darkMode ? 'border-slate-700' : 'border-slate-200'
                        }`}
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`text-sm font-bold truncate ${
                              darkMode ? 'text-white' : 'text-slate-900'
                            }`}
                          >
                            {emp.name}
                          </span>
                          <span className="text-[10px] text-slate-400">({emp.id})</span>
                        </div>
                        <div
                          className={`text-[11px] truncate ${
                            darkMode ? 'text-slate-400' : 'text-slate-600'
                          }`}
                        >
                          {emp.jobTitle}
                        </div>
                        <span
                          className={`inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-semibold border ${emp.badgeClass}`}
                        >
                          {emp.role}
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      title="One-click login for Stage 1 testing purposes only"
                      onClick={(e) => {
                        e.stopPropagation();
                        onLogin(emp.id);
                      }}
                      className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold shrink-0 transition ${
                        darkMode
                          ? 'bg-slate-800 hover:bg-indigo-600 text-white'
                          : 'bg-slate-900 hover:bg-indigo-600 text-white'
                      }`}
                    >
                      Test Sign In
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Login Form */}
        <div
          className={`lg:col-span-5 border rounded-2xl p-6 sm:p-8 shadow-xl space-y-6 ${
            darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
          }`}
        >
          <div>
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-semibold ${
                darkMode
                  ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-300'
                  : 'bg-indigo-50 border-indigo-200 text-indigo-700'
              }`}
            >
              <KeyRound className="w-3.5 h-3.5" />
              Secure Employee Sign-In
            </span>
            <h2
              className={`text-xl font-bold mt-3 ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}
            >
              Access Your Role Workspace
            </h2>
            <p className={`text-xs mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              Each employee account only unlocks the dashboards, reports, and actions authorized for
              their role.
            </p>
          </div>

          <form onSubmit={handleFormSubmit} className="space-y-4">
            <div>
              <label
                className={`block text-xs font-semibold mb-1.5 ${
                  darkMode ? 'text-slate-300' : 'text-slate-700'
                }`}
              >
                Employee Email Address
              </label>
              <input
                type="email"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-indigo-500 ${
                  darkMode
                    ? 'bg-slate-950 border-slate-700 text-white'
                    : 'bg-slate-50 border-slate-300 text-slate-900'
                }`}
              />
            </div>

            <div>
              <label
                className={`block text-xs font-semibold mb-1.5 ${
                  darkMode ? 'text-slate-300' : 'text-slate-700'
                }`}
              >
                Password
              </label>
              <input
                type="password"
                required
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-indigo-500 ${
                  darkMode
                    ? 'bg-slate-950 border-slate-700 text-white'
                    : 'bg-slate-50 border-slate-300 text-slate-900'
                }`}
              />
            </div>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-rose-950/70 border border-rose-800 text-xs text-rose-300">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold shadow-lg shadow-indigo-600/25 transition"
            >
              Sign In to Assigned Dashboard
            </button>
          </form>

          <div
            className={`pt-4 border-t text-xs space-y-1.5 ${
              darkMode
                ? 'border-slate-800 text-slate-400'
                : 'border-slate-200 text-slate-600'
            }`}
          >
            <div className={`font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-800'}`}>
              Connected Live Demo Workflow:
            </div>
            <p>
              Sign in as <strong>Clara Oswald (Sales)</strong> or{' '}
              <strong>Maya Lin (AM Reporter)</strong>, submit a record, then sign out and log in as{' '}
              <strong>Marcus Thorne (Manager)</strong> or <strong>Evelyn Vance (CEO)</strong> to
              verify live cross-departmental rollups.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// DOCUMENT PREVIEW & 1:1 WYSIWYG PDF / EXCEL EXPORT MODAL
// ============================================================================

function ExportPreviewModal({ report, onClose, onDownloadPDF, onDownloadCSV }) {
  if (!report) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-sm flex items-center justify-center p-4 animate-scale-in">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-4xl w-full overflow-hidden flex flex-col max-h-[90vh]">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-indigo-600 text-white">
              <Eye className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                1:1 Document Preview & Export Center
              </h3>
              <p className="text-xs text-slate-500">
                Exact layout match for downloaded PDF (.pdf) & Excel (.csv) files
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Printable Document Sheet Preview */}
        <div className="p-6 overflow-y-auto bg-slate-100/80 flex-1">
          <div className="bg-white border border-slate-300 rounded-lg p-7 shadow-sm max-w-3xl mx-auto space-y-5">
            <div className="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-start justify-between gap-2">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-widest text-indigo-600">
                  NEXUSERP ENTERPRISE MANAGEMENT SYSTEM
                </div>
                <h2 className="text-xl font-extrabold text-slate-900 mt-0.5">{report.title}</h2>
                <p className="text-xs text-slate-500">{report.subtitle}</p>
              </div>
              <div className="text-xs text-slate-600 sm:text-right space-y-0.5">
                <div>
                  <span className="font-semibold">Prepared By:</span> {report.generatedBy}
                </div>
                <div>
                  <span className="font-semibold">Role:</span> {report.roleTitle}
                </div>
                <div>
                  <span className="font-semibold">Date:</span> {report.generatedDate}
                </div>
              </div>
            </div>

            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                Key Metrics Summary
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {report.kpis.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                Detailed Records Included in Export
              </div>
              <div className="overflow-x-auto border border-slate-300 rounded-lg">
                <table className="w-full text-left text-xs border-collapse">
                  <thead className="bg-slate-100 text-slate-700 border-b border-slate-300">
                    <tr>
                      {report.headers.map((h, i) => (
                        <th
                          key={i}
                          className={`py-2.5 px-3 font-bold ${
                            report.rightAlignCols && report.rightAlignCols.includes(i)
                              ? 'text-right'
                              : 'text-left'
                          }`}
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {report.displayRows.slice(0, 12).map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`py-2 px-3 ${
                              cIdx === 0 ? 'font-semibold text-slate-900' : 'text-slate-700'
                            } ${
                              report.rightAlignCols && report.rightAlignCols.includes(cIdx)
                                ? 'text-right tabular-nums'
                                : 'text-left'
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-400">
              <span>Confidential - Generated via NexusERP RBAC Reporting Engine</span>
              <span>Page 1 of 1</span>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-slate-200 bg-white flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition"
          >
            Close Preview
          </button>
          <div className="flex items-center gap-2.5">
            <button
              onClick={onDownloadCSV}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-sm transition active:scale-95"
            >
              <FileSpreadsheet className="w-4 h-4" />
              Download Excel (.csv)
            </button>
            <button
              onClick={onDownloadPDF}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-sm transition active:scale-95"
            >
              <FileText className="w-4 h-4" />
              Download PDF (.pdf)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// FIELD PHOTO LIGHTBOX MODAL
// ============================================================================

function FieldPhotoLightboxModal({ item, onClose }) {
  if (!item) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 animate-scale-in"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-xl w-full overflow-hidden"
      >
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2">
            <Camera className="w-4 h-4 text-amber-600" />
            <span className="text-sm font-bold text-slate-900">Field Documentation Preview</span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-5 space-y-3">
          <img
            src={item.photoUrl}
            alt={item.assignment}
            className="w-full h-64 object-cover rounded-xl border border-slate-200 bg-slate-900"
          />
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-sm font-bold text-slate-900">{item.assignment}</div>
              <div className="text-xs text-slate-600 mt-0.5">{item.accomplishment}</div>
              <div className="text-[11px] text-slate-400 mt-1">
                Submitted by {item.reporter} • {item.territory} • {item.date} ({item.checkIn})
              </div>
            </div>
            <span
              className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                item.status === 'Verified'
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'bg-amber-50 text-amber-700'
              }`}
            >
              {item.status}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  const loadSavedState = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      // Fallback to defaults if storage unavailable
    }
    return null;
  };

  const saved = useMemo(() => loadSavedState(), []);

  // Theme State (Dark / Light Mode)
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  // Custom Profile Pictures per Employee ID
  const [customAvatars, setCustomAvatars] = useState(saved?.customAvatars || {});
  const profilePicInputRef = useRef(null);

  // Authenticated Employee Account State (null = Login Portal shown)
  const [currentUserId, setCurrentUserId] = useState(saved?.currentUserId || null);
  const currentUser = useMemo(
    () => EMPLOYEE_ACCOUNTS.find((e) => e.id === currentUserId) || null,
    [currentUserId]
  );

  // Core Shared Business State
  const [customers, setCustomers] = useState(saved?.customers || INITIAL_CUSTOMERS);
  const [campaigns] = useState(INITIAL_MARKETING_CAMPAIGNS);
  const [expenses, setExpenses] = useState(saved?.expenses || INITIAL_EXPENSES);
  const [amReports, setAmReports] = useState(saved?.amReports || INITIAL_AM_REPORTS);
  const [tasks, setTasks] = useState(saved?.tasks || INITIAL_TASKS);
  const [approvals, setApprovals] = useState(saved?.approvals || INITIAL_APPROVALS);
  const [notifications, setNotifications] = useState(
    saved?.notifications || INITIAL_NOTIFICATIONS
  );
  const [monthlyTarget] = useState(220000);

  // UI Helper States
  const [showNotifPanel, setShowNotifPanel] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [lightboxPhotoItem, setLightboxPhotoItem] = useState(null);
  const [toast, setToast] = useState(null);
  const [checkedInByUser, setCheckedInByUser] = useState(
    saved?.checkedInByUser || { 'EMP-005': true, 'EMP-006': true }
  );

  const getEmployeeAvatar = (emp) => customAvatars[emp.id] || emp.defaultAvatarUrl;

  const handleProfilePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file || !currentUser) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCustomAvatars((prev) => ({ ...prev, [currentUser.id]: reader.result }));
        triggerToast(`Updated profile photo for ${currentUser.name}.`);
      }
    };
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, String(darkMode));
      if (darkMode) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    } catch {
      // Ignore storage errors
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          currentUserId,
          customAvatars,
          customers,
          expenses,
          amReports,
          tasks,
          approvals,
          notifications,
          checkedInByUser,
        })
      );
    } catch {
      // Ignore quota errors
    }
  }, [
    currentUserId,
    customAvatars,
    customers,
    expenses,
    amReports,
    tasks,
    approvals,
    notifications,
    checkedInByUser,
  ]);

  const triggerToast = (message) => {
    setToast(message);
    setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 3800);
  };

  const addNotification = (type, text) => {
    setNotifications((prev) => [
      {
        id: `NOTIF-${Date.now()}`,
        type,
        text,
        time: 'Just now',
        unread: true,
      },
      ...prev,
    ]);
  };

  // ==========================================================================
  // AUTOMATED CROSS-DEPARTMENTAL CALCULATIONS
  // ==========================================================================
  const metrics = useMemo(() => {
    const confirmedDeals = customers.filter((c) => c.stage === 'Confirmed');
    const pipelineDeals = customers.filter((c) => c.stage !== 'Confirmed');

    const totalConfirmedSales = confirmedDeals.reduce((sum, c) => sum + Number(c.amount), 0);
    const totalPipelineValue = pipelineDeals.reduce((sum, c) => sum + Number(c.amount), 0);
    const totalCollections = confirmedDeals.reduce((sum, c) => sum + Number(c.paidAmount), 0);
    const outstandingReceivables = Math.max(0, totalConfirmedSales - totalCollections);

    const totalExpenses = expenses.reduce((sum, e) => sum + Number(e.amount), 0);
    const accountsPayable = expenses
      .filter((e) => e.status === 'Payable Due')
      .reduce((sum, e) => sum + Number(e.amount), 0);
    const payrollTotal = expenses
      .filter((e) => e.category === 'Payroll')
      .reduce((sum, e) => sum + Number(e.amount), 0);

    const totalRevenue = totalConfirmedSales;
    const netProfit = totalRevenue - totalExpenses;
    const cashFlow = totalCollections - totalExpenses;
    const salesTargetProgress = Math.min(
      100,
      Math.round((totalConfirmedSales / monthlyTarget) * 100)
    );

    const unreadCount = notifications.filter((n) => n.unread).length;
    const pendingApprovalCount = approvals.filter(
      (a) => a.status === 'Pending CEO Approval'
    ).length;

    const chartSeries = [
      ...HISTORICAL_MONTHLY_SERIES,
      { month: 'Nov (Live)', sales: totalConfirmedSales, expenses: totalExpenses },
    ];

    return {
      confirmedDeals,
      pipelineDeals,
      totalConfirmedSales,
      totalPipelineValue,
      totalCollections,
      outstandingReceivables,
      totalExpenses,
      accountsPayable,
      payrollTotal,
      totalRevenue,
      netProfit,
      cashFlow,
      salesTargetProgress,
      unreadCount,
      pendingApprovalCount,
      chartSeries,
    };
  }, [customers, expenses, monthlyTarget, notifications, approvals]);

  // ==========================================================================
  // INTERACTIVE CROSS-ROLE ACTION HANDLERS
  // ==========================================================================

  const handleLogin = (empId) => {
    const emp = EMPLOYEE_ACCOUNTS.find((e) => e.id === empId);
    if (!emp) return;
    setCurrentUserId(emp.id);
    setShowNotifPanel(false);
    triggerToast(`Signed in as ${emp.name} (${emp.role} Access Only)`);
  };

  const handleLogout = () => {
    setCurrentUserId(null);
    setShowNotifPanel(false);
    setShowExportModal(false);
  };

  const handleResetDemo = () => {
    localStorage.removeItem(STORAGE_KEY);
    setCustomers(INITIAL_CUSTOMERS);
    setExpenses(INITIAL_EXPENSES);
    setAmReports(INITIAL_AM_REPORTS);
    setTasks(INITIAL_TASKS);
    setApprovals(INITIAL_APPROVALS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setCheckedInByUser({ 'EMP-005': true, 'EMP-006': true });
    setCustomAvatars({});
    triggerToast('Demo dataset reset to factory defaults.');
  };

  const handleAddSalesRecord = (newRecord) => {
    if (!currentUser || currentUser.role !== 'Sales & Marketing') return;
    const created = {
      id: `CUST-${100 + customers.length + 1}`,
      ...newRecord,
      ownerId: currentUser.id,
      owner: currentUser.name,
      paidAmount: newRecord.stage === 'Confirmed' ? Number(newRecord.amount) * 0.5 : 0,
      date: '2026-11-26',
    };
    setCustomers((prev) => [created, ...prev]);

    if (created.stage === 'Confirmed') {
      addNotification(
        'sales',
        `${currentUser.name} confirmed sale with ${created.name} (${formatCurrency(
          created.amount
        )}).`
      );
      triggerToast(`Confirmed sale added! CEO Revenue & Finance AR updated.`);
    } else {
      triggerToast(`Added ${created.name} to ${created.stage} pipeline.`);
    }
  };

  const handleConfirmPipelineDeal = (customerId) => {
    if (!currentUser || currentUser.role !== 'Sales & Marketing') return;
    const target = customers.find((c) => c.id === customerId);
    if (!target) return;

    setCustomers((prev) =>
      prev.map((c) =>
        c.id === customerId
          ? { ...c, stage: 'Confirmed', paidAmount: Math.round(Number(c.amount) * 0.5) }
          : c
      )
    );
    addNotification(
      'sales',
      `${currentUser.name} converted ${target.name} (${formatCurrency(
        target.amount
      )}) into Confirmed Sales.`
    );
    triggerToast(`${target.name} confirmed! Revenue & Receivables recalculated.`);
  };

  const handleSubmitSalesDepartmentReport = (period, notes) => {
    if (!currentUser || currentUser.role !== 'Sales & Marketing') return;
    const summaryText = `Confirmed Sales: ${formatCurrency(
      metrics.totalConfirmedSales
    )} (${metrics.salesTargetProgress}% of monthly quota). Active Pipeline: ${formatCurrency(
      metrics.totalPipelineValue
    )}. ${notes}`;
    setApprovals((prev) => [
      {
        id: `APP-${500 + prev.length + 1}`,
        department: 'Sales & Marketing',
        period,
        submittedBy: `${currentUser.name} (${currentUser.jobTitle})`,
        title: `${period} Sales & Marketing Performance Report`,
        summary: summaryText,
        timestamp: 'Just now',
        status: 'Pending CEO Approval',
      },
      ...prev,
    ]);
    addNotification(
      'sales',
      `${currentUser.name} submitted ${period} Sales & Marketing Report up the reporting chain.`
    );
    triggerToast(`${period} Sales Report submitted to Manager & CEO.`);
  };

  const handleRecordCustomerPayment = (customerId, paymentAmount) => {
    if (!currentUser || currentUser.role !== 'Finance') return;
    const amountNum = Number(paymentAmount);
    if (!amountNum || amountNum <= 0) return;

    const target = customers.find((c) => c.id === customerId);
    if (!target) return;

    setCustomers((prev) =>
      prev.map((c) =>
        c.id === customerId
          ? { ...c, paidAmount: Math.min(Number(c.amount), Number(c.paidAmount) + amountNum) }
          : c
      )
    );
    addNotification(
      'finance',
      `${currentUser.name} recorded ${formatCurrency(amountNum)} payment from ${target.name}.`
    );
    triggerToast(`Payment of ${formatCurrency(amountNum)} recorded. Receivables reduced.`);
  };

  const handleRecordExpense = (expenseInput) => {
    if (!currentUser || currentUser.role !== 'Finance') return;
    const created = {
      id: `EXP-${200 + expenses.length + 1}`,
      ...expenseInput,
      amount: Number(expenseInput.amount),
      date: '2026-11-26',
    };
    setExpenses((prev) => [created, ...prev]);
    addNotification(
      'finance',
      `${currentUser.name} logged ${created.category} expense (${formatCurrency(
        created.amount
      )}).`
    );
    triggerToast(`Expense logged! CEO Net Profit & Cash Flow updated.`);
  };

  const handleSubmitFinanceReport = (period, notes) => {
    if (!currentUser || currentUser.role !== 'Finance') return;
    const summaryText = `Total Income: ${formatCurrency(
      metrics.totalRevenue
    )} | Collections: ${formatCurrency(metrics.totalCollections)} | Expenses: ${formatCurrency(
      metrics.totalExpenses
    )} | Net Profit: ${formatCurrency(metrics.netProfit)}. ${notes}`;
    setApprovals((prev) => [
      {
        id: `APP-${500 + prev.length + 1}`,
        department: 'Finance',
        period,
        submittedBy: `${currentUser.name} (${currentUser.jobTitle})`,
        title: `${period} Financial Statement & Cash Flow Report`,
        summary: summaryText,
        timestamp: 'Just now',
        status: 'Pending CEO Approval',
      },
      ...prev,
    ]);
    addNotification(
      'finance',
      `${currentUser.name} submitted ${period} Financial Report for management & CEO review.`
    );
    triggerToast(`${period} Financial Report submitted.`);
  };

  const handleSubmitAMReport = (reportInput) => {
    if (!currentUser || currentUser.role !== 'AM Reporters') return;
    const fallbackPhoto = generateSampleFieldPhoto(
      reportInput.assignment,
      reportInput.territory
    );
    const created = {
      id: `AMR-${300 + amReports.length + 1}`,
      reporterId: currentUser.id,
      reporter: currentUser.name,
      territory: reportInput.territory,
      date: '2026-11-26',
      period: reportInput.period,
      checkIn: '08:05 AM',
      assignment: reportInput.assignment,
      accomplishment: reportInput.accomplishment,
      photoAttached: Boolean(reportInput.photoUrl || reportInput.photoAttached),
      photoName: reportInput.photoName || 'field_capture_verified.svg',
      photoUrl: reportInput.photoUrl || (reportInput.photoAttached ? fallbackPhoto : ''),
      status: 'Submitted',
    };
    setAmReports((prev) => [created, ...prev]);
    addNotification(
      'field',
      `${currentUser.name} submitted ${created.period} Field Report (${created.territory}).`
    );
    triggerToast(`Field report submitted to Operations Manager!`);
  };

  const handleAssignTask = (taskInput) => {
    if (!currentUser || currentUser.role !== 'Manager') return;
    const assigneeObj = EMPLOYEE_ACCOUNTS.find((e) => e.id === taskInput.assigneeId);
    const created = {
      id: `TSK-${400 + tasks.length + 1}`,
      title: taskInput.title,
      assigneeId: assigneeObj ? assigneeObj.id : 'EMP-003',
      assignee: assigneeObj ? assigneeObj.name : 'Clara Oswald',
      department: assigneeObj ? assigneeObj.department : 'Sales & Marketing',
      priority: taskInput.priority,
      dueDate: taskInput.dueDate,
      status: 'Assigned',
    };
    setTasks((prev) => [created, ...prev]);
    addNotification(
      'task',
      `${currentUser.name} assigned "${created.title}" to ${created.assignee}.`
    );
    triggerToast(`Task assigned to ${created.assignee}.`);
  };

  const handleVerifyAMReport = (reportId) => {
    if (!currentUser || currentUser.role !== 'Manager') return;
    setAmReports((prev) =>
      prev.map((r) => (r.id === reportId ? { ...r, status: 'Verified' } : r))
    );
    triggerToast('Field activity report verified by Operations Manager.');
  };

  const handleSubmitConsolidatedToCEO = (period, summaryNote) => {
    if (!currentUser || currentUser.role !== 'Manager') return;
    const created = {
      id: `APP-${500 + approvals.length + 1}`,
      department: 'Manager Consolidated',
      period,
      submittedBy: `${currentUser.name} (${currentUser.jobTitle})`,
      title: `${period} Consolidated Departmental Performance Report`,
      summary: summaryNote,
      timestamp: 'Just now',
      status: 'Pending CEO Approval',
    };
    setApprovals((prev) => [created, ...prev]);
    addNotification(
      'approval',
      `${currentUser.name} escalated ${period} Consolidated Report to CEO.`
    );
    triggerToast(`Consolidated ${period} Report forwarded to CEO dashboard!`);
  };

  const handleCEOApprovalDecision = (approvalId, decision) => {
    if (!currentUser || currentUser.role !== 'CEO') return;
    setApprovals((prev) =>
      prev.map((a) => (a.id === approvalId ? { ...a, status: decision } : a))
    );
    triggerToast(`Executive action recorded: ${decision}.`);
  };

  // ==========================================================================
  // STRUCTURED REPORT PAYLOAD FOR 1:1 WYSIWYG PREVIEW, PDF & EXCEL EXPORTS
  // ==========================================================================
  const currentExportReport = useMemo(() => {
    if (!currentUser) return null;
    const generatedBy = `${currentUser.name} (${currentUser.id})`;
    const roleTitle = currentUser.jobTitle;
    const generatedDate = 'November 26, 2026';

    if (currentUser.role === 'CEO') {
      return {
        title: 'CEO Executive Enterprise Summary',
        subtitle: 'Company-Wide Financial, Sales & Operational Overview',
        generatedBy,
        roleTitle,
        generatedDate,
        kpis: [
          `Total Revenue: ${formatCurrency(metrics.totalRevenue)}`,
          `Total Expenses: ${formatCurrency(metrics.totalExpenses)}`,
          `Net Profit: ${formatCurrency(metrics.netProfit)}`,
          `Total Collections: ${formatCurrency(metrics.totalCollections)}`,
          `Outstanding Receivables: ${formatCurrency(metrics.outstandingReceivables)}`,
          `Sales Target Achievement: ${metrics.salesTargetProgress}% of ${formatCurrency(
            monthlyTarget
          )}`,
        ],
        headers: ['Customer', 'Stage', 'Contract Value', 'Collected', 'Balance Due'],
        colWidths: [2.4, 1.1, 1.3, 1.3, 1.3],
        rightAlignCols: [2, 3, 4],
        displayRows: customers.map((c) => [
          c.name,
          c.stage,
          formatCurrency(c.amount),
          formatCurrency(c.paidAmount),
          formatCurrency(Math.max(0, c.amount - c.paidAmount)),
        ]),
        csvRows: customers.map((c) => [
          c.name,
          c.stage,
          c.amount,
          c.paidAmount,
          Math.max(0, c.amount - c.paidAmount),
        ]),
      };
    }

    if (currentUser.role === 'Manager') {
      return {
        title: 'Manager Operations & Departmental Report',
        subtitle: 'Task Delegation, Field Verification & Team Productivity',
        generatedBy,
        roleTitle,
        generatedDate,
        kpis: [
          `Active Tasks Monitored: ${tasks.length}`,
          `Verified Field Logs: ${amReports.filter((r) => r.status === 'Verified').length} of ${
            amReports.length
          }`,
          `Company Sales Progress: ${formatCurrency(metrics.totalConfirmedSales)} (${
            metrics.salesTargetProgress
          }%)`,
        ],
        headers: ['Task / Assignment', 'Assignee', 'Department', 'Priority', 'Status'],
        colWidths: [2.6, 1.3, 1.4, 0.9, 1.1],
        rightAlignCols: [],
        displayRows: tasks.map((t) => [
          t.title,
          t.assignee,
          t.department,
          t.priority,
          t.status,
        ]),
        csvRows: tasks.map((t) => [t.title, t.assignee, t.department, t.priority, t.status]),
      };
    }

    if (currentUser.role === 'Sales & Marketing') {
      return {
        title: 'Sales & Marketing Departmental Report',
        subtitle: 'Pipeline, Confirmed Contracts & Target Progress',
        generatedBy,
        roleTitle,
        generatedDate,
        kpis: [
          `Confirmed Sales: ${formatCurrency(metrics.totalConfirmedSales)} (${
            metrics.salesTargetProgress
          }% of ${formatCurrency(monthlyTarget)} quota)`,
          `Active Pipeline Value: ${formatCurrency(metrics.totalPipelineValue)}`,
          `Active Marketing Campaigns: ${campaigns.length}`,
        ],
        headers: ['Customer', 'Contact', 'Stage', 'Value', 'Paid', 'Owner'],
        colWidths: [2.2, 1.1, 1.1, 1.1, 1.1, 1.3],
        rightAlignCols: [3, 4],
        displayRows: customers.map((c) => [
          c.name,
          c.contact,
          c.stage,
          formatCurrency(c.amount),
          formatCurrency(c.paidAmount),
          c.owner,
        ]),
        csvRows: customers.map((c) => [c.name, c.contact, c.stage, c.amount, c.paidAmount, c.owner]),
      };
    }

    if (currentUser.role === 'AM Reporters') {
      const myReports = amReports.filter((r) => r.reporterId === currentUser.id);
      return {
        title: `AM Field Reporter Log — ${currentUser.name}`,
        subtitle: 'Individual Attendance, Assignments & Field Accomplishments',
        generatedBy,
        roleTitle,
        generatedDate,
        kpis: [
          `Reporter: ${currentUser.name} (${currentUser.id})`,
          `Total Field Logs Submitted: ${myReports.length}`,
          `Verified Assignments: ${myReports.filter((r) => r.status === 'Verified').length}`,
        ],
        headers: ['Date', 'Territory', 'Assignment', 'Check-In', 'Status'],
        colWidths: [1.1, 1.3, 2.8, 1.0, 1.0],
        rightAlignCols: [],
        displayRows: myReports.map((r) => [
          r.date,
          r.territory,
          r.assignment,
          r.checkIn,
          r.status,
        ]),
        csvRows: myReports.map((r) => [r.date, r.territory, r.assignment, r.checkIn, r.status]),
      };
    }

    return {
      title: 'Finance & Cash Flow Statement',
      subtitle: 'Income, Collections, Accounts Receivable, Payables & Payroll',
      generatedBy,
      roleTitle,
      generatedDate,
      kpis: [
        `Total Income (Booked): ${formatCurrency(metrics.totalRevenue)}`,
        `Total Collections: ${formatCurrency(metrics.totalCollections)}`,
        `Total Expenses: ${formatCurrency(metrics.totalExpenses)}`,
        `Accounts Receivable: ${formatCurrency(metrics.outstandingReceivables)}`,
        `Accounts Payable Due: ${formatCurrency(metrics.accountsPayable)}`,
        `Net Cash Flow: ${formatCurrency(metrics.cashFlow)}`,
      ],
      headers: ['Expense ID', 'Category', 'Description', 'Amount', 'Status'],
      colWidths: [1.0, 1.3, 2.7, 1.2, 1.1],
      rightAlignCols: [3],
      displayRows: expenses.map((e) => [
        e.id,
        e.category,
        e.description,
        formatCurrency(e.amount),
        e.status,
      ]),
      csvRows: expenses.map((e) => [e.id, e.category, e.description, e.amount, e.status]),
    };
  }, [currentUser, metrics, monthlyTarget, customers, tasks, amReports, campaigns, expenses]);

  const handleDownloadPDF = () => {
    if (!currentExportReport || !currentUser) return;
    const safeRole = currentUser.role.replace(/\s+/g, '_');
    downloadBinaryPDF(`NexusERP_${safeRole}_${currentUser.id}_Report.pdf`, currentExportReport);
    triggerToast('PDF (.pdf) report downloaded!');
  };

  const handleDownloadCSV = () => {
    if (!currentExportReport || !currentUser) return;
    const safeRole = currentUser.role.replace(/\s+/g, '_');
    downloadCSV(
      `NexusERP_${safeRole}_${currentUser.id}_Report.csv`,
      currentExportReport.headers,
      currentExportReport.csvRows
    );
    triggerToast('Excel-compatible CSV (.csv) report downloaded!');
  };

  // ==========================================================================
  // RENDER LOGIN PORTAL IF NO EMPLOYEE IS SIGNED IN
  // ==========================================================================
  if (!currentUser) {
    return (
      <>
        <AnimationStyles />
        <LoginPortalScreen
          employees={EMPLOYEE_ACCOUNTS}
          getEmployeeAvatar={getEmployeeAvatar}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode((d) => !d)}
          onLogin={handleLogin}
          onResetDemo={handleResetDemo}
          toast={toast}
        />
      </>
    );
  }

  // ==========================================================================
  // AUTHENTICATED ROLE-RESTRICTED WORKSPACE
  // ==========================================================================
  const navItems = [
    {
      role: 'CEO',
      label: 'CEO Overview',
      sub: 'Enterprise KPIs & Approvals',
      icon: Building2,
    },
    {
      role: 'Manager',
      label: 'Manager Hub',
      sub: 'Departments & Escalations',
      icon: Layers,
    },
    {
      role: 'Sales & Marketing',
      label: 'Sales & Marketing',
      sub: 'Leads, Pipeline & Targets',
      icon: TrendingUp,
    },
    {
      role: 'AM Reporters',
      label: 'AM Reporters',
      sub: 'Field Logs & Attendance',
      icon: MapPin,
    },
    {
      role: 'Finance',
      label: 'Finance & Cash Flow',
      sub: 'Receivables, Payables & Payroll',
      icon: DollarSign,
    },
  ];

  const myAMReports = amReports.filter((r) => r.reporterId === currentUser.id);
  const myAssignedTasks = tasks.filter((t) => t.assigneeId === currentUser.id);
  const isUserCheckedIn = Boolean(checkedInByUser[currentUser.id]);

  return (
    <div
      className={`min-h-screen transition-colors duration-200 flex flex-col lg:flex-row font-sans ${
        darkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
      }`}
    >
      <AnimationStyles />

      {/* Toast Banner */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-2xl border border-slate-700 flex items-center gap-3 max-w-md animate-scale-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-sm font-medium">{toast}</span>
        </div>
      )}

      {/* 1:1 WYSIWYG Export Preview Modal */}
      {showExportModal && (
        <ExportPreviewModal
          report={currentExportReport}
          onClose={() => setShowExportModal(false)}
          onDownloadPDF={handleDownloadPDF}
          onDownloadCSV={handleDownloadCSV}
        />
      )}

      {/* Field Photo Inspection Modal */}
      {lightboxPhotoItem && (
        <FieldPhotoLightboxModal
          item={lightboxPhotoItem}
          onClose={() => setLightboxPhotoItem(null)}
        />
      )}

      {/* ==================================================================== */}
      {/* LEFT SIDEBAR: STRICT RBAC ACCESS NAVIGATION                          */}
      {/* ==================================================================== */}
      <aside className="lg:w-72 bg-slate-900 text-slate-100 flex flex-col justify-between shrink-0 border-b lg:border-b-0 lg:border-r border-slate-800">
        <div>
          {/* Brand Header */}
          <div className="p-5 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-bold text-base tracking-tight text-white">NexusERP</div>
                <div className="text-xs text-slate-400">RBAC Enterprise Suite</div>
              </div>
            </div>
            <span className="px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              RBAC Active
            </span>
          </div>

          {/* Authenticated Employee Badge with Custom Photo Upload */}
          <div className="p-4 mx-3 mt-4 rounded-xl bg-slate-800/80 border border-slate-700/80">
            <div className="flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                Signed-In Employee
              </span>
              <span className="text-[10px] font-mono text-indigo-300">{currentUser.id}</span>
            </div>
            <div className="flex items-center gap-3 mt-2.5">
              <div className="relative group shrink-0">
                <img
                  src={getEmployeeAvatar(currentUser)}
                  alt={currentUser.name}
                  className="w-11 h-11 rounded-xl object-cover border border-slate-600 shadow-sm"
                />
                <button
                  type="button"
                  onClick={() => profilePicInputRef.current?.click()}
                  title="Upload custom profile picture"
                  className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white flex items-center justify-center shadow border border-slate-900 transition"
                >
                  <Camera className="w-3 h-3" />
                </button>
                <input
                  ref={profilePicInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleProfilePhotoUpload}
                  className="hidden"
                />
              </div>
              <div className="min-w-0">
                <div className="font-semibold text-sm text-white truncate">{currentUser.name}</div>
                <div className="text-xs text-slate-400 truncate">{currentUser.jobTitle}</div>
              </div>
            </div>
            <div className="mt-3 pt-2.5 border-t border-slate-700/70 flex items-center justify-between text-[11px]">
              <span className="text-slate-400">Permitted Module:</span>
              <span className="font-semibold text-indigo-300">{currentUser.role}</span>
            </div>
          </div>

          {/* Role-Restricted Navigation Menu */}
          <nav className="p-3 mt-2 space-y-1">
            <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Authorized Workspace
            </div>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isPermitted = currentUser.allowedTabs.includes(item.role);
              return (
                <button
                  key={item.role}
                  disabled={!isPermitted}
                  onClick={() => {
                    if (!isPermitted) {
                      triggerToast(
                        `Access Denied: ${currentUser.name} (${currentUser.role}) cannot access ${item.label}.`
                      );
                    }
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left transition-all ${
                    isPermitted
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-950/50 cursor-default'
                      : 'text-slate-500 opacity-55 cursor-not-allowed'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        isPermitted ? 'text-white' : 'text-slate-500'
                      }`}
                    />
                    <div className="min-w-0">
                      <div className="text-sm font-medium truncate">{item.label}</div>
                      <div
                        className={`text-[11px] truncate ${
                          isPermitted ? 'text-indigo-200' : 'text-slate-500'
                        }`}
                      >
                        {isPermitted ? item.sub : 'Restricted to authorized role'}
                      </div>
                    </div>
                  </div>
                  {isPermitted ? (
                    <ChevronRight className="w-4 h-4 text-indigo-200 shrink-0" />
                  ) : (
                    <Lock className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Reporting Chain & Switch Account Button */}
        <div className="p-4 m-3 rounded-xl bg-slate-800/50 border border-slate-800 space-y-3">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Reporting Chain
            </div>
            <div className="flex items-center flex-wrap gap-1 text-[11px] text-slate-300 font-medium mt-1">
              <span>Employee</span>
              <span className="text-slate-500">→</span>
              <span>Dept</span>
              <span className="text-slate-500">→</span>
              <span>Manager</span>
              <span className="text-slate-500">→</span>
              <span className="text-indigo-400 font-bold">CEO</span>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-rose-600/90 text-slate-200 hover:text-white border border-slate-700 hover:border-rose-500 text-xs font-semibold flex items-center justify-center gap-2 transition"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out / Switch Account
          </button>
        </div>
      </aside>

      {/* ==================================================================== */}
      {/* MAIN CONTENT AREA                                                    */}
      {/* ==================================================================== */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header
          className={`border-b px-4 sm:px-8 py-4 sticky top-0 z-30 transition-colors ${
            darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
          }`}
        >
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
                  {currentUser.role} Dashboard
                </h1>
                <span
                  className={`px-2.5 py-0.5 text-xs font-semibold rounded-full border ${currentUser.badgeClass}`}
                >
                  {currentUser.department}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                Logged in as <strong>{currentUser.name}</strong> ({currentUser.email}) • Connected
                Enterprise Reporting
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              {/* Dark / Light Mode Toggle */}
              <button
                type="button"
                onClick={() => setDarkMode((d) => !d)}
                title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                className="p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 transition"
              >
                {darkMode ? (
                  <Sun className="w-4 h-4 text-amber-400" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
              </button>

              {/* Notifications Button */}
              <div className="relative">
                <button
                  onClick={() => {
                    setShowNotifPanel((prev) => !prev);
                    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
                  }}
                  className="p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 relative transition"
                  aria-label="Notifications"
                >
                  <Bell className="w-4 h-4" />
                  {metrics.unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-600 text-white text-[10px] font-bold flex items-center justify-center">
                      {metrics.unreadCount}
                    </span>
                  )}
                </button>

                {showNotifPanel && (
                  <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-xl border border-slate-200 p-4 z-40 animate-scale-in">
                    <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
                      <span className="font-semibold text-sm text-slate-900">
                        Live System Activity Feed
                      </span>
                      <button
                        onClick={() => setShowNotifPanel(false)}
                        className="text-slate-400 hover:text-slate-600"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto mt-1">
                      {notifications.map((n) => (
                        <div key={n.id} className="py-2.5 text-xs">
                          <p className="text-slate-700 leading-relaxed">{n.text}</p>
                          <span className="text-slate-400 text-[11px]">{n.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Open 1:1 WYSIWYG Document Preview & PDF / Excel Download Modal */}
              <button
                onClick={() => setShowExportModal(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-sm transition active:scale-95"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export PDF / Excel</span>
              </button>
            </div>
          </div>
        </header>

        {/* Dashboard Body */}
        <main
          key={currentUser.id}
          className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto space-y-6 animate-fade-slide-up"
        >
          {/* ================================================================ */}
          {/* 1. CEO DASHBOARD VIEW (ONLY ACCESSIBLE BY EMP-001)               */}
          {/* ================================================================ */}
          {currentUser.role === 'CEO' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {[
                  {
                    label: 'Total Revenue (Confirmed)',
                    value: formatCurrency(metrics.totalRevenue),
                    sub: `${metrics.confirmedDeals.length} active enterprise contracts`,
                    icon: TrendingUp,
                    color: 'text-indigo-600 bg-indigo-50',
                  },
                  {
                    label: 'Total Company Sales vs Target',
                    value: `${metrics.salesTargetProgress}%`,
                    sub: `${formatCurrency(metrics.totalConfirmedSales)} of ${formatCurrency(
                      monthlyTarget
                    )} monthly quota`,
                    icon: Award,
                    color: 'text-emerald-600 bg-emerald-50',
                  },
                  {
                    label: 'Total Operating Expenses',
                    value: formatCurrency(metrics.totalExpenses),
                    sub: 'Includes Payroll, Marketing & Ops',
                    icon: Briefcase,
                    color: 'text-amber-600 bg-amber-50',
                  },
                  {
                    label: 'Net Profit',
                    value: formatCurrency(metrics.netProfit),
                    sub:
                      metrics.netProfit >= 0
                        ? 'Healthy positive operating margin'
                        : 'Operating deficit alert',
                    icon: DollarSign,
                    color: 'text-blue-600 bg-blue-50',
                  },
                  {
                    label: 'Total Collections',
                    value: formatCurrency(metrics.totalCollections),
                    sub: 'Cash remitted by customers',
                    icon: CheckCircle2,
                    color: 'text-teal-600 bg-teal-50',
                  },
                  {
                    label: 'Outstanding Receivables',
                    value: formatCurrency(metrics.outstandingReceivables),
                    sub: 'Unpaid customer invoice balances',
                    icon: AlertCircle,
                    color: 'text-rose-600 bg-rose-50',
                  },
                ].map((card, idx) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={idx}
                      className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-sm card-hover-lift"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                            {card.label}
                          </p>
                          <p className="text-2xl font-bold text-slate-900 mt-1.5 tabular-nums">
                            {card.value}
                          </p>
                        </div>
                        <div className={`p-2.5 rounded-xl ${card.color}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                      </div>
                      <p className="text-xs text-slate-500 mt-3 flex items-center gap-1">
                        <ArrowUpRight className="w-3.5 h-3.5 text-emerald-500" />
                        {card.sub}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Charts & Department Performance */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/90 p-6 shadow-sm card-hover-lift">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                    <div>
                      <h2 className="text-base font-bold text-slate-900">
                        Monthly Sales, Revenue & Expenses
                      </h2>
                      <p className="text-xs text-slate-500">
                        Live November column updates automatically from Sales & Finance entries
                      </p>
                    </div>
                    <div className="flex items-center gap-4 text-xs font-medium">
                      <span className="flex items-center gap-1.5 text-slate-700">
                        <span className="w-3 h-3 rounded-sm bg-indigo-600 inline-block" />
                        Sales Revenue
                      </span>
                      <span className="flex items-center gap-1.5 text-slate-700">
                        <span className="w-3 h-3 rounded-sm bg-rose-400 inline-block" />
                        Expenses
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-6 gap-3 sm:gap-5 items-end h-56 pt-4 px-2 border-b border-slate-100">
                    {metrics.chartSeries.map((item, idx) => {
                      const maxVal = Math.max(
                        ...metrics.chartSeries.map((d) => Math.max(d.sales, d.expenses)),
                        220000
                      );
                      const salesHeight = Math.max(8, Math.round((item.sales / maxVal) * 175));
                      const expHeight = Math.max(8, Math.round((item.expenses / maxVal) * 175));
                      return (
                        <div key={item.month} className="flex flex-col items-center gap-2">
                          <div className="flex items-end gap-1.5 h-44">
                            <div
                              title={`Sales: ${formatCurrency(item.sales)}`}
                              style={{
                                height: `${salesHeight}px`,
                                animationDelay: `${idx * 75}ms`,
                              }}
                              className="w-4 sm:w-6 rounded-t-md bg-indigo-600 transition-all duration-500 animate-bar-grow"
                            />
                            <div
                              title={`Expenses: ${formatCurrency(item.expenses)}`}
                              style={{
                                height: `${expHeight}px`,
                                animationDelay: `${idx * 75 + 40}ms`,
                              }}
                              className="w-4 sm:w-6 rounded-t-md bg-rose-400 transition-all duration-500 animate-bar-grow"
                            />
                          </div>
                          <span className="text-[11px] font-semibold text-slate-600 text-center">
                            {item.month}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Department & Employee Performance */}
                <div className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-sm flex flex-col justify-between card-hover-lift">
                  <div>
                    <h2 className="text-base font-bold text-slate-900">
                      Department & Employee Performance
                    </h2>
                    <p className="text-xs text-slate-500 mb-5">
                      Real-time departmental KPI completion
                    </p>

                    <div className="space-y-4">
                      {[
                        {
                          dept: 'Sales & Marketing',
                          score: metrics.salesTargetProgress,
                          color: 'bg-emerald-500',
                          detail: `${formatCurrency(metrics.totalConfirmedSales)} closed`,
                        },
                        {
                          dept: 'AM Reporters (Field Ops)',
                          score: Math.min(100, Math.round((amReports.length / 4) * 100)),
                          color: 'bg-amber-500',
                          detail: `${amReports.length} field logs verified`,
                        },
                        {
                          dept: 'Finance & Collections',
                          score:
                            metrics.totalRevenue > 0
                              ? Math.round((metrics.totalCollections / metrics.totalRevenue) * 100)
                              : 0,
                          color: 'bg-indigo-600',
                          detail: `${formatCurrency(metrics.totalCollections)} collected`,
                        },
                      ].map((d) => (
                        <div key={d.dept}>
                          <div className="flex justify-between text-xs font-semibold mb-1">
                            <span className="text-slate-800">{d.dept}</span>
                            <span className="text-slate-600">{d.score}%</span>
                          </div>
                          <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
                            <div
                              style={{ width: `${d.score}%` }}
                              className={`h-full rounded-full ${d.color} transition-all duration-500`}
                            />
                          </div>
                          <p className="text-[11px] text-slate-400 mt-1">{d.detail}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <div className="text-xs font-semibold text-slate-700 mb-2">
                      Top Staff Contributors
                    </div>
                    <div className="space-y-2 text-xs">
                      {EMPLOYEE_ACCOUNTS.filter((e) => e.role !== 'CEO').map((emp) => (
                        <div key={emp.id} className="flex items-center justify-between">
                          <div className="flex items-center gap-2 min-w-0">
                            <img
                              src={getEmployeeAvatar(emp)}
                              alt={emp.name}
                              className="w-6 h-6 rounded-full object-cover border border-slate-200 shrink-0"
                            />
                            <span className="text-slate-700 truncate">
                              {emp.name} ({emp.role})
                            </span>
                          </div>
                          <span className="font-semibold text-emerald-600 shrink-0">Active</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Pending Approvals & Important Notifications */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/90 p-6 shadow-sm card-hover-lift">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h2 className="text-base font-bold text-slate-900">
                        Pending Executive Approvals
                      </h2>
                      <p className="text-xs text-slate-500">
                        Consolidated reports escalated from Manager & Finance
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800">
                      {metrics.pendingApprovalCount} Pending
                    </span>
                  </div>

                  <div className="space-y-3">
                    {approvals.map((app) => (
                      <div
                        key={app.id}
                        className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-100 text-indigo-700">
                              {app.department} • {app.period}
                            </span>
                            <span className="text-xs text-slate-400">{app.timestamp}</span>
                          </div>
                          <h3 className="text-sm font-bold text-slate-900">{app.title}</h3>
                          <p className="text-xs text-slate-600">{app.summary}</p>
                          <p className="text-[11px] text-slate-400">
                            Submitted by: {app.submittedBy}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {app.status === 'Pending CEO Approval' ? (
                            <>
                              <button
                                onClick={() => handleCEOApprovalDecision(app.id, 'Approved by CEO')}
                                className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center gap-1 transition"
                              >
                                <Check className="w-3.5 h-3.5" /> Approve
                              </button>
                              <button
                                onClick={() =>
                                  handleCEOApprovalDecision(app.id, 'Revision Requested')
                                }
                                className="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-semibold transition"
                              >
                                Request Revision
                              </button>
                            </>
                          ) : (
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                app.status === 'Approved by CEO'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-rose-100 text-rose-800'
                              }`}
                            >
                              {app.status}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-sm card-hover-lift">
                  <h2 className="text-base font-bold text-slate-900 mb-1">
                    Important Notifications
                  </h2>
                  <p className="text-xs text-slate-500 mb-4">
                    Cross-departmental updates & milestones
                  </p>
                  <div className="space-y-3">
                    {notifications.slice(0, 5).map((n) => (
                      <div
                        key={n.id}
                        className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs space-y-1"
                      >
                        <p className="text-slate-800 font-medium leading-snug">{n.text}</p>
                        <span className="text-[11px] text-slate-400 block">{n.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================ */}
          {/* 2. MANAGER DASHBOARD VIEW (ONLY ACCESSIBLE BY EMP-002)           */}
          {/* ================================================================ */}
          {currentUser.role === 'Manager' && (
            <ManagerDashboardView
              employees={EMPLOYEE_ACCOUNTS}
              getEmployeeAvatar={getEmployeeAvatar}
              metrics={metrics}
              tasks={tasks}
              amReports={amReports}
              onAssignTask={handleAssignTask}
              onVerifyAMReport={handleVerifyAMReport}
              onSubmitConsolidated={handleSubmitConsolidatedToCEO}
              onInspectPhoto={setLightboxPhotoItem}
            />
          )}

          {/* ================================================================ */}
          {/* 3. SALES & MARKETING DASHBOARD (EMP-003 & EMP-004)               */}
          {/* ================================================================ */}
          {currentUser.role === 'Sales & Marketing' && (
            <SalesMarketingDashboardView
              currentUser={currentUser}
              customers={customers}
              campaigns={campaigns}
              metrics={metrics}
              monthlyTarget={monthlyTarget}
              myAssignedTasks={myAssignedTasks}
              onAddSalesRecord={handleAddSalesRecord}
              onConfirmDeal={handleConfirmPipelineDeal}
              onSubmitSalesReport={handleSubmitSalesDepartmentReport}
            />
          )}

          {/* ================================================================ */}
          {/* 4. AM REPORTERS DASHBOARD (EMP-005 & EMP-006 — PERSONAL SCOPE)   */}
          {/* ================================================================ */}
          {currentUser.role === 'AM Reporters' && (
            <AMReportersDashboardView
              currentUser={currentUser}
              userAvatar={getEmployeeAvatar(currentUser)}
              reports={myAMReports}
              myAssignedTasks={myAssignedTasks}
              checkedIn={isUserCheckedIn}
              onToggleCheckIn={() =>
                setCheckedInByUser((prev) => ({
                  ...prev,
                  [currentUser.id]: !prev[currentUser.id],
                }))
              }
              onSubmitReport={handleSubmitAMReport}
              onInspectPhoto={setLightboxPhotoItem}
            />
          )}

          {/* ================================================================ */}
          {/* 5. FINANCE DASHBOARD VIEW (ONLY ACCESSIBLE BY EMP-007)           */}
          {/* ================================================================ */}
          {currentUser.role === 'Finance' && (
            <FinanceDashboardView
              customers={customers}
              expenses={expenses}
              metrics={metrics}
              myAssignedTasks={myAssignedTasks}
              onRecordPayment={handleRecordCustomerPayment}
              onRecordExpense={handleRecordExpense}
              onSubmitFinanceReport={handleSubmitFinanceReport}
            />
          )}
        </main>
      </div>
    </div>
  );
}

// ============================================================================
// SUB-DASHBOARD 2: MANAGER DASHBOARD
// ============================================================================

function ManagerDashboardView({
  employees,
  getEmployeeAvatar,
  metrics,
  tasks,
  amReports,
  onAssignTask,
  onVerifyAMReport,
  onSubmitConsolidated,
  onInspectPhoto,
}) {
  const [taskTitle, setTaskTitle] = useState('');
  const [assigneeId, setAssigneeId] = useState('EMP-003');
  const [priority, setPriority] = useState('High');
  const [dueDate, setDueDate] = useState('2026-11-30');

  const [reportPeriod, setReportPeriod] = useState('Daily');
  const [reportNote, setReportNote] = useState(
    'All departments operating on schedule. Sales pipeline and field verifications reviewed.'
  );

  const handleTaskSubmit = (e) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;
    onAssignTask({ title: taskTitle.trim(), assigneeId, priority, dueDate });
    setTaskTitle('');
  };

  const handleConsolidatedSubmit = (e) => {
    e.preventDefault();
    if (!reportNote.trim()) return;
    onSubmitConsolidated(reportPeriod, reportNote.trim());
  };

  const staffList = employees.filter(
    (emp) => emp.role !== 'CEO' && emp.role !== 'Manager'
  );

  return (
    <div className="space-y-6">
      {/* Departmental Monitoring Snapshot */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm card-hover-lift">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
            Sales & Marketing
          </span>
          <div className="text-2xl font-bold text-slate-900 mt-3">
            {formatCurrency(metrics.totalConfirmedSales)}
          </div>
          <p className="text-xs text-slate-500 mt-1">
            {metrics.salesTargetProgress}% of monthly target • {metrics.pipelineDeals.length} open
            leads
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm card-hover-lift">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2.5 py-1 rounded-md">
            AM Reporters
          </span>
          <div className="text-2xl font-bold text-slate-900 mt-3">
            {amReports.length} Field Reports
          </div>
          <p className="text-xs text-slate-500 mt-1">
            {amReports.filter((r) => r.status === 'Verified').length} verified •{' '}
            {amReports.filter((r) => r.status !== 'Verified').length} awaiting review
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm card-hover-lift">
          <span className="text-xs font-bold uppercase tracking-wider text-rose-700 bg-rose-50 px-2.5 py-1 rounded-md">
            Finance Department
          </span>
          <div className="text-2xl font-bold text-slate-900 mt-3">
            {formatCurrency(metrics.totalCollections)}
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Collected • {formatCurrency(metrics.outstandingReceivables)} receivables pending
          </p>
        </div>
      </div>

      {/* Monitor Employee Performance Scorecard */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm card-hover-lift">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Monitor Employee Performance Scorecard
            </h2>
            <p className="text-xs text-slate-500">
              Individual productivity, assigned task completion, and departmental KPI ratings
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold">
            {staffList.length} Supervised Staff
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {staffList.map((emp) => {
            const empTasks = tasks.filter((t) => t.assigneeId === emp.id);
            const completedTasks = empTasks.filter((t) => t.status === 'Completed').length;
            const empFieldLogs = amReports.filter((r) => r.reporterId === emp.id).length;
            const kpiScore =
              emp.role === 'Sales & Marketing'
                ? metrics.salesTargetProgress
                : emp.role === 'AM Reporters'
                ? Math.min(100, 75 + empFieldLogs * 12)
                : 94;

            return (
              <div
                key={emp.id}
                className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img
                      src={getEmployeeAvatar(emp)}
                      alt={emp.name}
                      className="w-9 h-9 rounded-lg object-cover border border-slate-200 shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-slate-900 truncate">{emp.name}</div>
                      <div className="text-[11px] text-slate-500 truncate">{emp.jobTitle}</div>
                    </div>
                  </div>
                  <span className="text-xs font-extrabold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md shrink-0">
                    {kpiScore}% KPI
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                  <div
                    style={{ width: `${kpiScore}%` }}
                    className="h-full rounded-full bg-indigo-600 transition-all duration-500"
                  />
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-600 pt-0.5">
                  <span>
                    Tasks: {completedTasks}/{empTasks.length} done
                  </span>
                  <span>
                    {emp.role === 'AM Reporters'
                      ? `${empFieldLogs} field logs`
                      : emp.department}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Assign Tasks & Submit Consolidated Report to CEO */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm card-hover-lift">
          <h2 className="text-base font-bold text-slate-900 mb-1">Assign Tasks to Employees</h2>
          <p className="text-xs text-slate-500 mb-4">
            Delegate operational follow-ups across individual employee accounts
          </p>

          <form onSubmit={handleTaskSubmit} className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Task Description
              </label>
              <input
                type="text"
                required
                placeholder="e.g., Follow up on BlueWave Hospitality proposal"
                value={taskTitle}
                onChange={(e) => setTaskTitle(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Employee Account
                </label>
                <select
                  value={assigneeId}
                  onChange={(e) => setAssigneeId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white"
                >
                  {staffList.map((emp) => (
                    <option key={emp.id} value={emp.id}>
                      {emp.name} ({emp.role})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Priority</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white"
                >
                  <option>High</option>
                  <option>Medium</option>
                  <option>Normal</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Due Date</label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                />
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition"
            >
              <Plus className="w-4 h-4" /> Assign Task
            </button>
          </form>

          <div className="mt-5 pt-4 border-t border-slate-100 space-y-2">
            <div className="text-xs font-semibold text-slate-700">Active Task Tracker</div>
            {tasks.map((t) => (
              <div
                key={t.id}
                className="flex items-center justify-between text-xs p-2.5 rounded-lg bg-slate-50 border border-slate-100"
              >
                <div>
                  <span className="font-semibold text-slate-800">{t.title}</span>
                  <div className="text-[11px] text-slate-500">
                    {t.assignee} • {t.department} • Due {t.dueDate}
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-indigo-50 text-indigo-700">
                  {t.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Submit Consolidated Report to CEO */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between card-hover-lift">
          <div>
            <h2 className="text-base font-bold text-slate-900 mb-1">
              Submit Consolidated Report to CEO
            </h2>
            <p className="text-xs text-slate-500 mb-4">
              Review departmental accomplishments and escalate Daily, Weekly, or Monthly reports to
              the CEO
            </p>

            <form onSubmit={handleConsolidatedSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Reporting Cycle
                </label>
                <div className="flex gap-2">
                  {['Daily', 'Weekly', 'Monthly'].map((cycle) => (
                    <button
                      type="button"
                      key={cycle}
                      onClick={() => setReportPeriod(cycle)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition ${
                        reportPeriod === cycle
                          ? 'bg-indigo-600 text-white border-indigo-600'
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {cycle}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Executive Summary & Departmental Accomplishments
                </label>
                <textarea
                  rows={4}
                  required
                  value={reportNote}
                  onChange={(e) => setReportNote(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition"
              >
                <Send className="w-3.5 h-3.5" /> Submit to CEO Approval Queue
              </button>
            </form>
          </div>

          <div className="mt-5 p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-100 text-xs text-indigo-900">
            <strong>Live Workflow:</strong> Submitting this form immediately adds an item to the
            CEO&apos;s Pending Executive Approvals panel.
          </div>
        </div>
      </div>

      {/* Check Daily Field Reports & Verify */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm card-hover-lift">
        <h2 className="text-base font-bold text-slate-900 mb-1">
          Employee Daily & Field Activity Logs
        </h2>
        <p className="text-xs text-slate-500 mb-4">
          Verify field accomplishments and uploaded photo documentation submitted by AM Reporters
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 uppercase">
                <th className="py-2.5 pr-4">Reporter</th>
                <th className="py-2.5 pr-4">Assignment</th>
                <th className="py-2.5 pr-4">Accomplishment</th>
                <th className="py-2.5 pr-4">Documentation</th>
                <th className="py-2.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {amReports.map((r) => (
                <tr key={r.id}>
                  <td className="py-3 pr-4 font-semibold text-slate-900">
                    {r.reporter}
                    <div className="text-[11px] font-normal text-slate-400">
                      {r.territory} • {r.checkIn}
                    </div>
                  </td>
                  <td className="py-3 pr-4 text-slate-700">{r.assignment}</td>
                  <td className="py-3 pr-4 text-slate-600">{r.accomplishment}</td>
                  <td className="py-3 pr-4">
                    {r.photoAttached ? (
                      <button
                        type="button"
                        onClick={() => onInspectPhoto(r)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 font-semibold transition"
                      >
                        <ImageIcon className="w-3.5 h-3.5" /> Inspect Photo
                      </button>
                    ) : (
                      <span className="text-slate-400">No photo</span>
                    )}
                  </td>
                  <td className="py-3 text-right">
                    {r.status === 'Verified' ? (
                      <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-semibold">
                        Verified
                      </span>
                    ) : (
                      <button
                        onClick={() => onVerifyAMReport(r.id)}
                        className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold"
                      >
                        Verify Report
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// SUB-DASHBOARD 3: SALES AND MARKETING DASHBOARD
// ============================================================================

function SalesMarketingDashboardView({
  currentUser,
  customers,
  campaigns,
  metrics,
  monthlyTarget,
  myAssignedTasks,
  onAddSalesRecord,
  onConfirmDeal,
  onSubmitSalesReport,
}) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [stage, setStage] = useState('New Inquiry');
  const [amount, setAmount] = useState('32000');

  const [salesReportPeriod, setSalesReportPeriod] = useState('Monthly');
  const [salesReportNotes, setSalesReportNotes] = useState(
    'Enterprise healthcare and retail verticals driving Q4 target attainment.'
  );

  const handleCreate = (e) => {
    e.preventDefault();
    if (!name.trim() || !amount) return;
    onAddSalesRecord({
      name: name.trim(),
      contact: contact.trim() || 'Account Contact',
      email: 'sales@client.io',
      stage,
      amount: Number(amount),
    });
    setName('');
    setContact('');
  };

  const handleReportSubmit = (e) => {
    e.preventDefault();
    onSubmitSalesReport(salesReportPeriod, salesReportNotes.trim());
  };

  return (
    <div className="space-y-6">
      {/* Sales KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm card-hover-lift">
          <div className="text-xs font-semibold uppercase text-slate-500">
            Confirmed Sales (Actual)
          </div>
          <div className="text-2xl font-bold text-slate-900 mt-1">
            {formatCurrency(metrics.totalConfirmedSales)}
          </div>
          <div className="w-full h-2 bg-slate-100 rounded-full mt-3 overflow-hidden">
            <div
              style={{ width: `${metrics.salesTargetProgress}%` }}
              className="h-full bg-emerald-500 rounded-full transition-all duration-500"
            />
          </div>
          <p className="text-xs text-slate-500 mt-1.5">
            {metrics.salesTargetProgress}% of {formatCurrency(monthlyTarget)} monthly sales target
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm card-hover-lift">
          <div className="text-xs font-semibold uppercase text-slate-500">
            Active Pipeline (Inquiries, Leads, Proposals)
          </div>
          <div className="text-2xl font-bold text-indigo-600 mt-1">
            {formatCurrency(metrics.totalPipelineValue)}
          </div>
          <p className="text-xs text-slate-500 mt-3">
            {metrics.pipelineDeals.length} open opportunities in funnel
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm card-hover-lift">
          <div className="text-xs font-semibold uppercase text-slate-500">
            Marketing Lead Generation
          </div>
          <div className="text-2xl font-bold text-slate-900 mt-1">
            {campaigns.reduce((s, c) => s + c.leadsGenerated, 0)} Qualified Leads
          </div>
          <p className="text-xs text-slate-500 mt-3">
            Across {campaigns.length} active Q4 campaigns
          </p>
        </div>
      </div>

      {/* Add Customer Inquiry / Lead / Proposal / Confirmed Sale */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm card-hover-lift">
        <h2 className="text-base font-bold text-slate-900 mb-1">
          Add Customer Record / Sales Opportunity ({currentUser.name})
        </h2>
        <p className="text-xs text-slate-500 mb-4">
          Entries marked &ldquo;Confirmed&rdquo; immediately update CEO Total Revenue and Finance
          Accounts Receivable
        </p>

        <form onSubmit={handleCreate} className="grid grid-cols-1 sm:grid-cols-5 gap-3">
          <input
            type="text"
            required
            placeholder="Company / Customer Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="sm:col-span-2 px-3.5 py-2 rounded-xl border border-slate-200 text-xs"
          />
          <input
            type="text"
            placeholder="Contact Person"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs"
          />
          <select
            value={stage}
            onChange={(e) => setStage(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white"
          >
            <option>New Inquiry</option>
            <option>Sales Lead</option>
            <option>Proposal</option>
            <option>Confirmed</option>
          </select>
          <div className="flex gap-2">
            <input
              type="number"
              min="500"
              step="500"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shrink-0"
            >
              Add
            </button>
          </div>
        </form>
      </div>

      {/* Customer Database & Pipeline Table */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm card-hover-lift">
        <h2 className="text-base font-bold text-slate-900 mb-4">
          Customer Database & Sales Pipeline
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 uppercase">
                <th className="py-2.5 pr-4">Customer</th>
                <th className="py-2.5 pr-4">Stage</th>
                <th className="py-2.5 pr-4">Deal Value</th>
                <th className="py-2.5 pr-4">Owner</th>
                <th className="py-2.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {customers.map((c) => (
                <tr key={c.id}>
                  <td className="py-3 pr-4 font-semibold text-slate-900">
                    {c.name}
                    <div className="text-[11px] font-normal text-slate-400">
                      {c.contact} • {c.date}
                    </div>
                  </td>
                  <td className="py-3 pr-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                        c.stage === 'Confirmed'
                          ? 'bg-emerald-50 text-emerald-700'
                          : c.stage === 'Proposal'
                          ? 'bg-indigo-50 text-indigo-700'
                          : 'bg-amber-50 text-amber-700'
                      }`}
                    >
                      {c.stage}
                    </span>
                  </td>
                  <td className="py-3 pr-4 font-semibold text-slate-800">
                    {formatCurrency(c.amount)}
                  </td>
                  <td className="py-3 pr-4 text-slate-600">{c.owner}</td>
                  <td className="py-3 text-right">
                    {c.stage !== 'Confirmed' ? (
                      <button
                        onClick={() => onConfirmDeal(c.id)}
                        className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold"
                      >
                        Confirm Deal
                      </button>
                    ) : (
                      <span className="text-emerald-600 font-semibold">Booked in Revenue</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Daily & Monthly Sales Report + Marketing Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm card-hover-lift">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Daily & Monthly Sales Performance Report
              </h2>
              <p className="text-xs text-slate-500">
                Submit sales performance breakdown up the reporting chain
              </p>
            </div>
            <BarChart3 className="w-5 h-5 text-emerald-600" />
          </div>

          <div className="grid grid-cols-2 gap-2.5 mb-4 text-xs">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-slate-500 block">Actual Closed Sales</span>
              <span className="text-sm font-bold text-slate-900">
                {formatCurrency(metrics.totalConfirmedSales)}
              </span>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-slate-500 block">Open Pipeline Forecast</span>
              <span className="text-sm font-bold text-indigo-600">
                {formatCurrency(metrics.totalPipelineValue)}
              </span>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-slate-500 block">Quota Attainment</span>
              <span className="text-sm font-bold text-emerald-600">
                {metrics.salesTargetProgress}% of Target
              </span>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-slate-500 block">Conversion Rate</span>
              <span className="text-sm font-bold text-slate-900">
                {customers.length > 0
                  ? Math.round((metrics.confirmedDeals.length / customers.length) * 100)
                  : 0}
                % Closed
              </span>
            </div>
          </div>

          <form onSubmit={handleReportSubmit} className="space-y-3">
            <div className="flex gap-2">
              {['Daily', 'Weekly', 'Monthly'].map((p) => (
                <button
                  type="button"
                  key={p}
                  onClick={() => setSalesReportPeriod(p)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                    salesReportPeriod === p
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-white text-slate-600 border-slate-200'
                  }`}
                >
                  {p} Sales Report
                </button>
              ))}
            </div>
            <textarea
              rows={2}
              value={salesReportNotes}
              onChange={(e) => setSalesReportNotes(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold"
            >
              <Send className="w-3.5 h-3.5" /> Submit {salesReportPeriod} Sales Report
            </button>
          </form>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5 card-hover-lift">
          <div>
            <h2 className="text-base font-bold text-slate-900 mb-3">
              Marketing Activities & Campaigns
            </h2>
            <div className="space-y-3">
              {campaigns.map((camp) => (
                <div
                  key={camp.id}
                  className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/60 flex items-center justify-between"
                >
                  <div>
                    <div className="text-sm font-bold text-slate-900">{camp.name}</div>
                    <div className="text-xs text-slate-500">
                      {camp.channel} • Budget: {formatCurrency(camp.spend)}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-indigo-600">
                      +{camp.leadsGenerated} Leads
                    </div>
                    <span className="text-[11px] font-semibold text-emerald-600">
                      {camp.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {myAssignedTasks.length > 0 && (
            <div className="pt-4 border-t border-slate-100">
              <div className="text-xs font-bold text-slate-800 mb-2">
                My Assigned Manager Tasks ({currentUser.name})
              </div>
              <div className="space-y-2">
                {myAssignedTasks.map((t) => (
                  <div
                    key={t.id}
                    className="p-2.5 rounded-xl bg-indigo-50/70 border border-indigo-100 text-xs flex items-center justify-between"
                  >
                    <span className="font-semibold text-slate-800">{t.title}</span>
                    <span className="text-[11px] font-semibold text-indigo-700">
                      Due {t.dueDate}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// SUB-DASHBOARD 4: AM REPORTERS DASHBOARD (PERSONAL EMPLOYEE ACCOUNT SCOPE)
// ============================================================================

function AMReportersDashboardView({
  currentUser,
  userAvatar,
  reports,
  myAssignedTasks,
  checkedIn,
  onToggleCheckIn,
  onSubmitReport,
  onInspectPhoto,
}) {
  const [territory, setTerritory] = useState(
    currentUser.id === 'EMP-006' ? 'South Harbor' : 'North District'
  );
  const [period, setPeriod] = useState('Daily');
  const [assignment, setAssignment] = useState('');
  const [accomplishment, setAccomplishment] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [photoName, setPhotoName] = useState('');
  const fileInputRef = useRef(null);

  const handlePhotoFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleUseSampleCapture = () => {
    const sample = generateSampleFieldPhoto(
      assignment.trim() || 'On-Site Field Verification',
      territory
    );
    setPhotoUrl(sample);
    setPhotoName(`gps_capture_${Date.now().toString().slice(-4)}.svg`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!assignment.trim() || !accomplishment.trim()) return;
    onSubmitReport({
      territory,
      period,
      assignment: assignment.trim(),
      accomplishment: accomplishment.trim(),
      photoAttached: Boolean(photoUrl),
      photoUrl,
      photoName,
    });
    setAssignment('');
    setAccomplishment('');
    setPhotoUrl('');
    setPhotoName('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="space-y-6">
      {/* Individual Employee Attendance & Status */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-wrap items-center justify-between gap-4 card-hover-lift">
        <div className="flex items-center gap-3.5">
          <img
            src={userAvatar}
            alt={currentUser.name}
            className="w-12 h-12 rounded-2xl object-cover border border-amber-200 shadow-sm shrink-0"
          />
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-amber-700">
              Individual Field Account • {currentUser.id}
            </div>
            <h2 className="text-lg font-bold text-slate-900">
              {currentUser.name} — {currentUser.jobTitle}
            </h2>
            <p className="text-xs text-slate-500">
              Attendance Status:{' '}
              <span
                className={`font-semibold ${checkedIn ? 'text-emerald-600' : 'text-slate-500'}`}
              >
                {checkedIn ? 'Checked In (08:02 AM • GPS Active)' : 'Checked Out'}
              </span>
            </p>
          </div>
        </div>

        <button
          onClick={onToggleCheckIn}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
            checkedIn
              ? 'bg-slate-900 text-white hover:bg-slate-800'
              : 'bg-emerald-600 text-white hover:bg-emerald-700'
          }`}
        >
          {checkedIn ? 'Toggle Check-Out' : 'Check In for Field Shift'}
        </button>
      </div>

      {/* Daily / Weekly / Monthly Field Report Entry with Real Image File Upload */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm card-hover-lift">
        <h2 className="text-base font-bold text-slate-900 mb-1">
          Submit Field Assignment & Accomplishment Report
        </h2>
        <p className="text-xs text-slate-500 mb-4">
          Upload real field documentation photos (JPG/PNG/SVG) or attach a simulated GPS capture
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Reporting Period
              </label>
              <select
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white"
              >
                <option>Daily</option>
                <option>Weekly</option>
                <option>Monthly</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Assigned Territory
              </label>
              <select
                value={territory}
                onChange={(e) => setTerritory(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white"
              >
                <option>North District</option>
                <option>South Harbor</option>
                <option>Central Metro</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Field Assignment Title
              </label>
              <input
                type="text"
                required
                placeholder="e.g., Retail Partner Merchandising Check"
                value={assignment}
                onChange={(e) => setAssignment(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Accomplishments & Field Notes
            </label>
            <textarea
              rows={2}
              required
              placeholder="Describe completed site checks, client signatures, or stock findings..."
              value={accomplishment}
              onChange={(e) => setAccomplishment(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs"
            />
          </div>

          {/* Photo Upload Controls + Live Preview */}
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoFileChange}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-semibold transition"
                >
                  <Upload className="w-3.5 h-3.5 text-amber-600" />
                  Upload Field Photo
                </button>
                <button
                  type="button"
                  onClick={handleUseSampleCapture}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 border border-amber-200 hover:bg-amber-100 text-amber-800 text-xs font-semibold transition"
                >
                  <Camera className="w-3.5 h-3.5" />
                  Simulate GPS Camera Capture
                </button>
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold transition"
              >
                <Send className="w-3.5 h-3.5" /> Submit {period} Field Report
              </button>
            </div>

            {photoUrl && (
              <div className="flex items-center gap-3 pt-2 border-t border-slate-200">
                <img
                  src={photoUrl}
                  alt="Field Upload Preview"
                  className="w-20 h-14 object-cover rounded-lg border border-slate-300 bg-slate-900"
                />
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold text-slate-800 truncate">{photoName}</div>
                  <div className="text-[11px] text-emerald-600 font-medium">
                    Ready to attach to field log
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setPhotoUrl('');
                    setPhotoName('');
                  }}
                  className="text-xs text-rose-600 hover:underline font-semibold"
                >
                  Remove
                </button>
              </div>
            )}
          </div>
        </form>
      </div>

      {myAssignedTasks.length > 0 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm card-hover-lift">
          <h3 className="text-sm font-bold text-slate-900 mb-2">
            My Assigned Manager Tasks ({currentUser.name})
          </h3>
          <div className="space-y-2">
            {myAssignedTasks.map((t) => (
              <div
                key={t.id}
                className="p-3 rounded-xl bg-amber-50/70 border border-amber-100 text-xs flex items-center justify-between"
              >
                <span className="font-semibold text-slate-900">{t.title}</span>
                <span className="text-amber-800 font-semibold">
                  {t.status} • Due {t.dueDate}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Personal AM Reporter Activity Log */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm card-hover-lift">
        <h2 className="text-base font-bold text-slate-900 mb-4">
          My Field Activity & Daily Accomplishments Log ({reports.length})
        </h2>
        <div className="space-y-3">
          {reports.map((r) => (
            <div
              key={r.id}
              className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex items-start gap-3">
                {r.photoAttached && r.photoUrl && (
                  <img
                    src={r.photoUrl}
                    alt={r.assignment}
                    onClick={() => onInspectPhoto(r)}
                    className="w-16 h-12 rounded-lg object-cover border border-slate-300 cursor-pointer shrink-0 hover:opacity-90 transition"
                  />
                )}
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-slate-900">{r.assignment}</span>
                    <span className="px-2 py-0.5 rounded bg-slate-200/70 text-[11px] font-semibold text-slate-700">
                      {r.period} • {r.territory}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">{r.accomplishment}</p>
                  <div className="text-[11px] text-slate-400">
                    {r.reporter} • {r.date} ({r.checkIn})
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {r.photoAttached && (
                  <button
                    type="button"
                    onClick={() => onInspectPhoto(r)}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-2.5 py-1 rounded-md transition"
                  >
                    <Camera className="w-3 h-3" /> View Photo
                  </button>
                )}
                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                    r.status === 'Verified'
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-amber-50 text-amber-700'
                  }`}
                >
                  {r.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// SUB-DASHBOARD 5: FINANCE DASHBOARD
// ============================================================================

function FinanceDashboardView({
  customers,
  expenses,
  metrics,
  myAssignedTasks,
  onRecordPayment,
  onRecordExpense,
  onSubmitFinanceReport,
}) {
  const confirmedWithBalance = customers.filter(
    (c) => c.stage === 'Confirmed' && c.amount - c.paidAmount > 0
  );
  const [selectedCustomer, setSelectedCustomer] = useState(
    confirmedWithBalance[0]?.id || customers[0]?.id || ''
  );
  const [paymentAmount, setPaymentAmount] = useState('10000');

  const [expCategory, setExpCategory] = useState('Operations');
  const [expDesc, setExpDesc] = useState('');
  const [expAmount, setExpAmount] = useState('4500');
  const [expStatus, setExpStatus] = useState('Paid');

  const [finReportPeriod, setFinReportPeriod] = useState('Monthly');
  const [finReportNotes, setFinReportNotes] = useState(
    'Cash flow remains positive; accounts receivable follow-ups scheduled for Northstar and Horizon.'
  );

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    if (!selectedCustomer || !paymentAmount) return;
    onRecordPayment(selectedCustomer, paymentAmount);
  };

  const handleExpenseSubmit = (e) => {
    e.preventDefault();
    if (!expDesc.trim() || !expAmount) return;
    onRecordExpense({
      category: expCategory,
      description: expDesc.trim(),
      amount: Number(expAmount),
      status: expStatus,
    });
    setExpDesc('');
  };

  const handleReportSubmit = (e) => {
    e.preventDefault();
    onSubmitFinanceReport(finReportPeriod, finReportNotes.trim());
  };

  return (
    <div className="space-y-6">
      {/* Financial Overview Cards (Including Explicit Total Income & Total Expenses) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm card-hover-lift">
          <div className="text-[11px] font-bold uppercase text-slate-500">
            Total Income (Booked)
          </div>
          <div className="text-xl font-bold text-indigo-600 mt-1">
            {formatCurrency(metrics.totalRevenue)}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">Confirmed sales revenue</div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm card-hover-lift">
          <div className="text-[11px] font-bold uppercase text-slate-500">
            Total Collections
          </div>
          <div className="text-xl font-bold text-emerald-600 mt-1">
            {formatCurrency(metrics.totalCollections)}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">Cash received to date</div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm card-hover-lift">
          <div className="text-[11px] font-bold uppercase text-slate-500">
            Total Expenses
          </div>
          <div className="text-xl font-bold text-rose-600 mt-1">
            {formatCurrency(metrics.totalExpenses)}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            Includes {formatCurrency(metrics.payrollTotal)} payroll
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm card-hover-lift">
          <div className="text-[11px] font-bold uppercase text-slate-500">
            Accounts Receivable
          </div>
          <div className="text-xl font-bold text-amber-600 mt-1">
            {formatCurrency(metrics.outstandingReceivables)}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            Payables Due: {formatCurrency(metrics.accountsPayable)}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm card-hover-lift">
          <div className="text-[11px] font-bold uppercase text-slate-500">Net Cash Flow</div>
          <div className="text-xl font-bold text-slate-900 mt-1">
            {formatCurrency(metrics.cashFlow)}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">Collections minus expenses</div>
        </div>
      </div>

      {/* Record Customer Payment & Log Expense */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm card-hover-lift">
          <h2 className="text-base font-bold text-slate-900 mb-1">Record Customer Payment</h2>
          <p className="text-xs text-slate-500 mb-4">
            Reduces Outstanding Receivables and increases Total Collections on the CEO Dashboard
          </p>
          <form onSubmit={handlePaymentSubmit} className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Confirmed Customer Account
              </label>
              <select
                value={selectedCustomer}
                onChange={(e) => setSelectedCustomer(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white"
              >
                {customers
                  .filter((c) => c.stage === 'Confirmed')
                  .map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} (Balance: {formatCurrency(Math.max(0, c.amount - c.paidAmount))})
                    </option>
                  ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Payment Received (PHP)
              </label>
              <input
                type="number"
                min="100"
                step="100"
                required
                value={paymentAmount}
                onChange={(e) => setPaymentAmount(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
            >
              Post Customer Payment
            </button>
          </form>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm card-hover-lift">
          <h2 className="text-base font-bold text-slate-900 mb-1">
            Log Expense / Accounts Payable / Payroll
          </h2>
          <p className="text-xs text-slate-500 mb-4">
            Automatically updates CEO Total Expenses and Net Profit
          </p>
          <form onSubmit={handleExpenseSubmit} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Category</label>
                <select
                  value={expCategory}
                  onChange={(e) => setExpCategory(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white"
                >
                  <option>Operations</option>
                  <option>Payroll</option>
                  <option>Marketing</option>
                  <option>Accounts Payable</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Status</label>
                <select
                  value={expStatus}
                  onChange={(e) => setExpStatus(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white"
                >
                  <option>Paid</option>
                  <option>Payable Due</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <input
                type="text"
                required
                placeholder="Expense Description"
                value={expDesc}
                onChange={(e) => setExpDesc(e.target.value)}
                className="col-span-2 px-3.5 py-2 rounded-xl border border-slate-200 text-xs"
              />
              <input
                type="number"
                min="100"
                step="100"
                required
                value={expAmount}
                onChange={(e) => setExpAmount(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-200 text-xs"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold"
            >
              Record Expense
            </button>
          </form>
        </div>
      </div>

      {/* Customer Payments & Accounts Receivable Ledger + Expenses Table */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm card-hover-lift">
          <h2 className="text-base font-bold text-slate-900 mb-3">
            Customer Payments & Accounts Receivable Ledger
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 uppercase">
                  <th className="py-2 pr-3">Customer</th>
                  <th className="py-2 pr-3">Paid</th>
                  <th className="py-2 text-right">Balance Due</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {customers
                  .filter((c) => c.stage === 'Confirmed')
                  .map((c) => {
                    const bal = Math.max(0, c.amount - c.paidAmount);
                    return (
                      <tr key={c.id}>
                        <td className="py-2.5 pr-3 font-semibold text-slate-800">{c.name}</td>
                        <td className="py-2.5 pr-3 text-emerald-700 font-semibold">
                          {formatCurrency(c.paidAmount)}
                        </td>
                        <td className="py-2.5 text-right font-semibold text-amber-700">
                          {formatCurrency(bal)}
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm card-hover-lift">
          <h2 className="text-base font-bold text-slate-900 mb-3">
            Accounts Payable, Payroll & Operating Expenses
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 uppercase">
                  <th className="py-2 pr-3">Description</th>
                  <th className="py-2 pr-3">Category</th>
                  <th className="py-2 pr-3">Amount</th>
                  <th className="py-2 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {expenses.map((e) => (
                  <tr key={e.id}>
                    <td className="py-2.5 pr-3 font-semibold text-slate-800">{e.description}</td>
                    <td className="py-2.5 pr-3 text-slate-600">{e.category}</td>
                    <td className="py-2.5 pr-3 font-semibold text-slate-900">
                      {formatCurrency(e.amount)}
                    </td>
                    <td className="py-2.5 text-right">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                          e.status === 'Paid'
                            ? 'bg-slate-100 text-slate-700'
                            : 'bg-rose-50 text-rose-700'
                        }`}
                      >
                        {e.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Monthly Financial Report & P&L Statement */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm card-hover-lift">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Monthly Financial Report & P&L Statement
            </h2>
            <p className="text-xs text-slate-500">
              Consolidated income, expense breakdown, and reporting escalation
            </p>
          </div>
          <PieChart className="w-5 h-5 text-indigo-600" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 border border-slate-200 rounded-xl overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase">
                <tr>
                  <th className="py-2.5 px-4">Financial Line Item</th>
                  <th className="py-2.5 px-4 text-right">November Actual</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="py-2.5 px-4 font-semibold text-slate-800">
                    Gross Booked Income (Confirmed Sales)
                  </td>
                  <td className="py-2.5 px-4 text-right font-bold text-indigo-600">
                    {formatCurrency(metrics.totalRevenue)}
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 text-slate-700">Customer Cash Collections</td>
                  <td className="py-2.5 px-4 text-right font-semibold text-emerald-600">
                    {formatCurrency(metrics.totalCollections)}
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 text-slate-700">
                    Total Operating Expenses & Payroll
                  </td>
                  <td className="py-2.5 px-4 text-right font-semibold text-rose-600">
                    -{formatCurrency(metrics.totalExpenses)}
                  </td>
                </tr>
                <tr className="bg-slate-50/80">
                  <td className="py-3 px-4 font-bold text-slate-900">Net Operating Profit</td>
                  <td className="py-3 px-4 text-right font-extrabold text-slate-900">
                    {formatCurrency(metrics.netProfit)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <form onSubmit={handleReportSubmit} className="lg:col-span-5 space-y-3">
            <div className="flex gap-2">
              {['Daily', 'Weekly', 'Monthly'].map((p) => (
                <button
                  type="button"
                  key={p}
                  onClick={() => setFinReportPeriod(p)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                    finReportPeriod === p
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-white text-slate-600 border-slate-200'
                  }`}
                >
                  {p} Financial Report
                </button>
              ))}
            </div>
            <textarea
              rows={3}
              value={finReportNotes}
              onChange={(e) => setFinReportNotes(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold"
            >
              <Send className="w-3.5 h-3.5" /> Submit {finReportPeriod} Financial Report
            </button>
          </form>
        </div>
      </div>

      {myAssignedTasks.length > 0 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm card-hover-lift">
          <h3 className="text-sm font-bold text-slate-900 mb-2">
            Assigned Finance Tasks (Priya Nair)
          </h3>
          <div className="space-y-2">
            {myAssignedTasks.map((t) => (
              <div
                key={t.id}
                className="p-3 rounded-xl bg-rose-50/60 border border-rose-100 text-xs flex items-center justify-between"
              >
                <span className="font-semibold text-slate-900">{t.title}</span>
                <span className="text-rose-700 font-semibold">
                  {t.status} • Due {t.dueDate}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}