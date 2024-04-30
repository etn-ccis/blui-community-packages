import React, { useState } from "react";

import { v4 as uuidv4 } from "uuid";

import { useTranslation } from "react-i18next";

import { format } from "date-fns";

import { useDispatch, useSelector } from "react-redux";
import { addDiagram, removeDiagram, removeDiagramGraph } from "../../redux";

import {
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Snackbar,
} from "@mui/material";

import { ContentCopy, Create, Delete, FileDownload } from "@mui/icons-material";

import { useApp } from "../../context/appContextProvider";
import { useGraph } from "../../context/graphContextProvider";

import { DiagramGraphType, OptionsMenuType } from "../../types/types";

export const OptionsMenu: React.FC<OptionsMenuType> = ({
  diagram,
  anchorEl,
  open,
  close,
  isGridView,
}) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { setDiagramDialogOpen, setEditModeDialog } = useApp();
  const { setSelectedDiagram } = useGraph();
  const selectedDiagramGraph: DiagramGraphType = useSelector(
    ({ diagramGraphs }) => {
      if (diagramGraphs.length !== 0) {
        return diagramGraphs.find(
          (diagramGraph: DiagramGraphType) => diagramGraph.id === diagram.id,
        );
      }
    },
  );
  const [saveJsonFile, setSaveJsonFile] = useState<any>(null);
  const [snackbarOpen, setSnackbarOpen] = useState<boolean>(false);

  /**
   * Handle menu options (duplicate, edit, export and delete)
   * @param e React.BaseSyntheticEvent
   */
  const handleMenuOption = (e: React.BaseSyntheticEvent): void => {
    const id = e.currentTarget.id;

    if (id === "duplicate") {
      const newDiagramName: string = diagram.name.replace(
        /_\d+/,
        (value): string => {
          const newName = value.replace(/\d+/, (number): string => {
            const copyNumber = parseInt(number) + 1;
            return copyNumber.toString();
          });
          return newName;
        },
      );

      dispatch(
        addDiagram({
          ...diagram,
          id: uuidv4(),
          name:
            diagram.name.search(/_\d+/) === -1
              ? `${diagram.name} copy_1`
              : newDiagramName,
          lastEdit: new Date().toString(),
        }),
      );
    }

    if (id === "edit") {
      setSelectedDiagram(diagram);
      setEditModeDialog(true);
      setDiagramDialogOpen(true);
    }

    if (id === "export") {
      if (!selectedDiagramGraph) {
        setSnackbarOpen(true);
        return;
      }

      const parsedJson = JSON.parse(selectedDiagramGraph.diagramGraph);
      const jsonString = `data:text/json;chatset=utf-8,${encodeURIComponent(
        JSON.stringify(parsedJson),
      )}`;

      setSaveJsonFile(jsonString);
    }

    if (id === "delete") {
      dispatch(removeDiagram(diagram));

      if (selectedDiagramGraph)
        dispatch(removeDiagramGraph(selectedDiagramGraph));
    }
  };

  /**
   * Get current date
   * @returns Date format "yyyy/MM/dd"
   */
  const getDate = (): string => {
    const date: string = format(new Date(), "yyyy/MM/dd");
    return date;
  };

  /**
   * Close Snackbar
   * @param e React.SyntheticEvent | Event
   * @param reason Mouse event name
   * @returns
   */
  const handleCloseSnackbar = (
    e: React.SyntheticEvent | Event,
    reason?: string,
  ): void => {
    if (reason === "clickaway") {
      return;
    }

    setSnackbarOpen(false);
  };

  return (
    <>
      <Menu
        id="optionsMenu"
        anchorEl={anchorEl}
        open={open}
        onClose={close}
        onClick={close}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
      >
        {isGridView && (
          <MenuItem
            id="duplicate"
            value="duplicate"
            onClick={(e: React.BaseSyntheticEvent): void => handleMenuOption(e)}
          >
            <ListItemIcon>
              <ContentCopy />
            </ListItemIcon>
            <ListItemText>{t("button.duplicate")}</ListItemText>
          </MenuItem>
        )}
        {isGridView && (
          <MenuItem
            id="edit"
            value="edit"
            onClick={(e: React.BaseSyntheticEvent): void => handleMenuOption(e)}
          >
            <ListItemIcon>
              <Create />
            </ListItemIcon>
            <ListItemText>{t("button.edit")}</ListItemText>
          </MenuItem>
        )}
        <MenuItem
          id="export"
          onClick={(e: React.BaseSyntheticEvent): void => handleMenuOption(e)}
          href={saveJsonFile}
          download={`${
            diagram ? `${getDate()} ${diagram.name}` : `${getDate()} diagram`
          }.json`}
          component="a"
        >
          <ListItemIcon>
            <FileDownload />
          </ListItemIcon>
          <ListItemText>{t("button.export")}</ListItemText>
        </MenuItem>
        <MenuItem
          id="delete"
          onClick={(e: React.BaseSyntheticEvent): void => handleMenuOption(e)}
        >
          <ListItemIcon>
            <Delete />
          </ListItemIcon>
          <ListItemText>{t("button.delete")}</ListItemText>
        </MenuItem>
      </Menu>
      <Snackbar
        id="optionsMenu-snackbar"
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        message={t("warning.noExport")}
      />
    </>
  );
};
