import React, { useState, useCallback } from "react";
import { useNavigate } from "react-router";

import { useSelector, useDispatch } from "react-redux";
import { addDiagram, addDiagramGraph } from "../../redux";

import { useTranslation } from "react-i18next";

import { v4 as uuidv4 } from "uuid";

import {
  useMediaQuery,
  useTheme,
  Box,
  Typography,
  Divider,
  Button,
} from "@mui/material";
import { ArrowBackIos, Menu, Add, FileUpload } from "@mui/icons-material";

import {
  Drawer,
  DrawerBody,
  DrawerHeader,
  DrawerSubheader,
  DrawerNavGroup,
  DrawerNavItem,
  DrawerFooter,
  Spacer,
} from "@brightlayer-ui/react-components";

import * as Colors from "@brightlayer-ui/colors";

import { importButtonStyle } from "./styles";

import { useApp } from "../../context/appContextProvider";
import { useGraph } from "../../context/graphContextProvider";

import { routesArray } from "../../router/routes";

import { Footer } from "../Footer/Footer";
import { DiagramDialog } from "../DiagramDialog/DiagramDialog";
import { GroupDialog } from "../GroupDialog/GroupDialog";
import { SearchBar } from "../Search/SearchBar";
import { CustomIconButton } from "../CustomIconButton/CustomIconButton";

import { GroupType } from "../../types/types";

import drawerHeaderBackground from "../../assets/images/drawerHeaderBackground.png";

export const NavigationDrawer: React.FC = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const {
    drawerOpen,
    setDrawerOpen,
    setDiagramDialogOpen,
    setGroupDialogOpen,
    setEditModeDialog,
    searchKeyword,
  } = useApp();
  const { setImportedDiagram, setSelectedDiagram, setSelectedGroup } =
    useGraph();
  const theme = useTheme();
  const navigate = useNavigate();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const groupsList: GroupType[] = useSelector(({ groups }) => {
    if (groups.length !== 0) {
      const filteredGroups = groups.filter((group: GroupType) =>
        group.name.toLowerCase().includes(searchKeyword.toLowerCase()),
      );
      const groupsArray =
        searchKeyword !== "" && filteredGroups.length !== 0
          ? filteredGroups
          : groups;

      return groupsArray;
    }
  });
  const [selected, setSelected] = useState<string>("recent-diagrams");

  /**
   * Navigate to a specific page
   */
  const handleNavigate = useCallback(
    (id: string): void => {
      navigate(`/${id}`);
      setSelected(id);
    },
    [navigate, setSelected],
  );

  /**
   * Open Selected Group by id
   * @param id
   */
  const handleOpenGroup = useCallback(
    (id: string): void => {
      navigate(`/group/${id}`);
      setSelected(id);
    },
    [navigate, setSelected],
  );

  /**
   * Import Diagram
   * @param e React.BaseSyntheticEvent
   */
  const importDiagram = (e: React.BaseSyntheticEvent): void => {
    const json = e.target.files[0];
    const fileReader = new FileReader();
    const fileName = json.name.split(".");

    const newDiagram = {
      id: uuidv4(),
      name: fileName[0],
      description: "",
      lastEdit: new Date().toString(),
      type: "microgrid",
      supportedViews: ["simple"],
    };

    dispatch(addDiagram(newDiagram));

    fileReader.readAsText(json, "UTF-8");
    fileReader.onload = (event: ProgressEvent<FileReader>): void => {
      if (event.target) {
        const content = event.target.result as string;
        setImportedDiagram({
          id: newDiagram.id,
          diagramGraph: content,
        });
        dispatch(
          addDiagramGraph({
            id: newDiagram.id,
            diagramGraph: content,
          }),
        );
      }
    };

    navigate(`/diagram/${newDiagram.id}`);
  };

  return (
    <>
      <Drawer
        width="19rem"
        id="navigationDrawer"
        open={drawerOpen}
        ModalProps={{
          onBackdropClick: (): void => {
            setDrawerOpen(false);
          },
        }}
        variant={isMobile ? "temporary" : "permanent"}
        activeItem={selected}
      >
        <DrawerHeader
          title={t("title.appTitle")}
          subtitle={t("title.appSubtitle")}
          id="navigationDrawer-header"
          backgroundImage={drawerHeaderBackground}
          icon={drawerOpen ? <ArrowBackIos /> : <Menu />}
          onIconClick={(): void => {
            setDrawerOpen(false);
          }}
        />
        <DrawerSubheader id="navigationDrawer-subheader" divider={false}>
          <SearchBar />
        </DrawerSubheader>
        <DrawerBody id="navigationDrawer-body">
          <DrawerNavGroup
            itemIconColor={Colors.gray[300]}
            items={routesArray
              .filter(
                (page) => page.title !== "Diagram" && page.title !== "Group",
              )
              .map((page) => {
                const Icon = page.icon;

                return {
                  title: page.title,
                  itemID: page.route || "",
                  icon: <Icon />,
                  onClick:
                    page.route !== undefined
                      ? (): void => {
                          handleNavigate(page.route);
                          if (isMobile) setDrawerOpen(false);
                        }
                      : undefined,
                };
              })}
            hidePadding
          />
          <Divider />
          <Spacer height={30} flex={0} />
          <DrawerNavGroup
            hidePadding
            itemID="navigationDrawer-groups"
            titleDivider={false}
            titleContent={
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  py: 1,
                }}
              >
                <Typography variant="subtitle1">{t("title.groups")}</Typography>
                <CustomIconButton
                  id="navigationDrawer-newGroup"
                  tooltipTitle={t("button.newGroup")}
                  name="newGroup"
                  icon={<Add />}
                  onClick={(): void => {
                    setGroupDialogOpen(true);
                    setEditModeDialog(false);
                    setSelectedGroup(null);
                  }}
                />
              </Box>
            }
          >
            {groupsList &&
              groupsList.length !== 0 &&
              groupsList.map((group: GroupType) => (
                <DrawerNavItem
                  key={group.id}
                  title={group.name}
                  itemID={group.id}
                  onClick={(): void => handleOpenGroup(group.id)}
                />
              ))}
          </DrawerNavGroup>
          <Spacer />
          <DrawerNavGroup itemID="navigationDrawer-diagram">
            <DrawerNavItem
              title={t("button.newDiagram")}
              itemID="navigationDrawer-newDiagram"
              icon={<Add />}
              itemIconColor={Colors.gray[300]}
              onClick={(): void => {
                setDiagramDialogOpen(true);
                setSelectedDiagram(null);
                setEditModeDialog(false);
              }}
            />
          </DrawerNavGroup>
          <Button
            sx={importButtonStyle}
            id="navigationDrawer-importButton"
            component="label"
            role={undefined}
            variant="outlined"
            startIcon={<FileUpload style={{ width: "24px", height: "24px" }} />}
          >
            {t("button.importDiagram")}
            <input
              hidden
              type="file"
              accept="application/json"
              onChange={importDiagram}
            />
          </Button>
        </DrawerBody>
        <DrawerFooter id="drawerFooter">
          <Footer />
        </DrawerFooter>
      </Drawer>
      <DiagramDialog />
      <GroupDialog />
    </>
  );
};
