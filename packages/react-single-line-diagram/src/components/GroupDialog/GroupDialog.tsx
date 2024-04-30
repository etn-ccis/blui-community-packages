import React, { useState, useEffect } from "react";

import { useTranslation } from "react-i18next";

import { useDispatch } from "react-redux";
import { addGroup, updateGroup } from "../../redux";

import { v4 as uuidv4 } from "uuid";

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
} from "@mui/material";

import { cancelButtonStyle, createButtonStyle } from "./styles";

import { useApp } from "../../context/appContextProvider";
import { useGraph } from "../../context/graphContextProvider";

import { GroupType } from "../../types/types";

export const GroupDialog: React.FC = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const {
    editModeDialog,
    setEditModeDialog,
    groupDialogOpen,
    setGroupDialogOpen,
  } = useApp();
  const { selectedGroup, setSelectedGroup } = useGraph();
  const [newGroup, setNewGroup] = useState<GroupType>({
    id: "",
    name: "",
    description: "",
  });
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    if (editModeDialog && selectedGroup) setNewGroup(selectedGroup);
  }, [editModeDialog, selectedGroup]);

  const onChangeGroupInfo = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const groupName = e.target.name === "name" ? e.target.value : newGroup.name;
    const groupDescription =
      e.target.name === "description" ? e.target.value : newGroup.description;

    setNewGroup({
      ...newGroup,
      id: editModeDialog ? newGroup.id : uuidv4(),
      name: groupName,
      description: groupDescription,
    });
    setError(false);
  };

  /**
   * Close group dialog
   */
  const handleClose = (): void => {
    setGroupDialogOpen(false);
    setSelectedGroup(null);
    setEditModeDialog(false);
    setNewGroup({
      id: "",
      name: "",
      description: "",
    });
  };

  /**
   * Create/Edit group
   */
  const handleCreateGroup = (): void => {
    if (newGroup.name === "") {
      setError(!error);
      return;
    }

    if (newGroup === selectedGroup) {
      handleClose();
      return;
    }

    if (editModeDialog) {
      dispatch(updateGroup(newGroup));
    } else {
      dispatch(addGroup(newGroup));
    }

    handleClose();
  };

  return (
    <Dialog
      sx={{ ".MuiDialog-paper": { width: "450px", boxShadow: "none" } }}
      id="groupDialog"
      open={groupDialogOpen}
      onClose={(): void => handleClose()}
    >
      <DialogTitle sx={{ padding: "30px 20px 35px" }}>
        {editModeDialog ? t("button.edit") : t("title.newGroup")}
      </DialogTitle>
      <Divider />
      <DialogContent>
        <TextField
          autoFocus
          id="groupDialogNameTextField"
          margin="dense"
          name="name"
          label={t("group.name")}
          type="text"
          fullWidth
          variant="outlined"
          value={newGroup.name}
          onChange={onChangeGroupInfo}
          inputProps={{ maxLength: 50 }}
          error={error}
          helperText={
            <Box display="flex" justifyContent="space-between" component="span">
              <Typography variant="body2" component="span">
                {error && t("warning.groupName")}
              </Typography>
              <Typography
                variant="body2"
                component="span"
              >{`${newGroup.name.length}/50`}</Typography>
            </Box>
          }
        />
        <TextField
          id="groupDialogDescriptionTextField"
          margin="dense"
          name="description"
          label={t("group.description")}
          type="text"
          fullWidth
          variant="outlined"
          value={newGroup.description}
          onChange={onChangeGroupInfo}
          inputProps={{ maxLength: 500 }}
          helperText={
            <Box display="flex" justifyContent="flex-end" component="span">
              <Typography variant="body2" component="span">
                {newGroup.description
                  ? `${newGroup.description.length}/500`
                  : "0/500"}
              </Typography>
            </Box>
          }
        />
      </DialogContent>
      <Divider />
      <DialogActions sx={{ padding: "30px 20px" }}>
        <Button
          sx={cancelButtonStyle}
          id="groupDialogCancelGroupButton"
          onClick={(): void => handleClose()}
        >
          {t("button.cancel")}
        </Button>
        <Button
          sx={createButtonStyle}
          id="groupDialogCreateGroupButton"
          variant="contained"
          onClick={handleCreateGroup}
        >
          {editModeDialog ? t("button.save") : t("button.create")}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
