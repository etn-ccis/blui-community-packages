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
      lines={[
        {
          dataKey: "Electric_Grid",
          dataKey1: "measured",
          dataKey2: "forecast",
          dataLabel1: "ElectricGridMeasured",
          dataLabel2: "ElectricGridPredicted",
          stroke: "#0088f2",
        },
        {
          dataKey: "EV_Chargers",
          dataKey1: "measured",
          dataKey2: "forecast",
          dataLabel1: "EVChargersMeasured",
          dataLabel2: "EVChargersPredicted",
          stroke: "#E2721A",
        },
        {
          dataKey: "Solar_Panels",
          dataKey1: "measured",
          dataKey2: "forecast",
          dataLabel1: "SolarPanelsMeasured",
          dataLabel2: "SolarPanelsPredicted",
          stroke: "#F0C808",
        },
        {
          dataKey: "xStorage",
          dataKey1: "measured",
          dataKey2: "forecast",
          dataLabel1: "StorageMeasured",
          dataLabel2: "StoragePredicted",
          stroke: "#39A0AB",
        },
        {
          dataKey: "Other_Loads",
          dataKey1: "measured",
          dataKey2: "forecast",
          dataLabel1: "OtherLoadsMeasured",
          dataLabel2: "OtherLoadsPredicted",
          stroke: "#9B59B6",
        },
      ]}
      legendType="interactive"
      tooltipType="multi"
      yAxisUnit="kW"
      underlay={
        <ChartUnderlay orientation="vertical" thresholds={["06:00", "18:00"]} />
      }
      xReferenceLines={[
        {value: "18:00", label: "current time", style: "chip"}
      ]}
      chartWidth={800}
    />
  </ExampleShowcase>
);
