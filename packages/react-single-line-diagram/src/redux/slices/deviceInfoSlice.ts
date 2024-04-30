import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { AttributesType } from "../../types/types";

import deviceInfo from "../../data/deviceInfo.json";

const deviceInfoSlice = createSlice({
  name: "deviceInfo",
  initialState: deviceInfo,
  reducers: {
    addRealtimeInfo(state, action: PayloadAction<string>) {
      state.map(({ realtimes }) => {
        realtimes.map((attributes: AttributesType) => {
          attributes[action.payload as keyof AttributesType] = "13";
        });
      });
    },
    removeRealtimeInfo(state, action: PayloadAction<string>) {
      state.map(({ realtimes }) => {
        realtimes.map(
          (attribute: AttributesType) =>
            delete attribute[action.payload as keyof AttributesType],
        );
      });
    },
  },
});

export const { addRealtimeInfo, removeRealtimeInfo } = deviceInfoSlice.actions;
export const deviceInfoReducer = deviceInfoSlice.reducer;
