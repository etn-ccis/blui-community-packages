import React, { useState, useEffect, useRef } from "react";
import Dropdown from "./Dropdown";
import {
  Button,
  Divider,
  ListItemText,
  MenuItem,
  Snackbar,
  Typography,
} from "@mui/material";
import { useGraph } from "../../context/graphContextProvider";
import { DiagramType, IAlignments } from "../../types/types";
import { useDispatch, useSelector } from "react-redux";
import { addDiagramGraph, updateDiagram } from "../../redux";
import { useParams } from "react-router-dom";
import * as Colors from "@brightlayer-ui/colors";

const MenuItems = ({ items, menuLevel, depthLevel }: any): any => {
  const [query, setQuery] = useState<string>("idle");
  const [dropdown, setDropdown] = useState(false);
  const {
    graph,
    isEditMode,
    zoomValue,
    setZoomValue,
    openLeftPanel,
    setOpenLeftPanel,
    openRightPanel,
    setOpenRightPanel,
  } = useGraph();
  const dispatch = useDispatch();
  const { id } = useParams();
  const [selectedDiagram, setSelectedDiagram] = useState<DiagramType>(
    {} as DiagramType,
  );
  const diagramFromSelector = useSelector(({ diagrams }) => {
    if (diagrams.length !== 0) {
      return diagrams.find((diagram: DiagramType) => diagram.id === id);
    }
  });
  const [alignment, setAlignment] = useState<IAlignments>({
    refX: 0.5,
    refY: 0.5,
    xAlign: "middle",
    yAlign: "middle",
  });

  const ref = useRef<any>();
  useEffect(() => {
    const handler = (event: any): any => {
      if (dropdown && ref.current && !ref.current.contains(event.target)) {
        setDropdown(false);
      }
    };
    document.addEventListener("mousedown", handler);
    document.addEventListener("touchstart", handler);

    return () => {
      // Cleanup the event listener
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("touchstart", handler);
    };
  }, [dropdown]);

  useEffect(() => {
    if (!diagramFromSelector) {
      const diagrams = localStorage.getItem("diagrams");
      const diagramInfo =
        diagrams &&
        JSON.parse(diagrams).find((diagram: DiagramType) => diagram.id === id);
      setSelectedDiagram(diagramInfo);
    } else {
      setSelectedDiagram(diagramFromSelector);
    }
  }, []);

  const onMouseEnter = (): any => {
    // eslint-disable-next-line no-unused-expressions
    window.innerWidth > 960 && setDropdown(true);
  };

  const onMouseLeave = (): any => {
    // eslint-disable-next-line no-unused-expressions
    window.innerWidth > 960 && setDropdown(false);
  };

  const handleDrawingToolAction = (
    event: React.MouseEvent<HTMLElement>,
    name: string | null,
  ): void => {
    if (name === "undo") {
      if (graph) {
        graph.undo();
      }
    }

    if (name === "redo") {
      if (graph) {
        graph.redo();
      }
    }

    if (name === "copy") {
      if (graph) {
        const selectedCells = graph.getSelectedCells();
        if (selectedCells.length) {
          graph.copy(selectedCells);
        }
      }
    }

    if (name === "paste") {
      if (graph) {
        if (!graph.isClipboardEmpty()) {
          const copiedCells = graph.paste({ offset: 32 });
          graph.cleanSelection();
          graph.select(copiedCells);
        }
      }
    }

    if (name === "duplicate") {
      if (graph) {
        const selectedCells = graph.getSelectedCells();
        graph.copy(selectedCells);
        const copiedCells = graph.paste({ offset: 80 });
        graph.cleanSelection();
        graph.select(copiedCells);
      }
    }

    if (name === "leftpanel") {
      setOpenLeftPanel(!openLeftPanel);
    }

    if (name === "rightpanel") {
      setOpenRightPanel(!openRightPanel);
    }

    if (name === "zoom+") {
      if (graph) {
        if (zoomValue <= 90) {
          graph.zoom(0.2);
          setZoomValue(zoomValue + 10);
        }
      }
    }

    if (name === "zoom-") {
      if (graph) {
        if (zoomValue >= 10) {
          graph.zoom(-0.2);
          setZoomValue(zoomValue - 10);
        }
      }
    }

    if (name === "fullscreen") {
      if (graph) {
        graph.zoomToFit({ maxScale: 1 });
        setZoomValue(50);
      }
    }

    if (name === "zoom") {
      if (graph) {
        graph.zoomToFit({ maxScale: 5 });
        setZoomValue(100);
      }
    }

    if (name === "save") {
      if (graph) {
        // eslint-disable-next-line no-console
        console.log("first query", query);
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
          addDiagramGraph({
            id: selectedDiagram.id,
            diagramGraph: jsonDiagram,
          }),
        );
        // eslint-disable-next-line no-console
        console.log("save processing");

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
        setQuery("idle");

        // eslint-disable-next-line no-console
        console.log(query);
        // eslint-disable-next-line no-console
        console.log("save successfully");
      }
    }

    const Alignment = [
      "left",
      "right",
      "bottom",
      "top",
      "xMiddle",
      "yMiddle",
      "refX",
      "refY",
      "rotate90Left",
      "rotate90Right",
    ];

    if (Alignment.some((item) => item === name)) {
      const newAlignment = name;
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
    }
  };

  return (
    <>
      <li
        className="menu-items"
        ref={ref}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        id={`menu-items-${depthLevel}-${menuLevel}`}
      >
        {items.subMenuItems ? (
          <span>
            <Button
              type="button"
              aria-haspopup="menu"
              aria-expanded={dropdown ? "true" : "false"}
              onClick={(): any => setDropdown((prev) => !prev)}
              className="menu-items-title"
            >
              {items.menuTitle}{" "}
              {/* {depthLevel > 0 ? ( <span> & raquo; </span> ) : ( <span className="arrow" /> )} */}
            </Button>
            <Dropdown
              depthLevel={depthLevel}
              submenus={items.subMenuItems}
              dropdown={dropdown}
            />
          </span>
        ) : (
          <span>
            <MenuItem
              className="submenu-items"
              disabled={
                isEditMode ? !items.showOnEditMode : items.showOnEditMode
              }
              onClick={(event: React.MouseEvent<HTMLElement>): void =>
                handleDrawingToolAction(event, items.name)
              }
            >
              <ListItemText className="submenu-items-title">
                {items.menuTitle}
              </ListItemText>
              <Typography
                variant="body2"
                color="text.secondary"
                className="submenu-items-symbol"
              >
                {items.symbol}
              </Typography>
            </MenuItem>
            {items.separator ? <Divider /> : ""}
          </span>
        )}
      </li>
      <Snackbar
        id={"diagramTopBar-snackbar"}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        open={query === "success"}
        autoHideDuration={3000}
        onClose={(): void => setQuery("idle")}
        message="The diagram was saved successfully"
      />
    </>
  );
};

export default MenuItems;
