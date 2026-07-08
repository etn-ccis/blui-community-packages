import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import ReactGAImport from "react-ga4";

// Vite 8 / oxc resolves react-ga4's CJS default import to the module namespace,
// so `ReactGA.send` would be undefined. Normalize to the actual GA instance
// (the real default export) so it works under either interop behavior.
const ReactGA =
  (ReactGAImport as unknown as { default?: typeof ReactGAImport }).default ??
  ReactGAImport;

export const GoogleAnalyticsWrapper: React.FC = () => {
  const location = useLocation();
  useEffect(() => {
    ReactGA.send(window.location.pathname + window.location.search);
  }, [location.pathname, location.search]);

  return null;
};
