import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { DiagramGraphType } from "../../types/types";

const diagramGraphsSlice = createSlice({
  name: "diagramGraphs",
  initialState: [],
  reducers: {
    addDiagramGraph(
      state: DiagramGraphType[],
      action: PayloadAction<DiagramGraphType>,
    ) {
      const index = state.findIndex(
        (element) => element.id === action.payload.id,
      );
      if (index !== -1) state.splice(index, 1);
      state.push(action.payload);
    },
    removeDiagramGraph(
      state: DiagramGraphType[],
      action: PayloadAction<DiagramGraphType>,
    ) {
      const index = state.findIndex(
        (element) => element.id === action.payload.id,
      );
      state.splice(index, 1);
    },
  },
});

export const { addDiagramGraph, removeDiagramGraph } =
  diagramGraphsSlice.actions;
export const diagramGraphsReducer = diagramGraphsSlice.reducer;
