import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { useTranslation } from "react-i18next";

import { useSelector } from "react-redux";

import {
  Box,
  Button,
  FormControlLabel,
  MenuItem,
  Select,
  Slider,
  TextField,
  Tooltip,
  Typography,
  Switch,
  SelectChangeEvent,
} from "@mui/material";

import { Spacer } from "@brightlayer-ui/react-components";
import * as Colors from "@brightlayer-ui/colors";

import {
  textFieldStyle,
  colorPickerStyle,
  switchStyle,
  VisuallyHiddenInput,
  backgroundImageButton,
  selectStyle,
} from "./styles";

import { useGraph } from "../../context/graphContextProvider";

import {
  DiagramType,
  IDiagramProperties,
  IFontProperties,
} from "../../types/types";

export const MyDiagramSection: React.FC = () => {
  const { t } = useTranslation();
  const { graph } = useGraph();
  const { id } = useParams();
  const selectedDiagram: DiagramType = useSelector(({ diagrams }) => {
    if (diagrams.length !== 0) {
      return diagrams.find((diagram: DiagramType) => diagram.id === id);
    }
  });
  const [diagramProperties, setDiagramProperties] =
    useState<IDiagramProperties>({
      color: Colors.white[50],
      image: "",
      repeat: "no-repeat",
      position: "center",
      size: "cover",
      opacity: 1,
      angle: 20,
    });
  const [fontProperties, setFontProperties] = useState<IFontProperties>({
    fontFamily: "Open Sans",
    fontWeight: "normal",
    fontSize: 14,
    color: Colors.black[500],
  });
  const [showImage, setShowImage] = useState<boolean>(false);
  const [backgroundImage, setBackgroundImage] = useState<string>("");

  useEffect(() => {
    if (graph) {
      graph.drawBackground({
        ...diagramProperties,
        image: showImage ? backgroundImage : undefined,
      });
    }
  }, [graph, backgroundImage, diagramProperties, showImage]);

  /**
   * Change Graph Background Image Opacity
   * @param event
   * @param opacityValue
   */
  const handleChangeBackgroundImageOpacity = (
    event: Event,
    opacityValue: number | number[],
  ): void => {
    setDiagramProperties({
      ...diagramProperties,
      opacity: opacityValue as number,
    });
  };

  /**
   *
   * @param event Change Background Color
   */
  const handleChangeBackgroundColor = (
    event: React.BaseSyntheticEvent,
  ): void => {
    const newBackgroundColor = event.target && event.target.value;
    setDiagramProperties({ ...diagramProperties, color: newBackgroundColor });
  };

  /**
   * Add / Change Background Image
   * @param event
   */
  const handleChangeBackgroundImage = (
    event: React.BaseSyntheticEvent,
  ): void => {
    const selectedFile = event.target.files[0];

    if (!selectedFile) return;

    setBackgroundImage(URL.createObjectURL(selectedFile));
    setShowImage(!showImage);
  };

  /**
   * Show / Hide Background Image
   * @param event
   */
  const handleChangeShowImage = (event: React.BaseSyntheticEvent): void => {
    setShowImage(event.target && event.target.checked);
  };

  /**
   * Change Graph Text Style
   * @param event
   */
  const handleChangeTextStyle = (
    event: SelectChangeEvent<number> | React.BaseSyntheticEvent,
  ): void => {
    const value = event.target.value;
    const name = event.target.name;

    if (graph) {
      const textBlockNodes = graph
        .getNodes()
        .filter((node) => node.shape === "text-block");
      textBlockNodes.map((node) =>
        node.updateAttrs({
          label: {
            style: {
              fontFamily: name === "fontFamily" && (value as string),
              fontSize: name === "fontSize" && (value as number),
              fontWeight: name === "fontWeight" && (value as string),
              color: name === "color" && (value as string),
            },
          },
        }),
      );
      setFontProperties({
        fontFamily: name === "fontFamily" ? value : fontProperties.fontFamily,
        fontSize:
          name === "fontSize" ? (value as number) : fontProperties.fontSize,
        fontWeight: name === "fontWeight" ? value : fontProperties.fontWeight,
        color: name === "color" ? value : fontProperties.color,
      });
    }
  };

  const fontFamilyValues = [
    {
      key: "Open Sans",
      value: "Open Sans",
    },
  ];

  const fontWeightValues = [
    {
      key: "Lighter",
      value: "lighter",
    },
    {
      key: "Regular",
      value: "normal",
    },
    {
      key: "Bold",
      value: "bold",
    },
  ];

  const fontSizeValues = [
    {
      value: 8,
    },
    {
      value: 10,
    },
    {
      value: 12,
    },
    {
      value: 14,
    },
    {
      value: 16,
    },
    {
      value: 18,
    },
    {
      value: 24,
    },
    {
      value: 32,
    },
    {
      value: 48,
    },
  ];

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "inherit",
        padding: "10px",
        overflowY: "auto",
      }}
    >
      <TextField
        sx={textFieldStyle}
        fullWidth
        label={t("diagram.properties.diagramName")}
        defaultValue={selectedDiagram ? selectedDiagram.name : "N/A"}
        variant="standard"
        inputProps={{ readOnly: true }}
      />
      <Spacer height={30} flex={0} />
      <TextField
        sx={textFieldStyle}
        fullWidth
        label={t("diagram.properties.description")}
        defaultValue={selectedDiagram ? selectedDiagram.description : ""}
        variant="standard"
        inputProps={{ readOnly: true }}
      />
      <Spacer height={35} flex={0} />
      <Box>
        <Typography variant="body2">
          {t("diagram.properties.backgroundColor")}
        </Typography>
        <Spacer height={10} flex={0} />
        <Tooltip
          title={t("diagram.properties.changeBackgroundColor")}
          arrow
          placement="top"
        >
          <TextField
            sx={colorPickerStyle}
            type="color"
            value={diagramProperties.color}
            onChange={handleChangeBackgroundColor}
          />
        </Tooltip>
      </Box>
      <Spacer height={30} flex={0} />
      <Box>
        <Typography variant="body2">
          {t("diagram.properties.defaultTextStyle")}
        </Typography>
        <Spacer height={10} flex={0} />
        <Select
          sx={selectStyle}
          fullWidth
          name="fontFamily"
          value={fontProperties.fontFamily as ""}
          onChange={handleChangeTextStyle}
        >
          {fontFamilyValues.map(({ key, value }) => (
            <MenuItem key={value} value={value}>
              {key}
            </MenuItem>
          ))}
        </Select>
        <Box
          display="flex"
          width="100%"
          justifyContent="space-between"
          alignItems="center"
        >
          <Select
            sx={selectStyle}
            name="fontWeight"
            value={fontProperties.fontWeight as ""}
            onChange={handleChangeTextStyle}
          >
            {fontWeightValues.map(({ key, value }) => (
              <MenuItem key={value} value={value}>
                {key}
              </MenuItem>
            ))}
          </Select>
          <Select
            sx={selectStyle}
            name="fontSize"
            value={fontProperties.fontSize}
            onChange={handleChangeTextStyle}
          >
            {fontSizeValues.map(({ value }) => (
              <MenuItem key={value} value={value}>
                {value}
              </MenuItem>
            ))}
          </Select>
          <Tooltip
            title={t("diagram.properties.fontColor")}
            arrow
            placement="top"
          >
            <TextField
              sx={colorPickerStyle}
              type="color"
              name="color"
              value={fontProperties.color}
              onChange={handleChangeTextStyle}
            />
          </Tooltip>
        </Box>
      </Box>
      <Spacer height={35} flex={0} />
      <Box>
        <Typography variant="body2" fontWeight="600">
          {t("diagram.properties.backgroundImage")}
        </Typography>
        <Spacer height={15} flex={0} />
        <FormControlLabel
          sx={switchStyle}
          control={<Switch size="small" color="primary" />}
          label={t("diagram.properties.showImage")}
          labelPlacement="start"
          checked={showImage}
          onChange={handleChangeShowImage}
        />
        <Spacer height={15} flex={0} />
        <FormControlLabel
          sx={switchStyle}
          control={<Switch size="small" color="primary" />}
          label={t("diagram.properties.lockImage")}
          labelPlacement="start"
          checked={true}
        />
        <Spacer height={10} flex={0} />
        <Box
          display="flex"
          alignItems="center"
          justifyContent="space-between"
          gap="15px"
        >
          <Typography>{t("diagram.properties.opacity")}</Typography>
          <Slider
            size="small"
            min={0.05}
            max={1}
            step={0.05}
            value={diagramProperties.opacity}
            onChange={handleChangeBackgroundImageOpacity}
          />
          <Typography>
            {(diagramProperties.opacity * 100).toFixed(0)}%
          </Typography>
        </Box>
        <Spacer height={15} flex={0} />
        <Box>
          <Typography variant="body2">
            {t("diagram.properties.backgroundImage")}
          </Typography>
          <Spacer height={10} flex={0} />
          <Tooltip
            title={t("diagram.properties.changeBackgroundImage")}
            arrow
            placement="top"
          >
            <Button
              sx={backgroundImageButton}
              component="label"
              variant="contained"
            >
              {backgroundImage && (
                <img
                  src={backgroundImage}
                  style={{ width: "24px", height: "24px" }}
                />
              )}
              <VisuallyHiddenInput
                accept="image/*"
                type="file"
                onChange={handleChangeBackgroundImage}
              />
            </Button>
          </Tooltip>
        </Box>
      </Box>
    </Box>
  );
};
