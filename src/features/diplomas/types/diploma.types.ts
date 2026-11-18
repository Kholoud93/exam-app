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
  image: string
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

