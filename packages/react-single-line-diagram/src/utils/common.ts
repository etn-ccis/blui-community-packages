import { Graph } from "@antv/x6";
import { Stencil } from "@antv/x6-plugin-stencil";

const symbols = require.context("../assets/symbols", true);

type ImagesType = { label: string; path: string; group: string | null };
const images: ImagesType[] = symbols.keys().map((symbol) => {
  const img: ImagesType = { label: "", path: "", group: "" };
  const imgName = symbol.replace(/^.\/|.svg/g, "");
  img.label =
    imgName === "solarPower"
      ? "Solar Panel"
      : imgName === "batteryLargeShowingTerminals"
      ? "Battery"
      : imgName === "windPower"
      ? "Wind Turbine"
      : imgName === "generator"
      ? "Generator"
      : imgName === "utility"
      ? "Utility Grid"
      : imgName === "apartment"
      ? "Load"
      : imgName === "electricVehicle"
      ? "Electric Vehicle"
      : imgName === "evStation"
      ? "EV Supply"
      : imgName === "electricMeter"
      ? "Smart Meter"
      : imgName === "meterFace"
      ? "Power Quality \nMeter"
      : imgName === "inverter"
      ? "Inverter"
      : imgName === "converter"
      ? "Converter"
      : imgName === "transformer"
      ? "Transformer"
      : imgName === "circuitBreaker"
      ? "Circuit Breaker"
      : imgName === "disconnectSwitch"
      ? "Disconnect \nSwitch"
      : imgName === "ats" || imgName === "atsAlt"
      ? "Branch \nSwitch"
      : "";
  img.path = symbols(symbol);
  img.group =
    imgName === "solarPower" ||
    imgName === "batteryLargeShowingTerminals" ||
    imgName === "windPower" ||
    imgName === "generator"
      ? "group1"
      : imgName === "utility"
      ? "group2"
      : imgName === "apartment"
      ? "group3"
      : imgName === "electricVehicle" || imgName === "evStation"
      ? "group4"
      : imgName === "electricMeter" || imgName === "meterFace"
      ? "group5"
      : imgName === "inverter" ||
        imgName === "converter" ||
        imgName === "transformer"
      ? "group6"
      : imgName === "circuitBreaker" ||
        imgName === "disconnectSwitch" ||
        imgName === "ats" ||
        imgName === "atsAlt"
      ? "group7"
      : null;

  return img;
});

/**
 * Load Symbols and Component Library
 * @param component Stencil Component
 * @returns Stencil Component with Symbols
 */
export const loadLibrarySymbols = (
  graph: Graph,
  component?: Stencil,
): Stencil | undefined => {
  if (graph) {
    images.map(({ group }) => {
      if (!group) return;
      const imagesByGroup = images.filter((image) => image.group === group);
      const nodes = imagesByGroup.map(({ label, path }) =>
        graph.createNode({
          shape: "custom-image",
          label: label,
          attrs: {
            image: {
              "xlink:href": path,
            },
          },
        }),
      );

      /**
       * Load symbols on Stencil Component
       */
      if (component) component.load(nodes, group);
    });

    return component;
  }
};
