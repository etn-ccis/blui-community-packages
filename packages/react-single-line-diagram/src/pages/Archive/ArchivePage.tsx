import React from "react";

import { useTranslation } from "react-i18next";

import { Box } from "@mui/material";
import { Inventory } from "@mui/icons-material";

import { EmptyState } from "@brightlayer-ui/react-components";

import { pageBoxStyle } from "../../styles/styles";

import { CustomAppBar } from "../../components/CustomAppBar/CustomAppBar";

export const ArchivePage: React.FC = () => {
  const { t } = useTranslation();

  return (
    <Box id="archivePage" sx={pageBoxStyle}>
      <CustomAppBar />
      <Box sx={{ flex: "1 1 0px" }}>
        <EmptyState
          id="emptyState-archivePage"
          icon={<Inventory fontSize={"inherit"} />}
          title={t("archive")}
          description={t("noArchive")}
        />
      </Box>
    </Box>
  );
};
