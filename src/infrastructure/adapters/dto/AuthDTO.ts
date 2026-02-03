import type { Token } from "../../../domain/model/AccessToken";
import type { Uuid } from "../../../domain/model/Types";
import type { Rol } from "../../../domain/model/UserModel";

export interface LoginRequestDTO {
    username: string;
    password: string;
}

export interface RefreshRequestDTO {
    refreshToken: Token;
}

export interface RegisterRequestDTO {
    username: string;
    password: string;
    userDni: string;
}

export interface AuthResponseDTO {
    token_type?: string;
    access_token?: Token;
    expires_in?: number;
    refresh_token?: Token;
    scope?: string;
}

export interface UserRegisteredDTO {
    userUuid?: Uuid;
    username: string;
    userDni?: string;
    rol?: Rol;
}

export interface UserDTO {
    userUuid?: Uuid;
    username: string;
    userDni?: string;
    rol?: Rol;
}