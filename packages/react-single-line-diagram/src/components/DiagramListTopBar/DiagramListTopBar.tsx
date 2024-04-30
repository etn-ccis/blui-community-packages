import React, { useState } from "react";
import { useNavigate } from "react-router";
import { useParams } from "react-router-dom";

import { useSelector, useDispatch } from "react-redux";
import { removeGroup } from "../../redux";

import { useTranslation } from "react-i18next";

import {
  Box,
  Button,
  Menu,
  MenuItem,
  Snackbar,
  Typography,
} from "@mui/material";
import { ArrowBackIos, Add, Settings } from "@mui/icons-material";

import * as Colors from "@brightlayer-ui/colors";

import { CustomIconButton } from "../CustomIconButton/CustomIconButton";

import { useApp } from "../../context/appContextProvider";
import { useGraph } from "../../context/graphContextProvider";

import { IDiagramListTopBar, GroupType } from "../../types/types";

export const DiagramListTopBar: React.FC<IDiagramListTopBar> = ({
  title,
  description,
}) => {
  const { t } = useTranslation();
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { setDiagramDialogOpen, setGroupDialogOpen, setEditModeDialog } =
    useApp();
  const { selectedGroup, setSelectedGroup, setSelectedDiagram } = useGraph();
  const group: GroupType = useSelector(({ groups }) => {
    if (groups.length !== 0) {
      return groups.find((element: GroupType) => element.id === id);
    }
  });
  const [snackbarOpen, setSnackbarOpen] = useState<boolean>(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const open = Boolean(anchorEl);

  const handleSettings = (e: React.MouseEvent<HTMLElement>): void => {
    const currentTargetId = e.currentTarget.id;

    if (currentTargetId === "edit") {
      setSelectedGroup(group);
      setEditModeDialog(true);
      setGroupDialogOpen(true);
    }

    if (currentTargetId === "delete") {
      if (selectedGroup) dispatch(removeGroup(selectedGroup));
      navigate("/recent-diagrams");
      setSnackbarOpen(true);
    }
  };

  const handleCloseSettings = (): void => setAnchorEl(null);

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
      <Box
        sx={{
          display: "flex",
          width: "100%",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Box display="flex" gap="10px" alignItems="center">
          <CustomIconButton
            id="diagramListTopBar-back"
            tooltipTitle={t("button.back")}
            name="back"
            icon={<ArrowBackIos />}
            onClick={(): void => {}}
          />
          <Box>
            <Typography variant="h6" color={Colors.black[500]}>
              {title}
            </Typography>
            {description && (
              <Typography color={Colors.black[400]}>{description}</Typography>
            )}
          </Box>
        </Box>
        <Box sx={{ display: "inherit", gap: "20px" }}>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={(): void => {
              setDiagramDialogOpen(true);
              setEditModeDialog(false);
              setSelectedDiagram(null);
            }}
          >
            {t("button.newDiagram")}
          </Button>
          <CustomIconButton
            id="diagramListTopBar-settings"
            tooltipTitle={t("button.settings")}
            name="settings"
            icon={<Settings />}
            style={{
              border: "1px solid rgb(66, 78, 84, 0.3)",
              borderRadius: "4px",
              "&:hover": { color: Colors.blue[500] },
            }}
            disabled={title === "Recent Diagrams" ? true : false}
            onClick={(e: React.BaseSyntheticEvent): void =>
              setAnchorEl(e.currentTarget)
            }
          />
        </Box>
      </Box>
      <Menu
        id="diagramListTopBarMenu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleCloseSettings}
        onClick={handleCloseSettings}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
      >
        <MenuItem
          id="edit"
          onClick={(e: React.MouseEvent<HTMLElement>): void =>
            handleSettings(e)
          }
        >
          {t("button.edit")}
        </MenuItem>
        <MenuItem
          id="delete"
          onClick={(e: React.MouseEvent<HTMLElement>): void =>
            handleSettings(e)
          }
        >
          {t("button.delete")}
        </MenuItem>
      </Menu>
      <Snackbar
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        message={t("success.deletedGroup")}
      />
    </>
  );
};
