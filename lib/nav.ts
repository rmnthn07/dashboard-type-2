import {
  House, PieChart, Users, CalendarDays, Video, MessageCircle, Zap, Settings, Bell,
  type LucideIcon,
} from "lucide-react";

export type ViewId =
  | "dashboard" | "analytics" | "team" | "schedule" | "media"
  | "inbox" | "activity" | "settings" | "notifications";

export type NavItem = { id: ViewId; label: string; icon: LucideIcon; badge?: number; badgeColor?: string };

export const NAV_GROUPS: { title: string; items: NavItem[] }[] = [
  {
    title: "Main",
    items: [
      { id: "dashboard", label: "Dashboard", icon: House },
      { id: "analytics", label: "Analytics", icon: PieChart },
      { id: "team", label: "Team", icon: Users },
      { id: "schedule", label: "Schedule", icon: CalendarDays },
    ],
  },
  {
    title: "Workspace",
    items: [
      { id: "media", label: "Media", icon: Video },
      { id: "inbox", label: "Inbox", icon: MessageCircle, badge: 3, badgeColor: "#f0954f" },
      { id: "activity", label: "Activity", icon: Zap },
    ],
  },
  { title: "System", items: [{ id: "settings", label: "Settings", icon: Settings }] },
];

export const NOTIFICATIONS: NavItem = { id: "notifications", label: "Notifications", icon: Bell, badge: 2, badgeColor: "#e5333d" };
