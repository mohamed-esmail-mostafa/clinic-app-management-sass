import React, { useState } from 'react';
import AdminLayout from '@/layouts/admin-layout';
import { ClinicType } from '@/types/clinic-type';

import useImport from '@/hooks/use-import';

// UI Components
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';

// Icons
import {
    Plus,
    Pencil,
    Trash2,
    Search,
    Building2,
  
} from 'lucide-react';
import PageHeader from '@/components/shared/page-header';
import StatsOverview from './components/stats-overview';
import ClinicTypeDialog from './components/clinic-type-dialog';
import DeleteDialog from '@/components/ui/delete-dialog';
import useClinicTypes from './hooks/use-clinic-types';

interface Props {
    clinicTypes?: ClinicType[];
}

export default function ClinicTypesPage({ clinicTypes = [] }: Props) {
    const { t, isRtl, tc } = useImport();
    const {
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
    } = useClinicTypes({ clinicTypes })
    return (
        <AdminLayout title={t('clinic_types.title', 'Clinic Types')}>
            <div className="space-y-6">
                {/* Header Title & Add Button */}

                <PageHeader title={t('clinic_types.title')}
                    subtitle={t('clinic_types.subtitle')}
                >
                    <Button
                        onClick={handleOpenAdd}

                    >
                        <Plus size={18} />
                        <span>{t('clinic_types.add_new', 'Add Clinic Type')}</span>
                    </Button>
                </PageHeader>

                {/* Stats Overview */}
                <StatsOverview
                    inactiveCount={inactiveCount || 0}
                    activeCount={activeCount || 0}
                    clinicTypes={clinicTypes}
                />

                {/* Filter and Search Bar */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="relative w-full sm:w-80">
                        <Search
                            size={16}
                            className={`absolute top-1/2 -translate-y-1/2 text-gray-400 ${isRtl ? 'right-3' : 'left-3'
                                }`}
                        />
                        <Input
                            placeholder={t('clinic_types.search_placeholder', 'Search clinic types...')}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className={`${isRtl ? 'pr-9 pl-4' : 'pl-9 pr-4'} h-10 rounded-xl bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 focus:ring-primary`}
                        />
                    </div>
                </div>

                {/* Data Table */}
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-16">#</TableHead>
                            <TableHead>{t('clinic_types.title_ar', 'Arabic Title')}</TableHead>
                            <TableHead>{t('clinic_types.title_en', 'English Title')}</TableHead>
                            <TableHead>{t('clinic_types.slug', 'Slug')}</TableHead>
                            <TableHead>{t('common.status', 'Status')}</TableHead>
                            <TableHead className="text-end">{t('common.actions', 'Actions')}</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredClinicTypes && filteredClinicTypes?.length > 0  ? (
                            filteredClinicTypes?.map((type, idx) => (
                                <TableRow key={type.id}>
                                    <TableCell className="font-semibold text-gray-500">
                                        {idx + 1}
                                    </TableCell>

                                    <TableCell className="font-semibold text-gray-900 dark:text-gray-100">
                                        {type.title_ar || '-'}
                                    </TableCell>

                                    <TableCell className="text-gray-700 dark:text-gray-300">
                                        {type.title_en || '-'}
                                    </TableCell>

                                    <TableCell>
                                        <Badge
                                            variant="secondary"
                                            className="bg-secondary text-secondary-foreground font-mono text-[11px]"
                                        >
                                            {type.slug}
                                        </Badge>
                                    </TableCell>

                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <Switch
                                                checked={type.is_active}
                                                onCheckedChange={() => handleToggleStatus(type)}
                                            />
                                            <Badge
                                                className={
                                                    type.is_active
                                                        ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/50'
                                                        : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400 border-gray-200 dark:border-gray-700'
                                                }
                                            >
                                                {type.is_active
                                                    ? t('clinic_types.active', 'Active')
                                                    : t('clinic_types.inactive', 'Inactive')}
                                            </Badge>
                                        </div>
                                    </TableCell>

                                    <TableCell className="text-end">
                                        <div className="flex items-center justify-end gap-2">
                                            <Button
                                                size="sm"
                                                variant="ghost"
                                                onClick={() => handleOpenEdit(type)}
                                                className="h-8 w-8 p-0 text-gray-600 hover:text-primary hover:bg-primary/10 rounded-lg"
                                                title={t('clinic_types.edit', 'Edit')}
                                            >
                                                <Pencil size={15} />
                                            </Button>

                                            <Button
                                                size="sm"
                                                variant="ghost"
                                                onClick={() => setDeletingClinicType(type)}
                                                className="h-8 w-8 p-0 text-gray-600 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-lg"
                                                title={t('clinic_types.delete', 'Delete')}
                                            >
                                                <Trash2 size={15} />
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={6} className="h-32 text-center text-gray-400">
                                    <div className="flex flex-col items-center justify-center gap-2">
                                        <Building2 size={32} className="text-gray-300 dark:text-gray-700" />
                                        <span>{t('clinic_types.no_clinic_types', 'No clinic types found.')}</span>
                                    </div>
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>

                {/* Create / Edit Modal */}
                <ClinicTypeDialog
                    isAddModalOpen={isAddModalOpen}
                    handleCloseModal={handleCloseModal}
                    editingClinicType={editingClinicType}
                    formik={formik}
                />

                {/* Delete Confirmation Modal */}

                <DeleteDialog
                    showDeleteDialog={!!deletingClinicType}
                    setshowDeleteDialog={setIsDeleting}
                    handleDelete={handleDeleteConfirm}
                    processing={isDeleting}
                />
            </div>
        </AdminLayout>
    );
}
