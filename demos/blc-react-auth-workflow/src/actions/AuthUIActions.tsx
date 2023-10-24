import { AuthUIActions, BLCLogin, BLCOktaLogin } from '@brightlayer-ui/derms-blcloud-seedui';
import { SAMPLE_EULA } from '../constants/sampleEula';

export const ProjectAuthUIActions = () => (): AuthUIActions => ({
    logIn: BLCLogin,
    oktaLogIn: BLCOktaLogin,
    logInRedirectAfterOktaLogin: (): void => {
        window.location.href = `/dashboard`;
    },
    loadEula: (): string => SAMPLE_EULA,
});
