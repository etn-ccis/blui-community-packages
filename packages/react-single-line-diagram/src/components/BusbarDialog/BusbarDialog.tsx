import React, { useState } from "react";

import { useTranslation } from "react-i18next";

import { v4 as uuidv4 } from "uuid";

import { useDispatch } from "react-redux";
import { addBusbar } from "../../redux";

import {
  Box,
  Button,
  Dialog,
  Divider,
  DialogContentText,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
  SelectChangeEvent,
} from "@mui/material";

import * as Colors from "@brightlayer-ui/colors";

import { cancelButtonStyle } from "./styles";

import { useApp } from "../../context/appContextProvider";
import { useGraph } from "../../context/graphContextProvider";

import { BlockParametersType } from "../../types/types";

export const BusbarDialog: React.FC = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { busbarDialogOpen, setBusbarDialogOpen } = useApp();
  const { selectedNode } = useGraph();
  const [newBlockParameters, setNewBlockParameters] =
    useState<BlockParametersType>({
      id: "",
      ratedVoltage: "",
      networkFrequency: "",
      measurementPortsNumber: 0,
      busType: "AC",
    });
  const [error, setError] = useState<boolean>(false);

  const onChangeBusbarInfo = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setNewBlockParameters({
      ...newBlockParameters,
      id: selectedNode ? selectedNode.id : uuidv4(),
      ratedVoltage:
        e.target.id === "ratedVoltage"
          ? e.target.value
          : newBlockParameters.ratedVoltage,
      networkFrequency:
        e.target.id === "networkFrequency"
          ? e.target.value
          : newBlockParameters.networkFrequency,
      measurementPortsNumber:
        e.target.id === "measurementPortsNumber"
          ? parseInt(e.target.value)
          : newBlockParameters.measurementPortsNumber,
    });
    setError(false);
  };

  const onChangeBusType = (e: SelectChangeEvent): void => {
    setNewBlockParameters({ ...newBlockParameters, busType: e.target.value });
  };

  /**
   * Insert new Busbar Block Parameters
   */
  const handleInsertBlockParameters = (): void => {
    if (
      newBlockParameters.ratedVoltage === "" ||
      newBlockParameters.networkFrequency === ""
    ) {
      setError(!error);
      return;
    }

    dispatch(addBusbar(newBlockParameters));

    setBusbarDialogOpen(false);
    setNewBlockParameters({
      id: "",
      ratedVoltage: "",
      networkFrequency: "",
      measurementPortsNumber: 0,
      busType: "DC",
    });

    if (selectedNode) {
      selectedNode.resize(300, 24);
      selectedNode.updateData({
        hasBlockParameters: true,
      });
      selectedNode.attr({
        body: {
          stroke: Colors.gray[100],
          fill: Colors.white[50],
          strokeWidth: 5,
          rx: 10,
          ry: 50,
        },
      });
      Array.from({ length: 5 }).forEach(() => {
        selectedNode.addPort({ group: "top" });
        selectedNode.addPort({ group: "bottom" });
      });
    }
  };

  const busbarInputInfo = [
    {
      id: "ratedVoltage",
      label: t("diagram.busVoltageLabel"),
      contentText: "V",
    },
    {
      id: "networkFrequency",
      label: t("diagram.busFrequencyLabel"),
      contentText: "Hz",
    },
    {
      id: "measurementPortsNumber",
      label: t("diagram.busPortsNumberLabel"),
      contentText: "",
    },
  ];

  const busTypes: string[] = ["AC", "DC"];

  const busbarInput = ({
    id,
    label,
    contentText,
  }: {
    id: string;
    label: string;
    contentText: string;
  }): JSX.Element =>
    id !== "measurementPortsNumber" ? (
      <Box key={id} display="flex" alignItems="center" gap="20px">
        <TextField
          autoFocus={id === "ratedVoltage"}
          margin="dense"
          id={id}
          label={label}
          type="text"
          fullWidth
          variant="outlined"
          onChange={onChangeBusbarInfo}
          error={error}
          helperText={
            <Typography variant="body2" component="span">
              {error && `${label} ${t("warning.noEmpty")}`}
            </Typography>
          }
        />
        <DialogContentText>{contentText}</DialogContentText>
      </Box>
    ) : (
      <TextField
        key={id}
        margin="dense"
        id={id}
        label={label}
        type="text"
        fullWidth
        variant="outlined"
        onChange={onChangeBusbarInfo}
      />
    );

  return (
    <Dialog
      sx={{ ".MuiDialog-paper": { width: "450px", boxShadow: "none" } }}
      open={busbarDialogOpen}
      onClose={(): void => setBusbarDialogOpen(false)}
    >
      <DialogTitle sx={{ padding: "24px 24px 16px" }}>
        {t("diagram.busbarTitle")}
      </DialogTitle>
      <DialogContent>
        <DialogContentText sx={{ color: `${Colors.black[500]}` }}>
          {t("diagram.busbarLabel")}
        </DialogContentText>
        <Box padding="35px 0 10px 0">
          {busbarInputInfo.map(({ id, label, contentText }) =>
            busbarInput({
              id: id,
              label: label,
              contentText: contentText,
            }),
          )}
          <FormControl sx={{ marginTop: "10px" }} fullWidth>
            <InputLabel>{t("diagram.busType")}</InputLabel>
            <Select
              value={newBlockParameters.busType}
              label={t("diagram.busType")}
              onChange={onChangeBusType}
            >
              {busTypes.map((busType: string, index: number) => (
                <MenuItem key={index} value={busType}>
                  {busType}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      </DialogContent>
      <Divider />
      <DialogActions sx={{ padding: "24px" }}>
        <Button
          sx={cancelButtonStyle}
          onClick={(): void => setBusbarDialogOpen(false)}
        >
          {t("button.cancel")}
        </Button>
        <Button
          sx={{ boxShadow: "none", minWidth: "90px" }}
          variant="contained"
          onClick={handleInsertBlockParameters}
        >
          {t("button.insert")}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
