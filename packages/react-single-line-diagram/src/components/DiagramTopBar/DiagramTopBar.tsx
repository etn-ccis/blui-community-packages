import React, { useState, MouseEvent } from "react";
import { useNavigate } from "react-router";
import { useParams } from "react-router-dom";

import { useSelector, useDispatch } from "react-redux";
import { addDiagramGraph, updateDiagram } from "../../redux";

import { useTranslation } from "react-i18next";

import {
  Avatar,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Divider,
  Fade,
  Menu,
  MenuItem,
  MenuProps,
  Snackbar,
  Switch,
  Typography,
  alpha,
  styled,
} from "@mui/material";

import { ArrowBackIos, MoreVert } from "@mui/icons-material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import { ListItemTag } from "@brightlayer-ui/react-components";

import * as Colors from "@brightlayer-ui/colors";

import { editModeStyled } from "../../styles/styles";

import { useGraph } from "../../context/graphContextProvider";
import { useStencil } from "../../context/stencilContextProvider";

import { CustomIconButton } from "../CustomIconButton/CustomIconButton";

import { DiagramType } from "../../types/types";

const StyledMenu = styled((props: MenuProps) => (
  <Menu
    elevation={0}
    anchorOrigin={{
      vertical: "bottom",
      horizontal: "right",
    }}
    transformOrigin={{
      vertical: "top",
      horizontal: "right",
    }}
    {...props}
  />
))(({ theme }) => ({
  "& .MuiPaper-root": {
    borderRadius: 6,
    marginTop: theme.spacing(1),
    minWidth: 180,
    color:
      theme.palette.mode === "light"
        ? "rgb(55, 65, 81)"
        : theme.palette.grey[300],
    boxShadow:
      "rgb(255, 255, 255) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px",
    "& .MuiMenu-list": {
      padding: "4px 0",
    },
    "& .MuiMenuItem-root": {
      "& .MuiSvgIcon-root": {
        fontSize: 18,
        color: theme.palette.text.secondary,
        marginRight: theme.spacing(1.5),
      },
      "&:active": {
        backgroundColor: alpha(
          theme.palette.primary.main,
          theme.palette.action.selectedOpacity,
        ),
      },
    },
  },
}));

export const DiagramTopBar: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { id } = useParams();
  const dispatch = useDispatch();
  const { graph, setGraph, isEditMode, setIsEditMode, setMinimap } = useGraph();
  const { setStencilComponent } = useStencil();
  const selectedDiagram: DiagramType = useSelector(({ diagrams }) => {
    if (diagrams.length !== 0) {
      return diagrams.find((diagram: DiagramType) => diagram.id === id);
    }
  });

  const [query, setQuery] = useState<string>("idle");
  const [openDialog, setOpenDialog] = useState<boolean>(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: MouseEvent<HTMLElement>): void => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = (): void => {
    setAnchorEl(null);
  };

  const handleEditMode = (): void => {
    // eslint-disable-next-line no-unused-expressions
    isEditMode ? setOpenDialog(true) : setIsEditMode(!isEditMode);
  };

  const handleDialogClose = (): void => {
    setOpenDialog(false);
  };

  const handleEditModeDiscard = (): void => {
    setOpenDialog(false);
  };

  const handleEditModeConfirm = (): void => {
    setOpenDialog(false);
    setIsEditMode(!isEditMode);
  };

  const handleGoBack = (): void => {
    setGraph(undefined);
    setStencilComponent(undefined);
    setIsEditMode(false);
    setMinimap(undefined);
    navigate("/recent-diagrams");
  };

  const saveDiagram = (): void => {
    if (graph) {
      if (query !== "idle") {
        setQuery("idle");
        return;
      }

      setQuery("progress");

      setTimeout(() => {
        setQuery("success");
      }, 3000);

      const jsonDiagram = JSON.stringify(graph.toJSON());

      dispatch(
        addDiagramGraph({ id: selectedDiagram.id, diagramGraph: jsonDiagram }),
      );

      graph.toJPEG(
        (dataUri) => {
          dispatch(
            updateDiagram({
              ...selectedDiagram,
              lastEdit: new Date().toString(),
              image: dataUri,
            }),
          );
        },
        {
          width: 360,
          height: 194,
          padding: {
            top: 15,
            right: 15,
            bottom: 30,
            left: 15,
          },
          backgroundColor: Colors.white[100],
        },
      );
    }
  };

  const handleCloseSnackbar = (
    e: React.SyntheticEvent | Event,
    reason?: string,
  ): void => {
    if (reason === "clickaway") {
      return;
    }

    setQuery("idle");
  };

  return (
    <>
      <Box
        display="flex"
        justifyContent="space-between"
        padding="0 20px"
        margin="5px 0"
      >
        <Box display="flex" alignItems="center" gap="10px">
          <CustomIconButton
            id="diagramTopBar-back"
            tooltipTitle={t("button.back")}
            name="back"
            icon={<ArrowBackIos />}
            onClick={(): void => handleGoBack()}
          />
          <Typography>
            {selectedDiagram ? selectedDiagram.name : "N/A"}
          </Typography>
          <ListItemTag
            label={isEditMode ? t("diagram.editMode") : t("diagram.viewMode")}
            fontColor={Colors.white[50]}
            backgroundColor={isEditMode ? Colors.purple[500] : Colors.blue[800]}
          />
        </Box>
        <Box display="flex" alignItems="center">
          <Box sx={editModeStyled} className="DiagramMode">
            <Typography
              variant={"body2"}
              className="editModeStyledText"
              sx={{ opacity: isEditMode ? 0.5 : 1 }}
            >
              {t("button.viewMode")}
            </Typography>
            <Switch
              checked={isEditMode}
              onChange={handleEditMode}
              name="isEditMode"
              color="primary"
            />
            <Typography
              variant={"body2"}
              className="editModeStyledText"
              sx={{ opacity: isEditMode ? 1 : 0.5 }}
            >
              {t("button.editMode")}
            </Typography>
          </Box>
          {!isEditMode ? (
            <Box sx={{ gap: "8px" }}>
              <CustomIconButton
                id="diagramTopBar-options"
                tooltipTitle="Options"
                name="options"
                icon={<MoreVert />}
                onClick={(): void => {}}
              />
            </Box>
          ) : (
            <Box
              sx={{ gap: "8px", p: "0px 16px 0px 24px", borderRadius: "4px" }}
            >
              <Button
                id="diagramTopBar-save"
                aria-controls={open ? "diagram-save-menu" : undefined}
                aria-haspopup="true"
                aria-expanded={open ? "true" : undefined}
                variant="contained"
                disableElevation
                onClick={handleClick}
                endIcon={<KeyboardArrowDownIcon />}
              >
                {query === "idle" || query === "success" ? (
                  t("button.save")
                ) : (
                  <Fade
                    in={query === "progress"}
                    style={{
                      transitionDelay: query === "progress" ? "800ms" : "0ms",
                    }}
                    unmountOnExit
                  >
                    <CircularProgress color="inherit" size={20} />
                  </Fade>
                )}
              </Button>
              <StyledMenu
                id="diagram-save-menu"
                MenuListProps={{
                  "aria-labelledby": "diagramTopBar-save",
                }}
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
              >
                <MenuItem
                  onClick={(): void => {
                    saveDiagram();
                    handleClose();
                  }}
                  disableRipple
                >
                  {t("button.saveAsImage")}
                </MenuItem>
                <Divider sx={{ my: 0.5 }} />
                <MenuItem onClick={handleClose} disableRipple disabled>
                  {t("button.saveAsPdf")}
                </MenuItem>
              </StyledMenu>
            </Box>
          )}
        </Box>
      </Box>
      <Snackbar
        id={"diagramTopBar-snackbar"}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        open={query === "success"}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        message="The diagram was saved successfully"
      />
      <Dialog
        open={openDialog}
        onClose={handleDialogClose}
        aria-labelledby="editModeConfirm-dialog-title"
        aria-describedby="editModeConfirm-dialog-description"
        maxWidth={"xs"}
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
            <EditRoundedIcon sx={{ fontSize: "56px" }} />
          </Avatar>
        </Box>
        <DialogTitle id="editModeConfirm-dialog-title">
          {t("warning.editModeConfirmTitle")}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="editModeConfirm-dialog-description">
            {t("warning.editModeConfirmDescription")}
          </DialogContentText>
        </DialogContent>
        <Divider />
        <DialogActions>
          <Button onClick={handleEditModeDiscard} color="error">
            {t("button.discard")}
          </Button>
          <Button onClick={handleEditModeConfirm} autoFocus>
            {t("button.back")}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};
