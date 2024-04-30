import React, { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import { Graph, Node } from "@antv/x6";
import { Stencil } from "@antv/x6-plugin-stencil";
import { MiniMap } from "@antv/x6-plugin-minimap";

import { DrawerLayout } from "@brightlayer-ui/react-components";

import { AppContext } from "../context/appContextProvider";
import { GraphContext } from "../context/graphContextProvider";
import { StencilContext } from "../context/stencilContextProvider";

import { NavigationDrawer } from "../components/NavigationDrawer/NavigationDrawer";

import { routesArray } from "../router/routes";

import { DiagramGraphType, DiagramType, GroupType } from "../types/types";

export const App: React.FC = () => {
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [busbarDialogOpen, setBusbarDialogOpen] = useState<boolean>(false);
  const [diagramDialogOpen, setDiagramDialogOpen] = useState<boolean>(false);
  const [groupDialogOpen, setGroupDialogOpen] = useState<boolean>(false);
  const [searchKeyword, setSearchKeyword] = useState<string>("");
  const [graph, setGraph] = useState<Graph | undefined>();
  const [stencilOpen, setStencilOpen] = useState<boolean>(false);
  const [stencilComponent, setStencilComponent] = useState<
    Stencil | undefined
  >();
  const [selectedNode, setSelectedNode] = useState<Node<any> | null>(null);
  const [selectedDiagram, setSelectedDiagram] = useState<DiagramType | null>(
    null,
  );
  const [selectedGroup, setSelectedGroup] = useState<GroupType | null>(null);
  const [importedDiagram, setImportedDiagram] =
    useState<DiagramGraphType | null>(null);
  const [isEditMode, setIsEditMode] = useState<boolean>(false);
  const [editModeDialog, setEditModeDialog] = useState<boolean>(false);
  const [isPowerFlow, setIsPowerFlow] = useState<boolean>(false);
  const [isPannable, setIsPannable] = useState<boolean>(false);
  const [zoomValue, setZoomValue] = useState<number>(50);
  const [openLeftPanel, setOpenLeftPanel] = useState<boolean>(false);
  const [openRightPanel, setOpenRightPanel] = useState<boolean>(false);
  const [minimap, setMinimap] = useState<MiniMap | undefined>();

  return (
    <AppContext.Provider
      value={{
        drawerOpen,
        setDrawerOpen,
        busbarDialogOpen,
        setBusbarDialogOpen,
        diagramDialogOpen,
        setDiagramDialogOpen,
        groupDialogOpen,
        setGroupDialogOpen,
        editModeDialog,
        setEditModeDialog,
        searchKeyword,
        setSearchKeyword,
      }}
    >
      <GraphContext.Provider
        value={{
          graph,
          setGraph,
          selectedDiagram,
          setSelectedDiagram,
          selectedGroup,
          setSelectedGroup,
          selectedNode,
          setSelectedNode,
          importedDiagram,
          setImportedDiagram,
          isEditMode,
          setIsEditMode,
          isPowerFlow,
          setIsPowerFlow,
          isPannable,
          setIsPannable,
          zoomValue,
          setZoomValue,
          minimap,
          setMinimap,
          openLeftPanel,
          setOpenLeftPanel,
          openRightPanel,
          setOpenRightPanel,
        }}
      >
        <StencilContext.Provider
          value={{
            stencilOpen,
            setStencilOpen,
            stencilComponent,
            setStencilComponent,
          }}
        >
          <Routes>
            {routesArray.map((page) => {
              const RouteElement = page.component;
              return (
                <Route
                  id={page.route}
                  key={`route_${page.route}`}
                  path={`${page.route}`}
                  element={
                    page.title === "Diagram" ? (
                      <RouteElement />
                    ) : (
                      <DrawerLayout
                        drawer={<NavigationDrawer />}
                        sx={{ height: "100%" }}
                      >
                        <RouteElement />
                      </DrawerLayout>
                    )
                  }
                />
              );
            })}
            <Route
              id="recent-diagrams"
              path={"*"}
              element={<Navigate to={"/recent-diagrams"} />}
            />
          </Routes>
        </StencilContext.Provider>
      </GraphContext.Provider>
    </AppContext.Provider>
  );
};
