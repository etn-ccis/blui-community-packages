import {
    RegistrationActions,
    BLCAdminRegisterUser,
    BLCAdminInvite,
    BLCSelfInvite,
    BLCSelfRegisterUser,
    BLCGetOrgListByAdopterId,
    BLCGetAccessByEmail,
} from '@brightlayer-ui/derms-blcloud-seedui';

export const ProjectRegistrationActions: RegistrationActions = {
    postAdminUserRegister: BLCAdminRegisterUser,
    postAdminInvite: BLCAdminInvite,
    postSelfInvite: BLCSelfInvite, // should map to requestRegistrationCode
    postSelfUserRegister: BLCSelfRegisterUser, // should map to completeRegistration
    getOrgList: BLCGetOrgListByAdopterId,
    // @ts-ignore
    getAccessByEmail: BLCGetAccessByEmail,
};
