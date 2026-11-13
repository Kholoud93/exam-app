export type LoginRequest = {
    username: string
    password: string
}

export type LoginResponse = {
    "user": {
        id: string
        username: string
        email: string
        phone: string
        firstName: string
        lastName: string
        profilePhoto: string
        emailVerified: boolean
        phoneVerified: boolean
        role: string
        createdAt: string
        updatedAt: string
    },
    token: string
}

export type SendEmailVerificationRequest = {
    email: string
}

export type SendEmailVerificationResponse = {
    message: string
    code: string
}

export type ConfirmEmailVerificationRequest = {
    email: string
    code: string
}

export type ConfirmEmailVerificationResponse = {
    message: string

}
