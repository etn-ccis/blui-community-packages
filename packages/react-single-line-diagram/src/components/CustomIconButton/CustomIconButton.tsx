import React from "react";

import { IconButton, Tooltip } from "@mui/material";

import { iconButtonStyle } from "../../styles/styles";

import { CustomIconButtonType } from "../../types/types";

export const CustomIconButton: React.FC<CustomIconButtonType> = ({
  id,
  tooltipTitle,
  style,
  name,
  icon,
  disabled,
  onClick,
}) => (
  <Tooltip title={tooltipTitle} arrow placement="top">
    <span>
      <IconButton
        sx={style ? style : iconButtonStyle}
        id={id}
        name={name}
        disabled={disabled}
        onClick={onClick}
      >
        {icon}
      </IconButton>
    </span>
  </Tooltip>
);
