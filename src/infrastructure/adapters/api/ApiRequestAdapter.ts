import type { AccessToken } from "../../../domain/model/AccessToken";
import type { LoanApplicationModel, LoanStatus } from "../../../domain/model/LoanApplicationModel";
import type { PageModel } from "../../../domain/model/PageModel";
import type { Uuid } from "../../../domain/model/Types";
import type { UserModel } from "../../../domain/model/UserModel";
import type { ApiRequestPort } from "../../../domain/ports/ApiRequestPort";
import { HttpClientAdapter } from "../client/HttpClientAdapter";
import { MainConverter } from "../converters/MainConverter";


const authPath = import.meta.env.VITE_AUTH_PATH;
const customerPath = import.meta.env.VITE_CUSTOMER_PATH;
const managerPath = import.meta.env.VITE_MANAGER_PATH;
const systemPath = import.meta.env.VITE_SYSTEM_PATH;

export default class ApiRequestAdapter implements ApiRequestPort {

    private readonly client: HttpClientAdapter;

    constructor() {
        this.client = HttpClientAdapter.getInstance()
    }


    async register(user: UserModel): Promise<UserModel> {
        const dto = MainConverter.toRegisterRequestDTO(user);
        const response = await this.client.post(`${authPath}/register`, dto);
        return MainConverter.toUserModel(response.data);
    }

    async login(user: UserModel): Promise<AccessToken> {
        const dto = MainConverter.toLoginRequestDTO(user);
        const response = await this.client.post(`${authPath}/login`, dto);
        return MainConverter.toAccessToken(response.data);
    }

    async getMyProfile(): Promise<UserModel> {
        const promise = this.client.get(`${authPath}/me`);
        const response = await promise;
        return MainConverter.toUserModel(response.data);
    }

    async requestLoan(loan: LoanApplicationModel): Promise<LoanApplicationModel> {
        const dto = MainConverter.toLoanApplicationInput(loan);
        const response = await this.client.post(`${customerPath}/`, dto);
        return MainConverter.toLoanApplicationModel(response.data);
    }
    
    async getAllLoans(): Promise<PageModel<LoanApplicationModel>> {
        const response = await this.client.get(`${systemPath}/`);
        return MainConverter.toPageModel(response.data, MainConverter.toLoanApplicationModel);
    }

    async getLoanById(id: Uuid): Promise<LoanApplicationModel> {
        const response = await this.client.get(`${managerPath}/${id}`);
        return MainConverter.toLoanApplicationModel(response.data);
    }

    //System controller
    async changeLoanStatus(id: Uuid, status: LoanStatus): Promise<LoanApplicationModel> {
        const dto = MainConverter.toLoanStatusDto(status);
        const response = await this.client.patch(`${managerPath}/${id}`, dto);
        return MainConverter.toLoanApplicationModel(response.data);
    }
}
