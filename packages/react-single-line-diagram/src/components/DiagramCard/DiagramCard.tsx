import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useTranslation } from "react-i18next";

import { formatRelative } from "date-fns";

import { Box, Card, CardContent, CardMedia, Typography } from "@mui/material";
import { MoreVert } from "@mui/icons-material";

import { OptionsMenu } from "../OptionsMenu/OptionsMenu";
import { CustomIconButton } from "../CustomIconButton/CustomIconButton";

import { DiagramType } from "../../types/types";

import diagramDefaultImg from "../../assets/images/diagramList.jpg";

export const DiagramCard: React.FC<DiagramType> = (diagram) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  /**
   * Open Selected Diagram by id
   * @param id
   */
  const handleOpenDiagram = (id: string): void => {
    navigate(`/diagram/${id}`);
  };

  const handleCloseOptionsMenu = (): void => setAnchorEl(null);

  return (
    <>
      <Card sx={{ maxWidth: 360 }}>
        <CardMedia
          style={{ cursor: "pointer" }}
          component="img"
          height="194"
          image={diagram.image ? diagram.image : diagramDefaultImg}
          onClick={(): void => handleOpenDiagram(diagram.id)}
        />
        <CardContent sx={{ display: "flex", justifyContent: "space-between" }}>
          <Box>
            <Typography variant="h6">{diagram.name}</Typography>
            <Typography variant="body2" color="text.secondary">
              {`${t("diagram.lastEdited")}: ${formatRelative(
                Date.parse(diagram.lastEdit),
                new Date(),
              )}`}
            </Typography>
          </Box>
          <CustomIconButton
            id="diagramCard-options"
            tooltipTitle={t("button.options")}
            name="options"
            icon={<MoreVert />}
            onClick={(e: React.BaseSyntheticEvent): void =>
              setAnchorEl(e.currentTarget)
            }
          />
        </CardContent>
      </Card>
      <OptionsMenu
        diagram={diagram}
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        close={handleCloseOptionsMenu}
        isGridView={true}
      />
    </>
  );
};
