import type { Uuid } from "./Types";
import { type UserModel } from "./UserModel"; 
 
export const LoanStatusEnum = {
    PENDING: 'PENDING',
    APPROVED: 'APPROVED',
    REJECTED: 'REJECTED',
    CANCELLED: 'CANCELLED'
} as const

export type LoanStatus = typeof LoanStatusEnum[keyof typeof LoanStatusEnum];

export interface LoanApplicationModel {
    uuid: Uuid;
    requestedAmount: number;
    currency: string;
    createdDate: string;
    status: LoanStatus;
    userModel: UserModel;
}