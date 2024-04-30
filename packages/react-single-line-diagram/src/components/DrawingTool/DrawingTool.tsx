import React, { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";

import { v4 as uuidv4 } from "uuid";

import { useSelector } from "react-redux";

import { Edge, Graph, Shape } from "@antv/x6";
import { Button } from "@antv/x6/es/registry/tool/button";
import { Transform } from "@antv/x6-plugin-transform";
import { Selection } from "@antv/x6-plugin-selection";
import { Snapline } from "@antv/x6-plugin-snapline";
import { Keyboard } from "@antv/x6-plugin-keyboard";
import { Clipboard } from "@antv/x6-plugin-clipboard";
import { History } from "@antv/x6-plugin-history";
import { Export } from "@antv/x6-plugin-export";
import { MiniMap } from "@antv/x6-plugin-minimap";

import { Box } from "@mui/material";

import * as Colors from "@brightlayer-ui/colors";

import { graphStyle, minimapStyle } from "./styles";

import { useApp } from "../../context/appContextProvider";
import { useGraph } from "../../context/graphContextProvider";

import { loadLibrarySymbols } from "../../utils/common";

import electricMeter from "../../assets/symbols/electricMeter.svg";

import { ports } from "../../data/ports";

import { ViewModeTopbar } from "../DrawingToolTopbar/ViewModeTopbar";
import { EditModeTopbar } from "../DrawingToolTopbar/EditModeTopbar";
import { LeftPanel } from "../DrawingToolLeftPanel/LeftPanel";
import { RightPanel } from "../DrawingToolRightPanel/RightPanel";
import { BusbarDialog } from "../BusbarDialog/BusbarDialog";
import { BusbarAttributesPanel } from "../BusbarAttributesPanel/BusbarAttributesPanel";
import { ZoomSlider } from "../ZoomSlider/ZoomSlider";
import { Control } from "../Control/Control";

import { DiagramGraphType, BusbarAttributesInfoType } from "../../types/types";

export const DrawingTool: React.FC = () => {
  const { id } = useParams();
  const { setBusbarDialogOpen } = useApp();
  const {
    graph,
    setGraph,
    isEditMode,
    isPannable,
    zoomValue,
    setZoomValue,
    setSelectedNode,
    importedDiagram,
    minimap,
    setMinimap,
  } = useGraph();
  const graphContainer = useRef<HTMLElement>();
  const minimapContainer = useRef<HTMLElement>();
  const diagramGraphsList: DiagramGraphType[] = useSelector(
    ({ diagramGraphs }) => {
      if (diagramGraphs.length !== 0) {
        return diagramGraphs;
      }
    },
  );
  const [busbarAttributesInfo, setBusbarAttributesInfo] = useState<
    BusbarAttributesInfoType[]
  >([]);

  const setBusbarNodeTools = (sourceNodes: any): void => {
    if (graph) {
      const busbarTools = sourceNodes.map((sourceNode: any) => {
        if (!sourceNode.tools) return;

        const toolsAttr = sourceNode.tools.items.map((item: any) => {
          const toolConfiguration = {
            toolName: item.name,
            toolPosition: {
              x: item.args.offset.x + sourceNode.position.x,
              y: item.args.offset.y + sourceNode.position.y,
            },
          };

          return toolConfiguration;
        });

        return toolsAttr;
      });

      busbarTools.map((busbarTool: any) => {
        if (!busbarTool) return;

        busbarTool.map((tool: any) => {
          const MyButton = Button.define<Button.Options>({
            name: tool.toolName,
            markup: [
              {
                tagName: "image",
                selector: "button",
                attrs: {
                  cursor: "pointer",
                  "xlink:href": electricMeter,
                },
              },
            ],
            onClick() {
              const selectedTool = graph
                .getNodes()
                .find((node) => node.id === tool.toolName);
              if (selectedTool) {
                setBusbarAttributesInfo((prev) => [
                  ...prev,
                  {
                    id: uuidv4(),
                    show: true,
                    label: selectedTool.attr("text/text"),
                    position: {
                      x: tool.toolPosition.x,
                      y: tool.toolPosition.y + 25,
                    },
                  },
                ]);
              }
            },
          });

          Graph.registerNodeTool(tool.toolName, MyButton, true);
        });
      });
    }
  };

  useEffect(() => {
    if (!graph) {
      /**
       * Set graph component
       */
      setGraph(
        new Graph({
          container: graphContainer.current,
          grid: {
            size: 12,
            visible: true,
            type: "doubleMesh",
            args: [
              {
                color: "rgb(213, 216, 218, 0.2)",
                thickness: 1,
              },
              {
                color: "rgb(114, 126, 132, 0.1)",
                thickness: 1,
                factor: 10,
              },
            ],
          },
          mousewheel: {
            enabled: true,
            zoomAtMousePosition: true,
            modifiers: "ctrl",
            factor: 1.2,
            minScale: 0.2,
            maxScale: 2,
            guard(e: WheelEvent): boolean {
              e.preventDefault();
              e.stopPropagation();

              if (e.altKey) {
                return false;
              }
              return true;
            },
          },
          connecting: {
            snap: true,
            allowBlank: false,
            allowLoop: false,
            highlight: true,
            createEdge(): Edge {
              return new Shape.Edge({
                attrs: {
                  line: {
                    stroke: Colors.gray[100],
                    strokeWidth: 8,
                    fill: "none",
                    strokeLinejoin: "round",
                    sourceMarker: null,
                    targetMarker: null,
                  },
                },
                zIndex: -1,
              });
            },
            validateConnection({ targetMagnet }): boolean {
              return !!targetMagnet;
            },
            validateEdge({ edge }): boolean {
              const targetNode = edge.getTargetNode();
              const sourceNode = edge.getSourceNode();
              const targetNodeData = targetNode && targetNode.getData();

              if (
                sourceNode &&
                targetNode &&
                targetNodeData &&
                targetNodeData.name &&
                targetNodeData.name === "busbar" &&
                targetNodeData.hasBlockParameters
              ) {
                const nodePositionX = targetNode.getPosition().x;
                const targetPointX = edge.getTargetPoint().x;
                const offSetX = targetPointX - nodePositionX + 15;
                const targetNodeSize = targetNode.getSize();

                // eslint-disable-next-line
                const MyButton = Button.define<Button.Options>({
                  name: sourceNode.id,
                  markup: [
                    {
                      tagName: "image",
                      selector: "button",
                      attrs: {
                        cursor: "pointer",
                        "xlink:href": electricMeter,
                      },
                    },
                  ],
                  onClick() {
                    const positionX = edge.getTargetPoint().x;
                    const positionY = edge.getTargetPoint().y;

                    setBusbarAttributesInfo((prev) => [
                      ...prev,
                      {
                        id: uuidv4(),
                        show: true,
                        label: sourceNode.attr("text/text"),
                        position: {
                          x: positionX,
                          y: positionY + 25,
                        },
                      },
                    ]);
                  },
                });

                Graph.registerNodeTool(sourceNode.id, MyButton, true);

                const tool = {
                  name: sourceNode.id,
                  args: {
                    x: 0,
                    y: 0,
                    offset: {
                      x:
                        offSetX > targetNodeSize.width - 25
                          ? targetNodeSize.width - 25
                          : offSetX,
                      y: 0,
                    },
                  },
                };

                targetNode.addTools(tool);
              }

              return true;
            },
          },
          highlighting: {
            magnetAdsorbed: {
              name: "stroke",
              args: {
                attrs: {
                  fill: Colors.blue[300],
                  stroke: Colors.blue[300],
                },
              },
            },
          },
        }),
      );
    }
  }, []);

  const showPorts = (
    portsList: NodeListOf<SVGElement>,
    show: boolean,
  ): void => {
    for (let i = 0, len = portsList.length; i < len; i += 1) {
      portsList[i].style.visibility = show ? "visible" : "hidden";
    }
  };

  useEffect(() => {
    if (graph && graphContainer && isEditMode) {
      graph
        .use(
          new Transform({
            resizing: {
              enabled: true,
              minWidth: 35,
              minHeight: 35,
              maxHeight: 150,
            },
            rotating: true,
          }),
        )
        .use(
          new Selection({
            enabled: true,
            multiple: true,
            rubberband: true,
            movable: true,
            showNodeSelectionBox: true,
          }),
        )
        .use(new Snapline())
        .use(new Keyboard())
        .use(new Clipboard())
        .use(new History())
        .use(new Export());

      graph.bindKey(["meta+c", "ctrl+c"], () => {
        const cells = graph.getSelectedCells();
        if (cells.length) {
          graph.copy(cells);
        }
        return false;
      });
      graph.bindKey(["meta+x", "ctrl+x"], () => {
        const cells = graph.getSelectedCells();
        if (cells.length) {
          graph.cut(cells);
        }
        return false;
      });
      graph.bindKey(["meta+v", "ctrl+v"], () => {
        if (!graph.isClipboardEmpty()) {
          const cells = graph.paste({ offset: 32 });
          graph.cleanSelection();
          graph.select(cells);
        }
        return false;
      });
      graph.bindKey(["meta+d", "ctrl+d"], () => {
        const cells = graph.getSelectedCells();
        if (cells.length) {
          graph.copy(cells);
        }
        if (!graph.isClipboardEmpty()) {
          const copiedCells = graph.paste({ offset: 32 });
          graph.cleanSelection();
          graph.select(copiedCells);
        }
      });
      graph.bindKey(["meta+z", "ctrl+z"], () => {
        if (graph.canUndo()) {
          graph.undo();
        }
        return false;
      });
      graph.bindKey(["meta+shift+z", "ctrl+shift+z"], () => {
        if (graph.canRedo()) {
          graph.redo();
        }
        return false;
      });
      graph.bindKey(["meta+a", "ctrl+a"], () => {
        const nodes = graph.getNodes();
        if (nodes) {
          graph.select(nodes);
        }
      });
      graph.bindKey("backspace", () => {
        const cells = graph.getSelectedCells();
        const nodes = graph.getNodes();

        if (cells.length) {
          cells.map((cell) => {
            if (nodes.length) {
              /**
               * Remove node tool from busbar by deleted cells
               */
              nodes.map((element) => element.removeTool(cell.id));
            }
          });

          graph.removeCells(cells);
        }
      });
      graph.bindKey("delete", () => {
        const cells = graph.getSelectedCells();
        const nodes = graph.getNodes();

        if (cells.length) {
          cells.map((cell) => {
            if (nodes.length) {
              /**
               * Remove node tool from busbar by deleted cells
               */
              nodes.map((element) => element.removeTool(cell.id));
            }
          });

          graph.removeCells(cells);
        }
      });
      graph.bindKey(["ctrl+shift++", "meta+1"], () => {
        if (zoomValue <= 90) {
          graph.zoom(0.2);
          setZoomValue(zoomValue + 10);
        }
      });
      graph.bindKey(["ctrl+shift+-", "meta+2"], () => {
        if (zoomValue >= 10) {
          graph.zoom(-0.2);
          setZoomValue(zoomValue - 10);
        }
      });
      graph.on("node:mouseenter", ({ node }) => {
        if (graphContainer.current) {
          const portsList: NodeListOf<SVGElement> =
            graphContainer.current.querySelectorAll(".x6-port-body");
          if (portsList) showPorts(portsList, true);
        }

        const nodeData = node.getData();
        if (nodeData && nodeData.name && nodeData.name === "busbar") {
          graph.use(
            new Transform({
              resizing: {
                enabled: true,
                minHeight: 10,
                maxHeight: 24,
              },
              rotating: true,
            }),
          );
        } else {
          graph.use(
            new Transform({
              resizing: {
                enabled: true,
                minWidth: 35,
                minHeight: 35,
                maxHeight: 150,
              },
              rotating: true,
            }),
          );
        }
      });
      graph.on("node:mouseleave", () => {
        if (graphContainer.current) {
          const portsList: NodeListOf<SVGElement> =
            graphContainer.current.querySelectorAll(".x6-port-body");
          if (portsList) showPorts(portsList, false);
        }
      });
      graph.on("node:click", ({ node }): void => {
        setSelectedNode(node);

        const nodeData = node.getData();
        if (
          nodeData &&
          nodeData.name &&
          nodeData.name === "busbar" &&
          !nodeData.hasBlockParameters
        )
          setBusbarDialogOpen(true);
      });
    } else {
      if (graph) {
        graph.disableSelection();
        graph.off("node:mouseenter");
        graph.off("node:mouseleave");
        graph.off("node:click");
        graph.off("edge:click");
      }
    }

    const onMousewheel = (e: WheelEvent): void => {
      if (graph && e.ctrlKey) {
        const zoom = graph.zoom() * 50;

        if (e.deltaY === 100 && zoom >= 10) {
          setZoomValue(zoom - 10);
        } else if (e.deltaY === -100 && zoom <= 100) {
          setZoomValue(zoom === 100 ? zoom : zoom + 10);
        }
      }
    };

    if (graphContainer.current)
      graphContainer.current.addEventListener("wheel", (e: WheelEvent) =>
        onMousewheel(e),
      );
  }, [graph, zoomValue, isEditMode]);

  useEffect(() => {
    const map: MiniMap = new MiniMap({
      container: minimapContainer.current,
      width: 200,
      height: 160,
      padding: 10,
      minScale: 0.2,
      maxScale: 2,
      scalable: false,
    });

    if (graph && !minimap) {
      setMinimap(map);
      graph.use(map);
    }

    if (graph && minimap) graph.use(minimap);
  }, [graph, minimap]);

  useEffect(() => {
    if (graph) {
      if (isPannable) {
        graph.enablePanning();
        graph.disableSelection();
      } else {
        graph.disablePanning();
        graph.enableSelection();
      }
    }
  }, [isPannable]);

  useEffect(() => {
    if (graph && importedDiagram) {
      const parsedJson = JSON.parse(importedDiagram.diagramGraph);
      graph.fromJSON(parsedJson);

      if (importedDiagram.id === id) {
        const sourceNodes = parsedJson.cells.filter(
          (cell: any) =>
            cell.data &&
            cell.data.hasBlockParameters &&
            cell.data.name &&
            cell.data.name === "busbar",
        );

        if (sourceNodes) setBusbarNodeTools(sourceNodes);
      }
    }
  }, [graph, importedDiagram]);

  useEffect(() => {
    if (graph && diagramGraphsList) {
      const selectedDiagramGraph = diagramGraphsList.find(
        (diagramGraph: DiagramGraphType) => diagramGraph.id === id,
      );

      if (!selectedDiagramGraph) return;

      const parsedJson = JSON.parse(selectedDiagramGraph.diagramGraph);
      graph.fromJSON(parsedJson);

      if (selectedDiagramGraph.id === id) {
        const sourceNodes = parsedJson.cells.filter(
          (cell: any) =>
            cell.data &&
            cell.data.hasBlockParameters &&
            cell.data.name &&
            cell.data.name === "busbar",
        );

        if (sourceNodes) setBusbarNodeTools(sourceNodes);
      }
    }
  }, [graph]);

  useEffect(() => {
    /**
     * Register custom node to add symbols as diagram nodes.
     */
    Graph.registerNode(
      "custom-image",
      {
        inherit: "rect",
        width: 50,
        height: 50,
        markup: [
          {
            tagName: "rect",
            selector: "body",
          },
          {
            tagName: "image",
          },
          {
            tagName: "text",
            selector: "label",
          },
        ],
        attrs: {
          body: {
            refWidth: "100%",
            refHeight: "100%",
            fill: "transparent",
            stroke: "none",
          },
          image: {
            width: 45,
            height: 45,
            refWidth: "100%",
            refHeight: "100%",
            cursor: "grab",
          },
          label: {
            fontFamily: "inherit",
            fontSize: 12,
            fill: Colors.black[500],
            refX: "50%",
            refY: "100%",
            refY2: 10,
            textAnchor: "middle",
            textVerticalAnchor: "top",
          },
        },
        ports: { ...ports },
      },
      true,
    );

    if (graph) loadLibrarySymbols(graph);
  }, []);

  const handleCloseBusbarAttributesPanel = (
    attributes: BusbarAttributesInfoType,
  ): void => {
    if (busbarAttributesInfo.length) {
      const newAttrs = busbarAttributesInfo.map((attrs) => {
        if (attrs.id === attributes.id) {
          attrs.show = false;
        }
        return attrs;
      });

      setBusbarAttributesInfo(newAttrs);
    }
  };

  return (
    <>
      {isEditMode ? <EditModeTopbar /> : <ViewModeTopbar />}
      <Box display="flex" height="100%" overflow="hidden">
        <LeftPanel graphContainer={graphContainer.current} />
        <Box width="100%">
          <Box sx={graphStyle} ref={graphContainer} />
          <Box position="relative" bottom={210}>
            <Box display="flex" flexDirection="column">
              <Box sx={minimapStyle} ref={minimapContainer} />
              <Box
                display="flex"
                justifyContent="space-between"
                margin="0 10px"
                gap="10px"
              >
                <ZoomSlider />
                <Control />
              </Box>
            </Box>
          </Box>
        </Box>
        <RightPanel />
      </Box>
      <BusbarDialog />
      {busbarAttributesInfo.length !== 0 &&
        busbarAttributesInfo.map(
          (attributesInfo: BusbarAttributesInfoType, index: number) => (
            <Box key={index}>
              <BusbarAttributesPanel
                open={attributesInfo.show}
                handleClose={(): void =>
                  handleCloseBusbarAttributesPanel(attributesInfo)
                }
                position={attributesInfo.position}
                label={attributesInfo.label}
                attributes={[
                  {
                    Power: Math.floor(Math.random() * 50).toString(),
                    Voltage: Math.floor(Math.random() * 500).toString(),
                    Current: Math.floor(Math.random() * 99).toString(),
                  },
                ]}
              />
            </Box>
          ),
        )}
    </>
  );
};
