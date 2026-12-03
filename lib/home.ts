import type { IconName } from "@/components/Icon";

export type Tone = "blue" | "violet" | "teal" | "amber" | "rose" | "green" | "gray";

export interface Mock {
  title: string;
  subtitle?: string;
  rows: { label: string; value?: string; tone?: Tone }[];
  chips?: { label: string; on?: boolean }[];
  footer?: string;
  footerTone?: Tone;
}

export interface ShowcaseItem {
  icon: IconName;
  title: string;
  body: string;
  mock?: Mock;
}

export type Accent = "blue" | "violet" | "teal" | "lime";

export interface Showcase {
  id: string;
  chip: string;
  chipIcon: IconName;
  accent: Accent;
  badge?: string;
  heading: string;
  href?: string;
  variant: "scroll" | "progress";
  reverse?: boolean;
  items: ShowcaseItem[];
}

/* ---------- "Built for people whose work is caring" lifecycle ---------- */

export interface Stage {
  title: string;
  tagline: string;
  body: string;
  steps: { icon: IconName; label: string }[];
  card: { from: string; title: string; body: string; chips: string[] };
  gradient: string;
}

export const LIFECYCLE: Stage[] = [
  {
    title: "Detect",
    tagline: "Catch the event the moment it happens.",
    body: "A chest device senses a candidate fall from upper-torso motion, and left/right footwear sensors corroborate whether support was actually lost.",
    steps: [
      { icon: "Activity", label: "Torso motion flags a candidate event" },
      { icon: "Footprints", label: "Footwear confirms support loss" },
      { icon: "Timer", label: "Lie-time clock starts" },
    ],
    card: {
      from: "SentrivaX",
      title: "Candidate fall · Room 214",
      body: "Both feet unloaded. No recovery detected.",
      chips: ["Torso ✓", "Left ✓", "Right ✓"],
    },
    gradient: "from-[#6e92d8] via-[#b5b4f0] to-[#e2add9]",
  },
  {
    title: "Verify",
    tagline: "Never act on a bad signal.",
    body: "Context-aware logic checks supported states, and a Safety Arbiter lets local sensing veto external suggestions that are stale, low-confidence, or conflicting.",
    steps: [
      { icon: "ShieldCheck", label: "Standing, seated, or reclined state checked" },
      { icon: "Radar", label: "Local sensing overrides external input" },
      { icon: "Hourglass", label: "Stale guidance expires instead of guessing" },
    ],
    card: {
      from: "Safety Arbiter",
      title: "External cue suppressed",
      body: "Obstacle at 0.6 m. Issuing STOP, then RE_ANCHOR.",
      chips: ["TTL", "Confidence", "Conflict"],
    },
    gradient: "from-teal-200 via-emerald-100 to-lime-200",
  },
  {
    title: "Coordinate",
    tagline: "The right caregiver, right away.",
    body: "Companion routes each alert to the right role and matches caregivers by skill, availability, and workload. Sensitive actions wait for Admin approval.",
    steps: [
      { icon: "BellRing", label: "Alert routed by role" },
      { icon: "UserCheck", label: "Caregiver matched by skill and load" },
      { icon: "Lock", label: "Admin approves sensitive actions" },
    ],
    card: {
      from: "Companion",
      title: "Dana (RN) assigned",
      body: "Nearest available caregiver with fall-response training.",
      chips: ["Skill", "Availability", "Workload"],
    },
    gradient: "from-sky-300 via-blue-200 to-indigo-200",
  },
  {
    title: "Follow up",
    tagline: "Care continues after the alert.",
    body: "Clinicians get telemedicine-ready summaries, care plans update automatically, and families see what matters without full medical detail.",
    steps: [
      { icon: "Stethoscope", label: "Clinician summary delivered" },
      { icon: "ClipboardCheck", label: "Care plan updated" },
      { icon: "MessagesSquare", label: "Family portal notified" },
    ],
    card: {
      from: "Family portal",
      title: "Update for the Rivera family",
      body: "Margaret is resting comfortably. PT review booked for Thursday.",
      chips: ["Care log", "Summary", "Next step"],
    },
    gradient: "from-amber-200 via-orange-100 to-rose-200",
  },
];

/* ---------- product showcase sections ---------- */

export const SHOWCASES: Showcase[] = [
  {
    id: "companion",
    chip: "Companion",
    chipIcon: "HeartHandshake",
    accent: "blue",
    heading: "A better way to coordinate care",
    href: "/projects/companion",
    variant: "scroll",
    items: [
      {
        icon: "CalendarClock",
        title: "Dynamic caregiver scheduling",
        body: "AI assigns shifts by skill, availability, and workload, and rebalances in real time when emergencies happen.",
        mock: {
          title: "Today's assignments",
          subtitle: "Margaret R. · Room 214",
          rows: [
            { label: "8:00 Medication round", value: "Dana (RN)", tone: "blue" },
            { label: "10:30 Physical therapy", value: "Luis (PT)", tone: "green" },
            { label: "14:00 Family video call", value: "Priya (CNA)", tone: "amber" },
          ],
          footer: "Auto-matched by skill, availability, and workload",
          footerTone: "blue",
        },
      },
      {
        icon: "ClipboardCheck",
        title: "Resident-centric care plans",
        body: "Centralized resident dashboards with automatic medication and therapy alerts.",
        mock: {
          title: "Care plan",
          subtitle: "Margaret R. · Room 214",
          rows: [
            { label: "Morning medication", value: "Given", tone: "green" },
            { label: "PT session", value: "Scheduled", tone: "blue" },
            { label: "Hydration check", value: "Due", tone: "amber" },
          ],
          footer: "Medication alert sent to Dana",
          footerTone: "green",
        },
      },
      {
        icon: "HeartPulse",
        title: "Predictive health analytics",
        body: "Wearable-driven trend detection flags fall risk and cognitive change before they become urgent.",
        mock: {
          title: "Risk trends",
          subtitle: "Last 7 days",
          rows: [
            { label: "Fall risk", value: "Rising", tone: "amber" },
            { label: "Sleep quality", value: "Stable", tone: "green" },
            { label: "Cognitive check", value: "Watch", tone: "violet" },
          ],
          footer: "Routed to Admin for review",
          footerTone: "amber",
        },
      },
      {
        icon: "MessagesSquare",
        title: "Seamless communication hub",
        body: "Chat and video, shift reminders, and feedback loops keep every caregiver in sync.",
        mock: {
          title: "Shift channel",
          subtitle: "East wing · Day shift",
          rows: [
            { label: "Dana: Room 214 PT moved to 11:00" },
            { label: "Reminder: night shift starts at 19:00", tone: "blue" },
            { label: "Luis: Done ✓", tone: "green" },
          ],
          footer: "3 caregivers online",
          footerTone: "blue",
        },
      },
      {
        icon: "BarChart3",
        title: "Performance & compliance tracking",
        body: "Automated reports surface quality-control issues and training gaps.",
        mock: {
          title: "Compliance report",
          subtitle: "Generated automatically",
          rows: [
            { label: "Medication pass audit", value: "Complete", tone: "green" },
            { label: "Fall-prevention training", value: "2 due", tone: "amber" },
            { label: "Incident reports", value: "Filed", tone: "green" },
          ],
          footer: "Training reminders scheduled",
          footerTone: "blue",
        },
      },
      {
        icon: "Users",
        title: "Family & resident portal",
        body: "Care logs, health updates, and assistance requests, without exposing full medical records.",
        mock: {
          title: "Family portal",
          subtitle: "Rivera family",
          rows: [
            { label: "Mom enjoyed PT today", tone: "blue" },
            { label: "Lunch: full meal", tone: "green" },
            { label: "Request: extra blanket", value: "Done", tone: "green" },
          ],
          footer: "Medical detail hidden by role",
          footerTone: "gray",
        },
      },
    ],
  },
  {
    id: "sentrivax",
    chip: "SentrivaX",
    chipIcon: "Activity",
    accent: "violet",
    badge: "MVP",
    heading: "Catch the falls other wearables miss",
    href: "/projects/sentrivax",
    variant: "progress",
    reverse: true,
    items: [
      {
        icon: "Siren",
        title: "Silent-fall & lie-time detection",
        body: "Detects falls with no recovery and tracks lie-time, so help arrives sooner.",
        mock: {
          title: "Event · 2:14 a.m.",
          subtitle: "Chest device + footwear",
          rows: [
            { label: "Torso", value: "Candidate event", tone: "violet" },
            { label: "Footwear", value: "Support lost", tone: "rose" },
            { label: "Recovery", value: "None", tone: "rose" },
          ],
          footer: "Lie-time 02:41 · Caregiver alerted",
          footerTone: "violet",
        },
      },
      {
        icon: "Footprints",
        title: "Rehab symmetry & tele-rehab",
        body: "Left/right gait asymmetry tracking for post-stroke and post-ortho recovery.",
        mock: {
          title: "Gait symmetry",
          subtitle: "Week 3 of recovery",
          rows: [
            { label: "Left stance", value: "0.62 s", tone: "violet" },
            { label: "Right stance", value: "0.71 s", tone: "violet" },
            { label: "Trend", value: "Improving", tone: "green" },
          ],
          footer: "Shared with the rehab team",
          footerTone: "green",
        },
      },
      {
        icon: "TrendingDown",
        title: "Mobility decline & frailty",
        body: "Longitudinal trends surface decline before it becomes a fall.",
        mock: {
          title: "Mobility trends",
          subtitle: "90-day view",
          rows: [
            { label: "Walking cadence", value: "Declining", tone: "amber" },
            { label: "Sit-to-stand", value: "Slower", tone: "amber" },
            { label: "Fall-risk tier", value: "Elevated", tone: "rose" },
          ],
          footer: "Flagged for clinician review",
          footerTone: "amber",
        },
      },
      {
        icon: "Stethoscope",
        title: "Telemedicine-ready summaries",
        body: "Cloud summaries clinicians can review and act on remotely.",
        mock: {
          title: "Clinician summary",
          subtitle: "Weekly · auto-generated",
          rows: [
            { label: "Confirmed events", value: "1", tone: "violet" },
            { label: "Rehab symmetry", value: "Improving", tone: "green" },
            { label: "Suggested action", value: "PT review", tone: "blue" },
          ],
          footer: "Sent to the care team",
          footerTone: "violet",
        },
      },
    ],
  },
  {
    id: "shoreline",
    chip: "Safe Virtual Shoreline",
    chipIcon: "Waves",
    accent: "teal",
    badge: "Phase 1",
    heading: "AI glasses can see. Shoreline decides what is safe to feel.",
    href: "/projects/shoreline",
    variant: "progress",
    items: [
      {
        icon: "Vibrate",
        title: "Six-cue haptic grammar",
        body: "Left, right, center, slow, stop, re-anchor: a minimal vocabulary that's quick to learn.",
        mock: {
          title: "Haptic grammar",
          subtitle: "Dual-channel cane grip",
          rows: [],
          chips: [
            { label: "LEFT" },
            { label: "CENTER", on: true },
            { label: "RIGHT" },
            { label: "SLOW" },
            { label: "STOP" },
            { label: "RE_ANCHOR" },
          ],
          footer: "Bounded nudges, never forced steering",
          footerTone: "teal",
        },
      },
      {
        icon: "ShieldCheck",
        title: "Safety Arbiter",
        body: "Checks every external suggestion for freshness, confidence, source, and conflict before a cue is issued.",
        mock: {
          title: "Safety Arbiter",
          subtitle: "Token: “entrance ahead-right”",
          rows: [
            { label: "Source", value: "Voice assistant", tone: "gray" },
            { label: "Confidence", value: "0.82", tone: "teal" },
            { label: "TTL", value: "2.4 s left", tone: "amber" },
          ],
          footer: "Validated against local sensing",
          footerTone: "teal",
        },
      },
      {
        icon: "Radar",
        title: "Local obstacle validation",
        body: "ToF and ultrasonic sensing on the cane can veto a bad suggestion instantly.",
        mock: {
          title: "Local sensing",
          subtitle: "ToF + ultrasonic",
          rows: [
            { label: "Obstacle", value: "0.6 m ahead", tone: "rose" },
            { label: "External cue", value: "Suppressed", tone: "rose" },
            { label: "Issued", value: "STOP → RE_ANCHOR", tone: "teal" },
          ],
          footer: "Local sensing always wins",
          footerTone: "rose",
        },
      },
      {
        icon: "Mic",
        title: "Structured voice handoff",
        body: "Voice and phone input arrive as versioned Semantic Mobility Tokens, with no dependency on a full AI stack.",
        mock: {
          title: "Semantic Mobility Token",
          subtitle: "Schema v1",
          rows: [
            { label: "intent", value: "TARGET_RIGHT", tone: "teal" },
            { label: "target", value: "entrance", tone: "gray" },
            { label: "expires", value: "3.0 s", tone: "amber" },
          ],
          footer: "Perception and action stay decoupled",
          footerTone: "teal",
        },
      },
    ],
  },
  {
    id: "suite",
    chip: "Platform suite",
    chipIcon: "Sparkles",
    accent: "lime",
    badge: "New",
    heading: "More ways to care, already in testing",
    variant: "progress",
    reverse: true,
    items: [
      {
        icon: "Lightbulb",
        title: "Individual Senior Suggestions",
        body: "Personalized activity and care suggestions for each resident. Prototype site live.",
        mock: {
          title: "Suggestions for Margaret",
          subtitle: "Prototype",
          rows: [
            { label: "Morning garden walk", value: "Mobility", tone: "green" },
            { label: "Call with granddaughter", value: "Social", tone: "blue" },
            { label: "Music session", value: "Cognitive", tone: "violet" },
          ],
          footer: "Personalized from the care plan",
          footerTone: "green",
        },
      },
      {
        icon: "BookOpen",
        title: "Story Creator",
        body: "Helps residents and families capture and share life stories. In testing.",
        mock: {
          title: "Story Creator",
          subtitle: "Test site",
          rows: [
            { label: "Chapter 1: Growing up in Monterey", tone: "amber" },
            { label: "Chapter 2: The bakery years", tone: "amber" },
            { label: "Shared with 4 family members", tone: "green" },
          ],
          footer: "Draft saved",
          footerTone: "amber",
        },
      },
      {
        icon: "Users",
        title: "Companion Circle",
        body: "A shared circle connecting residents, families, and caregivers. In testing.",
        mock: {
          title: "Companion Circle",
          subtitle: "Test site",
          rows: [
            { label: "Margaret R.", value: "Resident", tone: "blue" },
            { label: "Ana R.", value: "Family", tone: "green" },
            { label: "Dana", value: "Caregiver", tone: "violet" },
          ],
          footer: "Everyone on the same page",
          footerTone: "blue",
        },
      },
      {
        icon: "Glasses",
        title: "AI-glasses perception adapter",
        body: "Shoreline Phase 2: glasses plug in as a new perception source while the Safety Arbiter, token schema, and haptics stay unchanged.",
        mock: {
          title: "PerceptionSource",
          subtitle: "Phase 2",
          rows: [
            { label: "Phone + voice", value: "Phase 1", tone: "green" },
            { label: "AI glasses", value: "Phase 2", tone: "teal" },
            { label: "Arbiter, tokens, haptics", value: "Unchanged", tone: "gray" },
          ],
          footer: "Swap the adapter, keep the safety logic",
          footerTone: "teal",
        },
      },
    ],
  },
];

/* ---------- scenarios carousel ---------- */

export interface Story {
  stat: string;
  statLabel: string;
  text: string;
  scenario: string;
  project: string;
  icon: IconName;
  gradient: string;
}

export const STORIES: Story[] = [
  {
    stat: "6 steps",
    statLabel: "from the wall's end to a safe exit",
    text: "When the wall ends, Shoreline shifts to virtual mode and keeps the user centered. An assistant suggests “entrance ahead-right”, but the cane senses an obstacle, so the Arbiter issues STOP before anything else.",
    scenario: "Open-lobby navigation",
    project: "Safe Virtual Shoreline",
    icon: "Waves",
    gradient: "from-teal-300 via-cyan-200 to-sky-300",
  },
  {
    stat: "2 sensors",
    statLabel: "must agree before a fall alert fires",
    text: "At 2 a.m., torso motion flags a candidate fall. Footwear sensors confirm support was lost and no recovery follows. The caregiver gets the alert with lie-time already counting.",
    scenario: "Night-time silent fall",
    project: "SentrivaX",
    icon: "Activity",
    gradient: "from-[#6e92d8] via-[#b5b4f0] to-[#e2add9]",
  },
  {
    stat: "5 roles",
    statLabel: "each with clearly separated authority",
    text: "A fall-risk trend rises over a week. Companion routes it to the Admin for approval, matches a PT to the resident, and lets the family see the update without exposing full records.",
    scenario: "Senior living care team",
    project: "Companion",
    icon: "HeartHandshake",
    gradient: "from-sky-300 via-blue-200 to-indigo-300",
  },
  {
    stat: "L / R",
    statLabel: "gait symmetry tracked through recovery",
    text: "After a hip replacement, left and right stance times are tracked at home, and the clinician reviews a telemedicine-ready summary each week instead of waiting for the next visit.",
    scenario: "Post-ortho rehab at home",
    project: "SentrivaX",
    icon: "Footprints",
    gradient: "from-amber-200 via-orange-200 to-rose-300",
  },
  {
    stat: "0",
    statLabel: "raw video captured by default",
    text: "Shoreline works without recording where people walk. No raw video, facial identity, or bystander data is kept unless a future feature explicitly needs it and the user enables it.",
    scenario: "Privacy by default",
    project: "Safe Virtual Shoreline",
    icon: "Lock",
    gradient: "from-lime-200 via-emerald-200 to-teal-300",
  },
];

/* ---------- ecosystem tiles ---------- */

export const TILES: { icon: IconName; label: string; color: string }[] = [
  { icon: "Watch", label: "Wearables", color: "text-sky-500" },
  { icon: "Smartphone", label: "iPhone app", color: "text-ink" },
  { icon: "Bluetooth", label: "BLE", color: "text-blue-600" },
  { icon: "Cloud", label: "Cloud", color: "text-sky-400" },
  { icon: "Video", label: "Video visits", color: "text-emerald-500" },
  { icon: "MessagesSquare", label: "Chat", color: "text-violet-500" },
  { icon: "BellRing", label: "Alerts", color: "text-amber-500" },
  { icon: "Mic", label: "Voice assistants", color: "text-rose-500" },
  { icon: "Glasses", label: "AI glasses", color: "text-ink" },
  { icon: "Radar", label: "ToF sensing", color: "text-teal-500" },
  { icon: "Waves", label: "Ultrasonic", color: "text-cyan-500" },
  { icon: "Footprints", label: "Footwear sensors", color: "text-violet-600" },
  { icon: "Activity", label: "Chest device", color: "text-fuchsia-500" },
  { icon: "LayoutDashboard", label: "Dashboards", color: "text-blue-500" },
  { icon: "Stethoscope", label: "Clinician summaries", color: "text-emerald-600" },
  { icon: "Database", label: "Care records", color: "text-orange-500" },
  { icon: "Cpu", label: "Edge processing", color: "text-indigo-500" },
];

export const SUITES: { icon: IconName; title: string; body: string; href: string }[] = [
  {
    icon: "Cpu",
    title: "Sensing & hardware",
    body: "Chest device, left/right footwear sensors, and a BLE cane module with ToF and ultrasonic obstacle sensing.",
    href: "/projects/sentrivax",
  },
  {
    icon: "Cloud",
    title: "Care workflow & cloud",
    body: "Role-based dashboards, alert routing, clinician summaries, and a family portal on one shared backbone.",
    href: "/projects/companion",
  },
];

/* ---------- get-started marquee ---------- */

export const MARQUEE: { top: string; bottom: string; icon: IconName; gradient: string }[] = [
  { top: "Fall", bottom: "Confirmed", icon: "Activity", gradient: "from-[#6e92d8] via-[#b5b4f0] to-[#e2add9]" },
  { top: "Shift", bottom: "Matched", icon: "CalendarClock", gradient: "from-sky-300 via-blue-200 to-teal-100" },
  { top: "Cue", bottom: "STOP issued", icon: "Vibrate", gradient: "from-teal-300 via-emerald-200 to-lime-100" },
  { top: "Summary", bottom: "Sent", icon: "Stethoscope", gradient: "from-amber-200 via-orange-200 to-rose-200" },
  { top: "Family", bottom: "Updated", icon: "Users", gradient: "from-rose-200 via-pink-200 to-violet-200" },
  { top: "Path", bottom: "Re-anchored", icon: "Waves", gradient: "from-cyan-200 via-sky-200 to-indigo-200" },
  { top: "Care plan", bottom: "Updated", icon: "ClipboardCheck", gradient: "from-lime-200 via-emerald-200 to-sky-200" },
];
