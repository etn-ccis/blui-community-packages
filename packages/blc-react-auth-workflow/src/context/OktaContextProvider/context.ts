/**
 * @packageDocumentation
 * @module OktaContext
 */
import { createContext } from 'react';
import { OktaContextProviderProps } from './types';

export const OktaContext = createContext<OktaContextProviderProps | null>(null);
