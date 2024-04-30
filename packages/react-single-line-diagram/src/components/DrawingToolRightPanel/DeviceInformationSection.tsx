import React, { useState } from "react";

import { useTranslation } from "react-i18next";

import { useSelector, useDispatch } from "react-redux";
import { addRealtimeInfo, removeRealtimeInfo } from "../../redux";

import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Chip,
  Divider,
  Menu,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";

import { Spacer, ToolbarMenu } from "@brightlayer-ui/react-components";

import { Add, Remove, Clear } from "@mui/icons-material";

import * as Colors from "@brightlayer-ui/colors";

import { addGroupButton, chipStyle } from "./styles";
import { accordionStyle } from "../../styles/styles";

import { useGraph } from "../../context/graphContextProvider";

import { ReactComponent as ArrowDropDown } from "../../assets/icons/arrowDropDown.svg";

import { CustomIconButton } from "../CustomIconButton/CustomIconButton";

import { DeviceInfoType } from "../../types/types";

export const DeviceInformationSection: React.FC = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { selectedNode } = useGraph();
  const devicesInfoState: DeviceInfoType[] = useSelector(({ deviceInfo }) => {
    if (deviceInfo.length !== 0) {
      return deviceInfo;
    }
    return deviceInfo;
  });
  const [deviceInfoList] = useState<string[]>([]);
  const [anchorElAddRealtimeInfo, setAnchorElAddRealtimeInfo] =
    useState<null | HTMLElement>(null);

  const handleRemoveRealtimeInfo = (attribute: string): void => {
    dispatch(removeRealtimeInfo(attribute));
    deviceInfoList.push(attribute);
  };

  const handleAddRealtimeInfo = (realtimeInfo: string): void => {
    dispatch(addRealtimeInfo(realtimeInfo));
    const index = deviceInfoList.findIndex(
      (element) => element === realtimeInfo,
    );
    deviceInfoList.splice(index, 1);
    setAnchorElAddRealtimeInfo(null);
  };

  const handleClickGroup = (e: React.MouseEvent<HTMLElement>): void => {
    // eslint-disable-next-line no-console
    console.info(e.target);
    // eslint-disable-next-line no-console
    console.info("You clicked the Chip.");
  };

  const handleDeleteGroup = (e: React.MouseEvent<HTMLElement>): void => {
    // eslint-disable-next-line no-console
    console.log(e.target);
    // eslint-disable-next-line no-console
    console.info("You clicked the delete icon.");
  };

  const handleAddGroup = (e: React.BaseSyntheticEvent): void => {
    // eslint-disable-next-line no-console
    console.log(e.currentTarget);
    // eslint-disable-next-line no-console
    console.info("You clicked the delete icon.");
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "inherit",
        gap: "1em",
        padding: "10px",
        overflowY: "auto",
      }}
    >
      <Accordion sx={accordionStyle} defaultExpanded>
        <AccordionSummary expandIcon={<ArrowDropDown />}>
          <Typography variant="subtitle1">{t("title.techInfo")}</Typography>
        </AccordionSummary>
        <Spacer height={15} flex={0} />
        <AccordionDetails>
          {devicesInfoState.map(({ realtimes }) =>
            realtimes.map((attributes) =>
              Object.entries(attributes).map(([key, val]) => (
                <Box key={key}>
                  <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                  >
                    <ToolbarMenu
                      sx={{
                        color: `${Colors.blue[500]}`,
                        "& svg": { "& path": { fill: Colors.gray[500] } },
                        "& span": { minWidth: "110px", fontSize: "14px" },
                      }}
                      label={key === "Power" ? "Active Power" : key}
                      menuGroups={[
                        {
                          items: [{ title: val }],
                        },
                      ]}
                    />
                    <CustomIconButton
                      id={`deviceInformation-remove-${key}`}
                      tooltipTitle="Remove"
                      name={`remove-${key}`}
                      icon={<Remove />}
                      onClick={(): void => handleRemoveRealtimeInfo(key)}
                    />
                  </Box>
                  <Divider />
                </Box>
              )),
            ),
          )}
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
          >
            <Typography variant="body2" color={Colors.black[100]}>
              {t("button.addAttrs")}
            </Typography>
            <CustomIconButton
              id="deviceInformation-add"
              tooltipTitle="Add"
              name="addAttribute"
              icon={<Add />}
              disabled={deviceInfoList.length === 0 ? true : false}
              onClick={(e: React.BaseSyntheticEvent): void =>
                setAnchorElAddRealtimeInfo(e.currentTarget)
              }
            />
            <Menu
              anchorEl={anchorElAddRealtimeInfo}
              open={Boolean(anchorElAddRealtimeInfo)}
              onClose={(): void => setAnchorElAddRealtimeInfo(null)}
              keepMounted
            >
              {deviceInfoList.map((realtimeInfo: string, index: number) => (
                <MenuItem
                  key={index}
                  onClick={(): void => handleAddRealtimeInfo(realtimeInfo)}
                >
                  {realtimeInfo === "Power" ? "Active Power" : realtimeInfo}
                </MenuItem>
              ))}
            </Menu>
          </Box>
          <Divider />
        </AccordionDetails>
      </Accordion>
      <Divider />
      <Accordion sx={accordionStyle} defaultExpanded>
        <AccordionSummary expandIcon={<ArrowDropDown />}>
          <Typography variant="subtitle1">{t("title.basicInfo")}</Typography>
        </AccordionSummary>
        <Spacer height={15} flex={0} />
        <AccordionDetails>
          {devicesInfoState.map(({ info }) =>
            Object.entries(info[0]).map(([key, val]) => (
              <Box key={key}>
                <Typography
                  variant="body2"
                  color={
                    key === "model" || key === "manufacturer"
                      ? Colors.black[100]
                      : Colors.black[500]
                  }
                >
                  {t(
                    key === "name"
                      ? "diagram.properties.deviceName"
                      : key === "description"
                      ? "diagram.properties.description"
                      : key === "model"
                      ? "diagram.properties.model"
                      : key === "manufacturer"
                      ? "diagram.properties.manufacturer"
                      : "warning.noTranslation",
                  )}
                </Typography>
                <TextField
                  disabled={key === "model" || key === "manufacturer"}
                  defaultValue={
                    key === "name"
                      ? selectedNode
                        ? selectedNode.attr("text/text")
                        : ""
                      : val
                  }
                  variant="standard"
                  InputProps={{
                    readOnly: true,
                  }}
                  fullWidth
                />
                <Spacer height={15} flex={0} />
              </Box>
            )),
          )}
          <Typography variant="body2">{t("title.groups")}</Typography>
          <Box display="flex" alignItems="center" gap="10px">
            <Chip
              sx={chipStyle}
              label="Sample Group"
              variant="outlined"
              onClick={(e: React.MouseEvent<HTMLElement>): void =>
                handleClickGroup(e)
              }
              onDelete={(e: React.MouseEvent<HTMLElement>): void =>
                handleDeleteGroup(e)
              }
              deleteIcon={<Clear />}
            />
            <CustomIconButton
              id="deviceInformation-addGroup"
              tooltipTitle="Add Group"
              name="addGroup"
              style={addGroupButton}
              icon={<Add />}
              disabled
              onClick={(e: React.BaseSyntheticEvent): void => handleAddGroup(e)}
            />
          </Box>
          <Spacer height={15} flex={0} />
          <Typography variant="body2" color={Colors.black[100]}>
            {t("diagram.properties.link")}
          </Typography>
          <TextField
            disabled
            defaultValue="https://example.com/image/1234"
            variant="standard"
            InputProps={{
              readOnly: true,
            }}
            fullWidth
          />
        </AccordionDetails>
      </Accordion>
      <Divider />
      <Accordion sx={accordionStyle} defaultExpanded>
        <AccordionSummary expandIcon={<ArrowDropDown />}>
          <Typography variant="subtitle1">{t("title.spatialInfo")}</Typography>
        </AccordionSummary>
        <Spacer height={15} flex={0} />
        <AccordionDetails>
          <Typography variant="body2">
            {t("diagram.properties.latitude")}
          </Typography>
          <TextField
            defaultValue="40.669495428999504"
            variant="standard"
            InputProps={{
              readOnly: true,
            }}
            fullWidth
          />
          <Spacer height={15} flex={0} />
          <Typography variant="body2">
            {t("diagram.properties.longitude")}
          </Typography>
          <TextField
            defaultValue="-80.10335803055376"
            variant="standard"
            InputProps={{
              readOnly: true,
            }}
            fullWidth
          />
          <Spacer height={15} flex={0} />
        </AccordionDetails>
      </Accordion>
      <Divider />
    </Box>
  );
};
