import { Head } from '@inertiajs/react';
import { UserPlus, Users } from 'lucide-react';
import PageHeader from '@/components/shared/page-header';
import { Button } from '@/components/ui/button';
import useImport from '@/hooks/use-import';
import ClinicLayout from '@/layouts/clinic-layout';
import type { Clinic } from '@/types/clinic';
import type { ClinicEmployee } from '@/types/employee';
import type { Role } from '@/types/role';
import EmployeeCard from './components/employee-card';
import EmployeeDeleteModal from './components/employee-delete-modal';
import EmployeeFormModal from './components/employee-form-modal';
import EmployeesStats from './components/employees-stats';
import FilterSearch from './components/filter-search';
import NoEmployees from './components/no-employees';
import { useEmployees } from './hooks/use-employees';

interface EmployeesPageProps {
    clinic?: Pick<Clinic, 'slug'> | null;
    employees?: ClinicEmployee[];
    roles?: Role[];
}

export default function EmployeesPage({
    clinic,
    employees = [],
    roles = [],
}: EmployeesPageProps) {
    const { t } = useImport();
    const {
        clinicSlug,
        stats,
        searchTerm,
        setSearchTerm,
        selectedRole,
        setSelectedRole,
        hasActiveFilters,
        clearFilters,
        filteredEmployees,
        isFormModalOpen,
        editingEmployee,
        deletingEmployee,
        setDeletingEmployee,
        isDeleting,
        handleOpenCreate,
        handleOpenEdit,
        handleCloseFormModal,
        handleConfirmDelete,
    } = useEmployees(employees, clinic);

    const pageTitle = t('employees.title', 'Clinic Employees');

    return (
        <ClinicLayout title={pageTitle}>
            <Head title={pageTitle} />

            <div className="mx-auto max-w-7xl space-y-6">
                <PageHeader
                    icon={<Users className="h-7 w-7 shrink-0 text-primary" />}
                    title={pageTitle}
                    subtitle={t(
                        'employees.subtitle',
                        'Manage your clinic medical staff, receptionists, administrators, and assign roles.',
                    )}
                    count={employees.length}
                >
                    <Button
                        type="button"
                        onClick={handleOpenCreate}
                        className="w-full gap-2 shadow-xs sm:w-auto"
                    >
                        <UserPlus className="h-4 w-4" />
                        {t('employees.add_employee', 'Add Employee')}
                    </Button>
                </PageHeader>

                <EmployeesStats stats={stats} />

                <FilterSearch
                    searchTerm={searchTerm}
                    onSearchChange={setSearchTerm}
                    selectedRole={selectedRole}
                    onRoleChange={setSelectedRole}
                    roles={roles}
                    totalCount={employees.length}
                    hasActiveFilters={hasActiveFilters}
                    onClearFilters={clearFilters}
                />

                {filteredEmployees.length === 0 ? (
                    <NoEmployees
                        hasEmployees={employees.length > 0}
                        onAddEmployee={handleOpenCreate}
                        onResetFilters={clearFilters}
                    />
                ) : (
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                        {filteredEmployees.map((emp) => (
                            <EmployeeCard
                                key={emp.id}
                                employee={emp}
                                onEdit={handleOpenEdit}
                                onDelete={setDeletingEmployee}
                            />
                        ))}
                    </div>
                )}
            </div>

            <EmployeeFormModal
                open={isFormModalOpen}
                onClose={handleCloseFormModal}
                clinicSlug={clinicSlug}
                roles={roles}
                employee={editingEmployee}
            />

            <EmployeeDeleteModal
                employee={deletingEmployee}
                isDeleting={isDeleting}
                onClose={() => setDeletingEmployee(null)}
                onConfirm={handleConfirmDelete}
            />
        </ClinicLayout>
    );
}
