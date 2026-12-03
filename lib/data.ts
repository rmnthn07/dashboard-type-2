export const PEOPLE = ["Maya", "Arjun", "Lena", "Noah", "Zoe", "Kai"];

export const STATS = [
  { id: "people", label: "Active people", sub: "24 online right now", value: 128, prefix: "", suffix: "", decimals: 0, delta: "+12%", up: true, icon: "users", spark: [8, 9, 8, 11, 10, 13, 12, 15, 17, 16, 20], variant: "glass" },
  { id: "deals", label: "Open deals", sub: "worth $4.9M in pipeline", value: 49, prefix: "", suffix: "", decimals: 0, delta: "+8%", up: true, icon: "briefcase", spark: [6, 8, 7, 9, 12, 11, 14, 13, 16, 18, 19], variant: "glass" },
  { id: "revenue", label: "Revenue this month", sub: "vs $44.7K last month", value: 42500, prefix: "$", suffix: "", decimals: 0, delta: "-5%", up: false, icon: "dollar", spark: [18, 17, 19, 15, 17, 13, 15, 11, 13, 9, 7], variant: "coral" },
  { id: "uptime", label: "System uptime", sub: "last 30 days · all green", value: 99.96, prefix: "", suffix: "%", decimals: 2, delta: "+0.4%", up: true, icon: "database", spark: [8, 10, 9, 12, 14, 13, 16, 15, 18, 17, 18], variant: "glass" },
] as const;

export const QUICK_ACTIONS = [
  { icon: "clipboard", title: "Review requests", sub: "6 waiting" },
  { icon: "dollar", title: "Pay the team", sub: "$8.4K due" },
  { icon: "megaphone", title: "New announcement", sub: "1 scheduled" },
  { icon: "headphones", title: "Answer support", sub: "4 open" },
  { icon: "download", title: "Download a report", sub: "6 ready" },
  { icon: "archive", title: "Back up now", sub: "Last 8 h ago" },
] as const;

export const WEEK = [
  { d: "M", n: 9, active: true, dot: true },
  { d: "T", n: 10 },
  { d: "W", n: 11, dot: true },
  { d: "T", n: 12, dot: true },
  { d: "F", n: 13, dot: true },
  { d: "S", n: 14, dot: true },
  { d: "S", n: 15 },
];

export const EVENTS = [
  { time: "09:30", title: "Managers' weekly sync", place: "Room Aurora", color: "#e5533d", next: true },
  { time: "12:45", title: "Breakthrough Brainstorm", place: "Design lab", color: "#e8a23a", next: false },
];

export type Range = "3 months" | "6 months" | "12 months";
export const RANGES: Range[] = ["3 months", "6 months", "12 months"];

const MONTHS = ["Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"];
const PROFIT = [9, 11, 12, 14, 15, 17, 18, 22, 26, 29, 33, 38]; // last 6 sum to $166K
const COST = [5, 6, 6, 7, 8, 8, 8, 10, 11, 13, 14, 15];
const DEALS: Record<Range, number> = { "3 months": 134, "6 months": 266, "12 months": 498 };

export function revenueSeries(range: Range) {
  const n = range === "3 months" ? 3 : range === "6 months" ? 6 : 12;
  const months = MONTHS.slice(-n);
  const profit = PROFIT.slice(-n);
  const cost = COST.slice(-n);
  const total = profit.reduce((a, b) => a + b, 0);
  return { months, profit, cost, total, deals: DEALS[range] };
}

export const CHANNELS = [
  { name: "Website", value: 109.3, color: "#e5533d", label: "$109.3K" },
  { name: "Referrals", value: 53, color: "#6f7cf0", label: "$53K" },
  { name: "Social", value: 48.1, color: "#e8b13a", label: "$48.1K" },
  { name: "Partners", value: 26.4, color: "#3fa883", label: "$26.4K" },
];
export const CHANNEL_TOTAL = "$236.8K";
