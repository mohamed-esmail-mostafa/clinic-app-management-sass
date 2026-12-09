import type { LucideIcon } from 'lucide-react';
import {
    HeartPulse,
    PhoneCall,
    ShieldCheck,
    Stethoscope,
    Users,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import useImport from '@/hooks/use-import';
import { cn } from '@/lib/utils';
import type { EmployeeStats } from '@/types/employee';

interface EmployeesStatsProps {
    stats: EmployeeStats;
}

interface StatItemConfig {
    key: keyof EmployeeStats;
    label: string;
    icon: LucideIcon;
    valueClass: string;
    iconContainerClass: string;
    cardClass?: string;
}

export default function EmployeesStats({ stats }: EmployeesStatsProps) {
    const { t } = useImport();

    const items: StatItemConfig[] = [
        {
            key: 'total',
            label: t('employees.stats.total', 'Total Staff'),
            icon: Users,
            valueClass: 'text-foreground',
            iconContainerClass: 'bg-primary/10 text-primary',
        },
        {
            key: 'doctors',
            label: t('employees.stats.doctors', 'Doctors'),
            icon: Stethoscope,
            valueClass: 'text-blue-600 dark:text-blue-400',
            iconContainerClass:
                'bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400',
        },
        {
            key: 'nurses',
            label: t('employees.stats.nurses', 'Nurses'),
            icon: HeartPulse,
            valueClass: 'text-emerald-600 dark:text-emerald-400',
            iconContainerClass:
                'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400',
        },
        {
            key: 'receptionists',
            label: t('employees.stats.receptionists', 'Receptionists'),
            icon: PhoneCall,
            valueClass: 'text-purple-600 dark:text-purple-400',
            iconContainerClass:
                'bg-purple-50 text-purple-600 dark:bg-purple-950/50 dark:text-purple-400',
        },
        {
            key: 'admins',
            label: t('employees.stats.admins', 'Admins & Owners'),
            icon: ShieldCheck,
            valueClass: 'text-amber-600 dark:text-amber-400',
            iconContainerClass:
                'bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400',
            cardClass: 'col-span-2 sm:col-span-1',
        },
    ];

    return (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-5">
            {items.map((item) => {
                const Icon = item.icon;

                return (
                    <Card
                        key={item.key}
                        className={cn(
                            'border-border/60 shadow-xs transition-shadow hover:shadow-md',
                            item.cardClass,
                        )}
                    >
                        <CardContent className="flex items-center justify-between gap-3 p-4 sm:p-5">
                            <div className="min-w-0">
                                <p className="truncate text-xs font-medium text-muted-foreground">
                                    {item.label}
                                </p>
                                <h3
                                    className={cn(
                                        'mt-1 text-2xl font-bold tabular-nums',
                                        item.valueClass,
                                    )}
                                >
                                    {stats[item.key]}
                                </h3>
                            </div>
                            <div
                                className={cn(
                                    'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl',
                                    item.iconContainerClass,
                                )}
                            >
                                <Icon className="h-5 w-5" />
                            </div>
                        </CardContent>
                    </Card>
                );
            })}
        </div>
    );
}
