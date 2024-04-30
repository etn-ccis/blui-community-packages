import React from "react";

import {
  Box,
  Divider,
  FormControlLabel,
  IconButton,
  Switch,
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";

import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import PauseIcon from "@mui/icons-material/Pause";
import ModeEditIcon from "@mui/icons-material/ModeEdit";
import MapIcon from "@mui/icons-material/Map";

import { useTranslation } from "react-i18next";

export const ViewModeTopbar: React.FC = () => {
  const { t } = useTranslation();
  const [viewMode, setViewMode] = React.useState("standard");

  const handleChange = (
    e: React.MouseEvent<HTMLElement>,
    newViewMode: string,
  ): void => {
    setViewMode(newViewMode);
  };

  return (
    <Box className={"viewModeTopToolBar"}>
      <Divider />
      <Box
        display="flex"
        alignItems="center"
        justifyContent="space-between"
        padding="0 20px"
        height="42px"
      >
        <Box display="flex" alignContent="center" sx={{ fontSize: "14px" }}>
          <IconButton aria-label="play">
            <PlayArrowIcon />
          </IconButton>
          <IconButton aria-label="pause">
            <PauseIcon />
          </IconButton>
          <FormControlLabel
            value="showdetails"
            control={<Switch color="primary" />}
            label={t("button.showDetails")}
            labelPlacement="start"
            sx={{ ".MuiFormControlLabel-label": { fontSize: "14px" } }}
          />
        </Box>
        <Box display={"flex"} alignContent={"center"} sx={{ fontSize: "14px" }}>
          <ToggleButtonGroup
            color="primary"
            value={viewMode}
            exclusive
            onChange={handleChange}
            aria-label="viewMode"
            sx={{ height: "25px", fontSize: "14px" }}
            size="small"
          >
            <ToggleButton
              value="standard"
              sx={{ textTransform: "none", fontSize: "10px", fontWeight: 400 }}
            >
              {t("button.standard")} &nbsp;{" "}
              <ModeEditIcon sx={{ fontSize: "16px" }} />
            </ToggleButton>
            <ToggleButton
              value="map"
              sx={{ textTransform: "none", fontSize: "10px", fontWeight: 400 }}
            >
              {t("button.map")} &nbsp; <MapIcon sx={{ fontSize: "16px" }} />
            </ToggleButton>
          </ToggleButtonGroup>
        </Box>
      </Box>
      <Divider />
    </Box>
  );
};
