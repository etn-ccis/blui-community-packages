import {
    RegistrationActions,
    BLCAdminRegisterUser,
    BLCAdminInvite,
    BLCSelfInvite,
    BLCSelfRegisterUser,
} from '@brightlayer-ui/derms-blcloud-seedui';

export const ProjectRegistrationActions: RegistrationActions = {
    postAdminUserRegister: BLCAdminRegisterUser,
    postAdminInvite: BLCAdminInvite,
    postSelfInvite: BLCSelfInvite,
    postSelfUserRegister: BLCSelfRegisterUser,
};
