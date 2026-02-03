import type { AccessToken } from "../../../domain/model/AccessToken";
import type { LoanApplicationModel, LoanStatus } from "../../../domain/model/LoanApplicationModel";
import type { PageModel } from "../../../domain/model/PageModel";
import type { UserModel } from "../../../domain/model/UserModel";
import type { AuthResponseDTO, LoginRequestDTO, RegisterRequestDTO, UserDTO, UserRegisteredDTO } from "../dto/AuthDTO";
import type { LoanApplicationInput, LoanApplicationOutput, LoanStatusDto } from "../dto/LoanApplicationDTO";

export class MainConverter {
    static toLoanApplicationOutput(loanApplication: LoanApplicationModel): LoanApplicationOutput {
        return {
            uuid: loanApplication.uuid,
            applicantName: loanApplication.userModel.username,
            requestedAmount: loanApplication.requestedAmount,
            currency: loanApplication.currency,
            applicantDni: loanApplication.userModel.userDni,
            createdDate: loanApplication.createdDate,
            status: loanApplication.status,
        };
    }

    static toLoanApplicationModel(loanApplication: LoanApplicationOutput): LoanApplicationModel {
        return {
            uuid: loanApplication.uuid,
            requestedAmount: loanApplication.requestedAmount,
            currency: loanApplication.currency,
            createdDate: loanApplication.createdDate,
            status: loanApplication.status,
            userModel: {
                username: loanApplication.applicantName,
                userDni: loanApplication.applicantDni,
            },
        };
    }

    static toUserModel(userDto: UserDTO): UserModel {
        return {
            userUuid: userDto.userUuid,
            username: userDto.username,
            userDni: userDto.userDni,
            rol: userDto.rol,
        };
    }

    static registerToUserModel(registerDto: RegisterRequestDTO): UserModel {
        return {
            username: registerDto.username,
            password: registerDto.password,
            userDni: registerDto.userDni,
        };
    }

    static loginToUserModel(loginDto: LoginRequestDTO): UserModel {
        return {
            username: loginDto.username,
            password: loginDto.password,
        };
    }

    static toUserDto(userModel: UserModel): UserDTO {
        return {
            userUuid: userModel.userUuid,
            username: userModel.username,
            userDni: userModel.userDni,
            rol: userModel.rol,
        };
    }

    static toUserRegisteredDTO(userModel: UserModel): UserRegisteredDTO {
        return {
            userUuid: userModel.userUuid,
            username: userModel.username,
            userDni: userModel.userDni,
            rol: userModel.rol,
        };
    }

    static toAuthResponseDTO(accessToken: AccessToken): AuthResponseDTO {
        return {
            token_type: accessToken.token_type,
            access_token: accessToken.access_token,
            expires_in: accessToken.expires_in,
            refresh_token: accessToken.refresh_token,
            scope: accessToken.scope,
        };
    }

    static toAccessToken(authResponseDto: AuthResponseDTO): AccessToken {
        return {
            token_type: authResponseDto.token_type as 'Bearer',
            access_token: authResponseDto.access_token,
            expires_in: authResponseDto.expires_in,
            refresh_token: authResponseDto.refresh_token,
            scope: authResponseDto.scope,
        };
    }

    static toLoginRequestDTO(user: UserModel): LoginRequestDTO {
        return {
            username: user.username,
            password: user.password || '',
        };
    }

    static toRegisterRequestDTO(user: UserModel): RegisterRequestDTO {
        return {
            username: user.username,
            password: user.password || '',
            userDni: user.userDni || '',
        };
    }

    static toLoanApplicationInput(loan: LoanApplicationModel): LoanApplicationInput {
        return {
            requestedAmount: loan.requestedAmount,
            currency: loan.currency,
        };
    }

    static toLoanStatusDto(status: LoanStatus): LoanStatusDto {
        return {
            status: status,
        };
    }

    static toPageModel<T, U>(pageModel: PageModel<T>, converter: (item: T) => U): PageModel<U> {
        return {
            content: pageModel.content.map((item: T) => converter(item)),
            totalElements: pageModel.totalElements,
            totalPages: pageModel.totalPages,
            numberOfElements: pageModel.numberOfElements,
            size: pageModel.size,
            number: pageModel.number,
        };
    }
}