import React, { useState } from "react";
import { useParams, useLocation } from "react-router-dom";

import { useTranslation } from "react-i18next";

import { useSelector } from "react-redux";

import { Box, Grid, useTheme, useMediaQuery } from "@mui/material";

import { EmptyState, ToolbarMenu } from "@brightlayer-ui/react-components";

import { AccountTree, List, GridView } from "@mui/icons-material";
import { SitemapOutline } from "@brightlayer-ui/icons-mui";

import * as Colors from "@brightlayer-ui/colors";

import { pageBoxStyle } from "../../styles/styles";

import { useApp } from "../../context/appContextProvider";

import { DiagramListTopBar } from "../../components/DiagramListTopBar/DiagramListTopBar";
import { DiagramCard } from "../../components/DiagramCard/DiagramCard";
import { DiagramTable } from "../../components/DiagramTable/DiagramTable";
import { CustomAppBar } from "../../components/CustomAppBar/CustomAppBar";
import { CustomIconButton } from "../../components/CustomIconButton/CustomIconButton";

import { DiagramType, GroupType } from "../../types/types";

export const DiagramListPage: React.FC = () => {
  const { t } = useTranslation();
  const { id } = useParams();
  const location = useLocation();
  const theme = useTheme();
  const md = useMediaQuery(theme.breakpoints.up("md"));
  const { searchKeyword } = useApp();
  const diagramList: DiagramType[] = useSelector(({ diagrams }) => {
    if (diagrams.length !== 0) {
      const foundedDiagram = diagrams.filter((diagram: DiagramType) =>
        diagram.name.toLowerCase().includes(searchKeyword.toLowerCase()),
      );
      const diagramsArray =
        searchKeyword !== "" && foundedDiagram.length !== 0
          ? foundedDiagram
          : diagrams;
      return diagramsArray;
    }
  });
  const selectedGroup: GroupType = useSelector(({ groups }) => {
    if (groups.length !== 0) {
      return groups.find((group: GroupType) => group.id === id);
    }
  });
  const [view, setView] = useState("gridView");

  // ** Check for old local storage keys **/
  const keys: string[] = [
    "diagrams",
    "diagramGraphs",
    "busbars",
    "groups",
    "attributes",
    "deviceInfo",
  ];
  keys.map((key: string) => {
    const keyValue = localStorage.getItem(key);
    if (keyValue) localStorage.removeItem(key);
  });

  const handleChangeView = (e: React.BaseSyntheticEvent): void => {
    const name = e.currentTarget.name;
    setView(name);
  };

  return (
    <Box id="diagramListPage" sx={pageBoxStyle}>
      <CustomAppBar />
      <Box flex="1 1 0px" padding="2em 2em 0">
        <Box display="flex" flexDirection="column" gap="15px">
          {location.pathname === "/recent-diagrams" ? (
            <DiagramListTopBar title={t("recentDiagrams")} />
          ) : (
            <DiagramListTopBar
              title={selectedGroup ? selectedGroup.name : "N/A"}
              description={selectedGroup && selectedGroup.description}
            />
          )}
          <Box display="flex" justifyContent="space-between">
            <ToolbarMenu
              id="diagramList-allFilesToolbarMenu"
              label={t("allFiles")}
              menuGroups={[
                {
                  items: [
                    {
                      title: t("allFiles"),
                      onClick: (): void => {},
                    },
                  ],
                },
              ]}
            />
            <Box display="flex" gap="10px">
              <ToolbarMenu
                sx={{ margin: "0 15px" }}
                id="diagramList-mostRecentToolbarMenu"
                label={t("mostRecent")}
                menuGroups={[
                  {
                    items: [
                      {
                        title: t("mostRecent"),
                        onClick: (): void => {},
                      },
                    ],
                  },
                ]}
              />
              <Box>
                <CustomIconButton
                  id={"diagramList-listViewButton"}
                  tooltipTitle={t("button.listView")}
                  name="listView"
                  icon={<List />}
                  style={{
                    "&:hover": {
                      color: Colors.blue[500],
                      backgroundColor: "rgb(0, 123, 193, 0.04)",
                    },
                    color:
                      view === "listView" ? Colors.blue[500] : Colors.gray[500],
                    backgroundColor:
                      view === "listView"
                        ? "rgb(0, 123, 193, 0.04)"
                        : "transparent",
                    borderRadius: "unset",
                  }}
                  onClick={(e: React.BaseSyntheticEvent): void =>
                    handleChangeView(e)
                  }
                />
                <CustomIconButton
                  id="diagramList-gridViewButton"
                  tooltipTitle={t("button.gridView")}
                  name="gridView"
                  icon={<GridView />}
                  style={{
                    "&:hover": {
                      color: Colors.blue[500],
                      backgroundColor: "rgb(0, 123, 193, 0.04)",
                    },
                    color:
                      view === "gridView" ? Colors.blue[500] : Colors.gray[500],
                    backgroundColor:
                      view === "gridView"
                        ? "rgb(0, 123, 193, 0.04)"
                        : "transparent",
                    borderRadius: "unset",
                  }}
                  onClick={(e: React.BaseSyntheticEvent): void =>
                    handleChangeView(e)
                  }
                />
              </Box>
            </Box>
          </Box>
        </Box>
        {view === "gridView" && diagramList && diagramList.length !== 0 && (
          <Box
            id="diagramList-gridView"
            display="flex"
            height="calc(100% - 102px)"
            padding="1em 0.5em"
          >
            <Grid
              sx={{ height: "320px", marginTop: "0px" }}
              container
              spacing={2}
              rowSpacing={4}
            >
              {diagramList.map((diagram: DiagramType) => (
                <Grid key={diagram.id} item xs={md ? undefined : 4}>
                  <DiagramCard {...diagram} />
                </Grid>
              ))}
            </Grid>
          </Box>
        )}
        {view === "listView" && diagramList && diagramList.length !== 0 && (
          <Box
            id="diagramList-listView"
            display="flex"
            height="calc(100% - 110px)"
            padding="1em 0.5em"
          >
            <DiagramTable diagramList={diagramList} />
          </Box>
        )}
        {(!diagramList || diagramList.length === 0) && (
          <EmptyState
            id={
              location.pathname === "/recent-diagrams"
                ? "emptyState-recentDiagrams"
                : "emptyState-groups"
            }
            icon={
              location.pathname === "/recent-diagrams" ? (
                <AccountTree fontSize={"inherit"} />
              ) : (
                <SitemapOutline fontSize={"inherit"} />
              )
            }
            title={
              location.pathname === "/recent-diagrams"
                ? t("recentDiagrams")
                : t("title.group")
            }
            description={
              location.pathname === "/recent-diagrams"
                ? t("noRecentDiagrams")
                : t("title.noGroup")
            }
          />
        )}
      </Box>
    </Box>
  );
};
