/**
 * 用户
 */
export interface User {
    username: string,
    password: string,
    name?: string

    [key: string]: unknown
}
