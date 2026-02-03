import type { UserModel } from "../../domain/model/UserModel";
import type { ApiRequestPort } from "../../domain/ports/ApiRequestPort";

export class RegisterUseCase {
    private readonly apiRequestPort: ApiRequestPort;

    constructor(apiRequestPort: ApiRequestPort) {
        this.apiRequestPort = apiRequestPort;
    }

    async execute(user: UserModel): Promise<void> {
        this.apiRequestPort.register(user);
    }
}