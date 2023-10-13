import React from 'react';
import { RegistrationContextProviderProps } from './types';
import { RegistrationContext } from './context';
export const RegistrationContextProvider: React.FC<React.PropsWithChildren<RegistrationContextProviderProps>> = (
    props
) => {
    const memoizedProps = React.useMemo(() => {
        const propsForContext: RegistrationContextProviderProps = {
            registrationConfig: props.registrationConfig,
            registrationActions: props.registrationActions,
        };

        return propsForContext;
    }, [props.registrationConfig]);

    return <RegistrationContext.Provider value={memoizedProps}>{props.children}</RegistrationContext.Provider>;
};
