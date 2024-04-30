import React, { useRef, useEffect } from "react";

import { Stencil } from "@antv/x6-plugin-stencil";

import { Box } from "@mui/material";

import { stencilStyle } from "./styles";

import { useGraph } from "../../context/graphContextProvider";
import { useStencil } from "../../context/stencilContextProvider";

import { loadLibrarySymbols } from "../../utils/common";

import groups from "../../data/stencilGroups.json";

export const LibrariesSection: React.FC = () => {
  const stencilContainer = useRef<HTMLInputElement>();
  const { graph } = useGraph();
  const { stencilComponent, setStencilComponent } = useStencil();

  /**
   * Drag and Drop Component
   */
  const stencil: Stencil = new Stencil({
    title: "Microgrid",
    target: graph,
    search(cell, keyword): boolean {
      const lowerCaseKeyword = keyword.toLocaleLowerCase();
      if (cell && keyword) {
        return cell
          .attr<string>("text/text")
          .toLowerCase()
          .includes(lowerCaseKeyword);
      }
      return true;
    },
    placeholder: "Search...",
    notFoundText: "Not Found",
    collapsable: true,
    groups: groups,
    layoutOptions: {
      columns: 3,
      columnWidth: 80,
      rowHeight: 90,
      dy: 0,
      dx: 0,
      marginX: 10,
    },
  });

  useEffect(() => {
    if (graph && !stencilComponent) {
      const loadedStencil = loadLibrarySymbols(graph, stencil);
      if (loadedStencil) setStencilComponent(loadedStencil);
    }
  }, [stencilComponent]);

  useEffect(() => {
    if (stencilComponent && stencilContainer.current) {
      stencilContainer.current.appendChild(stencilComponent.container);
    }
  }, [stencilComponent]);

  return (
    <Box
      id="librariesSection-stencilContainer"
      sx={stencilStyle}
      ref={stencilContainer}
    />
  );
};
