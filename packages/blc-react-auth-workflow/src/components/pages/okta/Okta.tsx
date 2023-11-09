import React, { useEffect, useState } from 'react';
import { Box, CircularProgress } from '@mui/material';

import { tokenGenerator } from '../../../api/login';
import { LocalStorage } from '../../../utils/local-storage';
import { useOktaContext } from '../../../context/OktaContextProvider';

export const OktaLogin: React.FC<React.PropsWithChildren<React.PropsWithChildren<unknown>>> = () => {
    const [loading, setLoading] = useState(false);
    const { clientId, redirectUri, authConfig, oktaActions } = useOktaContext();
    const url = new URL(window.location.href);
    const code = url.searchParams.get('code') || '';

    useEffect(() => {
        if (code) {
            getToken();
        }
    }, [code]);

    const getToken = async () => {
        const { codeVerifier } = LocalStorage.getCodeVerifier();
        setLoading(true);
        const response: any = await tokenGenerator({ code, clientId, redirectUri, codeVerifier }, authConfig);
        if (response.status === 200) {
            processResponse(response);
        }
        if (response.status === 400) {
            console.log('awe boo!!!');
        }
        setLoading(false);
    };

    const processResponse = (response: any) => {
        const { access_token, id_token } = response.response;
        LocalStorage.setAuthToken(access_token, '3d42846d-84df-4f7b-8b92-6cb46876bbfd', id_token);
        if (oktaActions.logInRedirectAfterOktaLogin) oktaActions.logInRedirectAfterOktaLogin();
    };

    return (
        <Box sx={{ width: '100vw', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {loading && <CircularProgress />}
        </Box>
    );
};
