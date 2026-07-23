import { ExampleShowcase } from "../../../shared";
import { ChartUnderlay, LineChart } from "@blui-community/bl-charts-components";
import { predictiveData } from "../../data/Linedata";

export const LineChartWithPredictionExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <LineChart
      type="predictive"
      data={predictiveData}
      xAxisKey="x"
      yAxisKey="y"
      legendType="interactive"
      tooltipType="multiple"
      yAxisUnit="kW"
      chartWidth={800}
      lines={[
        {
          dataKey: "Electric Grid",
          dataKey1: "measured",
          dataKey2: "forecast",
          dataLabel1: "ElectricGridMeasured",
          dataLabel2: "ElectricGridPredicted",
        },
        {
          dataKey: "EV Chargers",
          dataKey1: "measured",
          dataKey2: "forecast",
          dataLabel1: "EVChargersMeasured",
          dataLabel2: "EVChargersPredicted",
        },
        {
          dataKey: "Solar Panels",
          dataKey1: "measured",
          dataKey2: "forecast",
          dataLabel1: "SolarPanelsMeasured",
          dataLabel2: "SolarPanelsPredicted",
        },
        {
          dataKey: "xStorage",
          dataKey1: "measured",
          dataKey2: "forecast",
          dataLabel1: "StorageMeasured",
          dataLabel2: "StoragePredicted",
        },
        {
          dataKey: "Other Loads",
          dataKey1: "measured",
          dataKey2: "forecast",
          dataLabel1: "OtherLoadsMeasured",
          dataLabel2: "OtherLoadsPredicted",
        },
      ]}
      underlay={
        <ChartUnderlay orientation="vertical" thresholds={["06:00", "18:00"]} />
      }
      xReferenceLines={[
        { value: "18:00", label: "current time", style: "chip" },
      ]}
    />
  </ExampleShowcase>
);
