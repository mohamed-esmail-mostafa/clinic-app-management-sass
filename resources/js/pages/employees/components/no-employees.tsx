import { UserPlus, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import useImport from '@/hooks/use-import';

interface NoEmployeesProps {
    hasEmployees: boolean;
    onAddEmployee: () => void;
    onResetFilters: () => void;
}

export default function NoEmployees({
    hasEmployees,
    onAddEmployee,
    onResetFilters,
}: NoEmployeesProps) {
    const { t } = useImport();

    return (
        <Card className="border-2 border-dashed border-border/70">
            <CardContent className="px-4 py-14 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
                    <Users className="h-8 w-8" />
                </div>

                <h3 className="text-lg font-semibold text-foreground">
                    {!hasEmployees
                        ? t(
                              'employees.empty_title',
                              'No employees registered yet',
                          )
                        : t(
                              'employees.no_search_results',
                              'No employees match your search',
                          )}
                </h3>

                <p className="mx-auto mt-1 max-w-md text-sm text-muted-foreground">
                    {!hasEmployees
                        ? t(
                              'employees.empty_subtitle',
                              'Start assembling your team by adding doctors, nurses, receptionists, or staff to this clinic.',
                          )
                        : t(
                              'employees.no_search_subtitle',
                              'Try adjusting your search query or reset the role filter to view all staff members.',
                          )}
                </p>

                <div className="mt-6">
                    {!hasEmployees ? (
                        <Button
                            type="button"
                            onClick={onAddEmployee}
                            className="gap-2"
                        >
                            <UserPlus className="h-4 w-4" />
                            {t(
                                'employees.add_first_employee',
                                'Add First Employee',
                            )}
                        </Button>
                    ) : (
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onResetFilters}
                        >
                            {t('common.reset_filters', 'Reset Filters')}
                        </Button>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
