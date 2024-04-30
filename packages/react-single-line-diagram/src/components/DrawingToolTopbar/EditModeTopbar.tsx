import React, { useState } from "react";

import { useTranslation } from "react-i18next";

import {
  Avatar,
  Badge,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Divider,
  IconButton,
  SvgIconProps,
  ToggleButton,
  ToggleButtonGroup,
  Tooltip,
} from "@mui/material";
import { Cable, Delete, Redo, Undo } from "@mui/icons-material";
import ModeEditIcon from "@mui/icons-material/ModeEdit";
import MapIcon from "@mui/icons-material/Map";
import SpellcheckIcon from "@mui/icons-material/Spellcheck";
import SpellcheckRoundedIcon from "@mui/icons-material/SpellcheckRounded";

import * as Colors from "@brightlayer-ui/colors";

import { toggleButton, toolButtonStyle } from "./styles";

import { CustomIconButton } from "../CustomIconButton/CustomIconButton";

import { useGraph } from "../../context/graphContextProvider";

import { ReactComponent as Text } from "../../assets/icons/text.svg";
import { ReactComponent as AlignLeft } from "../../assets/icons/alignLeft.svg";
import { ReactComponent as AlignHorizontalCenter } from "../../assets/icons/alignHorizontalCenter.svg";
import { ReactComponent as AlignRight } from "../../assets/icons/alignRight.svg";
import { ReactComponent as AlignTop } from "../../assets/icons/alignTop.svg";
import { ReactComponent as AlignVerticalCenter } from "../../assets/icons/alignVerticalCenter.svg";
import { ReactComponent as AlignBottom } from "../../assets/icons/alignBottom.svg";
import { ReactComponent as AlignHorizontal } from "../../assets/icons/alignHorizontal.svg";
import { ReactComponent as AlignVertical } from "../../assets/icons/alignVertical.svg";
import { ReactComponent as Rotate90Left } from "../../assets/icons/rotate90Left.svg";
import { ReactComponent as Rotate90Right } from "../../assets/icons/rotate90Right.svg";

import { ports } from "../../data/ports";

import { IAlignments, ITextAlignment } from "../../types/types";

export const EditModeTopbar: React.FC = () => {
  const { t } = useTranslation();
  const { graph } = useGraph();
  const [openAutoValidateDialog, setOpenAutoValidateDialog] =
    useState<boolean>(false);
  const [alignment, setAlignment] = useState<IAlignments>({
    refX: 0.5,
    refY: 0.5,
    xAlign: "middle",
    yAlign: "middle",
  });

  /**
   * Alignment Toggle Buttons
   */
  const toggleButtons: ITextAlignment[] = [
    {
      title: t("diagram.alignLeft"),
      value: "right",
      ariaLabel: "left aligned",
      icon: <AlignLeft />,
    },
    {
      title: t("diagram.alignHorizontalCenter"),
      value: "xMiddle",
      ariaLabel: "horizontal centered",
      icon: <AlignHorizontalCenter />,
    },
    {
      title: t("diagram.alignRight"),
      value: "left",
      ariaLabel: "right aligned",
      icon: <AlignRight />,
    },
    {
      title: t("diagram.alignTop"),
      value: "bottom",
      ariaLabel: "top aligned",
      icon: <AlignTop />,
    },
    {
      title: t("diagram.alignVerticalCenter"),
      value: "yMiddle",
      ariaLabel: "vertical centered",
      icon: <AlignVerticalCenter />,
    },
    {
      title: t("diagram.alignBottom"),
      value: "top",
      ariaLabel: "bottom aligned",
      icon: <AlignBottom />,
    },
    {
      title: t("diagram.alignHorizontal"),
      value: "refX",
      ariaLabel: "horizontal aligned",
      icon: <AlignHorizontal />,
    },
    {
      title: t("diagram.alignVertical"),
      value: "refY",
      ariaLabel: "vertical aligned",
      icon: <AlignVertical />,
    },
    {
      title: t("diagram.rotate90Left"),
      value: "rotate90Left",
      ariaLabel: "rotate 90 left",
      icon: <Rotate90Left />,
    },
    {
      title: t("diagram.rotate90Right"),
      value: "rotate90Right",
      ariaLabel: "rotate 90 right",
      icon: <Rotate90Right />,
    },
  ];

  const handleAutoValidateDialog = (): void => {
    setOpenAutoValidateDialog(true);
  };

  const handleAutoValidateDialogClose = (): void => {
    setOpenAutoValidateDialog(false);
  };

  const handleAutoValidate = (): void => {
    // eslint-disable-next-line no-console
    console.log("Auto Validation Proceed");
    setOpenAutoValidateDialog(false);
  };

  /**
   * Drawing Tool Edit Mode Toolbar Actions
   * @param event React.MouseEvent<HTMLElement>
   * @param name Tool name
   */
  const handleDrawingToolAction = (e: React.BaseSyntheticEvent): void => {
    const buttonName = e.currentTarget.name;

    if (buttonName === "undo") {
      if (graph) {
        graph.undo();
      }
    }

    if (buttonName === "redo") {
      if (graph) {
        graph.redo();
      }
    }

    if (buttonName === "connection") {
      if (graph) {
        const nodes = graph.getNodes();
        const selectedCells = graph.getSelectedCells();
        const selectedNodes = nodes.filter((node) =>
          selectedCells.includes(node),
        );
        selectedNodes.map((node, index) =>
          graph.addEdge({
            source: {
              cell: node.id,
              connectionPoint: {
                name: "boundary",
                args: {
                  sticky: true,
                },
              },
            },
            target: {
              cell: selectedNodes[index + 1]
                ? selectedNodes[index + 1].id
                : selectedNodes[0].id,
              connectionPoint: "boundary",
            },
            attrs: {
              line: {
                stroke: Colors.gray[100],
                strokeWidth: 8,
                fill: "none",
                strokeLinejoin: "round",
                sourceMarker: null,
                targetMarker: null,
              },
            },
            zIndex: -1,
          }),
        );
      }
    }

    if (buttonName === "text") {
      if (graph) {
        const editorTool = {
          name: "node-editor",
          args: {
            attrs: {
              backgroundColor: Colors.white[50],
              fontFamily: "Open Sans",
              fontSize: 14,
              color: Colors.black[500],
            },
            getText: "label/text",
            setText: "label/text",
          },
        };

        graph.addNode({
          x: 180,
          y: 90,
          width: 150,
          height: 80,
          shape: "text-block",
          text: t("diagram.addText"),
          markup: [
            {
              tagName: "rect",
              selector: "body",
            },
            {
              tagName: "text",
              selector: "label",
            },
          ],
          attrs: {
            body: {
              stroke: Colors.gray[500],
              fill: Colors.white[50],
              strokeWidth: 2,
            },
            label: {
              ref: "body",
              refX: 0,
              refY: 0,
              refWidth: "100%",
              refHeight: "100%",
              cursor: "text",
            },
          },
          tools: [
            {
              ...editorTool,
            },
          ],
          ports: { ...ports },
        });
      }
    }

    if (buttonName === "delete") {
      if (graph) {
        const cells = graph.getSelectedCells();
        const nodes = graph.getNodes();

        if (cells.length) {
          cells.map((cell) => {
            if (nodes.length) {
              /**
               * Remove node tool from busbar by deleted cells
               */
              nodes.map((element) => element.removeTool(cell.id));
            }

            graph.removeCell(cell.id);
          });
        }
      }
    }
  };

  /**
   * Drawing Tool Edit Mode Toolbar Alignments
   * @param event React.MouseEvent<HTMLElement>
   * @param newAlignment Alignment position value
   */
  const handleAlignment = (
    event: React.MouseEvent<HTMLElement>,
    newAlignment: string | null,
  ): void => {
    if (graph) {
      const nodes = graph.getNodes();
      const selectedCells = graph.getSelectedCells();
      const selectedNodes = nodes.filter((node) =>
        selectedCells.includes(node),
      );
      selectedNodes.map((node, index) => {
        node.attr({
          image: {
            refX: 0.5,
            refY: 0.5,
            xAlign:
              newAlignment === "left"
                ? "left"
                : newAlignment === "xMiddle"
                ? "middle"
                : newAlignment === "right"
                ? "right"
                : alignment.xAlign,
            yAlign:
              newAlignment === "top"
                ? "top"
                : newAlignment === "yMiddle"
                ? "middle"
                : newAlignment === "bottom"
                ? "bottom"
                : alignment.yAlign,
          },
        });
        if (newAlignment === "refX") {
          node.position(
            index === 0
              ? node.getPosition().x
              : selectedNodes[index - 1].getPosition().x + 100,
            graph.getContentBBox().center.x,
          );
        }
        if (newAlignment === "refY") {
          node.position(
            graph.getContentBBox().center.y,
            index === 0
              ? node.getPosition().y
              : selectedNodes[index - 1].getPosition().y + 100,
          );
        }
        if (newAlignment === "rotate90Left") node.rotate(-90);
        if (newAlignment === "rotate90Right") node.rotate(90);
      });
    }
    setAlignment({
      refX: 0.5,
      refY: 0.5,
      xAlign:
        newAlignment === "left"
          ? "left"
          : newAlignment === "xMiddle"
          ? "middle"
          : newAlignment === "right"
          ? "right"
          : alignment.xAlign,
      yAlign:
        newAlignment === "top"
          ? "top"
          : newAlignment === "yMiddle"
          ? "middle"
          : newAlignment === "bottom"
          ? "bottom"
          : alignment.yAlign,
    });
  };

  /**
   * Tool Button
   * @param title Tooltip title
   * @param name Button name
   * @param icon Button icon
   * @param disabled Disable button
   * @returns Icon button with a tooltip
   */
  const toolButton = (
    title: string,
    name: string,
    icon: React.ReactElement<SvgIconProps>,
    disabled?: boolean,
  ): JSX.Element => (
    <CustomIconButton
      id={`editModeTopbar-${name}`}
      tooltipTitle={title}
      name={name}
      icon={icon}
      disabled={disabled}
      style={toolButtonStyle}
      onClick={(e: React.BaseSyntheticEvent): void =>
        handleDrawingToolAction(e)
      }
    />
  );

  const [viewMode, setViewMode] = React.useState("standard");

  const handleChange = (
    event: React.MouseEvent<HTMLElement>,
    newViewMode: string,
  ): void => {
    setViewMode(newViewMode);
  };

  return (
    <Box className={"editModeTopToolBar"}>
      <Divider />
      <Box
        display="flex"
        alignItems="center"
        justifyContent="space-between"
        padding="0 20px"
        height="42px"
      >
        <Box display="flex" alignItems="center" padding="0 15px" gap="15px">
          <Box>
            {toolButton(t("diagram.undo"), "undo", <Undo />)}
            {toolButton(t("diagram.redo"), "redo", <Redo />)}
          </Box>
          {toolButton(t("diagram.connection"), "connection", <Cable />)}
          {toolButton(t("diagram.text"), "text", <Text />)}
          <ToggleButtonGroup
            sx={toggleButton}
            value={alignment}
            exclusive
            onChange={handleAlignment}
          >
            {toggleButtons.map(({ title, value, ariaLabel, icon }) => (
              <Tooltip key={title} title={title} arrow placement="top">
                <ToggleButton
                  key={value}
                  value={value}
                  aria-label={ariaLabel}
                  selected={
                    alignment.xAlign === value ||
                    alignment.yAlign === value ||
                    (value === "xMiddle" && alignment.xAlign === "middle") ||
                    (value === "yMiddle" && alignment.yAlign === "middle")
                      ? true
                      : false
                  }
                >
                  {icon}
                </ToggleButton>
              </Tooltip>
            ))}
          </ToggleButtonGroup>
          {toolButton(t("diagram.delete"), "delete", <Delete />)}
          {toolButton(
            t("diagram.autoValidation"),
            "Auto Validation",
            <>
              <IconButton
                aria-label="Auto Validation"
                onClick={handleAutoValidateDialog}
              >
                <Badge badgeContent={0} color="error" overlap="circular">
                  <SpellcheckIcon />
                </Badge>
              </IconButton>
            </>,
          )}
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
      <Dialog
        open={openAutoValidateDialog}
        onClose={handleAutoValidateDialogClose}
        aria-labelledby="autoValidation-dialog-title"
        aria-describedby="autoValidation-dialog-description"
        fullWidth={true}
        maxWidth={"xs"}
        sx={{ pb: "10px" }}
      >
        <Box display="flex" justifyContent="center" padding="20px">
          <Avatar
            sx={{
              bgColor: Colors.blue[50],
              width: "96px",
              height: "96px",
              p: "8px 0px",
            }}
          >
            <SpellcheckRoundedIcon sx={{ fontSize: "56px" }} />
          </Avatar>
        </Box>
        <DialogTitle id="autoValidation-dialog-title">
          {t("warning.autoValidationTitle")}
        </DialogTitle>
        <DialogContent>
          <DialogContentText
            id="autoValidation-dialog-description"
            color={Colors.green[500]}
          >
            {t("warning.autoValidationSuccess")}
          </DialogContentText>
        </DialogContent>
        <Divider />
        <DialogActions sx={{ p: "15px" }}>
          <Button
            variant="contained"
            onClick={handleAutoValidate}
            color="primary"
            autoFocus
          >
            {t("button.proceed")}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
