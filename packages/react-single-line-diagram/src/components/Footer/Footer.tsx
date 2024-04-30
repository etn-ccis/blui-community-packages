import React from "react";

import { useTranslation } from "react-i18next";

import { format } from "date-fns";

import { Box, Typography } from "@mui/material";

import eatonLogo from "../../assets/images/EatonLogoLight.png";

export const Footer: React.FC = () => {
  const { t } = useTranslation();

  /**
   * Current time and date
   */
  const currTimeDate = format(new Date(), " hh:mm:ss a dd/MM/yyyy");

  return (
    <Box id="footer" padding="16px">
      <Typography variant="caption" sx={{ display: "block" }}>
        {t("version")}
      </Typography>
      <Typography variant="caption" sx={{ display: "block" }}>
        {`${currTimeDate}`}
      </Typography>
      <Box display="flex" justifyContent="space-between" marginTop="10px">
        <Box sx={{ margin: "auto 0" }} component="img" src={eatonLogo} />
        <Box>
          <Typography variant="caption" sx={{ display: "block" }}>
            {t("copyright")}
          </Typography>
          <Typography variant="caption" sx={{ display: "block" }}>
            {t("allRightsReserved")}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};
