import type { ApiRequestPort } from "../../domain/ports/ApiRequestPort";
import type { StoragePort } from "../../domain/ports/StoragePort";
import { checkIsToken, type AccessToken, type Token } from "../../domain/model/AccessToken";

export class RefreshTokenUseCase {
    private readonly apiRequestPort: ApiRequestPort;
    private readonly storagePort: StoragePort

    constructor(apiRequestPort: ApiRequestPort, storagePort: StoragePort) {
        this.apiRequestPort = apiRequestPort;
        this.storagePort = storagePort
    }

    async execute(): Promise<void> {
        const accessTokenString: string | null = this.storagePort.getItem("accessToken");
        const refreshTokenString: string | null = this.storagePort.getItem("refreshToken");
        if (!accessTokenString || !checkIsToken(accessTokenString)) {
            throw new Error("Access token not found in local storage");
        }
        if (!refreshTokenString || !checkIsToken(refreshTokenString)) {
            throw new Error("Refresh token not found in local storage");
        }
        const accessToken: Token = accessTokenString
        const refreshToken: Token = refreshTokenString
        const response: AccessToken = await this.apiRequestPort.refreshToken(accessToken, refreshToken);
        this.storagePort.setItem("accessToken", response.access_token);
        this.storagePort.setItem("refreshToken", response.refresh_token);
    }
}