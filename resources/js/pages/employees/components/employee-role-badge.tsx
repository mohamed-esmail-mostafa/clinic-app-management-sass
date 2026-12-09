import { Badge } from '@/components/ui/badge';
import useImport from '@/hooks/use-import';
import { cn } from '@/lib/utils';
import type { Role } from '@/types/role';
import {
    getEmployeeRoleCategory,
    ROLE_VISUAL_CONFIG,
} from '../utils/employee-roles';

interface EmployeeRoleBadgeProps {
    role?: Role | null;
    className?: string;
}

export default function EmployeeRoleBadge({
    role,
    className,
}: EmployeeRoleBadgeProps) {
    const { t } = useImport();

    if (!role) {
        return (
            <Badge variant="outline" className={cn('text-xs', className)}>
                {t('employees.roles.member', 'Staff Member')}
            </Badge>
        );
    }

    const category = getEmployeeRoleCategory(role);
    const config = ROLE_VISUAL_CONFIG[category];
    const Icon = config.icon;

    return (
        <span
            className={cn(
                'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium',
                config.badgeClass,
                className,
            )}
        >
            <Icon className={cn('h-3.5 w-3.5 shrink-0', config.iconClass)} />
            <span className="truncate">{role.name}</span>
        </span>
    );
}
