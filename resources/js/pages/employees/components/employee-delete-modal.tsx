import { Trash2 } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import useImport from '@/hooks/use-import';
import { useInitials } from '@/hooks/use-initials';
import type { ClinicEmployee } from '@/types/employee';

interface EmployeeDeleteModalProps {
    employee: ClinicEmployee | null;
    isDeleting: boolean;
    onClose: () => void;
    onConfirm: () => void;
}

export default function EmployeeDeleteModal({
    employee,
    isDeleting,
    onClose,
    onConfirm,
}: EmployeeDeleteModalProps) {
    const { t } = useImport();
    const getInitials = useInitials();

    const displayName =
        employee?.user?.name || t('employees.unknown_user', 'Unknown Staff');

    return (
        <Dialog
            open={Boolean(employee)}
            onOpenChange={(open) => {
                if (!open && !isDeleting) {
                    onClose();
                }
            }}
        >
            <DialogContent className="sm:max-w-[420px]">
                <DialogHeader>
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-destructive/10 text-destructive">
                            <Trash2 className="h-5 w-5" />
                        </div>
                        <div>
                            <DialogTitle className="text-lg">
                                {t(
                                    'employees.dialog.delete_title',
                                    'Remove Employee',
                                )}
                            </DialogTitle>
                            <DialogDescription className="text-xs">
                                {t(
                                    'employees.dialog.delete_subtitle',
                                    'Confirm employee removal from this clinic',
                                )}
                            </DialogDescription>
                        </div>
                    </div>
                </DialogHeader>

                <div className="space-y-3 py-2 text-sm text-muted-foreground">
                    <p>
                        {t(
                            'employees.delete_confirm_text',
                            "Are you sure you want to remove this employee from the clinic? They will lose access to this clinic's patient files, appointments, and dashboard.",
                        )}
                    </p>

                    {employee && (
                        <div className="flex items-center gap-3 rounded-xl border bg-muted/50 p-3">
                            <Avatar className="h-10 w-10 border shadow-xs">
                                {employee.user?.avatar && (
                                    <AvatarImage
                                        src={employee.user.avatar}
                                        alt={displayName}
                                    />
                                )}
                                <AvatarFallback className="text-xs font-semibold">
                                    {getInitials(displayName) || 'EM'}
                                </AvatarFallback>
                            </Avatar>
                            <div className="min-w-0">
                                <p className="truncate font-semibold text-foreground">
                                    {displayName}
                                </p>
                                <p className="truncate text-xs text-muted-foreground">
                                    {employee.user?.email}
                                    {employee.role?.name
                                        ? ` • ${employee.role.name}`
                                        : ''}
                                </p>
                            </div>
                        </div>
                    )}
                </div>

                <DialogFooter className="gap-2 pt-2">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={onClose}
                        disabled={isDeleting}
                    >
                        {t('common.cancel', 'Cancel')}
                    </Button>
                    <Button
                        type="button"
                        variant="destructive"
                        onClick={onConfirm}
                        disabled={isDeleting}
                        className="gap-2"
                    >
                        {isDeleting ? (
                            <>
                                <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-r-transparent" />
                                {t('common.removing', 'Removing...')}
                            </>
                        ) : (
                            <>
                                <Trash2 className="h-4 w-4" />
                                {t(
                                    'employees.confirm_remove',
                                    'Remove from Clinic',
                                )}
                            </>
                        )}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
