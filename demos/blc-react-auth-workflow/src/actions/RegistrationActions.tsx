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
    postSelfInvite: BLCSelfInvite,
    postSelfUserRegister: BLCSelfRegisterUser,
    getOrgList: BLCGetOrgListByAdopterId,
    // @ts-ignore
    getAccessByEmail: BLCGetAccessByEmail,
};
