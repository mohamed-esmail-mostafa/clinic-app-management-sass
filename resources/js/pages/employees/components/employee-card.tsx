import {
    Calendar,
    Check,
    Copy,
    Mail,
    Pencil,
    Phone,
    Trash2,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import useAuth from '@/hooks/use-auth';
import { useClipboard } from '@/hooks/use-clipboard';
import useImport from '@/hooks/use-import';
import { useInitials } from '@/hooks/use-initials';
import { cn } from '@/lib/utils';
import type { ClinicEmployee } from '@/types/employee';
import {
    formatEmployeeJoinedDate,
    getEmployeeRoleCategory,
    ROLE_VISUAL_CONFIG,
} from '../utils/employee-roles';
import EmployeeRoleBadge from './employee-role-badge';

interface EmployeeCardProps {
    employee: ClinicEmployee;
    onEdit: (employee: ClinicEmployee) => void;
    onDelete: (employee: ClinicEmployee) => void;
}

export default function EmployeeCard({
    employee,
    onEdit,
    onDelete,
}: EmployeeCardProps) {
    const { t, i18n } = useImport();
    const { auth } = useAuth();
    const getInitials = useInitials();
    const [, copyToClipboard] = useClipboard();
    const [copied, setCopied] = useState(false);

    const user = employee.user;
    const isCurrentUser = Boolean(
        auth?.user?.id && user?.id && auth.user.id === user.id,
    );
    const roleCategory = getEmployeeRoleCategory(employee.role);
    const roleConfig = ROLE_VISUAL_CONFIG[roleCategory];

    useEffect(() => {
        if (!copied) {
            return;
        }

        const timer = setTimeout(() => setCopied(false), 2000);

        return () => clearTimeout(timer);
    }, [copied]);

    const handleCopyEmail = async (email: string) => {
        const ok = await copyToClipboard(email);

        if (ok) {
            setCopied(true);
            toast.success(t('common.copied', 'Email copied to clipboard'));
        }
    };

    const displayName =
        user?.name || t('employees.unknown_user', 'Unknown Staff');

    return (
        <Card className="group relative flex flex-col justify-between overflow-hidden border-border/60 shadow-xs transition-all duration-200 hover:border-primary/40 hover:shadow-md">
            <div className={cn('h-1 w-full', roleConfig.accentBarClass)} />

            <CardContent className="flex h-full flex-col justify-between gap-4 p-5">
                {/* Header: Avatar, Name, Self Badge & Role */}
                <div className="flex items-start gap-3.5">
                    <Avatar className="h-12 w-12 shrink-0 border border-border shadow-xs">
                        {user?.avatar && (
                            <AvatarImage src={user.avatar} alt={displayName} />
                        )}
                        <AvatarFallback className="bg-primary/10 text-sm font-bold text-primary">
                            {getInitials(displayName) || 'EM'}
                        </AvatarFallback>
                    </Avatar>

                    <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                            <h3
                                className="truncate text-base font-semibold text-foreground"
                                title={displayName}
                            >
                                {displayName}
                            </h3>
                            {isCurrentUser && (
                                <Badge
                                    variant="outline"
                                    className="border-primary/25 bg-primary/10 px-1.5 py-0 text-[10px] font-medium text-primary"
                                >
                                    {t('common.you', 'You')}
                                </Badge>
                            )}
                        </div>

                        <div className="mt-1.5">
                            <EmployeeRoleBadge role={employee.role} />
                        </div>
                    </div>
                </div>

                {/* Contact & Meta */}
                <div className="space-y-2.5 border-t border-border/50 pt-3 text-xs">
                    <div className="flex items-center justify-between gap-2 text-muted-foreground">
                        <span className="flex min-w-0 items-center gap-2">
                            <Mail className="h-3.5 w-3.5 shrink-0 text-muted-foreground/70" />
                            {user?.email ? (
                                <a
                                    href={`mailto:${user.email}`}
                                    className="truncate transition-colors hover:text-foreground hover:underline"
                                    title={user.email}
                                >
                                    {user.email}
                                </a>
                            ) : (
                                <span className="text-muted-foreground/60 italic">
                                    —
                                </span>
                            )}
                        </span>

                        {user?.email && (
                            <button
                                type="button"
                                onClick={() => handleCopyEmail(user.email)}
                                className="shrink-0 rounded-md p-1 text-muted-foreground/80 transition-colors hover:bg-muted hover:text-primary"
                                title={t('common.copy_email', 'Copy email')}
                                aria-label={t(
                                    'common.copy_email',
                                    'Copy email',
                                )}
                            >
                                {copied ? (
                                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                                ) : (
                                    <Copy className="h-3.5 w-3.5" />
                                )}
                            </button>
                        )}
                    </div>

                    <div className="flex items-center gap-2 text-muted-foreground">
                        <Phone className="h-3.5 w-3.5 shrink-0 text-muted-foreground/70" />
                        {user?.phone ? (
                            <a
                                href={`tel:${user.phone}`}
                                dir="ltr"
                                className="font-mono transition-colors hover:text-foreground hover:underline"
                            >
                                {user.phone}
                            </a>
                        ) : (
                            <span className="text-muted-foreground/60 italic">
                                {t('employees.no_phone', 'No phone provided')}
                            </span>
                        )}
                    </div>

                    <div className="flex items-center gap-2 pt-0.5 text-[11px] text-muted-foreground/80">
                        <Calendar className="h-3.5 w-3.5 shrink-0 text-muted-foreground/60" />
                        <span>
                            {t('employees.joined', 'Joined')}:{' '}
                            {formatEmployeeJoinedDate(
                                employee.created_at,
                                i18n.language,
                            )}
                        </span>
                    </div>
                </div>

                {/* Footer Actions */}
                <div className="flex items-center justify-end gap-2 border-t border-border/50 pt-3">
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => onEdit(employee)}
                        className="h-8 gap-1.5 text-xs"
                    >
                        <Pencil className="h-3.5 w-3.5" />
                        {t('common.edit', 'Edit')}
                    </Button>
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        disabled={isCurrentUser}
                        onClick={() => onDelete(employee)}
                        className="h-8 px-2.5 text-xs text-destructive hover:bg-destructive/10 hover:text-destructive disabled:opacity-40"
                        title={
                            isCurrentUser
                                ? t(
                                      'employees.cannot_remove_self',
                                      'You cannot remove yourself',
                                  )
                                : t('common.delete', 'Remove')
                        }
                        aria-label={
                            isCurrentUser
                                ? t(
                                      'employees.cannot_remove_self',
                                      'You cannot remove yourself',
                                  )
                                : t(
                                      'employees.dialog.delete_title',
                                      'Remove Employee',
                                  )
                        }
                    >
                        <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
