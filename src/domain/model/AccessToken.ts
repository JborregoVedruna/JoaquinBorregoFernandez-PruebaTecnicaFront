export type Token = `${string}.${string}.${string}`

export function checkIsToken(token: string): token is Token {
    return (token as Token).split(".").length === 3
}

export interface AccessToken {
    token_type?: 'Bearer'
    access_token?: Token
    expires_in?: number
    refresh_token?: Token
    scope?: string
}