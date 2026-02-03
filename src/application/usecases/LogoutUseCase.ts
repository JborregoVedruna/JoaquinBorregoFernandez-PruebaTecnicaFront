import type { StoragePort } from "../../domain/ports/StoragePort";

export class LogoutUseCase {
    private readonly storagePort: StoragePort

    constructor( storagePort: StoragePort) {
        this.storagePort = storagePort
    }

    async execute(): Promise<void> {
        this.storagePort.removeItem("accessToken")
        this.storagePort.removeItem("refreshToken")
        //this.storagePort.removeItem("user")
    }
}