import type { User } from './auth';
import type { Role } from './role';

export interface ClinicEmployee {
    id: number;
    clinic_id: number;
    user_id: number;
    role_id: number;
    created_at?: string;
    updated_at?: string;
    user: User;
    role: Role;
}

export interface EmployeeFormValues {
    name: string;
    email: string;
    phone: string;
    password: string;
    role_id: string;
}

export interface EmployeeStats {
    total: number;
    doctors: number;
    nurses: number;
    receptionists: number;
    admins: number;
}

export type StoreEmployeeFormValues = EmployeeFormValues;
export type UpdateEmployeeFormValues = Omit<EmployeeFormValues, 'password'> & {
    password?: string;
};
