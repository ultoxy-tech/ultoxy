/**
 * ULTOXY TECHNOLOGIES — Android Applications Portfolio Data
 *
 * Real application data extracted from the UltraCoachMatrix Partner Android project
 * (`FrontEnd/partner_app` + `BackEnd/UltraCoachMatrix/UCMPartner`).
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

const rawAndroidApplications = [
  {
    id: 'app-ucm-partner',
    slug: 'ucm-partner',
    name: 'UCM Partner',
    category: 'CRM & Partner Sales App',
    accentTheme: 'purple',
    accentColor: '#7c3aed',
    platform: 'Android • Flutter',
    statusBadge: 'Production App',
    tagline: 'Partner CRM to track school leads, follow-ups, and commissions.',
    shortDesc:
      'Field sales Android app for UltraCoachMatrix partners with lead tracking, Excel export, and commission claims.',
    overview:
      'Mobile CRM built for UltraCoachMatrix partners to add school leads, track daily follow-ups, and submit commission claims from one app.',
    thumbnail: '/android-apps/ucm-partner/dashboard.jpg',
    techStack: ['Flutter', 'Riverpod', 'Django REST', 'Excel Export'],
    screenshots: [
      {
        id: 'ucm-dashboard',
        title: 'CRM Dashboard',
        caption: 'Partner commission rate, leads count, follow-ups, conversions, and analytics.',
        image: '/android-apps/ucm-partner/dashboard.jpg',
      },
      {
        id: 'ucm-quick-actions',
        title: 'Quick Actions & Tasks',
        caption: 'Shortcuts to add leads, view pipeline, check earnings, and overdue tasks.',
        image: '/android-apps/ucm-partner/quick-actions.jpg',
      },
      {
        id: 'ucm-analytics',
        title: 'Earnings & Claim Split',
        caption: 'Lead conversion bars, received vs pending payout split, and claim review.',
        image: '/android-apps/ucm-partner/analytics-earnings.jpg',
      },
      {
        id: 'ucm-leads',
        title: 'My Leads & Export',
        caption: 'Searchable lead pipeline with status/date filters and Excel export.',
        image: '/android-apps/ucm-partner/my-leads.jpg',
      },
      {
        id: 'ucm-lead-details',
        title: 'Lead Details & Claims',
        caption: 'Direct Call and WhatsApp buttons alongside sale and payment proof upload.',
        image: '/android-apps/ucm-partner/lead-details.jpg',
      },
    ],
    features: [
      {
        icon: 'barChart',
        title: 'CRM Dashboard & Analytics',
        detail: 'View total leads, conversions, and pending commission at a glance.',
      },
      {
        icon: 'layers',
        title: 'Lead Pipeline & Filters',
        detail: 'Add school leads and filter by status or follow-up date range.',
      },
      {
        icon: 'check',
        title: 'One-Tap Excel Export',
        detail: 'Export and share filtered leads directly as formatted Excel sheets.',
      },
      {
        icon: 'bell',
        title: 'Follow-Up Notifications',
        detail: 'Local reminder alerts and overdue task highlights for callbacks.',
      },
      {
        icon: 'phone',
        title: 'Direct Call & WhatsApp',
        detail: 'Reach school contacts with one tap right from lead details.',
      },
      {
        icon: 'wallet',
        title: 'Sale & Commission Claims',
        detail: 'Submit sale price, upload payment proof, and track payouts.',
      },
    ],
  },
  {
    id: 'app-ucm-teacher',
    slug: 'ucm-teacher',
    name: 'UCM Teacher',
    category: 'Faculty & Academic ERP App',
    accentTheme: 'mint',
    accentColor: '#059669',
    platform: 'Android • Flutter',
    statusBadge: 'Production App',
    tagline: 'Teacher workspace for attendance, homework, exams, and report cards.',
    shortDesc:
      'Daily faculty app for UltraCoachMatrix teachers to mark attendance, manage exams, and share division notices.',
    overview:
      'Mobile faculty app built for UltraCoachMatrix teachers to handle attendance registers, class tests, exams, homework, and student profiles.',
    thumbnail: '/android-apps/ucm-teacher/dashboard.jpg',
    techStack: ['Flutter', 'Riverpod', 'Django REST', 'Secure Storage'],
    screenshots: [
      {
        id: 'ucmt-dashboard',
        title: 'Teacher Dashboard',
        caption: 'Divisions, active students, today overview, and quick actions.',
        image: '/android-apps/ucm-teacher/dashboard.jpg',
      },
      {
        id: 'ucmt-home',
        title: 'Workspace Directory',
        caption: 'Daily classroom shortcuts for attendance, divisions, homework, and notices.',
        image: '/android-apps/ucm-teacher/workspace-home.jpg',
      },
      {
        id: 'ucmt-exams-dir',
        title: 'Exams & Reports Hub',
        caption: 'Quick access to exams, class tests, questions, submissions, and exports.',
        image: '/android-apps/ucm-teacher/exams-directory.jpg',
      },
      {
        id: 'ucmt-attendance',
        title: 'Attendance Register',
        caption: 'Mark present, absent, or late cleanly with one-tap bulk actions.',
        image: '/android-apps/ucm-teacher/attendance.jpg',
      },
      {
        id: 'ucmt-exam-manager',
        title: 'Exam Manager',
        caption: 'Create, search, and filter draft, published, and upcoming exams.',
        image: '/android-apps/ucm-teacher/exam-manager.jpg',
      },
      {
        id: 'ucmt-class-tests',
        title: 'Class Tests',
        caption: 'Track class tests, completion status, and pending mark entries.',
        image: '/android-apps/ucm-teacher/class-tests.jpg',
      },
      {
        id: 'ucmt-notices',
        title: 'Notices & Messages',
        caption: 'Filter unread announcements and broadcast division updates.',
        image: '/android-apps/ucm-teacher/notices.jpg',
      },
      {
        id: 'ucmt-student-profile',
        title: 'Student Overview',
        caption: 'View student attendance, homework tasks, exam average, and fee summary.',
        image: '/android-apps/ucm-teacher/student-profile.jpg',
      },
      {
        id: 'ucmt-student-contact',
        title: 'Guardian & Contact Details',
        caption: 'Access parent details, phone numbers, tuition dues, and address.',
        image: '/android-apps/ucm-teacher/student-contact.jpg',
      },
    ],
    features: [
      {
        icon: 'barChart',
        title: 'Teacher Dashboard',
        detail: 'Overview of assigned divisions, students, attendance, and tasks.',
      },
      {
        icon: 'check',
        title: 'Attendance Register',
        detail: 'Mark present, absent, or late with quick all-present controls.',
      },
      {
        icon: 'layers',
        title: 'Exams & Question Bank',
        detail: 'Manage draft or published exams, questions, and submissions.',
      },
      {
        icon: 'cpu',
        title: 'Class Tests & Report Cards',
        detail: 'Enter class test marks, subject scores, and download exports.',
      },
      {
        icon: 'bell',
        title: 'Homework & Notices',
        detail: 'Assign division homework and broadcast priority announcements.',
      },
      {
        icon: 'phone',
        title: 'Student & Guardian Info',
        detail: 'Inspect academic progress, fee dues, and parent contact details.',
      },
    ],
  },
  {
    id: 'app-ucm-students',
    slug: 'ucm-students',
    name: 'UCM Students',
    category: 'Student & Parent App',
    accentTheme: 'blue',
    accentColor: '#006cff',
    platform: 'Android • Flutter',
    statusBadge: 'Production App',
    tagline: 'Student and parent portal for attendance, fees, homework, and exams.',
    shortDesc:
      'All-in-one student companion for UltraCoachMatrix to check attendance, fees, homework, and online exams.',
    overview:
      'Mobile portal built for students and parents to track attendance, review pending fees, take timed exams, and view school notices.',
    thumbnail: '/android-apps/ucm-students/dashboard.jpg',
    techStack: ['Flutter', 'Riverpod', 'Firebase FCM', 'PDF Viewer'],
    screenshots: [
      {
        id: 'ucms-dashboard',
        title: 'Student Dashboard',
        caption: 'Today focus alerts, attendance rate, fee dues, and quick cards.',
        image: '/android-apps/ucm-students/dashboard.jpg',
      },
      {
        id: 'ucms-services',
        title: 'Student Services Hub',
        caption: 'Module shortcuts for attendance, fees, homework, exams, results, and reports.',
        image: '/android-apps/ucm-students/services.jpg',
      },
      {
        id: 'ucms-drawer',
        title: 'Navigation Menu',
        caption: 'Quick drawer access to timetable, documents, results, and settings.',
        image: '/android-apps/ucm-students/menu-drawer.jpg',
      },
      {
        id: 'ucms-homework',
        title: 'Homework Planner',
        caption: 'Subject-wise homework planner, enrolled courses, and batch view.',
        image: '/android-apps/ucm-students/homework.jpg',
      },
      {
        id: 'ucms-fees',
        title: 'Fees & Invoices',
        caption: 'Admission ID, pending dues, total fees, and paid invoice summary.',
        image: '/android-apps/ucm-students/fees.jpg',
      },
      {
        id: 'ucms-exams',
        title: 'Online Exams List',
        caption: 'Available exams with subject, duration, question count, and status.',
        image: '/android-apps/ucm-students/exams.jpg',
      },
      {
        id: 'ucms-start-exam',
        title: 'Start Exam Prompt',
        caption: 'Countdown timer rules, screen-switch tracking notice, and start action.',
        image: '/android-apps/ucm-students/start-exam.jpg',
      },
    ],
    features: [
      {
        icon: 'barChart',
        title: 'Student Dashboard',
        detail: 'Today focus alerts with attendance percentage and pending fee dues.',
      },
      {
        icon: 'clock',
        title: 'Attendance & Timetable',
        detail: 'Check class attendance records and daily batch schedules easily.',
      },
      {
        icon: 'wallet',
        title: 'Fees & Invoice Summary',
        detail: 'Track total fees, paid installments, and remaining dues cleanly.',
      },
      {
        icon: 'layers',
        title: 'Homework & Documents',
        detail: 'Browse subject planner items, batches, and PDF study documents.',
      },
      {
        icon: 'check',
        title: 'Timed Online Exams',
        detail: 'Launch monitored MCQ exams with live countdown and rules.',
      },
      {
        icon: 'bell',
        title: 'Firebase Push Notices',
        detail: 'Receive instant announcements and fee or exam alerts on mobile.',
      },
    ],
  },
  {
    id: 'app-gurukrupa-cosmetic-hub',
    slug: 'gurukrupa-cosmetic-hub',
    name: 'Gurukrupa Cosmetic Hub',
    category: 'Beauty & E-Commerce App',
    accentTheme: 'pink',
    accentColor: '#db2777',
    platform: 'Android • Flutter',
    statusBadge: 'Production App',
    tagline: 'Multi-language beauty and cosmetics shopping app with admin portal.',
    shortDesc:
      'Android e-commerce store for skincare, cosmetics, and fragrances with wishlist, COD checkout, and multi-language UI.',
    overview:
      'Beauty and cosmetic commerce app featuring curated product categories, smart cart discounts, multi-step checkout, and an integrated admin dashboard.',
    thumbnail: '/android-apps/gurukrupa-cosmetic-hub/home-store.jpg',
    techStack: ['Flutter', 'Firebase Auth', 'Cloud Firestore', 'Provider'],
    screenshots: [
      {
        id: 'gch-home',
        title: 'Cosmetics Storefront',
        caption: 'Seasonal deals banner, category chips, sort/filter, and discounted picks.',
        image: '/android-apps/gurukrupa-cosmetic-hub/home-store.jpg',
      },
      {
        id: 'gch-product',
        title: 'Product Details',
        caption: 'Zoomable gallery, MRP discount tags, Add to Cart, and instant Buy Now.',
        image: '/android-apps/gurukrupa-cosmetic-hub/product-detail.jpg',
      },
      {
        id: 'gch-cart',
        title: 'Smart Shopping Cart',
        caption: 'Quantity stepper, free doorstep delivery indicator, and full bill breakdown.',
        image: '/android-apps/gurukrupa-cosmetic-hub/cart.jpg',
      },
      {
        id: 'gch-checkout',
        title: 'Delivery & Checkout',
        caption: 'Step-by-step cart, address entry, delivery notes, and COD order confirmation.',
        image: '/android-apps/gurukrupa-cosmetic-hub/checkout.jpg',
      },
      {
        id: 'gch-account',
        title: 'Account & Languages',
        caption: 'Saved wishlist, delivery addresses, support, and English/Marathi/Hindi switcher.',
        image: '/android-apps/gurukrupa-cosmetic-hub/account.jpg',
      },
      {
        id: 'gch-login',
        title: 'Customer & Admin Login',
        caption: 'Google Sign-In and role toggle between customer store and admin console.',
        image: '/android-apps/gurukrupa-cosmetic-hub/login.jpg',
      },
    ],
    features: [
      {
        icon: 'layers',
        title: 'Catalog & Smart Filters',
        detail: 'Browse skincare, haircare, and fragrances with search and sort.',
      },
      {
        icon: 'lock',
        title: 'Customer & Admin Portal',
        detail: 'Role switch for shopper accounts plus built-in order and catalog control.',
      },
      {
        icon: 'wallet',
        title: 'Cart & Wishlist Sync',
        detail: 'Save favorite items cleanly and unlock free delivery thresholds.',
      },
      {
        icon: 'check',
        title: '3-Step COD Checkout',
        detail: 'Fast delivery address capture with clear discount and total breakdown.',
      },
      {
        icon: 'zap',
        title: '3-Language Support',
        detail: 'Switch interface anytime between English, Marathi, and Hindi.',
      },
      {
        icon: 'bell',
        title: 'Google Login & Alerts',
        detail: 'One-tap Google Sign-In paired with live order status updates.',
      },
    ],
  },
  {
    id: 'app-lecture-flow',
    slug: 'lecture-flow',
    name: 'LectureFlow',
    category: 'Timetable & Adjustment App',
    accentTheme: 'blue',
    accentColor: '#006cff',
    platform: 'Android • Flutter',
    statusBadge: 'Production App',
    tagline: 'Daily lecture adjustment, venue tracking, and schedule report app.',
    shortDesc:
      'Offline-ready Android manager for daily period substitutions, searchable venues, and Excel or WhatsApp reports.',
    overview:
      'Designed for school coordinators to assign substitute teachers quickly, filter schedules by venue, and export adjustment reports offline.',
    thumbnail: '/android-apps/lecture-flow/dashboard.png',
    techStack: ['Flutter', 'Riverpod', 'Drift SQLite', 'Excel Export'],
    screenshots: [
      {
        id: 'lf-dashboard',
        title: 'Schedule Dashboard',
        caption: "Today's adjustment count, venue filter, period cards, and WhatsApp report share.",
        image: '/android-apps/lecture-flow/dashboard.png',
      },
      {
        id: 'lf-add',
        title: 'Add Adjustment & Venue',
        caption: 'Date picker and searchable venue modal for classrooms, labs, and halls.',
        image: '/android-apps/lecture-flow/add-adjustment.png',
      },
      {
        id: 'lf-adjustments',
        title: 'Adjustments List & Export',
        caption: 'Search by teacher, subject, or class with date filter and Excel export.',
        image: '/android-apps/lecture-flow/adjustments.png',
      },
      {
        id: 'lf-history',
        title: 'History & Range Reports',
        caption: 'Date-by-date log viewer and custom date-range Excel (.xlsx) generator.',
        image: '/android-apps/lecture-flow/history-report.png',
      },
      {
        id: 'lf-settings',
        title: 'Master Data & Backups',
        caption: 'Manage teachers, subjects, venues, classes, JSON backups, and app license.',
        image: '/android-apps/lecture-flow/settings.png',
      },
    ],
    features: [
      {
        icon: 'clock',
        title: 'Schedule Dashboard',
        detail: 'View period adjustments and filter classes cleanly by venue.',
      },
      {
        icon: 'zap',
        title: 'Quick Substitution Entry',
        detail: 'Assign teachers, classes, subjects, and rooms in seconds.',
      },
      {
        icon: 'check',
        title: 'Excel & WhatsApp Export',
        detail: 'Share daily period summaries or generate multi-day .xlsx reports.',
      },
      {
        icon: 'barChart',
        title: 'History & Date Archive',
        detail: 'Review recorded timetable adjustments across past calendar dates.',
      },
      {
        icon: 'layers',
        title: 'Offline SQLite Master Data',
        detail: 'Manage teachers, subjects, rooms, and batches cleanly offline.',
      },
      {
        icon: 'shield',
        title: 'JSON Backup & Restore',
        detail: 'Export or restore local school schedules safely in one tap.',
      },
    ],
  },
  {
    id: 'app-vr-academy-followup',
    slug: 'vr-academy-followup',
    name: 'VR Academy Hub Follow-up',
    category: 'CRM & Lead Follow-up App',
    accentTheme: 'purple',
    accentColor: '#4f46e5',
    platform: 'Android • Flutter',
    statusBadge: 'Production App',
    tagline: 'Real-time lead pipeline, calling agenda, inquiries, and CRM analytics on mobile.',
    shortDesc:
      'Counselor CRM app for VR Academy Hub to track leads, overdue follow-ups, call responses, website inquiries, and role-based reports.',
    overview:
      'Mobile CRM built for VR Academy Hub counselors and branch managers to manage thousands of student leads in real time, log call outcomes and reminders, convert website inquiries in one tap, and monitor branch conversion analytics with role-based security.',
    thumbnail: '/android-apps/vr-academy-followup/dashboard.jpg',
    techStack: ['Flutter', 'Provider', 'Dio', 'Django REST'],
    screenshots: [
      {
        id: 'vraf-dashboard',
        title: 'Follow-up Dashboard',
        caption: "Real-time pipeline totals, high priority, pending, today's follow-ups, and Daily Calling Agenda.",
        image: '/android-apps/vr-academy-followup/dashboard.jpg',
      },
      {
        id: 'vraf-followups',
        title: 'CRM Follow-ups Pipeline',
        caption: 'Searchable lead cards with status, priority, branch chips, reminders, and quick Call/WhatsApp.',
        image: '/android-apps/vr-academy-followup/followups-list.png',
      },
      {
        id: 'vraf-overdue',
        title: 'Overdue & Priority Queue',
        caption: 'Highlighted OVERDUE lead alerts, scheduled callbacks, branch tags, and assigned counselors.',
        image: '/android-apps/vr-academy-followup/overdue-leads.png',
      },
      {
        id: 'vraf-detail',
        title: 'Lead Details & Status Control',
        caption: 'Direct Call/WhatsApp buttons, 8-stage status chips (incl. Trader), branch, and location info.',
        image: '/android-apps/vr-academy-followup/lead-details.png',
      },
      {
        id: 'vraf-record',
        title: 'Record Follow-up Sheet',
        caption: 'Log call response, update status and priority, schedule next reminder, and save discussion notes.',
        image: '/android-apps/vr-academy-followup/record-followup.png',
      },
      {
        id: 'vraf-reports',
        title: 'Reports & Analytics Hub',
        caption: 'Role-secured agenda PDF/Excel exports, personal KPIs, branch funnel, counselor stats, and source ROI.',
        image: '/android-apps/vr-academy-followup/reports-analytics.png',
      },
      {
        id: 'vraf-inquiries',
        title: 'Website Inquiries Sync',
        caption: 'Live website enquiries with contact actions, status badges, and one-tap Add to Follow-ups.',
        image: '/android-apps/vr-academy-followup/website-inquiries.png',
      },
      {
        id: 'vraf-profile',
        title: 'Counselor Profile & Stats',
        caption: 'Account overview with assigned leads count, follow-ups logged, and editable personal details.',
        image: '/android-apps/vr-academy-followup/profile.png',
      },
    ],
    features: [
      {
        icon: 'barChart',
        title: 'Real-Time Lead Dashboard',
        detail: "Track total leads, high priority, pending, and today's follow-ups live.",
      },
      {
        icon: 'clock',
        title: 'Overdue & Calling Agenda',
        detail: 'Surface overdue callbacks and execute daily scheduled calling lists fast.',
      },
      {
        icon: 'phone',
        title: 'One-Tap Call & WhatsApp',
        detail: 'Dial or message leads and inquiries directly from list or detail views.',
      },
      {
        icon: 'layers',
        title: '8-Stage Status & Follow-up Log',
        detail: 'Switch statuses (incl. Trader), call responses, reminders, and notes in seconds.',
      },
      {
        icon: 'zap',
        title: 'Website Inquiry Conversion',
        detail: 'Review incoming site inquiries and push them into follow-ups with one tap.',
      },
      {
        icon: 'shield',
        title: 'Role-Based Reports & Exports',
        detail: 'Least-privilege access for PDF/Excel agendas, funnels, and counselor ROI.',
      },
    ],
  },
]

export const androidApplications = rawAndroidApplications.map((app) => ({
  ...app,
  thumbnail: resolveAsset(app.thumbnail),
  screenshots: app.screenshots.map((shot) => ({
    ...shot,
    image: resolveAsset(shot.image),
  })),
}))

export const getAndroidAppBySlug = (slug) =>
  androidApplications.find((app) => app.slug === slug) || null

export const getAdjacentAndroidApps = (slug) => {
  if (androidApplications.length <= 1) return { prev: null, next: null }
  const idx = androidApplications.findIndex((app) => app.slug === slug)
  if (idx === -1) return { prev: null, next: null }
  const prev =
    androidApplications[
      (idx - 1 + androidApplications.length) % androidApplications.length
    ]
  const next = androidApplications[(idx + 1) % androidApplications.length]
  return { prev, next }
}
