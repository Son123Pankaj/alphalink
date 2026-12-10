import cadLiveMap from '../assets/screenshots/cad-live-map.png'
import cadVoiceTicket from '../assets/screenshots/cad-voice-ticket.png'
import cadDisasterBroadcast from '../assets/screenshots/cad-disaster-broadcast.png'
import adminIncidentAudit from '../assets/screenshots/admin-incident-audit.png'
import adminReportAnalytics from '../assets/screenshots/admin-report-analytics.png'
import adminCategoryBreakdown from '../assets/screenshots/admin-category-breakdown.png'
import adminSecurityAudit from '../assets/screenshots/admin-security-audit.png'
import adminShiftRoster from '../assets/screenshots/admin-shift-roster.png'
import appSosHome from '../assets/screenshots/app-sos-home.jpeg'
import appEmergencyReport from '../assets/screenshots/app-emergency-report.jpeg'
import appIncomingCall from '../assets/screenshots/app-incoming-call.png'
import appRequestHistory from '../assets/screenshots/app-request-history.jpeg'
import appPartnerTerminal from '../assets/screenshots/app-partner-terminal.jpeg'
import appRoleSelect from '../assets/screenshots/app-role-select.jpg'
import appMobileVerify from '../assets/screenshots/app-mobile-verify.jpg'
import appDepartmentLogin from '../assets/screenshots/app-department-login.jpg'
import appBeforeStartPermissions from '../assets/screenshots/app-before-you-start-permissions.jpg'
import appBeforeStartConsent from '../assets/screenshots/app-before-you-start-consent.jpg'
import appOtpVerify from '../assets/screenshots/app-otp-verify.jpg'

export const NAV_LINKS = [
  { label: 'Overview', href: '#overview' },
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Showcase', href: '#showcase' },
  { label: 'Ecosystem', href: '#ecosystem' },
  { label: 'Use Cases', href: '#use-cases' },
  { label: 'Security', href: '#security' },
]

export const HERO_ASSETS = {
  cad: {
    src: cadLiveMap,
    alt: '911 Command Center live CAD dashboard with active incident counters and real-time GPS dispatch map',
    caption: 'Operator Live CAD & GPS Dispatch Map',
  },
  mobile: {
    src: appSosHome,
    alt: 'Citizen mobile app emergency screen showing one-tap 911 SOS call button and categorized incident reporting',
    caption: 'Citizen Emergency SOS Mobile App',
  },
}

export const OVERVIEW_ASSET = {
  src: adminIncidentAudit,
  alt: 'Incident lifecycle and resolution audit console showing ticket IDs, dispatched units, AI triage summaries, and status',
  caption: 'Unified Incident Lifecycle, AI Triage & Multi-Agency Resolution Tracking',
}

export const CORE_FEATURES = [
  {
    id: 'live-cad-map',
    icon: 'MapPin',
    title: 'Live CAD & GPS Dispatch Map',
    description:
      'Monitor active emergencies, response stations, and fleet units on a real-time Leaflet/OpenStreetMap dispatch map with auto-refresh and category filters.',
    image: cadLiveMap,
    imageAlt: 'Live incident and GPS dispatch map console',
    aspectType: 'landscape',
  },
  {
    id: 'ai-triage',
    icon: 'Sparkles',
    title: 'AI-Assisted Call Triage & Linking',
    description:
      'Review automated voice call summaries alongside incident transcripts, merge duplicate or follow-up tickets, and track status from intake to resolution.',
    image: adminIncidentAudit,
    imageAlt: 'Incident audit table showing AI triage summaries and dispatched units',
    aspectType: 'landscape',
  },
  {
    id: 'voice-ticketing',
    icon: 'PhoneIncoming',
    title: 'Offline Voice Call Ticketing',
    description:
      'Log manual 911 voice call tickets for citizens calling without internet access, using landmark search and a draggable map pin for exact coordinates.',
    image: cadVoiceTicket,
    imageAlt: 'Log 911 Voice Call Ticket modal with interactive map pin',
    aspectType: 'modal',
  },
  {
    id: 'disaster-broadcast',
    icon: 'Radio',
    title: 'Geo-Targeted Disaster Broadcast',
    description:
      'Send critical early warnings by hazard type, severity, and evacuation center to specific Barangays or nationwide via push notifications (FCM) and SMS.',
    image: cadDisasterBroadcast,
    imageAlt: 'Broadcast Disaster Warning modal with hazard severity and geo-targeting',
    aspectType: 'modal',
  },
  {
    id: 'webrtc-gsm',
    icon: 'PhoneCall',
    title: 'WebRTC VoIP & GSM Fallback',
    description:
      'Connect citizens to dispatchers over encrypted WebRTC audio, switch to cellular GSM on weak connections, and support direct dispatcher callbacks.',
    image: appIncomingCall,
    imageAlt: 'Incoming 911 dispatcher callback screen on citizen mobile app',
    aspectType: 'mobile',
  },
  {
    id: 'incident-reporting',
    icon: 'Camera',
    title: 'GPS & Media Incident Reporting',
    description:
      'Capture Fire, Accident, Flood, or urgent crisis alerts with automatic GPS coordinates, optional photo/video uploads, and caller situation notes.',
    image: appEmergencyReport,
    imageAlt: 'Emergency report sheet with GPS lock and photo or video attachment controls',
    aspectType: 'mobile',
  },
  {
    id: 'category-analytics',
    icon: 'PieChart',
    title: '18-Category Incident Analytics',
    description:
      'Break down emergency volume across Fire, Medical, Police, Rescue, Disaster, and Safety categories to understand demand and resource allocation.',
    image: adminCategoryBreakdown,
    imageAlt: 'Emergency category breakdown donut chart and incident volume table',
    aspectType: 'landscape',
  },
  {
    id: 'cad-exports',
    icon: 'FileSpreadsheet',
    title: 'Operational KPIs & Report Exports',
    description:
      'Filter operational performance by custom timeframes and export structured official CAD incident logs to CSV/Excel or print-ready PDF reports.',
    image: adminReportAnalytics,
    imageAlt: 'Operational performance KPI cards and CSV or PDF export controls',
    aspectType: 'landscape',
  },
]

export const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Emergency SOS or Report',
    summary:
      'A citizen taps the one-tap 911 call button or selects an incident category (Fire, Accident, Flood, or Other) in the mobile app.',
    image: appSosHome,
    imageAlt: 'Citizen app one-tap 911 SOS and category selection screen',
    frame: 'mobile',
  },
  {
    step: '02',
    title: 'GPS & Media Capture',
    summary:
      'Device GPS coordinates lock automatically alongside optional scene photos, video clips, and quick caller notes before dispatch.',
    image: appEmergencyReport,
    imageAlt: 'Emergency report form capturing GPS coordinates and optional media',
    frame: 'mobile',
  },
  {
    step: '03',
    title: 'Multi-Channel Call Intake',
    summary:
      'Voice connects via encrypted WebRTC VoIP with cellular GSM fallback—or operators log an offline voice call ticket with map pinpointing.',
    image: cadVoiceTicket,
    imageAlt: 'Operator manual voice call ticket creation with map coordinates',
    frame: 'modal',
  },
  {
    step: '04',
    title: 'Command Center Monitoring',
    summary:
      'Desk operators monitor the live GPS map, review AI call triage summaries, link duplicate reports, and verify incident severity.',
    image: cadLiveMap,
    imageAlt: 'Live CAD GPS map and active emergency counters',
    frame: 'landscape',
  },
  {
    step: '05',
    title: 'Partner Unit Dispatch',
    summary:
      'Verified Police, Fire, Hospital, Rescue, or Security terminals receive assigned emergencies and manage duty availability in real time.',
    image: appPartnerTerminal,
    imageAlt: 'Response partner mobile terminal showing verification and assigned emergencies',
    frame: 'mobile',
  },
  {
    step: '06',
    title: 'Tracking & Resolution Audit',
    summary:
      'Citizens view live progress and request history while Super Admins audit every dispatched unit, transcript, and resolution note.',
    image: adminIncidentAudit,
    imageAlt: 'Full incident lifecycle audit trail with AI summary and resolution timeline',
    frame: 'landscape',
  },
]

export const SHOWCASE_TABS = [
  {
    id: 'operator',
    label: 'Operator CAD',
    description: 'Real-time dispatch map, offline voice call ticketing, and geo-targeted disaster warnings.',
    items: [
      {
        title: 'Live Incident & GPS Dispatch Map',
        caption: 'Real-time active emergency counters, station overlays, and auto-refreshing GPS markers.',
        image: cadLiveMap,
        frame: 'landscape',
      },
      {
        title: 'Offline Voice Call Ticket Logger',
        caption: 'Manual CAD ticket creation with landmark lookup and draggable OpenStreetMap pin.',
        image: cadVoiceTicket,
        frame: 'modal',
      },
      {
        title: 'Geo-Targeted Disaster Broadcast',
        caption: 'Send hazard warnings, severity levels, and evacuation centers via FCM push + SMS.',
        image: cadDisasterBroadcast,
        frame: 'modal',
      },
    ],
  },
  {
    id: 'admin',
    label: 'Super Admin',
    description: 'Incident lifecycle audits, 18-category breakdowns, KPI filters, and CSV/PDF reporting.',
    items: [
      {
        title: 'Incident Lifecycle & AI Triage Audit',
        caption: 'Unified view of ticket IDs, dispatched response units, AI call summaries, and resolution timelines.',
        image: adminIncidentAudit,
        frame: 'landscape',
      },
      {
        title: 'Operational Performance & Exports',
        caption: 'Timeframe-filtered KPIs with one-click CSV and PDF report export.',
        image: adminReportAnalytics,
        frame: 'landscape',
      },
      {
        title: 'Emergency Category Breakdown',
        caption: 'Visual distribution and incident volume ranking across 18 emergency categories.',
        image: adminCategoryBreakdown,
        frame: 'landscape',
      },
    ],
  },
  {
    id: 'mobile',
    label: 'Citizen & Partner',
    description: 'Citizen SOS intake, dispatcher callbacks, request history, and agency response terminals.',
    items: [
      {
        title: 'Citizen 911 SOS & Category Intake',
        caption: 'One-tap emergency calling with dual Internet/GSM support and instant crisis categorization.',
        image: appSosHome,
        frame: 'mobile',
      },
      {
        title: 'Dispatcher Callback & History',
        caption: 'Incoming 911 operator callbacks and full ticket tracking across Active, Resolved, and Cancelled states.',
        image: appRequestHistory,
        frame: 'mobile',
      },
      {
        title: 'Response Partner Terminal',
        caption: 'Verified hospital, fire, police, and rescue terminal with live availability toggling and assigned queue.',
        image: appPartnerTerminal,
        frame: 'mobile',
      },
    ],
  },
  {
    id: 'onboarding',
    label: 'Before You Start',
    description: 'First-launch permission disclosure, dual-role entry, and partner authentication screens.',
    items: [
      {
        title: 'Role Selection (Citizen & Partner)',
        caption: 'First-screen choice between citizen emergency OTP access and approved department sign-in.',
        image: appRoleSelect,
        frame: 'mobile',
      },
      {
        title: 'Before You Start — App Permissions',
        caption: 'Clear first-download explanation of location, microphone, media, notification, and dialer usage.',
        image: appBeforeStartPermissions,
        frame: 'mobile',
      },
      {
        title: 'Department Partner Sign-In',
        caption: 'Dedicated credential login and onboarding portal for hospitals, police, fire, and rescue teams.',
        image: appDepartmentLogin,
        frame: 'mobile',
      },
    ],
  },
]

export const ECOSYSTEM_NODES = [
  {
    id: 'citizen-app',
    role: 'Citizen Mobile App (Android & iOS)',
    badge: 'Android & iOS · Intake',
    accent: 'red',
    description:
      'Built for Android and iOS so OTP-verified citizens can trigger 911 voice calls (WebRTC or GSM), share GPS coordinates and scene media, receive callbacks, and monitor response progress.',
    capabilities: ['One-tap 911 SOS', 'GPS + Photo/Video', 'History & live status'],
    image: appSosHome,
    imageAlt: 'Citizen mobile app emergency screen',
  },
  {
    id: 'operator-cad',
    role: 'Operator Live CAD',
    badge: 'Web Console · Triage',
    accent: 'blue',
    description:
      'Equips desk operators with a real-time GPS incident map, AI call triage summaries, offline voice ticket logging, unit dispatch controls, and disaster broadcasts.',
    capabilities: ['Live GPS map', 'AI triage & linking', 'FCM + SMS alerts'],
    image: cadLiveMap,
    imageAlt: 'Operator live CAD dispatch map interface',
  },
  {
    id: 'partner-terminal',
    role: 'Response Partner Terminal (Android & iOS)',
    badge: 'Android & iOS · Field',
    accent: 'emerald',
    description:
      'Mobile terminal for Android and iOS connecting verified hospitals, police stations, fire departments, rescue teams, and security units to receive dispatched emergencies.',
    capabilities: ['Available / Busy status', 'Assigned incident queue', 'Resolved case log'],
    image: appPartnerTerminal,
    imageAlt: 'Response partner mobile terminal screen',
  },
  {
    id: 'super-admin',
    role: 'Super Admin Operations',
    badge: 'Web Console · Audit',
    accent: 'slate',
    description:
      'Centralizes operator credentials and shift rosters, station verification approvals, category analytics, CSV/PDF exports, and immutable security audit logs.',
    capabilities: ['Station approvals', 'Shift & IP audit logs', 'KPI & CSV/PDF exports'],
    image: adminReportAnalytics,
    imageAlt: 'Super Admin operational analytics console',
  },
]

export const USE_CASES = [
  {
    icon: 'Building2',
    title: 'City & Municipal 911 Centers',
    description:
      'Consolidate voice calls, mobile SOS alerts, and live GPS unit tracking into a single dispatcher workflow instead of juggling disconnected tools.',
    benefit: 'Structured triage from intake to closure',
    image: cadLiveMap,
    imageAlt: 'Live municipal 911 CAD dispatch map and incident counters',
    frame: 'landscape',
  },
  {
    icon: 'CloudLightning',
    title: 'Disaster & Early Warning Operations',
    description:
      'Target severe weather, typhoon, or flood advisories to affected Barangays or entire regions with evacuation center details over FCM and SMS.',
    benefit: 'Geo-targeted public safety alerts',
    image: cadDisasterBroadcast,
    imageAlt: 'Disaster early warning broadcast configuration modal',
    frame: 'modal',
  },
  {
    icon: 'Siren',
    title: 'Multi-Agency Response Coordination',
    description:
      'Coordinate verified Police, Fire, Hospital/EMS, Rescue, and Security departments with live terminal availability and shared incident context.',
    benefit: 'Unified cross-department visibility',
    image: appPartnerTerminal,
    imageAlt: 'Verified hospital response terminal with live availability toggle',
    frame: 'mobile',
  },
  {
    icon: 'WifiOff',
    title: 'Low-Connectivity & Offline Intake',
    description:
      'Keep emergency intake working when mobile data fails using cellular GSM fallback links and operator-logged offline voice call tickets.',
    benefit: 'Reliable intake with or without data',
    image: cadVoiceTicket,
    imageAlt: 'Offline 911 voice call ticket logging modal with map pin',
    frame: 'modal',
  },
]

export const SECURITY_CONTROLS = [
  {
    icon: 'KeyRound',
    title: 'Role & Badge-Verified Access',
    description:
      'Separate portals for Super Admins, shift-assigned Desk Operators (Badge ID + passcode), OTP-verified citizens, and approved response departments.',
  },
  {
    icon: 'ShieldCheck',
    title: 'Immutable Security & IP Audit Trail',
    description:
      'Every critical action—verifications, status transitions, duplicate merges, and cancellations—is recorded with actor badge ID, timestamp, and client IP.',
  },
  {
    icon: 'Clock',
    title: 'Operator Duty Shift Accountability',
    description:
      'Track operator shift sign-ins (Morning, Evening, Night rosters) and manage active desk credentials from the Super Admin Operations console.',
  },
  {
    icon: 'Lock',
    title: 'Encrypted VoIP & Consent-Based Privacy',
    description:
      'Live WebRTC audio streams are encrypted in transit, and citizen safety profiles share personal details and GPS location only upon confirmed emergencies.',
  },
]

export const SECURITY_ASSETS = [
  {
    title: 'Security & Operational Audit Trail Logs',
    caption: 'Timestamped record of actor badge IDs, incident state transitions, merge actions, and client IPs.',
    image: adminSecurityAudit,
  },
  {
    title: 'Operator Duty Shift Roster',
    caption: 'Real-time audit log tracking verified operator logins by badge ID and assigned duty shift.',
    image: adminShiftRoster,
  },
]

export const FIRST_LAUNCH_PERMISSIONS = [
  {
    icon: 'MapPin',
    title: 'Your Location',
    description:
      'Sent with your emergency so help can find you—only when you report or call, never tracked in the background for citizens.',
  },
  {
    icon: 'Mic',
    title: 'Microphone',
    description:
      'Used for recorded in-app voice calls between you, the 911 dispatch desk, and the assigned response team.',
  },
  {
    icon: 'Camera',
    title: 'Camera, Photos & Videos',
    description:
      'Accessed only when you choose to attach scene photos or video evidence to an emergency report.',
  },
  {
    icon: 'Bell',
    title: 'Notifications',
    description:
      'Delivers incoming 911 lock-screen calls, dispatch & arrival status updates, and public safety alerts.',
  },
  {
    icon: 'Phone',
    title: 'Phone Dialer',
    description:
      'Opens your phone dialer only when you opt to place a cellular call—such as when internet connectivity is unavailable.',
  },
  {
    icon: 'Eye',
    title: 'Who Sees Your Information',
    description:
      'Details are transmitted encrypted to the 911 desk and dispatched responders; every viewing of attached media is audit-logged.',
  },
]

export const ONBOARDING_SCREENS = [
  {
    title: 'Before You Start — Permissions',
    caption: 'Transparent first-launch disclosure explaining each permission before system prompts appear.',
    image: appBeforeStartPermissions,
  },
  {
    title: 'Privacy & Explicit Consent',
    caption: 'Shows who sees emergency data, responder route rules, and requires Terms & Privacy agreement.',
    image: appBeforeStartConsent,
  },
  {
    title: 'Verify Your Mobile',
    caption: 'Mobile number entry (+63) used strictly for identity verification and emergency callbacks.',
    image: appMobileVerify,
  },
  {
    title: '6-Digit OTP Verification',
    caption: 'Confirms a verified phone number before an emergency request can be submitted.',
    image: appOtpVerify,
  },
]
