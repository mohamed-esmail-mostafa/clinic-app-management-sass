import React, { useState } from 'react';
import AdminLayout from '@/layouts/admin-layout';
import { ClinicType, ClinicTypeFormValues } from '@/types/clinic-type';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { router } from '@inertiajs/react';
import { toast } from 'sonner';
import useImport from '@/hooks/use-import';


export default function useClinicTypes({ clinicTypes }: { clinicTypes?: ClinicType[] }) {
    const { t, isRtl, tc } = useImport();
    const [searchTerm, setSearchTerm] = useState('');
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [editingClinicType, setEditingClinicType] = useState<ClinicType | null>(null);
    const [deletingClinicType, setDeletingClinicType] = useState<ClinicType | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);

    // Validation Schema using Yup
    const validationSchema = Yup.object({
        title_ar: Yup.string()
            .trim()
            .required(tc('required')),
        title_en: Yup.string()
            .trim()
            .required(tc('required')),
        is_active: Yup.boolean().default(true),
    });

    // Formik for Add/Edit ClinicType
    const formik = useFormik<ClinicTypeFormValues>({
        initialValues: {
            title_ar: editingClinicType?.title_ar || '',
            title_en: editingClinicType?.title_en || '',
            is_active: editingClinicType ? editingClinicType.is_active : true,
        },
        enableReinitialize: true,
        validationSchema,
        onSubmit: (values, { setSubmitting, resetForm }) => {
            if (editingClinicType) {
                // Update operation
                router.put(`/admin/clinic-types/${editingClinicType.id}`, values, {
                    onSuccess: () => {
                        toast.success(t('clinic_types.updated_success', 'Clinic type updated successfully!'));
                        handleCloseModal();
                    },
                    onError: (errors) => {
                        toast.error((Object.values(errors)[0] as string) || 'Error updating clinic type');
                    },
                    onFinish: () => setSubmitting(false),
                });
            } else {
                // Create operation
                router.post('/admin/clinic-types', values, {
                    onSuccess: () => {
                        toast.success(t('clinic_types.created_success', 'Clinic type created successfully!'));
                        handleCloseModal();
                        resetForm();
                    },
                    onError: (errors) => {
                        toast.error((Object.values(errors)[0] as string) || 'Error creating clinic type');
                    },
                    onFinish: () => setSubmitting(false),
                });
            }
        },
    });

    const handleOpenAdd = () => {
        setEditingClinicType(null);
        formik.resetForm({
            values: {
                title_ar: '',
                title_en: '',
                is_active: true,
            },
        });
        setIsAddModalOpen(true);
    };

    const handleOpenEdit = (type: ClinicType) => {
        setEditingClinicType(type);
        formik.setValues({
            title_ar: type.title_ar,
            title_en: type.title_en,
            is_active: type.is_active,
        });
        setIsAddModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsAddModalOpen(false);
        setEditingClinicType(null);
        formik.resetForm();
    };

    // Toggle Active Status
    const handleToggleStatus = (type: ClinicType) => {
        router.patch(`/admin/clinic-types/${type.id}/toggle-status`, {}, {
            onSuccess: () => {
                toast.success(t('clinic_types.status_updated', 'Clinic type status updated!'));
            },
            onError: () => {
                toast.error('Failed to update status');
            },
        });
    };

    // Confirm Delete
    const handleDeleteConfirm = () => {
        if (!deletingClinicType) return;
        setIsDeleting(true);

        router.delete(`/admin/clinic-types/${deletingClinicType.id}`, {
            onSuccess: () => {
                toast.success(t('clinic_types.deleted_success', 'Clinic type deleted successfully!'));
                setDeletingClinicType(null);
            },
            onError: () => {
                toast.error('Failed to delete clinic type');
            },
            onFinish: () => setIsDeleting(false),
        });
    };

    // Filtering clinic types
    const filteredClinicTypes = clinicTypes?.filter((type) => {
        const query = searchTerm.toLowerCase().trim();
        return (
            (type.title_ar && type.title_ar.toLowerCase().includes(query)) ||
            (type.title_en && type.title_en.toLowerCase().includes(query)) ||
            (type.slug && type.slug.toLowerCase().includes(query))
        );
    });

    const activeCount = clinicTypes?.filter((t) => t.is_active).length;
    const inactiveCount = clinicTypes?.filter((t) => !t.is_active).length;
    // const inactiveCount = clinicTypes?.length - activeCount;

    return {
        handleOpenAdd,
        inactiveCount,
        activeCount,
        searchTerm, 
        setSearchTerm, 
        isAddModalOpen, 
        handleCloseModal, 
        editingClinicType, 
        formik, 
        deletingClinicType,
        setIsDeleting, 
        handleDeleteConfirm, 
        isDeleting,
        filteredClinicTypes,
        handleOpenEdit,
        setDeletingClinicType,
        handleToggleStatus
    }
}
