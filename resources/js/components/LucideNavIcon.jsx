import React from 'react';
import {
    AlertCircle,
    BarChart3,
    BookOpen,
    CalendarClock,
    CheckCircle,
    ClipboardList,
    Clock,
    LayoutDashboard,
    Megaphone,
    Settings,
    Users,
} from 'lucide-react';

const ICON_MAP = {
    'layout-dashboard': LayoutDashboard,
    'clipboard-list': ClipboardList,
    'book-open': BookOpen,
    users: Users,
    megaphone: Megaphone,
    'calendar-clock': CalendarClock,
    settings: Settings,
    'check-circle': CheckCircle,
    clock: Clock,
    'alert-circle': AlertCircle,
    'bar-chart': BarChart3,
};

export default function LucideNavIcon({ name, className = 'w-5 h-5' }) {
    const Icon = ICON_MAP[name] || LayoutDashboard;
    return <Icon className={className} />;
}
