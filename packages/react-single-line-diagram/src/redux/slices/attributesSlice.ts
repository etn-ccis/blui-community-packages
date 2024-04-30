import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { AttributesType } from "../../types/types";

import attributes from "../../data/attributes.json";

type ReorderType = {
  draggingItem: string;
  targetItem: string;
};

const attributesSlice = createSlice({
  name: "attributes",
  initialState: attributes,
  reducers: {
    addAttribute(state: AttributesType[], action: PayloadAction<string>) {
      state.map((attribute) => {
        attribute[action.payload as keyof AttributesType] = "13";
      });
    },
    removeAttribute(state: AttributesType[], action: PayloadAction<string>) {
      state.map((attribute) => {
        delete attribute[action.payload as keyof AttributesType];
      });
    },
    reorderAttribute(
      state: AttributesType[],
      action: PayloadAction<ReorderType>,
    ) {
      const targetItem = action.payload.targetItem as keyof AttributesType;
      const draggingItem = action.payload.draggingItem as keyof AttributesType;

      const [reorderedAttributes] = state.map((attribute): any => {
        const properties: string[] = Object.getOwnPropertyNames(attribute);
        const values: string[] = Object.values(attribute);

        const targetIndex = properties.indexOf(targetItem);
        const currentIndex = properties.indexOf(draggingItem);

        if (currentIndex !== -1 && targetIndex !== -1) {
          properties.splice(currentIndex, 1);
          properties.splice(targetIndex, 0, draggingItem);
        }

        const newObj: any = {};
        properties.map((propertie, index) => {
          newObj[propertie as keyof AttributesType] = values[index];
        });

        return newObj;
      });
      state.shift();
      state.push(reorderedAttributes as AttributesType);
    },
  },
});

export const { addAttribute, removeAttribute, reorderAttribute } =
  attributesSlice.actions;
export const attributesReducer = attributesSlice.reducer;
