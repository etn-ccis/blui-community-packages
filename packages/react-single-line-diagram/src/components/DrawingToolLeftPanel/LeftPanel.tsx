import React, { useState, useEffect } from "react";

import { useTranslation } from "react-i18next";

import { Box, Collapse, Divider, Tab, Tabs } from "@mui/material";

import * as Colors from "@brightlayer-ui/colors";

import { tabStyle } from "../../styles/styles";

import { ReactComponent as KeyBoardTabLeft } from "../../assets/icons/keyBoardTabLeft.svg";
import { ReactComponent as KeyBoardTabRight } from "../../assets/icons/keyBoardTabRight.svg";

import { useGraph } from "../../context/graphContextProvider";

import { CustomTabPanel } from "../CustomTabPanel/CustomTabPanel";
import { LibrariesSection } from "./LibrariesSection";
import { ConnectionsSection } from "./ConnectionsSection";
import { CustomIconButton } from "../CustomIconButton/CustomIconButton";

type LeftPanelType = {
  graphContainer: HTMLElement | undefined;
};

export const LeftPanel: React.FC<LeftPanelType> = ({ graphContainer }) => {
  const { t } = useTranslation();
  const { isEditMode, openLeftPanel, setOpenLeftPanel } = useGraph();
  const [tabValue, setTabValue] = useState<string>("libraries");

  useEffect(() => {
    setOpenLeftPanel(isEditMode);
  }, [isEditMode]);

  const handleChangeTab = (e: React.SyntheticEvent, value: string): void => {
    setTabValue(value);
  };

  return (
    <Box
      sx={{
        maxWidth: "275px",
        minHeight: "calc(100vh - 135px)",
        borderRight: `1px solid ${Colors.blue[50]}`,
      }}
    >
      <Box display="flex" justifyContent="flex-end">
        <CustomIconButton
          id="leftPanel-button"
          tooltipTitle={openLeftPanel ? "Close Panel" : "Open Panel"}
          name="leftPanelButton"
          icon={openLeftPanel ? <KeyBoardTabLeft /> : <KeyBoardTabRight />}
          disabled={!isEditMode}
          onClick={(): void => setOpenLeftPanel(!openLeftPanel)}
        />
      </Box>
      <Divider />
      <Collapse in={openLeftPanel} timeout="auto" unmountOnExit>
        <Box sx={{ width: "275px", maxWidth: "275px" }}>
          <Tabs
            sx={{
              ".MuiTabs-indicator": {
                bottom: "10px",
                backgroundColor: Colors.blue[500],
                width:
                  tabValue === "libraries"
                    ? "60px !important"
                    : "85px !important",
                left:
                  tabValue === "libraries"
                    ? "40px !important"
                    : "60% !important",
              },
            }}
            value={tabValue}
            onChange={handleChangeTab}
          >
            <Tab sx={tabStyle} label={t("title.libraries")} value="libraries" />
            <Divider
              sx={{
                maxHeight: "20px",
                margin: "15px -1px",
                borderColor: Colors.blue[50],
              }}
              orientation="vertical"
              flexItem
            />
            <Tab
              sx={tabStyle}
              label={t("title.connections")}
              value="connections"
            />
          </Tabs>
          <CustomTabPanel value={tabValue} index="libraries">
            <LibrariesSection />
          </CustomTabPanel>
          <CustomTabPanel value={tabValue} index="connections">
            <ConnectionsSection graphContainer={graphContainer} />
          </CustomTabPanel>
        </Box>
      </Collapse>
    </Box>
  );
};
