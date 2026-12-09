import { Search, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import useImport from '@/hooks/use-import';
import type { Role } from '@/types/role';

interface FilterSearchProps {
    searchTerm: string;
    onSearchChange: (value: string) => void;
    selectedRole: string;
    onRoleChange: (value: string) => void;
    roles: Role[];
    totalCount: number;
    hasActiveFilters: boolean;
    onClearFilters: () => void;
}

export default function FilterSearch({
    searchTerm,
    onSearchChange,
    selectedRole,
    onRoleChange,
    roles,
    totalCount,
    hasActiveFilters,
    onClearFilters,
}: FilterSearchProps) {
    const { t, isRtl } = useImport();

    const selectedRoleName =
        roles.find((role) => String(role.id) === selectedRole)?.name ??
        selectedRole;

    return (
        <Card className="border-border/60 shadow-xs">
            <CardContent className="p-3.5 sm:p-4">
                <div className="flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
                    <div className="relative min-w-0 flex-1">
                        <Search
                            className={`pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground ${
                                isRtl ? 'right-3' : 'left-3'
                            }`}
                        />
                        <Input
                            type="search"
                            value={searchTerm}
                            onChange={(e) => onSearchChange(e.target.value)}
                            placeholder={t(
                                'employees.search_placeholder',
                                'Search by name, email, phone or role...',
                            )}
                            aria-label={t(
                                'employees.search_placeholder',
                                'Search by name, email, phone or role...',
                            )}
                            className={isRtl ? 'pr-9 pl-9' : 'pr-9 pl-9'}
                        />
                        {searchTerm && (
                            <button
                                type="button"
                                onClick={() => onSearchChange('')}
                                aria-label={t('common.clear', 'Clear search')}
                                className={`absolute top-1/2 -translate-y-1/2 rounded-sm p-0.5 text-muted-foreground transition-colors hover:text-foreground ${
                                    isRtl ? 'left-2.5' : 'right-2.5'
                                }`}
                            >
                                <X className="h-3.5 w-3.5" />
                            </button>
                        )}
                    </div>

                    <div className="w-full shrink-0 sm:w-56">
                        <Select
                            value={selectedRole}
                            onValueChange={onRoleChange}
                        >
                            <SelectTrigger
                                aria-label={t(
                                    'employees.filter_by_role',
                                    'Filter by Role',
                                )}
                            >
                                <SelectValue
                                    placeholder={t(
                                        'employees.filter_by_role',
                                        'Filter by Role',
                                    )}
                                />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">
                                    {t('employees.all_roles', 'All Roles')} (
                                    {totalCount})
                                </SelectItem>
                                {roles.map((role) => (
                                    <SelectItem
                                        key={role.id}
                                        value={String(role.id)}
                                    >
                                        {role.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                {hasActiveFilters && (
                    <div className="mt-3 flex flex-wrap items-center gap-2 border-t pt-3 text-xs text-muted-foreground">
                        <span>
                            {t('common.active_filters', 'Active filters:')}
                        </span>
                        {searchTerm.trim() !== '' && (
                            <Badge
                                variant="secondary"
                                className="gap-1.5 font-normal"
                            >
                                <span>&ldquo;{searchTerm.trim()}&rdquo;</span>
                                <button
                                    type="button"
                                    onClick={() => onSearchChange('')}
                                    aria-label={t(
                                        'common.clear',
                                        'Clear search',
                                    )}
                                    className="rounded-xs hover:text-foreground"
                                >
                                    <X className="h-3 w-3" />
                                </button>
                            </Badge>
                        )}
                        {selectedRole !== 'all' && (
                            <Badge
                                variant="secondary"
                                className="gap-1.5 font-normal"
                            >
                                <span>{selectedRoleName}</span>
                                <button
                                    type="button"
                                    onClick={() => onRoleChange('all')}
                                    aria-label={t(
                                        'common.clear',
                                        'Clear role filter',
                                    )}
                                    className="rounded-xs hover:text-foreground"
                                >
                                    <X className="h-3 w-3" />
                                </button>
                            </Badge>
                        )}
                        <Button
                            type="button"
                            variant="link"
                            size="sm"
                            onClick={onClearFilters}
                            className="h-auto p-0 text-xs text-primary"
                        >
                            {t('common.clear_all', 'Clear all')}
                        </Button>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
