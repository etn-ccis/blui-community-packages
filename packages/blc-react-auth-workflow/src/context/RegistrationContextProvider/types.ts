import { PostAdminUserRegisterApiProps, PostAdminUserRegisterType } from "../../types/admininvite-types";

export type RegistrationConfig = {
    adopterId: string;
    adopterApplicationName: string;
    applicationId: string;
};

export type RegistrationActions = {
    postAdminUserRegister: (body: PostAdminUserRegisterApiProps) => Promise<PostAdminUserRegisterType>
};

export type RegistrationContextProviderProps = {
    registrationConfig: RegistrationConfig;
    registrationActions?: RegistrationActions;
};