import React from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import CountUpImport from "react-countup";
import Typewriter from "typewriter-effect";
import { Github } from "@brightlayer-ui/icons-mui";
import Mail from "@mui/icons-material/Mail";
import { SharedAppBar } from "../layout";
import { Theme } from "@mui/material";
import { PADDING } from "../../utils";
import useMediaQuery from "@mui/material/useMediaQuery";
import { listOfAllBluiCommunityPackages } from "../../__configuration__/listOfAllBluiCommunityPackages";
import CirclesImage from "../../assets/circles.svg";

// Vite 8 / oxc resolves react-countup's CJS default import to the module
// namespace object (whose `.default` is the actual component), so `<CountUp />`
// would receive an object. Normalize to the real component (works under either
// interop behavior).
const CountUp =
  (CountUpImport as unknown as { default?: typeof CountUpImport }).default ??
  CountUpImport;

const CONTENT_WIDTH = 800;

type ThemeWithVarsChannels = Theme & {
  vars?: {
    palette?: {
      primary?: {
        mainChannel?: string;
        contrastTextChannel?: string;
      };
    };
  };
};

const styles = {
  pageRoot: {
    background: (theme: Theme): string =>
      `url("${CirclesImage}") no-repeat center/200%, ${(theme.vars ?? theme).palette.primary.main}`,
    minHeight: "100%",
    color: "primary.contrastText",
  },
  content: {
    maxWidth: CONTENT_WIDTH,
    my: 9,
    mx: "auto",
    padding: `${PADDING}px`,
  },
  pageTitle: {
    "& .MuiTypography-root": {
      fontFamily: `"Roboto Mono", monospace !important`,
    },
    height: 240,
  },
  dollarSign: {
    position: "relative",
    right: "1em",
    top: "calc( 1em + 10px )",
    opacity: 0.5,
  },
  packageStats: {
    maxWidth: (CONTENT_WIDTH - PADDING * 2) / 2,
  },
  buttons: {
    contained: {
      color: "primary.main",
      backgroundColor: "primary.contrastText",
      "&:hover": {
        backgroundColor: (theme: ThemeWithVarsChannels) =>
          `color-mix(in srgb, rgb(${(theme.vars ?? theme).palette?.primary?.mainChannel}) 70%, rgb(${(theme.vars ?? theme).palette?.primary?.contrastTextChannel}) 30%)`,
      },
    },
    outlined: {
      color: "primary.contrastText",
      borderColor: "primary.contrastText",
    },
  },
};

export const HomePage = (): JSX.Element => {
  const lgUp = useMediaQuery((theme: Theme) => theme.breakpoints.up("lg"));
  const [totalDownloadCount, setTotalDownloadCount] = React.useState(0);
  const aboutBluiCommunityUrl =
    typeof window === "undefined"
      ? "/overview/about-blui-community"
      : new URL(
          "/overview/about-blui-community",
          window.location.origin,
        ).toString();

  React.useEffect(() => {
    setTotalDownloadCount(0);
    listOfAllBluiCommunityPackages.forEach((packageName) => {
      void fetch(
        `https://api.npmjs.org/downloads/point/last-month/${packageName}`,
      )
        .then((res) => res.json())
        .then((res) =>
          setTotalDownloadCount((count) => count + (res.downloads as number)),
        );
    });
  }, []);

  return (
    <Box sx={styles.pageRoot}>
      <SharedAppBar title={""} />
      <Stack sx={styles.content} spacing={8}>
        <Box sx={styles.pageTitle}>
          <Typography variant={lgUp ? "h2" : "h3"}>
            {lgUp && (
              <Box component={"span"} sx={styles.dollarSign}>
                $
              </Box>
            )}
            <Typewriter
              options={{
                strings: [
                  "Brightlayer UI Community",
                  "React Developer Documentation",
                  "Components, Templates, Guidelines",
                ],
                autoStart: true,
                loop: true,
                cursor: "_",
              }}
            />
          </Typography>
        </Box>
        <Stack
          direction={"row"}
          spacing={lgUp ? 5 : 4}
          sx={{ flexWrap: "wrap", marginTop: 5 }}
        >
          <Stack sx={styles.packageStats}>
            <Typography variant={"body1"}>Total React Packages</Typography>
            <Typography variant={"h4"}>
              <CountUp end={listOfAllBluiCommunityPackages.length} />
            </Typography>
          </Stack>
          <Stack sx={styles.packageStats}>
            <Typography variant={"body1"}>Downloads in Last 30 Days</Typography>
            <Typography variant={"h4"}>
              <CountUp end={totalDownloadCount} />
            </Typography>
          </Stack>
        </Stack>
        <Stack direction={"row"} spacing={2} sx={{ flexWrap: "wrap" }}>
          <Button
            href={aboutBluiCommunityUrl}
            variant={"contained"}
            disableElevation
            sx={styles.buttons.contained}
          >
            Get Started
          </Button>
          <Button
            href="https://github.com/etn-ccis?q=blui-community"
            variant={"outlined"}
            startIcon={<Github />}
            sx={styles.buttons.outlined}
            target="_blank"
            rel="noopener noreferrer"
          >
            Find Us on GitHub
          </Button>
          <Button
            href="mailto:brightlayer-ui@eaton.com"
            variant={"outlined"}
            startIcon={<Mail />}
            sx={styles.buttons.outlined}
          >
            Contact Us
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
};
