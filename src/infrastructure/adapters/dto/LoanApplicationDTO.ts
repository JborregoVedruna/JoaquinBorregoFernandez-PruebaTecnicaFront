import type { LoanStatus } from "../../../domain/model/LoanApplicationModel";
import type { Uuid } from "../../../domain/model/Types";

export interface LoanApplicationInput {
    requestedAmount: number;
    currency: string;
}

export interface LoanStatusDto {
    status: LoanStatus
}

export interface LoanApplicationOutput {
    uuid: Uuid;
    applicantName: string;
    requestedAmount: number;
    currency: string;
    applicantDni?: string;
    createdDate: string;
    status: LoanStatus;
}