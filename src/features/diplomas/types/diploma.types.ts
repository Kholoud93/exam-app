// Types
export type Diploma = {
  id: string
  title: string
  description: string
  imageSrc: string
  immutable: boolean
  createdAt: string
}


export type DiplomaApi = {
  id: string
  title: string
  description: string
  image: string | null
  immutable: boolean
  createdAt: string
  updatedAt: string
}

export type PaginationMetadata = {
  page: number
  limit: number
  total: number
  totalPages: number
}

export type GetDiplomasPayload = {
  data: DiplomaApi[]
  metadata: PaginationMetadata
}

export type GetDiplomasResponse = {
  status: boolean
  code: number
  payload: GetDiplomasPayload
}

export type GetDiplomaByIdResponse = {
  status?: boolean
  code?: number
  diploma?: DiplomaApi
  payload?: {
    diploma?: DiplomaApi
  }
}

export type CreateDiplomaRequest = {
  title: string
  description?: string
  image?: string
}

export type UpdateDiplomaRequest = {
  title?: string
  description?: string
  image?: string
}

export type CreateDiplomaResponse = {
  diploma?: DiplomaApi
}

export type UpdateDiplomaResponse = {
  diploma?: DiplomaApi
}

export type DeleteDiplomaResponse = {
  message?: string
}
