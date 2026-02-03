import type { LoanApplicationModel } from "../../domain/model/LoanApplicationModel";
import type { ApiRequestPort } from "../../domain/ports/ApiRequestPort";
import type { StoragePort } from "../../domain/ports/StoragePort";
import { checkIsToken, type Token } from "../../domain/model/AccessToken";

export class RequestLoan {
    private readonly apiRequestPort: ApiRequestPort;
    private readonly storagePort: StoragePort

    constructor(apiRequestPort: ApiRequestPort, storagePort: StoragePort) {
        this.apiRequestPort = apiRequestPort;
        this.storagePort = storagePort
    }

    async execute(loan: LoanApplicationModel): Promise<void> {
        const accessTokenString: string | null = this.storagePort.getItem("accessToken");
        if (!accessTokenString || !checkIsToken(accessTokenString)) {
            throw new Error("Access token not found in local storage");
        }
        const accessToken: Token = accessTokenString
        this.apiRequestPort.requestLoan(loan, accessToken);
    }
}
    