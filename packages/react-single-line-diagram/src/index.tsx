/**
 Copyright (c) 2021-present, Eaton

 All rights reserved.

 This code is licensed under the BSD-3 license found in the LICENSE file in the root directory of this source tree and at https://opensource.org/licenses/BSD-3-Clause.
 **/
import "react-app-polyfill/stable";
import React from "react";
import ReactDOMClient from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import { I18nextProvider } from "react-i18next";
import i18n from "./i18n/i18n";

import { Provider } from "react-redux";
import { store } from "./redux";
import { PersistGate } from "redux-persist/integration/react";
import { persistStore } from "redux-persist";

import {
  createTheme,
  ThemeProvider,
  StyledEngineProvider,
} from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

import * as BLUIThemes from "@brightlayer-ui/react-themes";
import "@brightlayer-ui/react-themes/open-sans";

import "./App/index.css";

import { App } from "./App/App";
import reportWebVitals from "./reportWebVitals";

const persistor = persistStore(store);

const container = document.getElementById("root");
if (!container) throw new Error("Root Element was not found in the DOM");

const root = ReactDOMClient.createRoot(container);

root.render(
  <StyledEngineProvider injectFirst>
    <ThemeProvider theme={createTheme(BLUIThemes.blue)}>
      <I18nextProvider i18n={i18n}>
        <BrowserRouter>
          <CssBaseline />
          <Provider store={store}>
            <PersistGate persistor={persistor}>
              <App />
            </PersistGate>
          </Provider>
        </BrowserRouter>
      </I18nextProvider>
    </ThemeProvider>
  </StyledEngineProvider>,
);

reportWebVitals();
