import React from "react";

import {
  Box,
  Card,
  CardContent,
  Typography,
  Divider,
  Collapse,
} from "@mui/material";
import { ChannelValue } from "@brightlayer-ui/react-components";

import { attributesCardContent } from "./styles";

import * as Colors from "@brightlayer-ui/colors";

import { Close } from "@mui/icons-material";

import { useGraph } from "../../context/graphContextProvider";

import { CustomIconButton } from "../CustomIconButton/CustomIconButton";

import { BusbarAttributesPanelType, AttributesType } from "../../types/types";

export const BusbarAttributesPanel: React.FC<BusbarAttributesPanelType> = ({
  open,
  handleClose,
  position,
  label,
  attributes,
}) => {
  const { graph } = useGraph();
  const newPosition = graph ? graph.localToPage(position) : { x: 0, y: 0 };

  return (
    <Collapse in={open} timeout="auto" unmountOnExit>
      <Box sx={{ height: "230px" }}>
        <Card
          sx={{
            padding: 0,
            display: "block",
            position: "absolute",
            left: `${newPosition.x}px`,
            top: `${newPosition.y}px`,
            zIndex: 1,
          }}
        >
          <CardContent sx={attributesCardContent}>
            <Box
              display="flex"
              alignItems="center"
              justifyContent="space-between"
              padding="15px 15px 0 15px"
            >
              <Typography variant="subtitle2" color={Colors.blue[500]}>
                {label ? label : "No label"}
              </Typography>
              <CustomIconButton
                id="busbarAttributesPanel-close"
                tooltipTitle="Close"
                name="close"
                icon={<Close />}
                onClick={(): void => handleClose()}
              />
            </Box>
            <Divider />
            <Box
              display="flex"
              flexDirection="column"
              gap="15px"
              padding="5px 15px 0 15px"
            >
              {attributes.map((attrs: AttributesType) =>
                Object.entries(attrs).map(([key, val]) => (
                  <Box key={key} display="flex" justifyContent="space-between">
                    <Typography>
                      {key === "Power" ? "Active Power" : key}
                    </Typography>
                    <ChannelValue
                      value={val}
                      units={
                        key === "Power"
                          ? "kW"
                          : key === "Voltage"
                          ? "V"
                          : key === "Current"
                          ? "A"
                          : key === "Irradiance"
                          ? "W/m2"
                          : ""
                      }
                    />
                  </Box>
                )),
              )}
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Collapse>
  );
};
