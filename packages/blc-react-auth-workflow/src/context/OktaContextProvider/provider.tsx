/**
 * @packageDocumentation
 * @module OktaContextProvider
 */

import React from 'react';
import { OktaContextProviderProps } from './types';
import { OktaContext } from './context';

export const OktaContextProvider: React.FC<React.PropsWithChildren<OktaContextProviderProps>> = (props) => {
    const { children, ...OktaContextProps } = props;

    return <OktaContext.Provider value={OktaContextProps}>{children}</OktaContext.Provider>;
};
