import { ExampleShowcase } from "../../../shared";
import { ChartUnderlay, LineChart } from "@blui-community/bl-charts-components";
import { predictiveDayData } from "../../data/Linedata";

export const LineChartWithPredictionExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <LineChart
      type="predictive"
      data={predictiveDayData}
      xAxisKey="x"
      yAxisKey="y"
      legendType="interactive"
      tooltipType="multiple"
      yAxisUnit="kW"
      chartWidth={800}
      lines={[
        {
          dataKey: "Battery",
          dataKey1: "measured",
          dataKey2: "forecast",
          dataLabel1: "BatteryMeasured",
          dataLabel2: "BatteryPredicted",
          stroke: "#0088f2",
        },
        {
          dataKey: "EDF",
          dataKey1: "measured",
          dataKey2: "forecast",
          dataLabel1: "EDFMeasured",
          dataLabel2: "EDFPredicted",
          stroke: "#f0cb2f",
        },
      ]}
      // lines={[
      //   {
      //     dataKey: "Electric Grid",
      //     dataKey1: "measured",
      //     dataKey2: "forecast",
      //     dataLabel1: "ElectricGridMeasured",
      //     dataLabel2: "ElectricGridPredicted",
      //     stroke: "#0088f2",
      //   },
      //   {
      //     dataKey: "EV Chargers",
      //     dataKey1: "measured",
      //     dataKey2: "forecast",
      //     dataLabel1: "EVChargersMeasured",
      //     dataLabel2: "EVChargersPredicted",
      //     stroke: "#E2721A",
      //   },
      //   {
      //     dataKey: "Solar Panels",
      //     dataKey1: "measured",
      //     dataKey2: "forecast",
      //     dataLabel1: "SolarPanelsMeasured",
      //     dataLabel2: "SolarPanelsPredicted",
      //     stroke: "#F0C808",
      //   },
      //   {
      //     dataKey: "xStorage",
      //     dataKey1: "measured",
      //     dataKey2: "forecast",
      //     dataLabel1: "StorageMeasured",
      //     dataLabel2: "StoragePredicted",
      //     stroke: "#39A0AB",
      //   },
      //   {
      //     dataKey: "Other Loads",
      //     dataKey1: "measured",
      //     dataKey2: "forecast",
      //     dataLabel1: "OtherLoadsMeasured",
      //     dataLabel2: "OtherLoadsPredicted",
      //     stroke: "#9B59B6",
      //   },
      // ]}
      underlay={
        <ChartUnderlay orientation="vertical" thresholds={["06:00", "18:00"]} />
      }
      xReferenceLines={[
        { value: "18:00", label: "current time", style: "chip" },
      ]}
    />
  </ExampleShowcase>
);
