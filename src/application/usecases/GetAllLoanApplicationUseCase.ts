import { checkIsToken, type Token } from "../../domain/model/AccessToken";
import type { LoanApplicationModel } from "../../domain/model/LoanApplicationModel";
import type { ApiRequestPort } from "../../domain/ports/ApiRequestPort";
import type { StoragePort } from "../../domain/ports/StoragePort";

export class GetAllLoanApplicationUseCase {
    private readonly apiRequestPort: ApiRequestPort;
    private readonly storagePort: StoragePort

    constructor(apiRequestPort: ApiRequestPort, storagePort: StoragePort) {
        this.apiRequestPort = apiRequestPort;
        this.storagePort = storagePort
    }

    async execute(): Promise<LoanApplicationModel[]> {
        const accessTokenString: string | null = this.storagePort.getItem("accessToken");
        if (!accessTokenString || !checkIsToken(accessTokenString)) {
            throw new Error("Access token not found in local storage");
        }
        const accessToken: Token = accessTokenString
        return this.apiRequestPort.getAllLoans(accessToken);
    }
}