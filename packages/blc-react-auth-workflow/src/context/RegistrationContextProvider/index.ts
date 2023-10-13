import { useContext } from 'react';
import { RegistrationContext } from './context';
import { RegistrationContextProvider } from './component';
import { RegistrationContextProviderProps } from './types';

export const useInjectedRegistrationContext = (): RegistrationContextProviderProps => {
    const context = useContext(RegistrationContext);
    if (context === null) {
        throw new Error('useInjectedRegistrationContext must be used within a RegistrationContextProvider');
    }
    return context;
};

export { RegistrationContextProvider };
export * from './types';
