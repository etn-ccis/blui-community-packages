/**
 Copyright (c) 2021-present, Eaton

 All rights reserved.

 This code is licensed under the BSD-3 license found in the LICENSE file in the root directory of this source tree and at https://opensource.org/licenses/BSD-3-Clause.
 **/
import "react-app-polyfill/stable";
import React from "react";
import ReactDOMClient from "react-dom/client";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import {
  createTheme,
  Experimental_CssVarsProvider as CssVarsProvider,
  StyledEngineProvider,
  useColorScheme,
} from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { blueThemes } from "@brightlayer-ui/react-themes";
import "@brightlayer-ui/react-themes/open-sans";
import "@fontsource/roboto";
import "@fontsource/roboto-mono";
import { App } from "./app";
import "./index.css";
import { store, RootState } from "./redux/store";
import { useAppSelector } from "./redux/hooks";
import { SiteThemeType } from "./__types__";
import { MDXProvider } from "@mdx-js/react";
import { componentsMap } from "./__configuration__/markdownMapping";
import { GoogleAnalyticsWrapper } from "./components/navigation/GoogleAnalyticsWrapper";
// Brightlayer UI Icon font
import "@brightlayer-ui/icons/BrightlayerUIIcons.css";
// prismJs
import "prismjs/components/prism-jsx.js";
import "prismjs/plugins/line-numbers/prism-line-numbers.js";
import "prismjs/plugins/line-highlight/prism-line-highlight.js";

// google analytics
import ReactGAImport from "react-ga4";
import { ScrollToTop } from "./components/navigation/ScrollToTop";
// Vite 8 / oxc resolves react-ga4's CJS default import to the module namespace,
// so `ReactGA.initialize` would be undefined. Normalize to the GA instance.
const ReactGA =
  (ReactGAImport as unknown as { default?: typeof ReactGAImport }).default ??
  ReactGAImport;
if (import.meta.env.REACT_APP_GAID) {
  ReactGA.initialize(import.meta.env.REACT_APP_GAID);
}

const container = document.getElementById("root");

if (!container) throw new Error("Root Element was not found in the DOM");

const root = ReactDOMClient.createRoot(container);
const basename = import.meta.env.BASE_URL || "/";

// Syncs the MUI color scheme mode with the redux-driven site theme selection.
const ColorSchemeSync = ({ mode }: { mode: SiteThemeType }): null => {
  const { setMode } = useColorScheme();
  React.useEffect(() => {
    setMode(mode);
  }, [mode, setMode]);
  return null;
};

const ThemedApp = (): JSX.Element => {
  const siteTheme = useAppSelector(
    (state: RootState) => state.appState.siteTheme,
  );
  const siteDirection = useAppSelector(
    (state: RootState) => state.appState.siteDirection,
  );

  React.useEffect(() => {
    document.dir = siteDirection;
  }, [siteDirection]);

  // react-themes v8 ships a single MUI color-scheme theme (light + dark).
  // Mode switching is handled by MUI's color scheme (useColorScheme) rather
  // than swapping theme objects.
  const theme = React.useMemo(
    () => createTheme(blueThemes, { direction: siteDirection }),
    [siteDirection],
  );

  return (
    <CssVarsProvider theme={theme} defaultMode={siteTheme}>
      <ColorSchemeSync mode={siteTheme} />
      <CssBaseline />
      <MDXProvider components={componentsMap}>
        <App />
      </MDXProvider>
    </CssVarsProvider>
  );
};

root.render(
  <StyledEngineProvider injectFirst>
    <BrowserRouter basename={basename}>
      <ScrollToTop />
      <GoogleAnalyticsWrapper />
      <Provider store={store}>
        <ThemedApp />
      </Provider>
    </BrowserRouter>
  </StyledEngineProvider>,
);
