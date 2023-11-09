import { useContext } from 'react';
import { OktaContext } from './context';
import { OktaContextProvider } from './provider';
import { OktaContextProviderProps } from './types';

/**
 * Hook to get okta config
 *
 * @category Hooks
 * @private
 * @internal
 */
export const useOktaContext = (): OktaContextProviderProps => {
    const context = useContext(OktaContext);
    if (context === null) {
        throw new Error('useOktaContext must be used within OktaContextProvider');
    }
    return context;
};

export type { OktaContextProviderProps };

export { OktaContext, OktaContextProvider };
