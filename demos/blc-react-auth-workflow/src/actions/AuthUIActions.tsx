import { AuthUIActions, BLCLogin } from '@brightlayer-ui/derms-blcloud-seedui';
import { SAMPLE_EULA } from '../constants/sampleEula';

export const ProjectAuthUIActions = () => (): AuthUIActions => ({
    logIn: BLCLogin,
    loadEula: (): string => SAMPLE_EULA,
});

// @TODO: or import them all at once
// export const ProjectAuthUIActions = () => (): AuthUIActions => BLCAuthActions(adopterKey);
