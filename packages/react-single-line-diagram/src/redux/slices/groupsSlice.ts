import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import groups from "../../data/groups.json";

import { GroupType } from "../../types/types";

const groupsSlice = createSlice({
  name: "groups",
  initialState: groups,
  reducers: {
    addGroup(state: GroupType[], action: PayloadAction<GroupType>) {
      state.push(action.payload);
    },
    updateGroup(state: GroupType[], action: PayloadAction<GroupType>) {
      const index = state.findIndex(
        (element) => element.id === action.payload.id,
      );
      if (index !== -1) state.splice(index, 1);

      state.push(action.payload);
    },
    removeGroup(state: GroupType[], action: PayloadAction<GroupType>) {
      const index = state.findIndex(
        (element) => element.id === action.payload.id,
      );
      state.splice(index, 1);
    },
  },
});

export const { addGroup, updateGroup, removeGroup } = groupsSlice.actions;
export const groupsReducer = groupsSlice.reducer;
