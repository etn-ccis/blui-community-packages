import React, { useState, useEffect } from "react";

import { useTranslation } from "react-i18next";

import { v4 as uuidv4 } from "uuid";

import { useDispatch, useSelector } from "react-redux";
import { addDiagram, updateDiagram } from "../../redux";

import {
  Box,
  Button,
  Dialog,
  Divider,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Typography,
  FormControl,
  InputLabel,
  Select,
  FormHelperText,
  MenuItem,
  SelectChangeEvent,
} from "@mui/material";

import { cancelButtonStyle, createButtonStyle } from "./styles";

import { useApp } from "../../context/appContextProvider";
import { useGraph } from "../../context/graphContextProvider";

import { DiagramType, GroupType } from "../../types/types";

export const DiagramDialog: React.FC = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const {
    diagramDialogOpen,
    setDiagramDialogOpen,
    editModeDialog,
    setEditModeDialog,
  } = useApp();
  const { setSelectedDiagram, selectedDiagram } = useGraph();
  const [newDiagram, setNewDiagram] = useState<DiagramType>({
    id: "",
    name: "",
    lastEdit: "",
    description: "",
    group: "",
  });
  const [error, setError] = useState<boolean>(false);
  const [groupError, setGroupError] = useState<boolean>(false);

  const handleGroupChange = (event: SelectChangeEvent): void => {
    setNewDiagram({
      ...newDiagram,
      group: event.target.value,
    });
    setGroupError(false);
  };

  const groupsList: GroupType[] = useSelector(({ groups }) => {
    if (groups.length !== 0) {
      return groups;
    }
  });

  useEffect(() => {
    if (editModeDialog && selectedDiagram) setNewDiagram(selectedDiagram);
  }, [editModeDialog, selectedDiagram]);

  const onChangeDiagramInfo = (
    e: React.ChangeEvent<HTMLInputElement>,
  ): void => {
    const diagramName =
      e.target.name === "name" ? e.target.value : newDiagram.name;
    const diagramDescription =
      e.target.name === "description" ? e.target.value : newDiagram.description;

    setNewDiagram({
      ...newDiagram,
      id: editModeDialog ? newDiagram.id : uuidv4(),
      name: diagramName,
      description: diagramDescription,
      lastEdit: new Date().toString(),
      type: "microgrid",
      supportedViews: ["simple"],
    });
    setError(false);
  };

  /**
   * Close diagram dialog
   */
  const handleClose = (): void => {
    setDiagramDialogOpen(false);
    setSelectedDiagram(null);
    setEditModeDialog(false);
    setNewDiagram({
      id: "",
      name: "",
      lastEdit: "",
      description: "",
      group: "",
    });
  };

  /**
   * Create/Edit diagram
   */
  const handleCreateDiagram = (): void => {
    if (newDiagram.name === "") {
      setError(!error);
      return;
    }

    if (newDiagram.group === "") {
      setGroupError(!groupError);
      return;
    }

    if (newDiagram === selectedDiagram) {
      handleClose();
      return;
    }

    if (editModeDialog) {
      dispatch(updateDiagram(newDiagram));
    } else {
      dispatch(addDiagram(newDiagram));
    }

    handleClose();
  };

  return (
    <Dialog
      sx={{ ".MuiDialog-paper": { width: "450px" } }}
      id="diagramDialog"
      open={diagramDialogOpen}
      onClose={(): void => handleClose()}
    >
      <DialogTitle sx={{ padding: "30px 20px 35px" }}>
        {editModeDialog ? t("button.edit") : t("button.newDiagram")}
      </DialogTitle>
      <Divider />
      <DialogContent>
        <TextField
          autoFocus
          id="diagramDialogNameTextField"
          margin="dense"
          name="name"
          label={t("diagram.properties.diagramName")}
          type="text"
          fullWidth
          variant="outlined"
          value={newDiagram.name}
          onChange={onChangeDiagramInfo}
          inputProps={{ maxLength: 50 }}
          error={error}
          helperText={
            <Box display="flex" justifyContent="space-between" component="span">
              <Typography variant="body2" component="span">
                {error && t("warning.diagramName")}
              </Typography>
              <Typography
                variant="body2"
                component="span"
              >{`${newDiagram.name.length}/50`}</Typography>
            </Box>
          }
        />
        <TextField
          id="diagramDialogDescriptionTextField"
          margin="dense"
          name="description"
          label={t("diagram.properties.description")}
          type="text"
          fullWidth
          variant="outlined"
          value={newDiagram.description}
          onChange={onChangeDiagramInfo}
          inputProps={{ maxLength: 500 }}
          helperText={
            <Box display="flex" justifyContent="flex-end" component="span">
              <Typography variant="body2" component="span">
                {newDiagram.description
                  ? `${newDiagram.description.length}/500`
                  : "0/500"}
              </Typography>
            </Box>
          }
        />
        <FormControl
          variant={"outlined"}
          sx={{ width: "100%" }}
          error={groupError}
        >
          <InputLabel>{t("title.group")}</InputLabel>
          <Select
            value={newDiagram.group}
            onChange={handleGroupChange}
            label={t("title.group")}
            name="group"
          >
            {groupsList &&
              groupsList.length > 0 &&
              groupsList.map((item: GroupType, index: any) => (
                <MenuItem value={item.name} key={index}>
                  {item.name}
                </MenuItem>
              ))}
          </Select>
          <FormHelperText>
            {groupError && t("warning.selectGroup")}
          </FormHelperText>
        </FormControl>
      </DialogContent>
      <Divider />
      <DialogActions sx={{ padding: "30px 20px" }}>
        <Button
          sx={cancelButtonStyle}
          id="diagramDialogCancelDiagramButton"
          onClick={(): void => handleClose()}
        >
          {t("button.cancel")}
        </Button>
        <Button
          sx={createButtonStyle}
          id="diagramDialogCreateDiagramButton"
          variant="contained"
          onClick={handleCreateDiagram}
        >
          {editModeDialog ? t("button.save") : t("button.create")}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
