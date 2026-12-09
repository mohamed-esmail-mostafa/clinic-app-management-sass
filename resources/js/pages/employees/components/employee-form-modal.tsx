import { router } from '@inertiajs/react';
import { useFormik } from 'formik';
import type { LucideIcon } from 'lucide-react';
import {
    Eye,
    EyeOff,
    KeyRound,
    Lock,
    Mail,
    Pencil,
    Phone,
    User as UserIcon,
    UserPlus,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { toast } from 'sonner';
import * as Yup from 'yup';
import {
    store_employee,
    update_employee,
} from '@/actions/App/Http/Controllers/UserController';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import useImport from '@/hooks/use-import';
import type { ClinicEmployee, EmployeeFormValues } from '@/types/employee';
import type { Role } from '@/types/role';

interface EmployeeFormModalProps {
    open: boolean;
    onClose: () => void;
    clinicSlug: string;
    roles: Role[];
    employee: ClinicEmployee | null;
}

interface IconInputFieldProps {
    id: string;
    name: string;
    label: string;
    icon: LucideIcon;
    isRtl: boolean;
    required?: boolean;
    hint?: string;
    optionalBadge?: string;
    error?: string;
    type?: string;
    placeholder?: string;
    autoComplete?: string;
    value: string;
    onChange: React.ChangeEventHandler<HTMLInputElement>;
    onBlur: React.FocusEventHandler<HTMLInputElement>;
    trailing?: React.ReactNode;
}

function IconInputField({
    id,
    name,
    label,
    icon: Icon,
    isRtl,
    required = false,
    hint,
    optionalBadge,
    error,
    type = 'text',
    placeholder,
    autoComplete,
    value,
    onChange,
    onBlur,
    trailing,
}: IconInputFieldProps) {
    const paddingClass = trailing
        ? 'pl-9 pr-9'
        : isRtl
          ? 'pr-9 pl-3'
          : 'pl-9 pr-3';

    return (
        <div className="space-y-1.5">
            <Label
                htmlFor={id}
                className="flex items-center justify-between text-xs font-medium"
            >
                <span>
                    {label}{' '}
                    {required && <span className="text-destructive">*</span>}
                </span>
                {optionalBadge && (
                    <span className="text-[11px] font-normal text-muted-foreground">
                        ({optionalBadge})
                    </span>
                )}
            </Label>

            <div className="relative">
                <Icon
                    className={`pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground ${
                        isRtl ? 'right-3' : 'left-3'
                    }`}
                />
                <Input
                    id={id}
                    name={name}
                    type={type}
                    placeholder={placeholder}
                    autoComplete={autoComplete}
                    value={value}
                    onChange={onChange}
                    onBlur={onBlur}
                    aria-invalid={Boolean(error)}
                    className={paddingClass}
                />
                {trailing}
            </div>

            {hint && (
                <p className="text-[11px] text-muted-foreground">{hint}</p>
            )}
            {error && <InputError message={error} className="text-xs" />}
        </div>
    );
}

export default function EmployeeFormModal({
    open,
    onClose,
    clinicSlug,
    roles,
    employee,
}: EmployeeFormModalProps) {
    const { t, isRtl } = useImport();
    const [showPassword, setShowPassword] = useState(false);

    const isEditing = Boolean(employee);

    const validationSchema = useMemo(
        () =>
            Yup.object().shape({
                name: Yup.string()
                    .trim()
                    .required(t('common.required', 'Full name is required')),
                email: Yup.string()
                    .trim()
                    .email(t('common.invalid_email', 'Invalid email address'))
                    .required(t('common.required', 'Email is required')),
                phone: Yup.string().nullable(),
                role_id: Yup.string().required(
                    t('common.required', 'Please select a role'),
                ),
                password: isEditing
                    ? Yup.string()
                          .nullable()
                          .test(
                              'min-len-if-filled',
                              t(
                                  'common.min_characters',
                                  'Password must be at least 8 characters',
                              ),
                              (val) => !val || val.length >= 8,
                          )
                    : Yup.string()
                          .min(
                              8,
                              t(
                                  'common.min_characters',
                                  'Password must be at least 8 characters',
                              ),
                          )
                          .required(
                              t('common.required', 'Password is required'),
                          ),
            }),
        [isEditing, t],
    );

    const formik = useFormik<EmployeeFormValues>({
        initialValues: {
            name: employee?.user?.name ?? '',
            email: employee?.user?.email ?? '',
            phone: employee?.user?.phone ?? '',
            role_id: employee
                ? String(employee.role_id)
                : roles.length > 0
                  ? String(roles[0].id)
                  : '',
            password: '',
        },
        enableReinitialize: true,
        validationSchema,
        onSubmit: (values, { setSubmitting, setErrors, resetForm }) => {
            if (!clinicSlug) {
                toast.error(
                    t('employees.errors.no_clinic', 'Clinic slug not found.'),
                );
                setSubmitting(false);

                return;
            }

            const onError = (errors: Record<string, string>) => {
                setErrors(errors);
                const firstError = Object.values(errors)[0];
                toast.error(
                    firstError ||
                        t(
                            isEditing
                                ? 'employees.errors.update_failed'
                                : 'employees.errors.add_failed',
                            isEditing
                                ? 'Failed to update employee'
                                : 'Failed to add employee',
                        ),
                );
            };

            if (employee) {
                const payload: Record<string, string | null> = {
                    name: values.name.trim(),
                    email: values.email.trim(),
                    phone: values.phone.trim() || null,
                    role_id: values.role_id,
                };

                if (values.password.trim().length > 0) {
                    payload.password = values.password;
                }

                router.put(
                    update_employee.url({
                        slug: clinicSlug,
                        user: employee.user_id,
                    }),
                    payload,
                    {
                        preserveScroll: true,
                        onSuccess: () => {
                            toast.success(
                                t(
                                    'employees.updated_success',
                                    'Employee details updated successfully!',
                                ),
                            );
                            resetForm();
                            setShowPassword(false);
                            onClose();
                        },
                        onError,
                        onFinish: () => setSubmitting(false),
                    },
                );

                return;
            }

            router.post(
                store_employee.url(clinicSlug),
                {
                    mode: 'new',
                    name: values.name.trim(),
                    email: values.email.trim(),
                    phone: values.phone.trim() || null,
                    password: values.password,
                    role_id: values.role_id,
                },
                {
                    preserveScroll: true,
                    onSuccess: () => {
                        toast.success(
                            t(
                                'employees.created_success',
                                'Employee added successfully!',
                            ),
                        );
                        resetForm();
                        setShowPassword(false);
                        onClose();
                    },
                    onError,
                    onFinish: () => setSubmitting(false),
                },
            );
        },
    });

    const handleOpenChange = (nextOpen: boolean) => {
        if (!nextOpen) {
            formik.resetForm();
            setShowPassword(false);
            onClose();
        }
    };

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogContent className="sm:max-w-[490px]">
                <DialogHeader>
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                            {isEditing ? (
                                <Pencil className="h-5 w-5" />
                            ) : (
                                <UserPlus className="h-5 w-5" />
                            )}
                        </div>
                        <div className="min-w-0">
                            <DialogTitle className="text-lg">
                                {isEditing
                                    ? t(
                                          'employees.dialog.edit_title',
                                          'Edit Employee',
                                      )
                                    : t(
                                          'employees.dialog.add_title',
                                          'Add Clinic Employee',
                                      )}
                            </DialogTitle>
                            <DialogDescription className="text-xs">
                                {isEditing
                                    ? t(
                                          'employees.dialog.edit_subtitle',
                                          'Update staff profile information and clinic role assignment.',
                                      )
                                    : t(
                                          'employees.dialog.add_subtitle',
                                          'Register a new employee account and assign their clinic role.',
                                      )}
                            </DialogDescription>
                        </div>
                    </div>
                </DialogHeader>

                <form
                    onSubmit={formik.handleSubmit}
                    className="space-y-4 pt-2"
                    noValidate
                >
                    <IconInputField
                        id="employee_name"
                        name="name"
                        label={t('employees.fields.name', 'Full Name')}
                        icon={UserIcon}
                        isRtl={isRtl}
                        required
                        placeholder="Dr. John Doe / Sarah Smith"
                        autoComplete="name"
                        value={formik.values.name}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={
                            formik.touched.name ? formik.errors.name : undefined
                        }
                    />

                    <IconInputField
                        id="employee_email"
                        name="email"
                        type="email"
                        label={t('employees.fields.email', 'Email Address')}
                        icon={Mail}
                        isRtl={isRtl}
                        required
                        placeholder="doctor@clinic.com"
                        autoComplete="email"
                        value={formik.values.email}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={
                            formik.touched.email
                                ? formik.errors.email
                                : undefined
                        }
                    />

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <IconInputField
                            id="employee_phone"
                            name="phone"
                            type="tel"
                            label={t('employees.fields.phone', 'Phone Number')}
                            icon={Phone}
                            isRtl={isRtl}
                            placeholder="+1 555-0199"
                            autoComplete="tel"
                            value={formik.values.phone}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={
                                formik.touched.phone
                                    ? formik.errors.phone
                                    : undefined
                            }
                        />

                        <div className="space-y-1.5">
                            <Label
                                htmlFor="employee_role_id"
                                className="text-xs font-medium"
                            >
                                {t('employees.fields.role', 'Clinic Role')}{' '}
                                <span className="text-destructive">*</span>
                            </Label>
                            <Select
                                value={formik.values.role_id}
                                onValueChange={(val) =>
                                    formik.setFieldValue('role_id', val)
                                }
                            >
                                <SelectTrigger
                                    id="employee_role_id"
                                    aria-invalid={Boolean(
                                        formik.touched.role_id &&
                                        formik.errors.role_id,
                                    )}
                                >
                                    <SelectValue
                                        placeholder={t(
                                            'employees.select_role',
                                            'Select role',
                                        )}
                                    />
                                </SelectTrigger>
                                <SelectContent>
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
                            {formik.touched.role_id &&
                                formik.errors.role_id && (
                                    <InputError
                                        message={formik.errors.role_id}
                                        className="text-xs"
                                    />
                                )}
                        </div>
                    </div>

                    <IconInputField
                        id="employee_password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        label={
                            isEditing
                                ? t(
                                      'employees.fields.new_password',
                                      'New Password',
                                  )
                                : t(
                                      'employees.fields.password',
                                      'Initial Password',
                                  )
                        }
                        icon={isEditing ? KeyRound : Lock}
                        isRtl={isRtl}
                        required={!isEditing}
                        optionalBadge={
                            isEditing
                                ? t('common.optional', 'Optional')
                                : undefined
                        }
                        placeholder={
                            isEditing
                                ? t(
                                      'employees.password_placeholder',
                                      'Leave blank to keep existing password',
                                  )
                                : '••••••••'
                        }
                        autoComplete="new-password"
                        hint={
                            !isEditing
                                ? t(
                                      'employees.password_hint',
                                      'Minimum 8 characters. The user can change this later.',
                                  )
                                : undefined
                        }
                        value={formik.values.password}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={
                            formik.touched.password
                                ? formik.errors.password
                                : undefined
                        }
                        trailing={
                            <button
                                type="button"
                                onClick={() => setShowPassword((prev) => !prev)}
                                aria-label={
                                    showPassword
                                        ? t('common.hide', 'Hide password')
                                        : t('common.show', 'Show password')
                                }
                                className={`absolute top-1/2 -translate-y-1/2 rounded-sm p-1 text-muted-foreground transition-colors hover:text-foreground ${
                                    isRtl ? 'left-2.5' : 'right-2.5'
                                }`}
                            >
                                {showPassword ? (
                                    <EyeOff className="h-4 w-4" />
                                ) : (
                                    <Eye className="h-4 w-4" />
                                )}
                            </button>
                        }
                    />

                    <DialogFooter className="gap-2 border-t border-border/60 pt-4">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => handleOpenChange(false)}
                            disabled={formik.isSubmitting}
                        >
                            {t('common.cancel', 'Cancel')}
                        </Button>
                        <Button
                            type="submit"
                            disabled={formik.isSubmitting}
                            className="gap-2"
                        >
                            {formik.isSubmitting ? (
                                <>
                                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-r-transparent" />
                                    {t('common.saving', 'Saving...')}
                                </>
                            ) : isEditing ? (
                                t('common.save_changes', 'Save Changes')
                            ) : (
                                <>
                                    <UserPlus className="h-4 w-4" />
                                    {t(
                                        'employees.add_employee_btn',
                                        'Add to Clinic',
                                    )}
                                </>
                            )}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
