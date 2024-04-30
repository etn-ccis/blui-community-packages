import React, { useState, useEffect, useRef } from "react";

import { Edge, Graph, Node } from "@antv/x6";
import { Dnd } from "@antv/x6-plugin-dnd";

import { useTranslation } from "react-i18next";

import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Box,
  Button,
  Typography,
} from "@mui/material";

import * as Colors from "@brightlayer-ui/colors";

import { accordionStyle } from "../../styles/styles";
import { connectionsButtonStyle, busbarTextStyle } from "./styles";

import { useGraph } from "../../context/graphContextProvider";

import { ReactComponent as ArrowDropDown } from "../../assets/icons/arrowDropDown.svg";
import { ReactComponent as Busbar } from "../../assets/icons/busbar.svg";
import { ReactComponent as Polyline } from "../../assets/icons/polyline.svg";
import { ReactComponent as Line } from "../../assets/icons/line.svg";
import { ReactComponent as Rectangle } from "../../assets/icons/rectangle.svg";
import { ReactComponent as Text } from "../../assets/icons/text.svg";

import { ports } from "../../data/ports";

type ConnectionsSectionType = {
  graphContainer: HTMLElement | undefined;
};

export const ConnectionsSection: React.FC<ConnectionsSectionType> = ({
  graphContainer,
}) => {
  const { t } = useTranslation();
  const { graph } = useGraph();
  const busbarCointainer = useRef<HTMLElement>();
  const [isPolyline, setIsPolyline] = useState<boolean>(false);
  const [isLine, setIsLine] = useState<boolean>(false);

  let edge: Edge | null = null;
  let node: Node | null = null;
  const dnd: Dnd = new Dnd({
    target: graph as Graph,
    scaled: false,
    dndContainer: busbarCointainer.current,
  });
  const port = {
    groups: {
      group1: {
        attrs: {
          circle: {
            r: 4,
            magnet: true,
            stroke: Colors.gray[100],
            strokeWidth: 1,
            fill: Colors.white[50],
            style: {
              visibility: "hidden",
            },
          },
        },
      },
    },
    items: [
      {
        id: "port1",
        group: "group1",
      },
    ],
  };

  const startDrag = (e: React.MouseEvent<HTMLDivElement>): void => {
    if (graph) {
      const busbarNode = graph.createNode({
        x: 180,
        y: 90,
        width: 100,
        height: 10,
        shape: "rect",
        label: "Busbar",
        data: {
          name: "busbar",
          hasBlockParameters: false,
        },
        attrs: {
          body: {
            stroke: Colors.gray[500],
            fill: Colors.gray[500],
            strokeWidth: 1,
            cursor: "grab",
          },
          label: {
            refX: "100%",
            refX2: 10,
            refY: 0.6,
            textAnchor: "start",
            textVerticalAnchor: "middle",
          },
        },
        ports: { ...ports },
      });

      dnd.start(busbarNode, e.nativeEvent as any);
    }
  };

  const initPath = (pos: { x: number; y: number }): void => {
    if (graph) {
      node = graph.addNode({
        shape: "circle",
        width: 10,
        height: 10,
        ...pos,
        attrs: {
          body: {
            strokeWidth: 1,
            stroke: Colors.gray[100],
            fill: Colors.white[50],
          },
        },
        ports: { ...port },
      });
      edge = graph.addEdge({
        source: {
          cell: node.id,
          anchor: "center",
          connectionPoint: {
            name: "boundary",
            args: {
              sticky: true,
            },
          },
        },
        target: pos,
        attrs: {
          line: {
            sourceMarker: null,
            targetMarker: null,
            stroke: Colors.gray[100],
            strokeWidth: 8,
          },
        },
      });
    }
  };

  const onMouseMove = (e: MouseEvent): void => {
    if (graph && edge) {
      const pos = graph.clientToLocal(e.clientX, e.clientY);
      edge.setTarget(pos);
    }
  };

  const finishPath = (closed: boolean, pos: { x: number; y: number }): void => {
    if (graph && graphContainer && node && edge) {
      const vertices = edge.getVertices();
      if (closed) {
        if (vertices.length >= 2) {
          const newNode = graph.addNode({
            shape: "circle",
            width: 10,
            height: 10,
            ...pos,
            attrs: {
              body: {
                strokeWidth: 1,
                stroke: Colors.gray[100],
                fill: Colors.white[50],
              },
            },
            ports: { ...port },
          });
          edge.setTarget({
            cell: newNode.id,
            connectionPoint: {
              name: "boundary",
              args: {
                sticky: true,
              },
            },
          });
          node = null;
        } else {
          graph.removeCells([node, edge]);
          node = null;
          edge = null;
        }
      } else {
        if (vertices.length >= 1) {
          const point = vertices[vertices.length - 1];
          const newNode = graph.addNode({
            shape: "circle",
            width: 10,
            height: 10,
            ...point,
            attrs: {
              body: {
                strokeWidth: 1,
                stroke: Colors.gray[100],
                fill: Colors.white[50],
              },
            },
            ports: { ...port },
          });
          edge.setTarget({
            cell: newNode.id,
            connectionPoint: {
              name: "boundary",
              args: {
                sticky: true,
              },
            },
          });
          node = null;
        } else {
          graph.removeCells([node, edge]);
          node = null;
          edge = null;
        }
      }
      graphContainer.removeEventListener("mousemove", onMouseMove);
      graph.off("blank:click");
      graph.off("edge:click");
      setIsPolyline(false);
      setIsLine(false);
    }
  };

  const addVertices = (pos: { x: number; y: number }): void => {
    if (edge) {
      if (isLine && edge.getVertices().length === 1) {
        finishPath(false, pos);
      } else edge.appendVertex(pos);
    }
  };

  useEffect(() => {
    if (graph && (isPolyline || isLine) && graphContainer) {
      graph.on("blank:click", ({ x, y }) => {
        initPath({ x, y });
        graphContainer.addEventListener("mousemove", onMouseMove);
      });

      graph.on("edge:click", ({ x, y }) => {
        const nodesFromPoint = graph.getNodesFromPoint(x, y);
        if (nodesFromPoint.length && nodesFromPoint[0] === node) {
          finishPath(true, { x, y });
        } else {
          addVertices({ x, y });
        }
      });

      graph.on("edge:contextmenu", ({ x, y }) => {
        finishPath(false, { x, y });
      });
    }
  }, [graph, isPolyline, isLine]);

  /**
   * Connections Buttons Actions
   * @param event React.MouseEvent<HTMLElement>
   * @param name Connection button name
   */
  const handleConnectionsButtons = (
    event: React.MouseEvent<HTMLElement>,
    name: string | null,
  ): void => {
    if (name === "Polyline") setIsPolyline(true);

    if (graph && name === "Line") setIsLine(true);

    if (graph && name === "Rectangle") {
      graph.addNode({
        x: 200,
        y: 40,
        width: 120,
        height: 60,
        attrs: {
          body: {
            stroke: Colors.gray[500],
            fill: Colors.gray[500],
            strokeWidth: 1,
          },
        },
        ports: { ...ports },
      });
    }

    if (graph && name === "Text") {
      const editorTool = {
        name: "node-editor",
        args: {
          attrs: {
            backgroundColor: Colors.white[50],
            fontFamily: "Open Sans",
            fontSize: 14,
            color: Colors.black[500],
          },
          getText: "label/text",
          setText: "label/text",
        },
      };

      graph.addNode({
        x: 180,
        y: 90,
        width: 150,
        height: 80,
        shape: "text-block",
        text: t("diagram.addText"),
        markup: [
          {
            tagName: "rect",
            selector: "body",
          },
          {
            tagName: "text",
            selector: "label",
          },
        ],
        attrs: {
          body: {
            stroke: Colors.gray[500],
            fill: Colors.white[50],
            strokeWidth: 2,
          },
          label: {
            ref: "body",
            refX: 0,
            refY: 0,
            refWidth: "100%",
            refHeight: "100%",
            cursor: "text",
          },
        },
        tools: [
          {
            ...editorTool,
          },
        ],
        ports: { ...ports },
      });
    }
  };

  const connectionsButton = ({
    title,
    icon,
  }: {
    title: string;
    icon: React.ReactNode;
  }): JSX.Element =>
    title === "Busbar" ? (
      <Typography
        sx={busbarTextStyle}
        id={`connectionButtonText-${title}`}
        variant="body2"
        onMouseDown={startDrag}
      >
        {icon}
        {title}
      </Typography>
    ) : (
      <Button
        sx={connectionsButtonStyle}
        id={`connectionButton-${title}`}
        variant="outlined"
        startIcon={icon}
        name={title}
        onClick={(e: React.MouseEvent<HTMLElement>): void =>
          handleConnectionsButtons(e, title)
        }
      >
        {title}
      </Button>
    );

  return (
    <Box paddingLeft="10px" id="connectionsSectionBox">
      <Accordion sx={accordionStyle} defaultExpanded>
        <AccordionSummary expandIcon={<ArrowDropDown />}>
          <Typography variant="body2" fontWeight="600">
            {t("diagram.symbol")}
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Box ref={busbarCointainer}>
            {connectionsButton({
              title: t("diagram.busbar"),
              icon: <Busbar />,
            })}
          </Box>
        </AccordionDetails>
        <AccordionDetails>
          {connectionsButton({
            title: t("diagram.polyline"),
            icon: <Polyline />,
          })}
        </AccordionDetails>
        <AccordionDetails>
          {connectionsButton({
            title: t("diagram.line"),
            icon: <Line />,
          })}
        </AccordionDetails>
      </Accordion>
      <Accordion sx={accordionStyle} defaultExpanded>
        <AccordionSummary expandIcon={<ArrowDropDown />}>
          <Typography variant="body2" fontWeight="600">
            {t("diagram.shape")}
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          {connectionsButton({
            title: t("diagram.rectangle"),
            icon: <Rectangle />,
          })}
        </AccordionDetails>
      </Accordion>
      <Accordion sx={accordionStyle} defaultExpanded>
        <AccordionSummary expandIcon={<ArrowDropDown />}>
          <Typography variant="body2" fontWeight="600">
            {t("diagram.text")}
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          {connectionsButton({
            title: t("diagram.text"),
            icon: <Text />,
          })}
        </AccordionDetails>
      </Accordion>
    </Box>
  );
};
