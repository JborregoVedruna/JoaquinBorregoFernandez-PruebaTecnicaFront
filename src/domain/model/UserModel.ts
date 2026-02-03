import { type Uuid } from "./Types";
import { type LoanApplicationModel } from "./LoanApplicationModel";

export const RolEnum = {
    ROLE_CUSTOMER: 'ROLE_CUSTOMER',
    ROLE_MANAGER: 'ROLE_MANAGER',
    ROLE_SYSTEM: 'ROLE_SYSTEM'
} as const

export type Rol = typeof RolEnum[keyof typeof RolEnum]

export interface UserModel {
    userUuid?: Uuid;
    username: string;
    password?: string;
    userDni?: string;
    rol?: Rol;
    accountExpirationDate?: string;
    isLocked?: boolean;
    credentialsExpirationDate?: string;
    isEnabled?: boolean;
    loanApplications?: LoanApplicationModel[];
}