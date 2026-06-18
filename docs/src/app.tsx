import React, { useState } from "react";
import { DrawerContext } from "./contexts/drawerContextProvider";
import { NavigationDrawer } from "./components/layout/NavigationDrawer";
import { MainRouter } from "./router/main";
import { DrawerLayout } from "@brightlayer-ui/react-components";
import { Routes } from "react-router-dom";

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace React {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    interface DOMAttributes<T> {
      placeholder?: string | undefined;
      onPointerEnterCapture?: string | undefined;
      onPointerLeaveCapture?: string | undefined;
    }
  }
}

export const App = (): JSX.Element => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  console.log("Test for deployment strategy");
  return (
    <DrawerContext.Provider
      value={{
        drawerOpen,
        setDrawerOpen,
      }}
    >
      <DrawerLayout drawer={<NavigationDrawer />} style={{ height: "100%" }}>
        <Routes>{MainRouter}</Routes>
      </DrawerLayout>
    </DrawerContext.Provider>
  );
};
