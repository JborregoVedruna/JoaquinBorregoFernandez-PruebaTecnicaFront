export interface PageModel<T> {
    content: T[]
    totalElements: number
    totalPages: number
    numberOfElements: number
    size: number
    number: number
}


export interface PageableModel {
    page: number
    size: number
    sort: string
}