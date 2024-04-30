import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { DiagramType } from "../../types/types";

const diagramsSlice = createSlice({
  name: "diagram",
  initialState: [],
  reducers: {
    addDiagram(state: DiagramType[], action: PayloadAction<DiagramType>) {
      state.push(action.payload);
    },
    updateDiagram(state: DiagramType[], action: PayloadAction<DiagramType>) {
      const index = state.findIndex(
        (element) => element.id === action.payload.id,
      );
      if (index !== -1) state.splice(index, 1);

      state.push(action.payload);
    },
    removeDiagram(state: DiagramType[], action: PayloadAction<DiagramType>) {
      const index = state.findIndex(
        (element) => element.id === action.payload.id,
      );
      state.splice(index, 1);
    },
  },
});

export const { addDiagram, updateDiagram, removeDiagram } =
  diagramsSlice.actions;
export const diagramsReducer = diagramsSlice.reducer;
