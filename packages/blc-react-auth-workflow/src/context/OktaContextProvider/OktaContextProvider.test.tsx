import React from 'react';
import { render, cleanup, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { OktaContextProvider } from './provider';
import { OktaContextProviderProps } from './types';

afterEach(cleanup);

export const oktaContextProviderProps: OktaContextProviderProps = {
    clientId: 'clientId-123',
    redirectUri: 'example-redirect-uri',
    authConfig: {
        envName: 'test',
        apiKey: 'test-api-key',
        claimAppid: 'testClaimAppId',
        apiUrl: 'testApiUrl',
        oktaUrl: 'testOktaUrl',
    },
    oktaActions: {
        logInRedirectAfterOktaLogin: () => {},
    },
};

describe('OktaContextProvider', () => {
    it('should render OktaContextProvider without crashing', () => {
        render(<OktaContextProvider {...oktaContextProviderProps}>Okta</OktaContextProvider>);

        expect(screen.getByText('Okta')).toBeInTheDocument();
    });
});
