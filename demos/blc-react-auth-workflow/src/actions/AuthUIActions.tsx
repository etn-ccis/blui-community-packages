import { AuthUIActions, BLCOktaLogin } from '@brightlayer-ui/derms-blcloud-seedui';
import { SAMPLE_EULA } from '../constants/sampleEula';

export const ProjectAuthUIActions = () => (): AuthUIActions => ({
    logIn: BLCOktaLogin,
    loadEula: (): string => SAMPLE_EULA,
});
