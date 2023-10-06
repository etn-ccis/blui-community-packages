export type LoginCredentials = {
    user: string;
    password: string,
    applicationId: string,
    adopterId: string
}

export type LoginResponseType = {
    adminRoleId?: string;
    token?: string;
    id_token?: string;
};

export type AuthUIActions = {
    logIn: (loginCredentials: LoginCredentials, rememberMe?: boolean) => void;
    loadEula: () => string;
};
