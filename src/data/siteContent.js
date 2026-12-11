import cadLiveMap from '../assets/screenshots/cad-live-map.png'
import realSeatbeltMobile from '../assets/generated/real-seatbelt-mobile.jpg'
import realWatchlistToll from '../assets/generated/real-watchlist-toll.jpg'
import realRedLightIntersection from '../assets/generated/real-red-light-intersection.jpg'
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
  { label: 'AI Vision', href: '#ai-vision' },
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Showcase', href: '#showcase' },
  { label: 'Demos', href: '#demos' },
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
    id: 'onboarding',
    label: 'Before You Start',
    description: 'First-launch permission disclosure, dual-role entry, and partner authentication screens.',
    items: [
      {
        title: 'Before You Start — App Permissions',
        caption: 'Clear first-download explanation of location, microphone, media, notification, and dialer usage.',
        image: appBeforeStartPermissions,
        frame: 'mobile',
      },
      {
        title: 'Role Selection (Citizen & Partner)',
        caption: 'First-screen choice between citizen emergency OTP access and approved department sign-in.',
        image: appRoleSelect,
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

export const HERO_KPI_BADGES = [
  { value: '<150ms', label: 'Edge AI Inference' },
  { value: '99.5%', label: 'Camera SLA Uptime' },
  { value: '<30 Sec', label: '911 CAD Dispatch' },
  { value: '4-Stage', label: 'Factory Device Audit' },
]

export const LIVEFEED_MODES = [
  {
    id: 'outdoor-anpr',
    label: '1. Outdoor Traffic & ANPR',
    pipeline: 'RTSP → FFmpeg → MediaMTX → NVIDIA Edge → Command Wall',
    status: 'Advisory AI + Human Verification Enabled',
    detections: [
      { tag: 'CAM_01 · CABIN OCR', label: 'ANPR: RJ14 CO 9876 · No Seatbelt', severity: 'alert' },
      { tag: 'SIGNAL_JN_04 · RADAR', label: 'Speed: 44 KM/H · Signal OK', severity: 'ok' },
    ],
  },
  {
    id: 'sos-radar',
    label: '2. 911 SOS & Crowd Radar',
    pipeline: 'Android/iOS SOS → Auto-GPS + Media → Avyukta Dialer → CAD Map',
    status: 'WebRTC VoIP + GSM Fallback Active',
    detections: [
      { tag: '911 SOS · #INC-2026-084', label: 'GPS Locked · Nearest Unit 1.4 km (2m)', severity: 'alert' },
      { tag: 'CROWD RADAR · ZONE B', label: 'Headcount: 1,428 · 3.8/m² Diversion Ready', severity: 'ok' },
    ],
  },
  {
    id: 'indoor-hrms',
    label: '3. Indoor HRMS & Factory',
    pipeline: 'Indoor IP CCTV → Face & Dwell AI → Payroll / 4-Stage QC Vault',
    status: 'Floor Occupancy: 88% Live (44 / 50 Present)',
    detections: [
      { tag: 'DESK #101 · ACTIVE', label: 'Task: 4h 30m · Phone Distraction: 0m', severity: 'ok' },
      { tag: 'LINE B · STAGE 4 QC', label: 'Device Audit: PCB → Sub-Assembly → Burn-In → 100% QC', severity: 'ok' },
    ],
  },
]

export const OUTDOOR_VISION_SCENARIOS = [
  {
    id: 'seatbelt-mobile',
    badge: 'CABIN VISION + ANPR',
    alertTag: 'NO SEATBELT + MOBILE [98.4%]',
    cameraId: 'CAM_01 · CABIN OCR LIVE',
    title: 'Seat Belt & Mobile Usage While Driving',
    description:
      'Through-windshield AI flags unfastened seatbelts and handheld phone use with instant license plate binding.',
  },
  {
    id: 'red-light-speed',
    badge: 'SIGNAL SYNC + RADAR',
    alertTag: 'RED LIGHT + 86 KM/H [LIMIT 50]',
    cameraId: 'SIGNAL_JN_04 · RLVD + RADAR',
    title: 'Red Light Crossing & Speed Detection',
    description:
      'Synchronizes with red signal phases and virtual speed traps to capture stop-line jumps and overspeeding.',
  },
  {
    id: 'fire-smoke',
    badge: 'HAZARD & DISASTER AI',
    alertTag: 'FIRE & SMOKE DETECTED [98.4%]',
    cameraId: 'CAM_07 · EARLY FIRE VISION',
    title: 'Early Fire & Smoke Plume Detection',
    description:
      'Detects nascent flame signatures and rising smoke plumes within seconds to alert Fire Brigade & 911 CAD.',
  },
  {
    id: 'weapon-intrusion',
    badge: 'CRITICAL THREAT AI',
    alertTag: 'WEAPON DETECTED · P1 ESCALATE',
    cameraId: 'TRANSIT_GATE_02 · ARMED ALERT',
    title: 'Weapon Detection & Intrusion',
    description:
      'Identifies brandished firearms or bladed weapons at stations, campuses, and restricted perimeters for instant dispatch.',
  },
  {
    id: 'crowd-headcount',
    badge: 'CROWD & MOBILITY AI',
    alertTag: 'HEADCOUNT: 1,428 · 3.8/m²',
    cameraId: 'DIVERSION ROUTE B ACTIVE',
    title: 'Crowd Head Count & Diversion Predictions',
    description:
      'Real-time head counting and density heatmaps for rallies, festivals, and predictive traffic diversion routing.',
  },
  {
    id: 'littering-dumping',
    badge: 'SMART MUNICIPAL AI',
    alertTag: 'LITTERING DETECTED · SWACHH AI',
    cameraId: 'WARD_ZONE_09 · CIVIC',
    title: 'Public Littering & Illegal Dumping',
    description:
      'Tracks object-throw trajectories from pedestrians or vehicles and links vehicle plates to municipal penalty notices.',
  },
  {
    id: 'dui-behavioral',
    badge: 'BEHAVIORAL TRAFFIC AI',
    alertTag: 'ERRATIC / DUI PATTERN · NAKABANDI',
    cameraId: 'CORRIDOR_03 · CHECKPOINT',
    title: 'Drink & Drive Behavioral Flagging',
    description:
      'Flags erratic lane weaving, wrong-way driving, and sudden speed drops to alert downstream breathalyzer checkpoints.',
  },
  {
    id: 'watchlist-reid',
    badge: 'WATCHLIST & RE-ID ENGINE',
    alertTag: 'SUSPECT RE-ID [94.2%] + STOLEN PLATE',
    cameraId: 'ANPR_GATE_12 · INTERCEPT',
    title: 'Criminal Tracking & Stolen Vehicle ANPR',
    description:
      'Cross-camera person Re-ID and fuzzy-match ANPR blacklist alerts trace stolen vehicles and wanted suspects across zones.',
  },
]

export const ECHALLAN_STAGES = [
  {
    step: '01',
    title: 'AI Vision & ANPR',
    points: ['Seatbelt / Phone / RLVD', 'Speed Radar & Helmet', 'OCR Plate Extraction', 'SHA-256 Evidence Clip'],
    badge: 'Edge Latency <150ms',
  },
  {
    step: '02',
    title: 'Vahan & Sarathi API',
    points: ['NIC Central RTO Lookup', 'Vehicle Class & Owner', 'Registered Mobile No.', 'Driving Licence Binding'],
    badge: 'TLS 1.3 Encrypted API',
  },
  {
    step: '03',
    title: 'Human Review & Fine',
    points: ['Operator Snapshot Audit', 'MV Act Section Rule Map', 'Official E-Challan PDF', 'Unique Challan ID Gen'],
    badge: 'Zero False-Positive Gate',
  },
  {
    step: '04',
    title: 'Omnichannel Notice',
    points: ['Instant SMS Payment Link', 'WhatsApp Proof + PDF', 'mParivahan & DigiLocker', 'AI Voice Call Reminder'],
    badge: 'Avyukta WhatsApp + IVR',
  },
  {
    step: '05',
    title: 'UPI / Portal Settlement',
    points: ['1-Click UPI / NetBanking', 'eChallan.parivahan.nic.in', 'Instant Digital Receipt', 'Auto-Clear RTO Hold'],
    badge: '60-Day Standard Window',
  },
  {
    step: '06',
    title: 'RC Lock & Virtual Court',
    points: ['Auto-Transfer at 60 Days', 'Virtual Court Summons', '120-Day RC/NOC Freeze', 'Fitness/Permit Block'],
    badge: 'Automated Legal Escalation',
  },
]

export const RAJASTHAN_BENCHMARKS = [
  {
    label: 'MoRTH / PIB 5-Yr Total',
    value: '58.56 Lakh',
    detail: '58,55,678 E-Challans Issued',
    source: 'pib.gov.in (Rajya Sabha Data)',
    href: 'https://pib.gov.in',
  },
  {
    label: '5-Yr Realized Revenue',
    value: '₹1,393.48 Cr',
    detail: '~₹278.7 Cr / Year Avg. Collected',
    source: 'echallan.parivahan.nic.in',
    href: 'https://echallan.parivahan.nic.in',
  },
  {
    label: '2025 Annual Challans',
    value: '34.56 Lakh',
    detail: '27.61L Police + 6.95L Transport Dept',
    source: 'Rajasthan Assembly / gomechanic.in',
    href: 'https://gomechanic.in',
  },
  {
    label: '2026 E-Detection Gap',
    value: '91.4% Pending',
    detail: '1.79L Paid (₹77 Cr) of 20.83L Issued',
    source: 'bhaskar.com (Transport HQ)',
    href: 'https://www.bhaskar.com',
  },
]

export const RAJASTHAN_VIOLATION_BREAKDOWN = [
  { rank: '1', label: 'Overspeeding', volume: '12.06 Lakh', share: 43.7 },
  { rank: '2', label: 'Red Light, Mobile & Lane', volume: '7.67 Lakh', share: 27.8 },
  { rank: '3', label: 'Riding Without Helmet', volume: '5.23 Lakh', share: 18.9 },
  { rank: '4', label: 'No Seat-Belt', volume: '1.96 Lakh', share: 7.1 },
  { rank: '5', label: 'Drunk Driving', volume: '0.69 Lakh', share: 2.5 },
]

export const RAJASTHAN_BENCHMARK_PROMPT =
  '[INDICATOR PROMPT — RAJASTHAN E-CHALLAN BENCHMARK]: Per MoRTH Rajya Sabha data (pib.gov.in / echallan.parivahan.nic.in), Rajasthan recorded 58,55,678 e-challans and ₹1,393.48 Cr revenue over 5 years (~₹278.7 Cr/yr). Per Rajasthan Assembly 2025 data (gomechanic.in), 34.56 lakh challans were issued (27.61L Police + 6.95L Transport: 12.06L overspeeding, 5.23L helmet, 1.96L seatbelt, 0.69L drunk driving). Per Rajasthan Transport HQ E-Detection figures (bhaskar.com), out of 20.83 lakh e-detection challans generated, only 1.79 lakh (8.6%, ₹77 Cr) were paid while 19.04+ lakh (91.4%) remain pending (3.73+ lakh in Jaipur RTO-I & II). Deploying Avyukta 24x7 AI CCTV/ANPR + Automated WhatsApp/IVR Recovery & 120-Day RC Lock workflows targets an indicative 45%–65% disposal rate (~₹380 Cr–₹620+ Cr/yr indicative recovery).'

export const FACTORY_AUDIT_STAGES = [
  { stage: 'Stage 1: 25%', label: 'PCB & Chassis Scan', tone: 'sky' },
  { stage: 'Stage 2: 50%', label: 'Sub-Assembly Dwell', tone: 'indigo' },
  { stage: 'Stage 3: 75%', label: 'Burn-In & PPE Check', tone: 'amber' },
  { stage: 'Stage 4: 100%', label: 'Final QC & Dispatch', tone: 'emerald' },
]

export const SIMULATOR_REGIONS = [
  {
    id: 'rajasthan',
    label: 'Full Rajasthan',
    baselineVolume: '20.83 Lakh / yr',
    baselineNote: 'E-Detection Challans Generated · Disposal: 8.6% · Realized: ₹77 Cr',
    proposedVolume: '52.0+ Lakh / yr',
    proposedNote: '24×7 AI CCTV + ANPR + Signal AI · Disposal: 55% (Indicative) · Projected: ₹540+ Cr / yr',
    currentRevenue: '₹77 Cr',
    projectedRevenue: '₹540+ Cr (Indicative)',
  },
  {
    id: 'jaipur',
    label: 'Jaipur RTO (I & II)',
    baselineVolume: '4.10+ Lakh / yr',
    baselineNote: '3.73+ Lakh E-Detection Challans Pending Recovery in Jaipur RTO-I & II',
    proposedVolume: '12.5+ Lakh / yr',
    proposedNote: 'Junction RLVD + Cabin OCR + Automated WhatsApp/IVR 120-Day RC Lock Recovery',
    currentRevenue: '₹18 Cr',
    projectedRevenue: '₹135+ Cr (Indicative)',
  },
  {
    id: 'jodhpur-udaipur',
    label: 'Jodhpur / Udaipur',
    baselineVolume: '3.40+ Lakh / yr',
    baselineNote: 'Highway Speed Radar & City Corridor E-Detection Backlog',
    proposedVolume: '9.8+ Lakh / yr',
    proposedNote: 'Corridor ANPR + Helmet/Seatbelt AI + Instant UPI Notice Settlement',
    currentRevenue: '₹14 Cr',
    projectedRevenue: '₹105+ Cr (Indicative)',
  },
]

export const INDOOR_HRMS_ITEMS = [
  {
    step: '01',
    title: 'Contactless Face Attendance',
    description:
      'Auto-logs check-in/out at entry gates & bays with zero buddy-punching and direct sync to Avyukta Payroll.',
  },
  {
    step: '02',
    title: 'Seat Dwell & Task Time',
    description:
      'Polygon geofencing over desks & workstations tracks exact active task time vs. idle/break time against 6.5-hr daily targets.',
  },
  {
    step: '03',
    title: 'Phone Distraction & Occupancy',
    description:
      'Detects unauthorized smartphone usage on production lines and monitors live floor occupancy heatmaps.',
  },
  {
    step: '04',
    title: '4-Stage Factory Device Audit',
    description:
      'Tracks physical assets & assemblies across Stage 1 (25% PCB Scan) → Stage 2 (50% Sub-Assembly) → Stage 3 (75% Burn-In & PPE) → Stage 4 (100% Final QC).',
  },
]

export const HARDWARE_PIPELINE = [
  { stage: '01', title: 'ANPR & IP CCTV', spec: 'RTSP / ONVIF Streams' },
  { stage: '02', title: 'NVIDIA Edge AI', spec: 'Jetson Orin / Xavier' },
  { stage: '03', title: 'GPU Central Server', spec: '24-Core DC / RTX 4090' },
  { stage: '04', title: 'Avyukta SSO', spec: 'Web + Android & iOS' },
]

export const GIS_SCENARIOS = [
  {
    id: 'citizen-sos',
    label: '911 Citizen SOS',
    incidentId: '#INC-2026-084',
    summary: 'GPS Locked · Nearest Unit: 1.4 km (2m)',
    activeFlow: 'Citizen Mobile App 1-Tap SOS → Auto-GPS + Photo/Audio → 911 Dialer Screen-Pop',
    unit: 'PATROL / EMS UNIT #04',
    camera: 'ANPR CAM #12',
    sla: 'Dispatch SLA: <30 Seconds',
  },
  {
    id: 'stolen-vehicle',
    label: 'Stolen Vehicle Intercept',
    incidentId: '#ANPR-2026-119',
    summary: 'Watchlist Match [94.2%] · Corridor Intercept Armed',
    activeFlow: 'ANPR Gate Blacklist Hit → Live CAD Map Pin → Nearest PCR Van 3-Way Dispatch',
    unit: 'PCR INTERCEPTOR #09',
    camera: 'HIGHWAY ANPR #07',
    sla: 'Edge Alert: <150ms',
  },
  {
    id: 'traffic-diversion',
    label: 'Traffic Diversion',
    incidentId: '#CROWD-2026-031',
    summary: 'Density 3.8/m² · Diversion Route B Recommended',
    activeFlow: 'Crowd Headcount Heatmap → Signal Sync & Barangay FCM+SMS Public Safety Advisory',
    unit: 'TRAFFIC CONTROL #02',
    camera: 'JUNCTION CAM #04',
    sla: 'Live Telemetry Sync',
  },
]

export const DIALER_CAPABILITIES = [
  {
    title: 'Avyukta Predictive & Inbound Dialer',
    detail: 'Instant caller screen-pop showing verified mobile number, GPS coordinates, and prior incident history.',
  },
  {
    title: '1-Click Warm Transfer & 3-Way Conference',
    detail: 'Bridge citizens directly with Police, Fire Brigade, Hospital/EMS, or Rescue units in one click.',
  },
  {
    title: 'Extended Medical Profile & Allergies',
    detail: 'Shares citizen blood group, allergies, medical notes, and emergency contacts upon SOS confirmation.',
  },
  {
    title: 'SHA-256 Evidence Vault',
    detail: 'Cryptographically hashes recorded voice calls, CCTV clips, and uploaded media for immutable audit trails.',
  },
]

export const DRIVE_VIDEO_DEMOS = [
  {
    id: '911-sos-video',
    badge: '911 MOBILE SOS WALKTHROUGH',
    title: '911 Citizen SOS App & GPS Alert Flow',
    description:
      'See one-tap SOS raising on Android & iOS, live GPS capture, and instant Command Center agent screen-pop.',
    fileName: '911_SOS.mp4',
    platformTag: 'iOS + Android + CAD',
    duration: '01:42',
    posterImage: cadLiveMap,
    secondaryImage: appSosHome,
    previewKind: 'mobile-cad',
    driveId: '1PyEvaSZx4V_gvWdJqFRobo1SlLoB8EK1',
    driveUrl: 'https://drive.google.com/file/d/1PyEvaSZx4V_gvWdJqFRobo1SlLoB8EK1/view',
    previewUrl: 'https://drive.google.com/file/d/1PyEvaSZx4V_gvWdJqFRobo1SlLoB8EK1/preview',
  },
  {
    id: 'avy-command-video',
    badge: 'AI COMMAND CENTER DEMO',
    title: 'Avyukta AI CCTV Video Wall & Dispatch Console',
    description:
      'Live multi-camera RTSP streaming, ANPR plate deconvolution, alert verification, and department dispatch.',
    fileName: 'avy command center.mp4',
    platformTag: 'LiveFeed™ Video Wall',
    duration: '02:18',
    posterImage: realWatchlistToll,
    camFrames: [
      { label: 'CAM_01 • CABIN OCR', img: realSeatbeltMobile },
      { label: 'CAM_02 • TOLL ANPR', img: realWatchlistToll },
      { label: 'CAM_03 • RLVD RADAR', img: realRedLightIntersection },
      { label: 'CAD • LIVE DISPATCH', img: cadLiveMap },
    ],
    previewKind: 'cctv-wall',
    driveId: '11PI081yH_42nwkDgHQx0y5Vt5FPpiuob',
    driveUrl: 'https://drive.google.com/file/d/11PI081yH_42nwkDgHQx0y5Vt5FPpiuob/view?usp=drivesdk',
    previewUrl: 'https://drive.google.com/file/d/11PI081yH_42nwkDgHQx0y5Vt5FPpiuob/preview',
  },
]
