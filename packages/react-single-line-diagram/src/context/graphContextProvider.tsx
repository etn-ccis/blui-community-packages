import { createContext, useContext } from "react";

import { GraphContextType } from "../types/types";

export const GraphContext = createContext<GraphContextType | null>(null);

export const useGraph = (): GraphContextType => {
  const context = useContext(GraphContext);
  if (context === null) {
    throw new Error("useGraph must be used within a GraphContextProvider");
  }
  return context;
};
