import React, { useState, useEffect } from "react";

import { useTranslation } from "react-i18next";

import { Box, Collapse, Divider, Tab, Tabs } from "@mui/material";

import * as Colors from "@brightlayer-ui/colors";

import { useGraph } from "../../context/graphContextProvider";

import { ReactComponent as KeyBoardTabLeft } from "../../assets/icons/keyBoardTabLeft.svg";
import { ReactComponent as KeyBoardTabRight } from "../../assets/icons/keyBoardTabRight.svg";

import { CustomTabPanel } from "../CustomTabPanel/CustomTabPanel";
import { MyDiagramSection } from "./MyDiagramSection";
import { NodePropertiesSection } from "./NodePropertiesSection";
import { DeviceInformationSection } from "./DeviceInformationSection";
import { CustomIconButton } from "../CustomIconButton/CustomIconButton";

export const RightPanel: React.FC = () => {
  const { t } = useTranslation();
  const {
    graph,
    isEditMode,
    selectedNode,
    setSelectedNode,
    openRightPanel,
    setOpenRightPanel,
  } = useGraph();
  const [propertiesTabValue, setPropertiesTabValue] =
    useState<string>("nodeProperties");
  const [myDiagramTabValue, setMyDiagramTabValue] =
    useState<string>("myDiagram");

  useEffect(() => {
    if (!isEditMode) setOpenRightPanel(false);
  }, [isEditMode]);

  useEffect(() => {
    if (graph) {
      graph.on("blank:click", () => {
        setSelectedNode(null);
        setMyDiagramTabValue("myDiagram");
      });
    }
  }, [graph, selectedNode]);

  const handleChangeTab = (e: React.SyntheticEvent, value: string): void => {
    if (selectedNode) {
      setPropertiesTabValue(value);
    } else {
      setMyDiagramTabValue(value);
    }
  };

  return (
    <Box borderLeft={`1px solid ${Colors.blue[50]}`}>
      <CustomIconButton
        id="rightPanel-button"
        tooltipTitle={openRightPanel ? "Close Panel" : "Open Panel"}
        name="rightPanelButton"
        icon={openRightPanel ? <KeyBoardTabRight /> : <KeyBoardTabLeft />}
        disabled={!isEditMode}
        onClick={(): void => setOpenRightPanel(!openRightPanel)}
      />
      <Divider />
      <Collapse in={openRightPanel} timeout="auto" unmountOnExit>
        <Box sx={{ width: "275px" }}>
          {selectedNode ? (
            <>
              <Tabs
                sx={{
                  ".MuiTabs-indicator": {
                    bottom: "10px",
                    backgroundColor: Colors.blue[500],
                    width:
                      propertiesTabValue === "nodeProperties"
                        ? "70px !important"
                        : "128px !important",
                    left:
                      propertiesTabValue === "nodeProperties"
                        ? "25px !important"
                        : "48% !important",
                  },
                }}
                value={propertiesTabValue}
                onChange={handleChangeTab}
              >
                <Tab
                  sx={{
                    textTransform: "none",
                    minWidth: "43%",
                    color: Colors.blue[200],
                    "&.MuiButtonBase-root.MuiTab-root.Mui-selected": {
                      color: Colors.blue[500],
                    },
                  }}
                  label={t("title.properties")}
                  value="nodeProperties"
                />
                <Divider
                  sx={{
                    maxHeight: "20px",
                    margin: "15px -3px",
                    borderColor: Colors.blue[50],
                  }}
                  orientation="vertical"
                  flexItem
                />
                <Tab
                  sx={{
                    textTransform: "none",
                    minWidth: "43%",
                    color: Colors.blue[200],
                    "&.MuiButtonBase-root.MuiTab-root.Mui-selected": {
                      color: Colors.blue[500],
                    },
                  }}
                  label={t("title.deviceInformation")}
                  value="deviceInformation"
                />
              </Tabs>
              <CustomTabPanel value={propertiesTabValue} index="nodeProperties">
                <NodePropertiesSection />
              </CustomTabPanel>
              <CustomTabPanel
                value={propertiesTabValue}
                index="deviceInformation"
              >
                <DeviceInformationSection />
              </CustomTabPanel>
            </>
          ) : (
            <>
              <Tabs
                sx={{
                  ".MuiTabs-indicator": {
                    bottom: "10px",
                    backgroundColor: Colors.blue[500],
                    width: "155px !important",
                    left: "60px !important",
                  },
                }}
                value={myDiagramTabValue}
                onChange={handleChangeTab}
              >
                <Tab
                  sx={{
                    textTransform: "none",
                    width: "100%",
                    color: `${Colors.blue[200]}`,
                    "&.MuiButtonBase-root.MuiTab-root.Mui-selected": {
                      color: `${Colors.blue[500]}`,
                    },
                  }}
                  label={t("title.diagramProperties")}
                  value={myDiagramTabValue}
                />
              </Tabs>
              <CustomTabPanel value={myDiagramTabValue} index="myDiagram">
                <MyDiagramSection />
              </CustomTabPanel>
            </>
          )}
        </Box>
      </Collapse>
    </Box>
  );
};
