import React from "react";
import Button from "@mui/material/Button";
import GitHubIcon from "@mui/icons-material/GitHub";
import { SxProps, Theme } from "@mui/material/styles";

type FullCodeOnGithubProps = {
  url: string;
  sx?: SxProps<Theme>;
};

export const FullCodeOnGithub: React.FC<FullCodeOnGithubProps> = (props) => (
  <Button
    variant="outlined"
    target="_blank"
    // href={`https://github.com/etn-ccis/blui-react-native/blob/${DOCS_BRANCH}/docs/src/${props.url}`}
    href={`https://github.com/etn-ccis/blui-community-packages/tree/package(bl-charts-components)/development/docs/src/${props.url}`}
    startIcon={<GitHubIcon />}
    sx={{ borderColor: "primary.main", ...(props.sx as object) }}
  >
    Full Code on GitHub
  </Button>
);
