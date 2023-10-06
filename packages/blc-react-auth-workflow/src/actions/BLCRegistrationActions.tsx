import { postAdminUserRegister } from '../api/admin-invite-register';
import { PostAdminUserRegisterApiProps, PostAdminUserRegisterType } from '../types/admininvite-types';

export const BLCAdminRegisterUser = async (body: PostAdminUserRegisterApiProps): Promise<PostAdminUserRegisterType> => {
    let res: PostAdminUserRegisterType | PromiseLike<PostAdminUserRegisterType>;

    console.log('here from BLCAdminRegisterUser');

    try {
        res = await postAdminUserRegister(body);

        console.log('response from postAdminUserRegister/BLCAdminRegisterUser: ', res);
        if (res.status && res.status === 200) {
            // do stuff
        }
    } catch (e) {
        console.error('error from postAdminUserRegister: ', e);
    }

    return new Promise((resolve, reject) => {
        resolve(res);
    });
};
