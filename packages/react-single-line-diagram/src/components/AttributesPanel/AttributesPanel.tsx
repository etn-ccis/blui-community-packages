import React, { useRef, useEffect } from "react";

import {
  Box,
  Card,
  CardContent,
  Typography,
  Divider,
  Collapse,
} from "@mui/material";
import { ChannelValue } from "@brightlayer-ui/react-components";

import { Visibility } from "@mui/icons-material";

import * as Colors from "@brightlayer-ui/colors";

import { attributesCardContent } from "./styles";

import { CustomIconButton } from "../CustomIconButton/CustomIconButton";

import { AttributesPanelType, AttributesType } from "../../types/types";

export const AttributesPanel: React.FC<AttributesPanelType> = ({
  position,
  open,
  label,
  attributes,
  handleClose,
  setAttrsCardHeight,
}) => {
  const cardContainer = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (cardContainer.current)
      setAttrsCardHeight(cardContainer.current.offsetHeight);
  }, []);

  return (
    <Collapse in={open} timeout="auto" unmountOnExit>
      <Box sx={{ height: "230px" }}>
        <Card
          ref={cardContainer}
          sx={{
            padding: 0,
            display: "block",
            position: "absolute",
            left: `${position.x}px`,
            top: `${position.y}px`,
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
                id="attributesPanel-hide"
                tooltipTitle="Hide"
                name="visibility "
                icon={<Visibility />}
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
                Object.entries(attrs).map(([key, val]) => {
                  if (key === "Status") return;
                  return (
                    <Box
                      key={key}
                      display="flex"
                      justifyContent="space-between"
                    >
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
                  );
                }),
              )}
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Collapse>
  );
};
