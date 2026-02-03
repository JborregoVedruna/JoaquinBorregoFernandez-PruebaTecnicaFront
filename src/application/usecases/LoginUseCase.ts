import type { AccessToken } from "../../domain/model/AccessToken";
import type { UserModel } from "../../domain/model/UserModel";
import type { ApiRequestPort } from "../../domain/ports/ApiRequestPort";
import type { StoragePort } from "../../domain/ports/StoragePort";

export class LoginUseCase {
    private readonly apiRequestPort: ApiRequestPort
    private readonly storagePort: StoragePort

    constructor(apiRequestPort: ApiRequestPort, storagePort: StoragePort) {
        this.apiRequestPort = apiRequestPort
        this.storagePort = storagePort
    }

    async execute(user: UserModel): Promise<void> {
        const accessToken: AccessToken = await this.apiRequestPort.login(user)
        this.storagePort.setItem("accessToken", accessToken.access_token)
        this.storagePort.setItem("refreshToken", accessToken.refresh_token)
    }
}