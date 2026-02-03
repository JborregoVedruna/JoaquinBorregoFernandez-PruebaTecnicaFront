import type { AccessToken, Token } from "../model/AccessToken"
import type { LoanApplicationModel, LoanStatus } from "../model/LoanApplicationModel"
import type { PageModel } from "../model/PageModel"
import type { Uuid } from "../model/Types"
import type { UserModel } from "../model/UserModel"

export interface ApiRequestPort {
    //Auth controller
    register: (user: UserModel) => Promise<UserModel>
    login: (user: UserModel) => Promise<AccessToken>
    getMyProfile: (accessToken: Token) => Promise<UserModel>
    //Customer controller
    requestLoan: (loan: LoanApplicationModel, accessToken: Token) => Promise<LoanApplicationModel>
    //Manager controller
    getAllLoans: (accessToken: Token) => Promise<PageModel<LoanApplicationModel>>
    getLoanById: (id: Uuid, accessToken: Token) => Promise<LoanApplicationModel>
    //System controller
    changeLoanStatus: (id: Uuid, status: LoanStatus, accessToken: Token) => Promise<LoanApplicationModel>
}