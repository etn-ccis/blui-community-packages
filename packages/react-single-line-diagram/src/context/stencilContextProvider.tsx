import { createContext, useContext } from "react";

import { StencilContextType } from "../types/types";

export const StencilContext = createContext<StencilContextType | null>(null);

export const useStencil = (): StencilContextType => {
  const context = useContext(StencilContext);
  if (context === null) {
    throw new Error("useStencil must be used within a StencilContextProvider");
  }
  return context;
};
