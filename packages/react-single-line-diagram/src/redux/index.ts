import { configureStore, combineReducers } from "@reduxjs/toolkit";
import storage from "redux-persist/lib/storage";
import { persistReducer } from "redux-persist";

import {
  diagramsReducer,
  addDiagram,
  updateDiagram,
  removeDiagram,
} from "./slices/diagramsSlice";
import {
  diagramGraphsReducer,
  addDiagramGraph,
  removeDiagramGraph,
} from "./slices/diagramGraphsSlice";
import { busbarReducer, addBusbar, removeBusbar } from "./slices/busbarSlice";
import {
  groupsReducer,
  addGroup,
  updateGroup,
  removeGroup,
} from "./slices/groupsSlice";
import {
  attributesReducer,
  addAttribute,
  removeAttribute,
  reorderAttribute,
} from "./slices/attributesSlice";
import {
  deviceInfoReducer,
  addRealtimeInfo,
  removeRealtimeInfo,
} from "./slices/deviceInfoSlice";

const reducers = combineReducers({
  diagrams: diagramsReducer,
  diagramGraphs: diagramGraphsReducer,
  busbars: busbarReducer,
  groups: groupsReducer,
  attributes: attributesReducer,
  deviceInfo: deviceInfoReducer,
});

const persistConfig = { key: "root", storage };
const persistedReduucer = persistReducer(persistConfig, reducers);

const store = configureStore({
  reducer: persistedReduucer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export {
  store,
  addBusbar,
  removeBusbar,
  addDiagram,
  updateDiagram,
  removeDiagram,
  addGroup,
  addDiagramGraph,
  removeDiagramGraph,
  updateGroup,
  removeGroup,
  addAttribute,
  removeAttribute,
  reorderAttribute,
  addRealtimeInfo,
  removeRealtimeInfo,
};
