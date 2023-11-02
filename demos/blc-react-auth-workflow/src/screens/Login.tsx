import React from 'react';
import { LoginScreen } from '@brightlayer-ui/react-auth-workflow';
import EatonSeedLogo from '../assets/images/seed_logo.png';
import { DebugComponent } from '../components/DebugComponent';

export const Login = (): JSX.Element => (
    <LoginScreen
        projectImage={<img src={EatonSeedLogo} alt="logo" style={{ maxHeight: 80 }} />}
        header={<DebugComponent />}
        errorDisplayConfig={{
            mode: 'message-box',
            messageBoxConfig: {
                dismissible: true,
                position: 'top',
            },
        }}
        showContactSupport={false}
        showForgotPassword={false}
    />
);
