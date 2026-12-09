import type { LucideIcon } from 'lucide-react';
import {
    HeartPulse,
    PhoneCall,
    ShieldCheck,
    Stethoscope,
    UserCheck,
} from 'lucide-react';
import type { Role } from '@/types/role';

export type EmployeeRoleCategory =
    'doctor' | 'nurse' | 'receptionist' | 'admin' | 'member';

export interface RoleVisualConfig {
    icon: LucideIcon;
    badgeClass: string;
    iconClass: string;
    accentBarClass: string;
}

export const ROLE_VISUAL_CONFIG: Record<
    EmployeeRoleCategory,
    RoleVisualConfig
> = {
    doctor: {
        icon: Stethoscope,
        badgeClass:
            'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800',
        iconClass: 'text-blue-600 dark:text-blue-400',
        accentBarClass: 'bg-blue-500',
    },
    nurse: {
        icon: HeartPulse,
        badgeClass:
            'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
        iconClass: 'text-emerald-600 dark:text-emerald-400',
        accentBarClass: 'bg-emerald-500',
    },
    receptionist: {
        icon: PhoneCall,
        badgeClass:
            'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/60 dark:text-purple-300 dark:border-purple-800',
        iconClass: 'text-purple-600 dark:text-purple-400',
        accentBarClass: 'bg-purple-500',
    },
    admin: {
        icon: ShieldCheck,
        badgeClass:
            'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800',
        iconClass: 'text-amber-600 dark:text-amber-400',
        accentBarClass: 'bg-amber-500',
    },
    member: {
        icon: UserCheck,
        badgeClass:
            'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
        iconClass: 'text-slate-600 dark:text-slate-400',
        accentBarClass: 'bg-slate-400',
    },
};

export function getEmployeeRoleCategory(
    role?: Role | null,
): EmployeeRoleCategory {
    if (!role) {
        return 'member';
    }

    const slug = (role.slug || '').toLowerCase();
    const name = (role.name || '').toLowerCase();

    if (slug.includes('doctor') || name.includes('doctor')) {
        return 'doctor';
    }

    if (slug.includes('nurse') || name.includes('nurse')) {
        return 'nurse';
    }

    if (slug.includes('receptionist') || name.includes('receptionist')) {
        return 'receptionist';
    }

    if (
        slug.includes('admin') ||
        slug.includes('owner') ||
        name.includes('admin') ||
        name.includes('owner')
    ) {
        return 'admin';
    }

    return 'member';
}

export function formatEmployeeJoinedDate(
    dateString?: string,
    locale?: string,
): string {
    if (!dateString) {
        return '—';
    }

    try {
        return new Date(dateString).toLocaleDateString(locale, {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    } catch {
        return dateString;
    }
}
