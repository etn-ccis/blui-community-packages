import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { BlockParametersType } from "../../types/types";

const busbarSlice = createSlice({
  name: "busbar",
  initialState: [],
  reducers: {
    addBusbar(
      state: BlockParametersType[],
      action: PayloadAction<BlockParametersType>,
    ) {
      state.push(action.payload);
    },
    removeBusbar(
      state: BlockParametersType[],
      action: PayloadAction<BlockParametersType>,
    ) {
      const index = state.findIndex(
        (element) => element.id === action.payload.id,
      );
      state.splice(index, 1);
    },
  },
});

export const { addBusbar, removeBusbar } = busbarSlice.actions;
export const busbarReducer = busbarSlice.reducer;
