import {
    AdminInviteRequestType,
    CopyAccessResponseType,
    CopyAccessTypes,
    LocationSiteProps,
    PostAdminInviteResponseType,
    PostAdminUserRegisterApiProps,
    PostAdminUserRegisterType,
} from '../../types/admininvite-types';
import {
    PostSelfInviteType,
    PostSelfUserRegisterType,
    SelfInviteApiProps,
    SelfInviteRegisterApiProps,
} from '../../types/selfinvite-types';

export type RegistrationConfig = {
    adopterId: string;
    adopterApplicationName: string;
    applicationId: string;
};

export type RegistrationActions = {
    /**
     * A function that is used as an Admin user to register a user.
     * @param {PostAdminUserRegisterApiProps} body
     * @returns Promise<PostAdminUserRegisterType>
     */
    postAdminUserRegister: (body: PostAdminUserRegisterApiProps) => Promise<PostAdminUserRegisterType>;

    /**
     * A function that is used as an Admin user to invite a user to register an account.
     * @param {{ body: AdminInviteRequestType; token: string }} body
     * @returns Promise<PostAdminInviteResponseType>
     */
    postAdminInvite: (body: { body: AdminInviteRequestType; token: string }) => Promise<PostAdminInviteResponseType>;

    /**
     *  should map to requestRegistrationCode
     */
    postSelfInvite: (body: SelfInviteApiProps) => Promise<PostSelfInviteType>;

    /**
     * should map to completeRegistration
     */
    postSelfUserRegister: (body: SelfInviteRegisterApiProps) => Promise<PostSelfUserRegisterType>;

    /**
     * A function that returns a list of orgs a specific user can be invited to.
     * @param {{ adopterId: string; token: string }} body
     * @returns Promise<LocationSiteProps[]>
     */
    getOrgList: (body: { adopterId: string; token: string }) => Promise<LocationSiteProps[]>;

    /**
     * A function that returns a specified users permissions on a list of sites.
     * @param {{ adopterId: string; token: string, email: string }} body
     * @returns Promise<CopyAccessTypes[]>
     */
    getAccessByEmail: (body: {
        adopterId: string;
        token: string;
        email: string;
    }) => Promise<CopyAccessTypes[] | CopyAccessResponseType>;
};

export type RegistrationContextProviderProps = {
    registrationConfig: RegistrationConfig;
    registrationActions?: RegistrationActions;
};
