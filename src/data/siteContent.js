import cadLiveMap from '../assets/screenshots/cad-live-map.webp'
import cadLiveMapSmall from '../assets/screenshots/cad-live-map-960.webp'
import cadVoiceTicket from '../assets/screenshots/cad-voice-ticket.webp'
import cadDisasterBroadcast from '../assets/screenshots/cad-disaster-broadcast.png'
import adminIncidentAudit from '../assets/screenshots/admin-incident-audit.png'
import adminReportAnalytics from '../assets/screenshots/admin-report-analytics.png'
import adminCategoryBreakdown from '../assets/screenshots/admin-category-breakdown.png'
import adminSecurityAudit from '../assets/screenshots/admin-security-audit.png'
import adminShiftRoster from '../assets/screenshots/admin-shift-roster.png'
import appSosHome from '../assets/screenshots/app-sos-home.jpeg'
import appEmergencyReport from '../assets/screenshots/app-emergency-report.jpeg'
import appIncomingCall from '../assets/screenshots/app-incoming-call.webp'
import appRequestHistory from '../assets/screenshots/app-request-history.jpeg'
import appPartnerTerminal from '../assets/screenshots/app-partner-terminal.jpeg'
import appRoleSelect from '../assets/screenshots/app-role-select.jpg'
import appMobileVerify from '../assets/screenshots/app-mobile-verify.jpg'
import appDepartmentLogin from '../assets/screenshots/app-department-login.jpg'
import appBeforeStartPermissions from '../assets/screenshots/app-before-you-start-permissions.jpg'
import appBeforeStartConsent from '../assets/screenshots/app-before-you-start-consent.jpg'
import appOtpVerify from '../assets/screenshots/app-otp-verify.jpg'
import realSeatbeltMobile from '../assets/generated/real-seatbelt-mobile.jpg'
import realWatchlistToll from '../assets/generated/real-watchlist-toll.jpg'
import realRedLightIntersection from '../assets/generated/real-red-light-intersection.jpg'
import realFireWarehouse from '../assets/generated/real-fire-warehouse.jpg'
import realFactoryStageAudit from '../assets/generated/real-factory-stage-audit.jpg'
import citizenSosVideo from '../assets/videos/citizen-sos-app.mp4'
import cameraWallVideo from '../assets/videos/command-center-camera-wall.mp4'
import indoorHrmsMonitoring from '../assets/indoor-hrms-monitoring.jpg'

export const NAV_LINKS = [
  { label: 'Overview', href: '#overview' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Features', href: '#features' },
  { label: 'Product Tour', href: '#showcase' },
  { label: 'Security', href: '#security' },
  { label: 'More Solutions', href: '#ai-vision' },
]

export const HERO_ASSETS = {
  cad: {
    src: cadLiveMap,
    srcSet: `${cadLiveMapSmall} 960w, ${cadLiveMap} 1917w`,
    alt: 'Command center screen showing active emergency counts and a live map of incidents and response stations',
    title: 'Command Center Live Map',
    caption: 'Operators see active emergencies, response stations and units on one live map.',
  },
  mobile: {
    src: appSosHome,
    alt: 'Citizen mobile app with a 911 emergency call button and options to report fire, accident, flood or other emergencies',
    title: 'Citizen Emergency App',
    caption: 'Citizens call 911 or report an emergency from their phone.',
  },
}

export const OVERVIEW_POINTS = [
  {
    icon: 'HelpCircle',
    title: 'The problem',
    text: 'Callers cannot always explain where they are, each department works with its own tools, and phone calls can go unrecorded. Valuable time is lost.',
  },
  {
    icon: 'Monitor',
    title: 'What the platform does',
    text: 'It brings emergency calls, app reports, locations and response teams into one system, so operators can review an incident and coordinate help from one place.',
  },
  {
    icon: 'Users',
    title: 'Who uses it',
    text: 'City and municipal 911 centers, police, fire, hospital, rescue and security teams, and the managers who supervise them.',
  },
]

export const OVERVIEW_ASSET = {
  src: adminIncidentAudit,
  alt: 'Incident list showing each emergency with its time, category, assigned teams, status and resolution notes',
  title: 'Incident Records',
  caption: 'Every emergency has one record: when it was reported, who responded and how it was resolved.',
}

export const WORKFLOW_STEPS = [
  {
    step: '01',
    icon: 'Smartphone',
    title: 'Emergency Report / SOS',
    summary: 'A citizen calls 911 or reports an emergency in the mobile app.',
    detail:
      'The citizen taps the 911 button or chooses a category such as fire, accident or flood. The app shares their location, and they can add a photo, video or short note.',
    image: appSosHome,
    imageAlt: 'Citizen app with the 911 call button and emergency categories',
    frame: 'mobile',
  },
  {
    step: '02',
    icon: 'BellRing',
    title: 'Command Center Receives Alert',
    summary: 'The report reaches the command center with its location.',
    detail:
      'App calls and reports reach the operator desk. If someone calls without internet, the operator records the phone call as a ticket and marks the location on the map.',
    image: cadVoiceTicket,
    imageAlt: 'Form used by operators to record a 911 phone call and mark its location on a map',
    frame: 'modal',
  },
  {
    step: '03',
    icon: 'ClipboardCheck',
    title: 'Operator Reviews Incident',
    summary: 'An operator checks the details and confirms what is needed.',
    detail:
      'The operator reviews the location, category, media and an AI-written call summary. Repeat reports about the same emergency can be linked into one incident.',
    image: cadLiveMap,
    imageAlt: 'Live map of incidents and response stations with counts of active emergencies',
    frame: 'landscape',
    // Skips the empty page margins inside the screenshot (image pixels)
    crop: { width: 1917, height: 790, left: 132, right: 1776, top: 72, bottom: 744 },
  },
  {
    step: '04',
    icon: 'Siren',
    title: 'Response Team Is Notified',
    summary: 'The operator assigns the appropriate police, fire, medical or rescue team.',
    detail:
      'The operator chooses the team. The assigned emergency then appears in that team’s mobile app, where the team also shows whether it is available or busy.',
    image: appPartnerTerminal,
    imageAlt: 'Response team app showing a verified hospital, its availability and its assigned emergencies',
    frame: 'mobile',
  },
  {
    step: '05',
    icon: 'Activity',
    title: 'Response Progress Is Monitored',
    summary: 'Operators and the citizen can follow the status of the request.',
    detail:
      'Status updates are visible at the command center. The citizen can see active, resolved and cancelled requests in the app, and operators can call them back.',
    image: appRequestHistory,
    imageAlt: 'Citizen app showing a list of emergency requests and the status of each one',
    frame: 'mobile',
  },
  {
    step: '06',
    icon: 'CheckCircle2',
    title: 'Incident Is Resolved and Recorded',
    summary: 'The incident is closed and its full history is saved for review.',
    detail:
      'The record keeps the teams involved, status changes and resolution notes. Managers can review it later and export reports.',
    image: adminIncidentAudit,
    imageAlt: 'Incident history with assigned teams, status and resolution notes',
    frame: 'landscape',
    crop: { width: 1906, height: 852, left: 38, right: 1870, top: 78, bottom: 852 },
  },
]

export const FEATURE_GROUPS = [
  {
    icon: 'PhoneCall',
    id: 'feature-emergency',
    title: 'Emergency Management',
    description: 'Receive emergencies from the mobile app or by phone and keep all the details together.',
    points: [
      'One-tap 911 calling and category-based reporting',
      'Location, photos and videos attached to the report',
      'Phone-call tickets for callers without internet',
      'Medical details and emergency contacts shared in an SOS',
    ],
    benefit: 'Operators start with clearer information about who needs help and where.',
    image: appEmergencyReport,
    imageAlt: 'Emergency report screen with location and photo or video options',
    frame: 'mobile',
  },
  {
    icon: 'Siren',
    id: 'feature-dispatch',
    title: 'Dispatch and Response',
    description: 'Operators assign the right team and stay in contact with the caller and responders.',
    points: [
      'Assign police, fire, hospital, rescue or security teams',
      'Teams receive assignments in their own mobile app',
      'See which teams are available or busy',
      'Call transfer, three-way calls and caller callbacks',
    ],
    benefit: 'Everyone involved works from the same information, with fewer repeated calls.',
    image: appIncomingCall,
    imageAlt: 'Citizen phone showing an incoming call from the 911 operator',
    frame: 'mobile',
  },
  {
    icon: 'ClipboardList',
    id: 'feature-incidents',
    title: 'Incident Monitoring',
    description: 'Follow each incident from the first report until it is closed.',
    points: [
      'Clear status for every incident',
      'AI-written call summaries for operators to review',
      'Duplicate reports linked to the main incident',
      'Full history of actions and resolution notes',
    ],
    benefit: 'Supervisors can see what is open, what is resolved and who handled it.',
    image: adminIncidentAudit,
    imageAlt: 'Incident list with assigned teams, status and resolution notes',
    frame: 'landscape',
  },
  {
    icon: 'LayoutDashboard',
    id: 'feature-dashboard',
    title: 'Command Center Dashboard',
    description: 'One view of current emergencies, teams and performance reports.',
    points: [
      'Live map of incidents, stations and response units',
      'Incident reports across 18 emergency categories',
      'Disaster warnings sent to selected areas by app and SMS',
      'Reports exported to Excel (CSV) or PDF',
    ],
    benefit: 'Managers understand demand and plan resources without collecting data by hand.',
    image: adminCategoryBreakdown,
    imageAlt: 'Chart and table showing the number of incidents in each emergency category',
    frame: 'landscape',
  },
  {
    icon: 'Cctv',
    id: 'feature-cameras',
    title: 'AI Camera Monitoring',
    description: 'Connected CCTV cameras can flag possible hazards for an operator to check.',
    points: [
      'Fire and smoke alerts',
      'Possible weapon and intrusion alerts',
      'Crowd counting and density view',
      'Works with compatible existing IP cameras',
    ],
    benefit: 'Operators do not need to watch every camera all the time to notice a problem.',
    image: realFireWarehouse,
    imageAlt: 'Sample camera view of a fire at a warehouse loading bay',
    frame: 'photo',
    link: { label: 'See camera monitoring', href: '#solution-cameras' },
  },
  {
    icon: 'TrafficCone',
    id: 'feature-traffic',
    title: 'Smart Traffic Monitoring',
    description: 'Road cameras identify possible traffic violations and read number plates.',
    points: [
      'Speeding and red-light violations',
      'Seat belt, helmet and phone-use checks',
      'Stolen vehicle alerts',
      'Operator review before any e-challan is issued',
    ],
    benefit: 'Traffic teams get organized evidence, and a person makes the final decision.',
    image: realRedLightIntersection,
    imageAlt: 'Sample camera view of a city intersection with a red signal',
    frame: 'photo',
    link: { label: 'See traffic and e-challan', href: '#solution-traffic' },
  },
]

export const BENEFITS = [
  {
    icon: 'Handshake',
    title: 'Better emergency coordination',
    text: 'Police, fire, medical and rescue teams work from the same incident details.',
  },
  {
    icon: 'Eye',
    title: 'Improved incident visibility',
    text: 'Operators and supervisors can see every open incident and its current status.',
  },
  {
    icon: 'Monitor',
    title: 'Centralized monitoring',
    text: 'Calls, app reports, maps and camera alerts come together in one command center.',
  },
  {
    icon: 'Share2',
    title: 'Faster information sharing',
    text: 'Location, photos and notes are shared with the assigned team from one record.',
  },
  {
    icon: 'ListChecks',
    title: 'Reduced manual coordination',
    text: 'One incident record replaces scattered calls, paper notes and spreadsheets.',
  },
  {
    icon: 'History',
    title: 'Improved response tracking',
    text: 'Each action is recorded with a time, so responses can be reviewed and improved.',
  },
]

export const USE_CASES = [
  {
    icon: 'Building2',
    title: 'City 911 centers',
    description: 'Manage phone calls, app alerts and response teams in one place.',
  },
  {
    icon: 'CloudLightning',
    title: 'Disaster management',
    description: 'Send flood, cyclone or heavy-rain warnings and evacuation details to affected areas.',
  },
  {
    icon: 'Siren',
    title: 'Multi-department response',
    description: 'Bring police, fire, hospital, rescue and security teams into one shared process.',
  },
  {
    icon: 'WifiOff',
    title: 'Areas with weak internet',
    description: 'Continue taking emergencies through normal mobile calls and operator-recorded tickets.',
  },
]

export const SHOWCASE_TABS = [
  {
    id: 'operator',
    label: 'Command Center',
    description: 'The screens operators use to view incidents, record calls and send public warnings.',
    items: [
      {
        title: 'Live Incident Map',
        caption: 'See active emergencies, response stations and units on one map.',
        image: cadLiveMap,
        frame: 'landscape',
      },
      {
        title: 'Phone Call Ticket',
        caption: 'Record an emergency phone call and mark the location on a map.',
        image: cadVoiceTicket,
        frame: 'modal',
      },
      {
        title: 'Disaster Warning',
        caption: 'Send a warning with its severity and evacuation center to selected areas.',
        image: cadDisasterBroadcast,
        frame: 'modal',
      },
    ],
  },
  {
    id: 'mobile',
    label: 'Mobile Apps',
    description: 'What citizens and response teams see on their phones.',
    items: [
      {
        title: 'Citizen: 911 and Reporting',
        caption: 'Call 911 or choose the type of emergency to report.',
        image: appSosHome,
        frame: 'mobile',
      },
      {
        title: 'Citizen: Request History',
        caption: 'Follow active, resolved and cancelled requests.',
        image: appRequestHistory,
        frame: 'mobile',
      },
      {
        title: 'Response Team App',
        caption: 'Set availability and view assigned emergencies.',
        image: appPartnerTerminal,
        frame: 'mobile',
      },
    ],
  },
  {
    id: 'admin',
    label: 'Management',
    description: 'The screens managers use to review incidents and prepare reports.',
    items: [
      {
        title: 'Incident History',
        caption: 'Review assigned teams, call summaries and resolution notes.',
        image: adminIncidentAudit,
        frame: 'landscape',
      },
      {
        title: 'Performance Reports',
        caption: 'Filter results by date and export them to CSV or PDF.',
        image: adminReportAnalytics,
        frame: 'landscape',
      },
      {
        title: 'Incidents by Category',
        caption: 'See which types of emergencies are reported most often.',
        image: adminCategoryBreakdown,
        frame: 'landscape',
      },
    ],
  },
  {
    id: 'onboarding',
    label: 'Getting Started',
    description: 'The first screens a new app user sees.',
    items: [
      {
        title: 'App Permissions Explained',
        caption: 'The app explains why it needs location, microphone and notifications.',
        image: appBeforeStartPermissions,
        frame: 'mobile',
      },
      {
        title: 'Choose a Role',
        caption: 'Continue as a citizen or as an approved department.',
        image: appRoleSelect,
        frame: 'mobile',
      },
      {
        title: 'Department Sign-In',
        caption: 'Sign-in for approved hospitals, police, fire and rescue teams.',
        image: appDepartmentLogin,
        frame: 'mobile',
      },
    ],
  },
]

export const ECOSYSTEM_NODES = [
  {
    id: 'citizen-app',
    icon: 'Smartphone',
    role: 'Citizen App',
    badge: 'Android & iOS',
    description: 'For the public to ask for help and follow their request.',
    capabilities: ['Call 911 or send an SOS', 'Share location, photos and video', 'Track request status'],
  },
  {
    id: 'operator-cad',
    icon: 'Headset',
    role: 'Operator Console',
    badge: 'Web browser',
    description: 'For desk operators to review incidents and coordinate the response.',
    capabilities: ['View incidents on a live map', 'Assign response teams', 'Send public warnings'],
  },
  {
    id: 'partner-terminal',
    icon: 'Ambulance',
    role: 'Response Team App',
    badge: 'Android & iOS',
    description: 'For police, fire, hospital, rescue and security teams in the field.',
    capabilities: ['Receive assigned emergencies', 'Show available or busy', 'Review resolved cases'],
  },
  {
    id: 'super-admin',
    icon: 'UserCog',
    role: 'Management Console',
    badge: 'Web browser',
    description: 'For supervisors to manage staff, departments and reports.',
    capabilities: ['Approve departments', 'Manage operators and shifts', 'Export reports'],
  },
]

export const GIS_SCENARIOS = [
  {
    id: 'citizen-sos',
    label: 'Citizen SOS',
    steps: [
      'A citizen sends an SOS from the mobile app.',
      'The operator sees the location and caller details.',
      'The operator assigns a suitable nearby team.',
    ],
  },
  {
    id: 'stolen-vehicle',
    label: 'Stolen Vehicle',
    steps: [
      'A road camera reads a number plate on the watchlist.',
      'The operator checks the match and its location.',
      'The operator contacts a nearby patrol team.',
    ],
  },
  {
    id: 'traffic-diversion',
    label: 'Crowd and Traffic',
    steps: [
      'Cameras show that an area is becoming crowded.',
      'The operator reviews the suggested traffic diversion.',
      'Traffic teams are informed and a public notice is sent.',
    ],
  },
]

export const SECURITY_CONTROLS = [
  {
    icon: 'KeyRound',
    title: 'Access based on role',
    description:
      'Citizens, operators, response teams and managers each have a separate sign-in for their own role.',
  },
  {
    icon: 'ShieldCheck',
    title: 'Important actions are recorded',
    description:
      'Key actions are logged with the operator ID, time and network address, so they can be checked later.',
  },
  {
    icon: 'Clock',
    title: 'Clear shift responsibility',
    description:
      'Operator sign-ins are linked to morning, evening and night shifts, so it is clear who was on duty.',
  },
  {
    icon: 'Lock',
    title: 'Protected calls and evidence',
    description:
      'In-app calls are encrypted in transit. Recordings and media get a digital fingerprint (SHA-256) that helps reveal later changes.',
  },
]

export const SECURITY_ASSETS = [
  {
    title: 'Activity Log',
    caption: 'Shows who did what, and when.',
    image: adminSecurityAudit,
  },
  {
    title: 'Operator Shift Record',
    caption: 'Shows operator sign-ins for each shift.',
    image: adminShiftRoster,
  },
]

export const FIRST_LAUNCH_PERMISSIONS = [
  {
    icon: 'MapPin',
    title: 'Location',
    description:
      'Shared when a citizen calls or reports an emergency. Citizens are not tracked in the background.',
  },
  {
    icon: 'Mic',
    title: 'Microphone',
    description: 'Used for recorded in-app calls with the 911 desk and response team.',
  },
  {
    icon: 'Camera',
    title: 'Camera and photos',
    description: 'Used only when the citizen chooses to attach a photo or video.',
  },
  {
    icon: 'Bell',
    title: 'Notifications',
    description: 'Used for 911 callbacks, status updates and public safety alerts.',
  },
  {
    icon: 'Phone',
    title: 'Phone dialer',
    description: 'Opened only when the citizen chooses a normal mobile call, for example without internet.',
  },
  {
    icon: 'Eye',
    title: 'Who sees the information',
    description: 'The 911 desk and assigned responders. Each view of attached media is recorded.',
  },
]

export const ONBOARDING_SCREENS = [
  {
    title: 'Privacy and Consent',
    caption: 'Explains who sees emergency data and asks for agreement.',
    image: appBeforeStartConsent,
  },
  {
    title: 'Mobile Number',
    caption: 'Used to verify the user and for emergency callbacks.',
    image: appMobileVerify,
  },
  {
    title: 'Verification Code',
    caption: 'Confirms the phone number before a request can be sent.',
    image: appOtpVerify,
  },
]

export const COMMAND_CENTER_MODES = [
  {
    id: 'live-map',
    label: 'Live Map',
    flow: '911 call or app report → Live map → Response team',
    note: 'Operators see each report on the map and choose the team to send.',
    images: [{ ...HERO_ASSETS.cad, width: 1917, height: 790 }],
  },
  {
    id: 'calls-warnings',
    label: 'Calls and Warnings',
    flow: 'Phone call → Call ticket → Location marked on the map',
    note: 'Operators record phone calls and send disaster warnings to selected areas.',
    images: [
      {
        src: cadVoiceTicket,
        alt: 'Form used by an operator to record a 911 phone call and mark its location on a map',
        title: 'Phone Call Ticket',
        caption: 'Record an emergency phone call and mark the location on a map.',
        width: 603,
        height: 777,
      },
      {
        src: cadDisasterBroadcast,
        alt: 'Form used to send a disaster warning with its type, severity, area and safety steps',
        title: 'Disaster Warning',
        caption: 'Send a warning with its severity and evacuation center to selected areas.',
        width: 602,
        height: 771,
      },
    ],
  },
  {
    id: 'citizen-app',
    label: 'Citizen App',
    flow: 'Open the app → Report the emergency → Track the request',
    note: 'Citizens call 911, send a report with photos or video, and follow its status.',
    images: [
      { ...HERO_ASSETS.mobile, width: 712, height: 1600 },
      {
        src: appEmergencyReport,
        alt: 'App screen for sending a fire report with location, photo, video and a short note',
        title: 'Emergency Report',
        caption: 'Add a photo, video or note and send the report with your location.',
        width: 712,
        height: 1600,
      },
      {
        src: appRequestHistory,
        alt: 'App screen listing past emergency requests and their status',
        title: 'Request History',
        caption: 'See every request and its current status.',
        width: 712,
        height: 1600,
      },
    ],
  },
]

export const LIVEFEED_MODES = [
  {
    id: 'outdoor-anpr',
    label: 'Traffic',
    flow: 'Road camera → AI check → Operator review → Action',
    note: 'Road cameras read number plates and flag possible violations for an operator to review.',
  },
  {
    id: 'sos-radar',
    label: 'SOS and Crowd',
    flow: 'SOS app → Location → Operator review → Response team',
    note: 'An SOS location, a nearby response unit and a crowded area shown together.',
  },
  {
    id: 'indoor-hrms',
    label: 'Workplace',
    flow: 'Indoor camera → AI check → Attendance and activity view',
    note: 'Indoor cameras show attendance and workstation activity.',
  },
]

export const PUBLIC_SAFETY_SCENARIOS = [
  {
    id: 'fire-smoke',
    title: 'Fire and Smoke',
    description: 'Flags visible flames or smoke so an operator can check and alert the fire team.',
  },
  {
    id: 'weapon-intrusion',
    title: 'Weapons and Intrusion',
    description: 'Flags a possible weapon or a person entering a restricted area.',
  },
  {
    id: 'crowd-headcount',
    title: 'Crowd Monitoring',
    description: 'Estimates crowd size at events and helps teams plan traffic diversions.',
  },
  {
    id: 'littering-dumping',
    title: 'Littering and Dumping',
    description: 'Flags littering or illegal dumping for the municipal team to review.',
  },
]

export const TRAFFIC_SCENARIOS = [
  {
    id: 'seatbelt-mobile',
    title: 'Seat Belt and Phone Use',
    description: 'Flags drivers without a seat belt or using a phone, with the vehicle number.',
  },
  {
    id: 'red-light-speed',
    title: 'Red Light and Speeding',
    description: 'Records vehicles that cross on a red signal or go over the speed limit.',
  },
  {
    id: 'dui-behavioral',
    title: 'Unsafe Driving',
    description: 'Flags weaving, wrong-way driving and sudden slowing so a checkpoint can be alerted.',
  },
  {
    id: 'watchlist-reid',
    title: 'Stolen Vehicles and Watchlists',
    description: 'Alerts operators when a listed vehicle or person may have been seen on camera.',
  },
]

export const ECHALLAN_STAGES = [
  {
    step: '01',
    title: 'Camera flags a violation',
    points: [
      'Speeding, red light, seat belt, helmet or phone use',
      'Number plate is read',
      'Evidence clip is saved',
    ],
  },
  {
    step: '02',
    title: 'Vehicle details are found',
    points: [
      'Vehicle and owner lookup through Vahan',
      'Licence lookup through Sarathi',
      'Registered mobile number',
    ],
  },
  {
    step: '03',
    title: 'An operator reviews it',
    points: [
      'Evidence is checked by a person',
      'Correct Motor Vehicles Act section is selected',
      'E-challan PDF is created',
    ],
  },
  {
    step: '04',
    title: 'The owner is notified',
    points: ['SMS with a payment link', 'WhatsApp message with proof and PDF', 'Reminder by voice call'],
  },
  {
    step: '05',
    title: 'The fine is paid',
    points: ['UPI or net banking', 'Government eChallan portal', 'Digital receipt'],
  },
  {
    step: '06',
    title: 'Unpaid cases move forward',
    points: [
      'Transfer to Virtual Court after 60 days',
      'RC / NOC restrictions after 120 days',
      'Fitness and permit restrictions',
    ],
  },
]

export const RAJASTHAN_BENCHMARKS = [
  {
    label: '5-year total',
    value: '58.56 Lakh',
    detail: '58,55,678 e-challans issued',
    source: 'pib.gov.in (Rajya Sabha data)',
    href: 'https://pib.gov.in',
  },
  {
    label: 'Collected in 5 years',
    value: '₹1,393.48 Cr',
    detail: 'About ₹278.7 Cr per year',
    source: 'echallan.parivahan.nic.in',
    href: 'https://echallan.parivahan.nic.in',
  },
  {
    label: 'Challans in 2025',
    value: '34.56 Lakh',
    detail: '27.61 lakh Police + 6.95 lakh Transport Dept',
    source: 'Rajasthan Assembly / gomechanic.in',
    href: 'https://gomechanic.in',
  },
  {
    label: 'Unpaid in 2026',
    value: '91.4%',
    detail: '1.79 lakh paid (₹77 Cr) of 20.83 lakh issued',
    source: 'bhaskar.com (Transport HQ)',
    href: 'https://www.bhaskar.com',
  },
]

export const RAJASTHAN_VIOLATION_BREAKDOWN = [
  { rank: '1', label: 'Overspeeding', volume: '12.06 Lakh', share: 43.7 },
  { rank: '2', label: 'Red Light, Mobile & Lane', volume: '7.67 Lakh', share: 27.8 },
  { rank: '3', label: 'Riding Without Helmet', volume: '5.23 Lakh', share: 18.9 },
  { rank: '4', label: 'No Seat Belt', volume: '1.96 Lakh', share: 7.1 },
  { rank: '5', label: 'Drunk Driving', volume: '0.69 Lakh', share: 2.5 },
]

// Text placed on the clipboard by the "Copy these figures" button.
export const RAJASTHAN_BENCHMARK_SUMMARY = [
  'Rajasthan e-challan figures',
  '- 58,55,678 e-challans and ₹1,393.48 Cr collected over 5 years (pib.gov.in, echallan.parivahan.nic.in)',
  '- 2025: 34.56 lakh challans, 27.61 lakh by Police and 6.95 lakh by the Transport Department (Rajasthan Assembly / gomechanic.in)',
  '- 2025 Police breakdown: 12.06 lakh overspeeding, 5.23 lakh helmet, 1.96 lakh seat belt, 0.69 lakh drunk driving',
  '- 2026: 20.83 lakh camera-based challans issued, 1.79 lakh paid (₹77 Cr), 91.4% pending (bhaskar.com)',
].join('\n')

export const SIMULATOR_REGIONS = [
  {
    id: 'rajasthan',
    label: 'Full Rajasthan',
    baselineVolume: '20.83 Lakh / year',
    baselineNote: 'Camera-based challans issued, with 8.6% settled.',
    proposedVolume: '52.0+ Lakh / year',
    proposedNote: 'Assumes round-the-clock camera coverage and 55% of challans settled.',
    currentRevenue: '₹77 Cr',
    projectedRevenue: '₹540+ Cr / year',
  },
  {
    id: 'jaipur',
    label: 'Jaipur RTO (I & II)',
    baselineVolume: '4.10+ Lakh / year',
    baselineNote: 'More than 3.73 lakh camera-based challans are waiting for payment.',
    proposedVolume: '12.5+ Lakh / year',
    proposedNote: 'Assumes junction cameras with WhatsApp and voice-call reminders.',
    currentRevenue: '₹18 Cr',
    projectedRevenue: '₹135+ Cr / year',
  },
  {
    id: 'jodhpur-udaipur',
    label: 'Jodhpur / Udaipur',
    baselineVolume: '3.40+ Lakh / year',
    baselineNote: 'Pending challans from highway and city road cameras.',
    proposedVolume: '9.8+ Lakh / year',
    proposedNote: 'Assumes road cameras, helmet and seat belt checks, and UPI payment links.',
    currentRevenue: '₹14 Cr',
    projectedRevenue: '₹105+ Cr / year',
  },
]

export const INDOOR_HRMS_ITEMS = [
  {
    title: 'Face-Based Attendance',
    description: 'Records staff check-in and check-out at the entrance and sends attendance to payroll.',
    image: adminShiftRoster,
    imageAlt: 'Shift record listing operator sign-ins',
  },
  {
    title: 'Workstation Activity',
    description: 'Shows active and idle time at desks, floor occupancy and phone use in work areas.',
    image: indoorHrmsMonitoring,
    imageAlt: 'Office camera view with workstation activity labels',
  },
  {
    title: 'Factory Quality Stages',
    description: 'Tracks each item through component scan, assembly, testing and the final quality check.',
    image: realFactoryStageAudit,
    imageAlt: 'Sample camera view of an electronics assembly line',
  },
]

export const FACTORY_AUDIT_STAGES = [
  { stage: '25%', label: 'Component scan' },
  { stage: '50%', label: 'Assembly' },
  { stage: '75%', label: 'Testing and safety gear check' },
  { stage: '100%', label: 'Final quality check' },
]

export const WORKPLACE_EXTRAS = [
  {
    title: 'Daily work plans',
    description: 'Staff record a start-of-day plan and an end-of-day update on mobile or web.',
  },
  {
    title: 'Team mood check',
    description: 'The “Happy Code” check-in helps managers follow team morale.',
  },
  {
    title: 'Shifts and payroll',
    description: 'Attendance, shift and compliance records support payroll processing.',
  },
]

export const HARDWARE_PIPELINE = [
  {
    stage: '1',
    title: 'Cameras',
    description: 'Compatible existing IP cameras or number-plate cameras',
    spec: 'RTSP / ONVIF',
  },
  {
    stage: '2',
    title: 'On-site AI device',
    description: 'Checks the video close to the camera',
    spec: 'NVIDIA Jetson',
  },
  {
    stage: '3',
    title: 'Central server',
    description: 'Brings together alerts from all locations',
    spec: 'GPU server',
  },
  {
    stage: '4',
    title: 'Operator screen',
    description: 'Staff review alerts on web or mobile',
    spec: 'Single sign-on',
  },
]

export const VIDEO_DEMOS = [
  {
    id: '911-sos-video',
    platformTag: 'Mobile app and command center',
    title: 'Citizen SOS App',
    description:
      'See how a citizen sends an SOS from a phone and how it reaches the command center with a location.',
    posterImage: cadLiveMap,
    secondaryImage: appSosHome,
    previewKind: 'mobile-cad',
    portrait: true, // recorded on a phone, so it needs a tall player
    driveUrl: 'https://drive.google.com/file/d/1PyEvaSZx4V_gvWdJqFRobo1SlLoB8EK1/view',
    src: citizenSosVideo,
  },
  {
    id: 'avy-command-video',
    platformTag: 'Camera monitoring',
    title: 'Command Center and Camera Wall',
    description:
      'See multiple camera views, number-plate reading, alert checking and team assignment in one place.',
    camFrames: [
      { label: 'Road camera', img: realSeatbeltMobile },
      { label: 'Toll camera', img: realWatchlistToll },
      { label: 'Signal camera', img: realRedLightIntersection },
      { label: 'Live map', img: cadLiveMap },
    ],
    previewKind: 'cctv-wall',
    driveUrl: 'https://drive.google.com/file/d/11PI081yH_42nwkDgHQx0y5Vt5FPpiuob/view?usp=drivesdk',
    src: cameraWallVideo,
  },
]
