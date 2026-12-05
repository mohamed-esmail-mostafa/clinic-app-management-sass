import React from 'react'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import useImport from '@/hooks/use-import';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import InputError from '@/components/input-error';

export default function ClinicTypeDialog({ isAddModalOpen, handleCloseModal, editingClinicType, formik }: any) {
    const { t, tc } = useImport()
    return (
        <Dialog open={isAddModalOpen} onOpenChange={handleCloseModal}>
            <DialogContent className="sm:max-w-md rounded-2xl bg-white dark:bg-gray-900">
                <DialogHeader>
                    <DialogTitle className="text-lg font-bold text-gray-900 dark:text-gray-100">
                        {editingClinicType
                            ? t('clinic_types.edit', 'Edit Clinic Type')
                            : t('clinic_types.add_new', 'Add Clinic Type')}
                    </DialogTitle>

                </DialogHeader>

                <form onSubmit={formik.handleSubmit} className="space-y-4 py-2">
                    {/* Arabic Title */}
                    <div className="space-y-1.5">
                        <Label htmlFor="title_ar" className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                            {t('clinic_types.title_ar', 'Arabic Title')} <span className="text-rose-500">*</span>
                        </Label>
                        <Input
                            id="title_ar"
                            name="title_ar"
                            placeholder="مثال: عيادة تخصصية"
                            dir="rtl"
                            value={formik.values.title_ar}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}

                        />
                        {formik.touched.title_ar && formik.errors.title_ar && (
                            <InputError message={formik.errors.title_ar} />
                        )}
                    </div>

                    {/* English Title */}
                    <div className="space-y-1.5">
                        <Label htmlFor="title_en" className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                            {t('clinic_types.title_en', 'English Title')} <span className="text-rose-500">*</span>
                        </Label>
                        <Input
                            id="title_en"
                            name="title_en"
                            placeholder="e.g. Specialized Clinic"
                            dir="ltr"
                            value={formik.values.title_en}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}

                        />
                        {formik.touched.title_en && formik.errors.title_en && (
                            <InputError message={formik.errors.title_en} />
                        )}
                    </div>

                    {/* Active Switch */}
                    <div className="flex items-center justify-between pt-2">
                        <div className="space-y-0.5">
                            <Label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                                {t('clinic_types.is_active', 'Active Status')}
                            </Label>

                        </div>
                        <Switch
                            checked={formik.values.is_active}
                            onCheckedChange={(checked) => formik.setFieldValue('is_active', checked)}
                        />
                    </div>

                    <DialogFooter className="pt-4 gap-2">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={handleCloseModal}
                            className="rounded-xl border-gray-200 dark:border-gray-800"
                        >
                            {tc('cancel')}
                        </Button>
                        <Button
                            type="submit"
                            disabled={formik.isSubmitting}
                            className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl font-medium"
                        >
                            {formik.isSubmitting
                                ? tc('processing')
                                : tc('save')}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}
