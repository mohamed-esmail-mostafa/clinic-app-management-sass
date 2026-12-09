import { router } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import { toast } from 'sonner';
import { destroy_employee } from '@/actions/App/Http/Controllers/UserController';
import useAuthClinics from '@/hooks/use-auth-clinics';
import useImport from '@/hooks/use-import';
import type { Clinic } from '@/types/clinic';
import type { ClinicEmployee, EmployeeStats } from '@/types/employee';
import { getEmployeeRoleCategory } from '../utils/employee-roles';

export function useEmployees(
    employees: ClinicEmployee[],
    serverClinic?: Pick<Clinic, 'slug'> | null,
) {
    const { t } = useImport();
    const { authClinic } = useAuthClinics();

    const clinicSlug = serverClinic?.slug ?? authClinic?.slug ?? '';

    const [searchTerm, setSearchTerm] = useState('');
    const [selectedRole, setSelectedRole] = useState<string>('all');

    const [isFormModalOpen, setIsFormModalOpen] = useState(false);
    const [editingEmployee, setEditingEmployee] =
        useState<ClinicEmployee | null>(null);
    const [deletingEmployee, setDeletingEmployee] =
        useState<ClinicEmployee | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);

    const hasActiveFilters = searchTerm.trim() !== '' || selectedRole !== 'all';

    const stats: EmployeeStats = useMemo(() => {
        const result: EmployeeStats = {
            total: employees.length,
            doctors: 0,
            nurses: 0,
            receptionists: 0,
            admins: 0,
        };

        for (const emp of employees) {
            const category = getEmployeeRoleCategory(emp.role);

            if (category === 'doctor') {
                result.doctors += 1;
            } else if (category === 'nurse') {
                result.nurses += 1;
            } else if (category === 'receptionist') {
                result.receptionists += 1;
            } else if (category === 'admin') {
                result.admins += 1;
            }
        }

        return result;
    }, [employees]);

    const filteredEmployees = useMemo(() => {
        const query = searchTerm.toLowerCase().trim();

        return employees.filter((emp) => {
            const user = emp.user;
            const matchesSearch =
                !query ||
                (user?.name || '').toLowerCase().includes(query) ||
                (user?.email || '').toLowerCase().includes(query) ||
                (user?.phone || '').toLowerCase().includes(query) ||
                (emp.role?.name || '').toLowerCase().includes(query);

            const matchesRole =
                selectedRole === 'all' ||
                String(emp.role_id) === selectedRole ||
                emp.role?.slug === selectedRole;

            return matchesSearch && matchesRole;
        });
    }, [employees, searchTerm, selectedRole]);

    const clearFilters = () => {
        setSearchTerm('');
        setSelectedRole('all');
    };

    const handleOpenCreate = () => {
        setEditingEmployee(null);
        setIsFormModalOpen(true);
    };

    const handleOpenEdit = (employee: ClinicEmployee) => {
        setEditingEmployee(employee);
        setIsFormModalOpen(true);
    };

    const handleCloseFormModal = () => {
        setIsFormModalOpen(false);
        setEditingEmployee(null);
    };

    const handleConfirmDelete = () => {
        if (!deletingEmployee || !clinicSlug) {
            if (!clinicSlug) {
                toast.error(
                    t('employees.errors.no_clinic', 'Clinic slug not found.'),
                );
            }

            return;
        }

        setIsDeleting(true);
        router.delete(
            destroy_employee.url({
                slug: clinicSlug,
                user: deletingEmployee.user_id,
            }),
            {
                preserveScroll: true,
                onSuccess: () => {
                    toast.success(
                        t(
                            'employees.deleted_success',
                            'Employee removed from clinic.',
                        ),
                    );
                    setDeletingEmployee(null);
                },
                onError: (errors) => {
                    const firstError = Object.values(errors)[0];
                    toast.error(
                        typeof firstError === 'string'
                            ? firstError
                            : t(
                                  'employees.errors.delete_failed',
                                  'Failed to remove employee',
                              ),
                    );
                },
                onFinish: () => setIsDeleting(false),
            },
        );
    };

    return {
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
    };
}
