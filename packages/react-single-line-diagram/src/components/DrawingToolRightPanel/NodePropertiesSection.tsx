import React, { useState } from "react";

import { useSelector, useDispatch } from "react-redux";
import { removeAttribute, addAttribute, reorderAttribute } from "../../redux";

import { useTranslation } from "react-i18next";

import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Divider,
  IconButton,
  FormControlLabel,
  Menu,
  MenuItem,
  TextField,
  Typography,
  Switch,
} from "@mui/material";
import { Spacer, ToolbarMenu } from "@brightlayer-ui/react-components";

import * as Colors from "@brightlayer-ui/colors";

import { accordionStyle } from "../../styles/styles";
import {
  positionContent,
  positionInput,
  positionText,
  switchStyle,
} from "./styles";

import { Add, Remove } from "@mui/icons-material";

import { useGraph } from "../../context/graphContextProvider";

import { ReactComponent as ArrowDropDown } from "../../assets/icons/arrowDropDown.svg";
import { ReactComponent as Link } from "../../assets/icons/link.svg";
import { ReactComponent as LabelPositionTopLeft } from "../../assets/icons/labelPositionTopLeft.svg";
import { ReactComponent as LabelPositionTopCenter } from "../../assets/icons/labelPositionTopCenter.svg";
import { ReactComponent as LabelPositionTopRight } from "../../assets/icons/labelPositionTopRight.svg";
import { ReactComponent as LabelPositionCenterLeft } from "../../assets/icons/labelPositionCenterLeft.svg";
import { ReactComponent as LabelPositionCenter } from "../../assets/icons/labelPositionCenter.svg";
import { ReactComponent as LabelPositionCenterRight } from "../../assets/icons/labelPositionCenterRight.svg";
import { ReactComponent as LabelPositionBottomLeft } from "../../assets/icons/labelPositionBottomLeft.svg";
import { ReactComponent as LabelPositionBottomCenter } from "../../assets/icons/labelPositionBottomCenter.svg";
import { ReactComponent as LabelPositionBottomRight } from "../../assets/icons/labelPositionBottomRight.svg";

import { AttributesPanel } from "../AttributesPanel/AttributesPanel";
import { CustomIconButton } from "../CustomIconButton/CustomIconButton";

import { AttributesType } from "../../types/types";

export const NodePropertiesSection: React.FC = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { selectedNode, isPowerFlow, setIsPowerFlow } = useGraph();
  const attributesFromSelector: AttributesType[] = useSelector(
    ({ attributes }) => {
      if (attributes.length !== 0) {
        return attributes;
      }
    },
  );
  const [draggingItem, setDraggingItem] = useState<string | null>(null);
  const [nodePositionAndSize, setNodePositionAndSize] = useState(
    selectedNode ? selectedNode.getBBox() : { x: 0, y: 0, width: 0, height: 0 },
  );
  const [angle, setAngle] = useState<string>(
    selectedNode ? selectedNode.angle().toString() : "",
  );
  const [labelVisibility, setLabelVisibility] = useState<boolean>(
    selectedNode?.attr("text/text") === "" ? false : true,
  );
  const [label, setLabel] = useState<string>(
    selectedNode ? selectedNode.attr("text/text") : "",
  );
  const [selectedLabelPosition, setSelectedLabelPosition] =
    useState<string>("Bottom Center");
  const [attributesVisibility, setAttributesVisibility] =
    useState<boolean>(false);
  const [selectedPanelPosition, setSelectedPanelPosition] =
    useState<string>("Bottom Center");
  const [attributesPanelPosition, setAttributesPanelPosition] = useState(
    selectedNode
      ? {
          x: selectedNode.getPosition().x + 190,
          y: selectedNode.getPosition().y + 190,
        }
      : { x: 0, y: 0 },
  );
  const [anchorElAddAttribute, setAnchorElAddAttribute] =
    useState<null | HTMLElement>(null);
  const [anchorElLabelPosition, setAnchorElLabelPosition] =
    useState<null | HTMLElement>(null);
  const [anchorElAttrsPanel, setAnchorElAttrsPanel] =
    useState<null | HTMLElement>(null);
  const [attributesList] = useState<string[]>([]);
  const [attributesPanelHeight, setAttributesPanelHeight] = useState<number>(0);

  const positions: string[] = [
    "Top Left",
    "Top Center",
    "Top Right",
    "Center Left",
    "Center",
    "Center Right",
    "Bottom Left",
    "Bottom Center",
    "Bottom Right",
  ];

  const onChangePositionAndSize = (
    e: React.ChangeEvent<HTMLInputElement>,
  ): void => {
    const inputName = e.target.name;
    const inputValue = e.target.value;
    const parsedValue = inputValue === "" ? 0 : parseInt(inputValue);

    if (selectedNode) {
      if (inputName === "x") {
        setNodePositionAndSize({
          ...nodePositionAndSize,
          x: parsedValue,
        });

        selectedNode.position(parsedValue, nodePositionAndSize.y);
      }

      if (inputName === "y") {
        setNodePositionAndSize({
          ...nodePositionAndSize,
          y: parsedValue,
        });

        selectedNode.position(nodePositionAndSize.x, parsedValue);
      }

      if (inputName === "width") {
        setNodePositionAndSize({
          ...nodePositionAndSize,
          width: parsedValue,
        });

        selectedNode.resize(parsedValue, nodePositionAndSize.height);
      }

      if (inputName === "height") {
        setNodePositionAndSize({
          ...nodePositionAndSize,
          height: parsedValue,
        });

        selectedNode.resize(nodePositionAndSize.width, parsedValue);
      }

      if (inputName === "angle") {
        setAngle(inputValue);

        const newAngle = inputValue === "" ? angle : inputValue;
        selectedNode.angle(parseInt(newAngle) - selectedNode.angle());
      }
    }
  };

  const onChangeSwitch = (e: React.BaseSyntheticEvent): void => {
    const checked = e.target.checked;
    const name = e.target.name;

    if (selectedNode) {
      if (name === "alwaysVisible") {
        setLabelVisibility(checked);
        setLabel((prev) => prev);

        if (checked) {
          if (label === "") {
            const nodeLabel = localStorage.getItem(`${selectedNode.id}`);

            selectedNode.setAttrs({
              text: {
                text: nodeLabel ? JSON.parse(nodeLabel).label : label,
              },
            });
          } else {
            selectedNode.setAttrs({
              text: {
                text: label,
              },
            });
          }
        } else {
          localStorage.setItem(
            `${selectedNode.id}`,
            JSON.stringify({
              id: selectedNode.id,
              label: selectedNode.attr("text/text"),
            }),
          );
          selectedNode.setAttrs({
            text: {
              text: checked ? label : "",
            },
          });
        }
      }

      if (name === "attributesPanel") {
        setAttributesVisibility(checked);
      }

      if (name === "powerFlow") {
        setIsPowerFlow(checked);
      }
    }
  };

  const handleLabelPosition = (position: string): void => {
    setSelectedLabelPosition(position);

    if (selectedNode) {
      if (position === "Top Left") {
        selectedNode.setAttrs({
          label: {
            refX: 0,
            refX2: -30,
            refY: -30,
          },
        });
      }

      if (position === "Top Center") {
        selectedNode.setAttrs({
          label: {
            refX: 0,
            refX2: 21,
            refY: -30,
          },
        });
      }

      if (position === "Top Right") {
        selectedNode.setAttrs({
          label: {
            refX: 0,
            refX2: 75,
            refY: -30,
          },
        });
      }

      if (position === "Center Left") {
        selectedNode.setAttrs({
          label: {
            refX: 0,
            refX2: -30,
            refY: 1,
          },
        });
      }

      if (position === "Center") {
        selectedNode.setAttrs({
          label: {
            refX: 0,
            refX2: 21,
            refY: 1,
          },
        });
      }

      if (position === "Center Right") {
        selectedNode.setAttrs({
          label: {
            refX: 0,
            refX2: 75,
            refY: 1,
          },
        });
      }

      if (position === "Bottom Left") {
        selectedNode.setAttrs({
          label: {
            refX: 0,
            refX2: -30,
            refY: "100%",
            refY2: 20,
          },
        });
      }

      if (position === "Bottom Center") {
        selectedNode.setAttrs({
          label: {
            refX: 0,
            refX2: 21,
            refY: "100%",
            refY2: 20,
          },
        });
      }

      if (position === "Bottom Right") {
        selectedNode.setAttrs({
          label: {
            refX: 0,
            refX2: 75,
            refY: "100%",
            refY2: 20,
          },
        });
      }
    }

    setAnchorElLabelPosition(null);
  };

  const handlePanelPosition = (position: string): void => {
    setSelectedPanelPosition(position);

    if (selectedNode) {
      if (position === "Top Left") {
        setAttributesPanelPosition({
          x: selectedNode.getPosition().x + 40,
          y: selectedNode.getPosition().y - attributesPanelHeight / 2 + 8,
        });
      }

      if (position === "Top Center") {
        setAttributesPanelPosition({
          x: selectedNode.getPosition().x + 180,
          y: selectedNode.getPosition().y - attributesPanelHeight / 2 + 8,
        });
      }

      if (position === "Top Right") {
        setAttributesPanelPosition({
          x: selectedNode.getPosition().x + 335,
          y: selectedNode.getPosition().y - attributesPanelHeight / 2 + 8,
        });
      }

      if (position === "Center Left") {
        setAttributesPanelPosition({
          x: selectedNode.getPosition().x + 40,
          y: selectedNode.getPosition().y + attributesPanelHeight / 6,
        });
      }

      if (position === "Center Right") {
        setAttributesPanelPosition({
          x: selectedNode.getPosition().x + 335,
          y: selectedNode.getPosition().y + attributesPanelHeight / 6,
        });
      }

      if (position === "Bottom Left") {
        setAttributesPanelPosition({
          x: selectedNode.getPosition().x + 40,
          y: selectedNode.getPosition().y + 190,
        });
      }

      if (position === "Bottom Center") {
        setAttributesPanelPosition({
          x: selectedNode.getPosition().x + 190,
          y: selectedNode.getPosition().y + 190,
        });
      }

      if (position === "Bottom Right") {
        setAttributesPanelPosition({
          x: selectedNode.getPosition().x + 335,
          y: selectedNode.getPosition().y + 190,
        });
      }
    }

    setAnchorElAttrsPanel(null);
  };

  const handleRemoveAttribute = (attribute: string): void => {
    dispatch(removeAttribute(attribute));
    attributesList.push(attribute);
  };

  const handleAddAttribute = (attribute: string): void => {
    dispatch(addAttribute(attribute));
    const index = attributesList.findIndex((element) => element === attribute);
    attributesList.splice(index, 1);
    setAnchorElAddAttribute(null);
  };

  const handleDragStart = (e: any, item: string): void => {
    setDraggingItem(item);
    e.dataTransfer.setData("text/plain", "");
  };

  const handleDragEnd = (): void => {
    setDraggingItem(null);
  };

  const handleDragOver = (e: any): void => {
    e.preventDefault();
  };

  const handleDrop = (e: any, targetItem: string): void => {
    if (!draggingItem || draggingItem === targetItem) return;
    dispatch(
      reorderAttribute({ draggingItem: draggingItem, targetItem: targetItem }),
    );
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
          <Typography variant="subtitle1">
            {t("title.position")} & {t("title.size")}
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Box sx={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <Box sx={positionContent}>
              <Typography sx={positionText}>X</Typography>
              <TextField
                sx={positionInput}
                variant="standard"
                name="x"
                placeholder="0"
                value={nodePositionAndSize.x}
                onChange={onChangePositionAndSize}
                type="number"
              />
              <Typography sx={positionText}>Y</Typography>
              <TextField
                sx={positionInput}
                variant="standard"
                name="y"
                placeholder="0"
                value={nodePositionAndSize.y}
                onChange={onChangePositionAndSize}
                type="number"
              />
            </Box>
            <Box sx={positionContent}>
              <Typography sx={positionText}>W</Typography>
              <TextField
                sx={positionInput}
                variant="standard"
                name="width"
                placeholder="0"
                value={nodePositionAndSize.width}
                onChange={onChangePositionAndSize}
                type="number"
              />
              <Typography sx={positionText}>H</Typography>
              <TextField
                sx={positionInput}
                variant="standard"
                name="height"
                placeholder="0"
                value={nodePositionAndSize.height}
                onChange={onChangePositionAndSize}
                type="number"
              />
              <IconButton
                sx={{
                  "&:hover": {
                    "& svg": { "& path": { fill: Colors.blue[500] } },
                  },
                }}
              >
                <Link />
              </IconButton>
            </Box>
            <Box sx={positionContent}>
              <Typography sx={positionText}>R</Typography>
              <TextField
                sx={positionInput}
                variant="standard"
                name="angle"
                placeholder="0º"
                value={angle}
                onChange={onChangePositionAndSize}
                type="number"
              />
            </Box>
          </Box>
        </AccordionDetails>
      </Accordion>
      <Divider />
      <Accordion sx={accordionStyle} defaultExpanded>
        <AccordionSummary expandIcon={<ArrowDropDown />}>
          <Typography variant="subtitle1">{t("title.display")}</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <FormControlLabel
            sx={switchStyle}
            control={<Switch size="small" color="primary" />}
            label={
              <Typography variant="subtitle2" color={Colors.black[300]}>
                {t("diagram.properties.label")}
              </Typography>
            }
            labelPlacement="start"
            name="alwaysVisible"
            checked={labelVisibility}
            onChange={onChangeSwitch}
          />
          <Spacer height={10} flex={0} />
          {labelVisibility && (
            <Box display="flex" justifyContent="space-between">
              <Typography>{t("diagram.properties.labelPosition")}</Typography>
              <IconButton
                onClick={(e: React.MouseEvent<HTMLElement>): void =>
                  setAnchorElLabelPosition(e.currentTarget)
                }
              >
                {selectedLabelPosition === "Top Left" ? (
                  <LabelPositionTopLeft />
                ) : selectedLabelPosition === "Top Center" ? (
                  <LabelPositionTopCenter />
                ) : selectedLabelPosition === "Top Right" ? (
                  <LabelPositionTopRight />
                ) : selectedLabelPosition === "Center Left" ? (
                  <LabelPositionCenterLeft />
                ) : selectedLabelPosition === "Center" ? (
                  <LabelPositionCenter />
                ) : selectedLabelPosition === "Center Right" ? (
                  <LabelPositionCenterRight />
                ) : selectedLabelPosition === "Bottom Left" ? (
                  <LabelPositionBottomLeft />
                ) : selectedLabelPosition === "Bottom Center" ? (
                  <LabelPositionBottomCenter />
                ) : (
                  <LabelPositionBottomRight />
                )}
              </IconButton>
              <Menu
                anchorEl={anchorElLabelPosition}
                open={Boolean(anchorElLabelPosition)}
                onClose={(): void => setAnchorElLabelPosition(null)}
                keepMounted
              >
                {positions.map((position: string, index: number) => (
                  <MenuItem
                    key={index}
                    onClick={(): void => handleLabelPosition(position)}
                  >
                    {position}
                  </MenuItem>
                ))}
              </Menu>
            </Box>
          )}
          <Spacer height={20} flex={0} />
          <FormControlLabel
            sx={switchStyle}
            control={<Switch size="small" color="primary" />}
            label={
              <Typography variant="subtitle2" color={Colors.black[300]}>
                {selectedNode
                  ? selectedNode.attr("text/text") === "Busbar"
                    ? t("diagram.properties.powerFlow")
                    : t("diagram.properties.attributesPanel")
                  : t("diagram.properties.undefined")}
              </Typography>
            }
            labelPlacement="start"
            name={
              selectedNode && selectedNode.attr("text/text") === "Busbar"
                ? "powerFlow"
                : "attributesPanel"
            }
            checked={
              selectedNode && selectedNode.attr("text/text") === "Busbar"
                ? isPowerFlow
                : attributesVisibility
            }
            onChange={onChangeSwitch}
          />
          <Spacer height={10} flex={0} />
          {attributesVisibility && (
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
            >
              <Typography>{t("diagram.properties.panelPosition")}</Typography>
              <IconButton
                onClick={(e: React.MouseEvent<HTMLElement>): void =>
                  setAnchorElAttrsPanel(e.currentTarget)
                }
              >
                {selectedPanelPosition === "Top Left" ? (
                  <LabelPositionTopLeft />
                ) : selectedPanelPosition === "Top Center" ? (
                  <LabelPositionTopCenter />
                ) : selectedPanelPosition === "Top Right" ? (
                  <LabelPositionTopRight />
                ) : selectedPanelPosition === "Center Left" ? (
                  <LabelPositionCenterLeft />
                ) : selectedPanelPosition === "Center" ? (
                  <LabelPositionCenter />
                ) : selectedPanelPosition === "Center Right" ? (
                  <LabelPositionCenterRight />
                ) : selectedPanelPosition === "Bottom Left" ? (
                  <LabelPositionBottomLeft />
                ) : selectedPanelPosition === "Bottom Center" ? (
                  <LabelPositionBottomCenter />
                ) : (
                  <LabelPositionBottomRight />
                )}
              </IconButton>
              <Menu
                anchorEl={anchorElAttrsPanel}
                open={Boolean(anchorElAttrsPanel)}
                onClose={(): void => setAnchorElAttrsPanel(null)}
                keepMounted
              >
                {positions.map((position: string, index: number) => {
                  if (position === "Center") return;

                  return (
                    <MenuItem
                      key={index}
                      onClick={(): void => handlePanelPosition(position)}
                    >
                      {position}
                    </MenuItem>
                  );
                })}
              </Menu>
            </Box>
          )}
          {selectedNode &&
            selectedNode.attr("text/text") !== "Busbar" &&
            attributesFromSelector &&
            attributesFromSelector.map((attributes: AttributesType) =>
              Object.entries(attributes).map(([key, val]) => {
                if (key === "Status") return;
                return (
                  <Box key={key}>
                    <Box
                      sx={{ cursor: "grab" }}
                      display="flex"
                      justifyContent="space-between"
                      alignItems="center"
                      draggable="true"
                      onDragStart={(e): void => handleDragStart(e, key)}
                      onDragEnd={handleDragEnd}
                      onDragOver={handleDragOver}
                      onDrop={(e): void => handleDrop(e, key)}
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
                        id="nodeProperties-removeAttribute"
                        tooltipTitle="Remove"
                        name="removeAttribute"
                        icon={<Remove />}
                        onClick={(): void => handleRemoveAttribute(key)}
                      />
                    </Box>
                    <Divider />
                  </Box>
                );
              }),
            )}
          {selectedNode && selectedNode.attr("text/text") !== "Busbar" && (
            <>
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
              >
                <Typography variant="body2" color={Colors.black[100]}>
                  {t("button.addAttrs")}
                </Typography>
                <CustomIconButton
                  id="nodeProperties-addAttribute"
                  tooltipTitle="Add"
                  name="addAttribute"
                  icon={<Add />}
                  disabled={attributesList.length === 0 ? true : false}
                  onClick={(e: React.BaseSyntheticEvent): void =>
                    setAnchorElAddAttribute(e.currentTarget)
                  }
                />
                <Menu
                  anchorEl={anchorElAddAttribute}
                  open={Boolean(anchorElAddAttribute)}
                  onClose={(): void => setAnchorElAddAttribute(null)}
                  keepMounted
                >
                  {attributesList.map((attribute: string, index: number) => (
                    <MenuItem
                      key={index}
                      onClick={(): void => handleAddAttribute(attribute)}
                    >
                      {attribute === "Power" ? "Active Power" : attribute}
                    </MenuItem>
                  ))}
                </Menu>
              </Box>
              <Divider />
            </>
          )}
        </AccordionDetails>
      </Accordion>
      <Divider />
      <Accordion sx={accordionStyle} defaultExpanded>
        <AccordionSummary expandIcon={<ArrowDropDown />}>
          <Typography variant="subtitle1">{t("title.binding")}</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography variant="subtitle2" color={Colors.black[300]}>
            {t("diagram.properties.device")}
          </Typography>
          <Spacer height={15} flex={0} />
          <ToolbarMenu
            sx={{ maxWidth: "100%", justifyContent: "space-between" }}
            label={selectedNode ? selectedNode.attr("text/text") : "N/A"}
            menuGroups={[
              {
                items: [
                  {
                    title: selectedNode
                      ? selectedNode.attr("text/text")
                      : "N/A",
                  },
                ],
              },
            ]}
          />
          <Divider />
        </AccordionDetails>
        <Spacer height={10} flex={0} />
      </Accordion>
      <Divider />
      {attributesVisibility && (
        <AttributesPanel
          position={{
            x: attributesPanelPosition.x,
            y: attributesPanelPosition.y,
          }}
          open={attributesVisibility}
          handleClose={(): void => setAttributesVisibility((prev) => !prev)}
          label={label}
          attributes={attributesFromSelector && attributesFromSelector}
          setAttrsCardHeight={(height: number): void =>
            setAttributesPanelHeight(height)
          }
        />
      )}
    </Box>
  );
};
