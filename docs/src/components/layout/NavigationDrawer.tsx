import React, { useCallback } from "react";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useNavigate, useLocation } from "react-router";
import {
  Drawer,
  DrawerBody,
  DrawerHeader,
  DrawerNavGroup,
  ListItemTag,
  NavItem,
} from "@brightlayer-ui/react-components";
import {
  //   externalLinkDefinitions,
  pageDefinitions,
  RouteConfig,
} from "../../__configuration__/navigationMenu";
import Chip from "@mui/material/Chip";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import { DRAWER_WIDTH } from "../../utils";
import { React as ReactIcon } from "@brightlayer-ui/icons-mui";
import { Theme } from "@mui/material";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { RootState } from "../../redux/store";
import { closeDrawer, toggleDrawer } from "../../redux/appState";
import backgroundImage from "../../assets/cubes_tile.png";
import * as Colors from "@brightlayer-ui/colors";

// const backgroundImage = '../assets/cubes_tile.png';
// const backgroundImage = require('../assets/cubes_tile.png');
const linearGradientOverlayImage = `linear-gradient(to right, rgba(0, 123, 193, 1) 22.4%, rgba(0, 123, 193, 0.2) 100%), url(${backgroundImage})`;

const tabs = ["examples", "api-docs", "playground"];

const convertNavItems = (
  navData: RouteConfig[],
  parentUrl: string,
  depth: number,
  handleNavigate: (u: string) => void,
  dispatch: unknown,
  activeItem: string,
): NavItem[] => {
  const convertedItems: NavItem[] = [];
  for (let i = 0; i < navData.length; i++) {
    const item = navData[i];
    const fullURL = `${parentUrl}${item.path || ""}`;
    const itemID = fullURL.replace(/\/$/, "");
    // react-components v8 only marks a parent as `isInActiveTree` on an active
    // item *transition*, so parents of the active item are not bolded on direct
    // navigation. Compute the active hierarchy ourselves and restore the
    // pre-upgrade semibold-parent treatment (bold title, default text color).
    const isActiveParent =
      !!item.pages &&
      activeItem !== itemID &&
      activeItem.startsWith(`${itemID}/`);
    const titleContent = item.listItemTag ? (
      <Stack
        direction={"row"}
        sx={{
          alignItems: "center",
          gap: 1,
          minWidth: 0,
        }}
      >
        <Typography component={"span"} sx={{ fontSize: "inherit" }}>
          {item.title}
        </Typography>
        <ListItemTag
          label={item.listItemTag}
          backgroundColor={Colors.yellow[500]}
          fontColor={Colors.black[500]}
          sx={{
            fontSize: "0.625rem",
            fontWeight: 700,
            letterSpacing: "1px",
            lineHeight: "1rem",
            height: "1rem",
          }}
        />
      </Stack>
    ) : undefined;
    convertedItems.push({
      title: item.title,
      icon: depth === 0 ? item.icon : undefined,
      itemID,
      // hidePadding: depth > 0 ? false : true,
      InfoListItemProps:
        isActiveParent || titleContent
          ? {
              ...(isActiveParent
                ? { sx: { "& .MuiListItemText-primary": { fontWeight: 600 } } }
                : {}),
              ...(titleContent ? { title: titleContent } : {}),
            }
          : undefined,
      onClick: item.element
        ? (): void => {
            handleNavigate(fullURL);
            dispatch(closeDrawer());
          }
        : undefined,
      items: item.pages
        ? convertNavItems(
            item.pages,
            `${parentUrl}${item.path || ""}`,
            depth + 1,
            handleNavigate,
            dispatch,
            activeItem,
          )
        : undefined,
    });
  }
  return convertedItems;
};

const styles = {
  denseDrawerItem: {
    "& .BluiDrawerNavItem-root, & .BluiInfoListItem-root, & .MuiButtonBase-root.MuiListItemButton-root":
      {
        height: (theme: Theme): string => theme.spacing(6),
      },
    // react-components v8 renders nav item titles as `body2` (14px); restore the
    // pre-upgrade 16px title size.
    "& .BluiInfoListItem-title .MuiListItemText-primary, & .BluiInfoListItem-listItemText .MuiListItemText-primary":
      {
        fontSize: "1rem",
      },
    // react-components v8 no longer bolds/colors the active nav item title;
    // restore the pre-upgrade active treatment (semibold + primary color). The
    // active item is the nav item that contains the `.Mui-active` status stripe.
    // The CSS-variables theme resolves `primary.main` per color scheme.
    "& .BluiDrawerNavItem-root:has(.Mui-active) .MuiListItemText-primary": {
      fontWeight: 600,
      color: "primary.main",
    },
    // @brightlayer-ui/react-components' DrawerNavItem indents nested items via
    // `calcNestedPadding`, which computes `parseInt(theme.spacing(n))`. Under
    // the MUI v9 CSS-variables theme, `theme.spacing(n)` returns
    // `calc(n * var(--mui-spacing))`, so `parseInt` yields `NaN` and the
    // resulting `padding-left: NaNpx` is invalid and dropped — collapsing every
    // nested nav item back to the base 16px. Overriding `theme.spacing` can't
    // fix it because MUI's CSS-variables ThemeProvider reconstructs spacing from
    // the `--mui-spacing` variable. Restore the library's own indentation values
    // (16 + (depth - 1) * 32 px per nesting level) keyed to its
    // `.BluiDrawerNavItem-nestedListGroup` nesting structure.
    "& .BluiDrawerNavItem-nestedListGroup .BluiDrawerNavItem-nestedListGroup .MuiListItemButton-root":
      {
        paddingLeft: "48px",
      },
    "& .BluiDrawerNavItem-nestedListGroup .BluiDrawerNavItem-nestedListGroup .BluiDrawerNavItem-nestedListGroup .MuiListItemButton-root":
      {
        paddingLeft: "80px",
      },
    paddingBottom: (theme: Theme): string => theme.spacing(2),
  },
  navGroupTopDivider: {
    // Use the CSS variable so the divider color resolves per color scheme;
    // reading `theme.palette.divider` as a JS value always returns the light
    // scheme on the CSS-variables theme.
    borderTop: (theme: Theme): string =>
      `1px solid ${(theme.vars ?? theme).palette.divider}`,
    mt: 1,
  },
};

export const NavigationDrawer: React.FC = () => {
  const drawerOpen = useAppSelector(
    (state: RootState) => state.appState.drawerOpen,
  );
  const theme = useTheme();
  const lgDown = useMediaQuery(theme.breakpoints.down("lg"));
  const dispatch = useAppDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const activeItem = location.pathname
    .replace(/\/(examples|api-docs|playground)/, "")
    .replace(/\/$/, "");

  const handleNavigate = useCallback(
    (id: string): void => {
      const pathArray = location.pathname.split("/");
      const tabName = tabs.includes(pathArray[4])
        ? pathArray[4]
        : tabs.includes(pathArray[3])
          ? pathArray[3]
          : "";
      navigate(
        `${id}${id.includes("/charts") || !id.includes("/packages/") ? "" : tabName || ""}`,
      );
      dispatch(toggleDrawer());
    },
    [location.pathname, dispatch, navigate],
  );

  return (
    <Drawer
      open={drawerOpen}
      variant={lgDown ? "temporary" : "permanent"}
      activeItem={activeItem}
      width={DRAWER_WIDTH}
      hidePadding
      activeItemBackgroundShape={"round"}
      ModalProps={{
        onClose: (): void => {
          dispatch(closeDrawer());
        },
      }}
    >
      <DrawerHeader
        backgroundImage={backgroundImage}
        sx={{
          "& .BluiDrawerHeader-background": {
            backgroundImage: `${linearGradientOverlayImage}`,
            backgroundSize: "contain",
            backgroundPosition: "right",
          },
        }}
        titleContent={
          <Stack
            sx={{
              justifyContent: "center",
              zIndex: 1,
              px: 2,
            }}
          >
            <Typography variant="subtitle1">
              Brightlayer User Interface
            </Typography>
            <Stack direction={"row"} sx={{ alignItems: "center", gap: 1 }}>
              <Typography variant={"body2"}>Dev Docs</Typography>
              <Chip
                sx={{
                  backgroundColor: "white",
                  ...theme.applyStyles("light", {
                    "& .MuiChip-label": {
                      color: theme.vars?.palette.primary.main,
                    },
                    "& .MuiChip-icon": {
                      color: theme.vars?.palette.primary.main,
                    },
                  }),
                }}
                icon={<ReactIcon color={"primary"} />}
                label={
                  <Typography
                    variant={"overline"}
                    sx={{ fontWeight: 600, letterSpacing: 1 }}
                  >
                    BLUI COMMUNITY DOCS
                  </Typography>
                }
                variant={"filled"}
                size={"small"}
              />
            </Stack>
          </Stack>
        }
        onClick={(): void => navigate("/")}
      />
      <DrawerBody hidePadding sx={styles.denseDrawerItem}>
        {pageDefinitions.map(
          (navGroup, navGroupIndex) =>
            !navGroup.hidden && (
              <DrawerNavGroup
                titleColor={(theme.vars ?? theme).palette.primary.main}
                key={navGroup.title}
                title={navGroup.title}
                items={convertNavItems(
                  navGroup.pages || [],
                  navGroup.path || "",
                  0,
                  handleNavigate,
                  dispatch,
                  activeItem,
                )}
                titleDivider={false}
                // navGroupIndex 0 is a hidden group used by the landing page
                sx={navGroupIndex !== 1 ? styles.navGroupTopDivider : undefined}
              />
            ),
        )}
        {/* <DrawerNavGroup
          title="COMMUNITY"
          titleColor={theme.palette.primary.main}
          items={externalLinkDefinitions}
          titleDivider={false}
          sx={styles.navGroupTopDivider}
        /> */}
      </DrawerBody>
    </Drawer>
  );
};
