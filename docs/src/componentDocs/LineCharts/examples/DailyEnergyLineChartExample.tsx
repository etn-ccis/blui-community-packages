import { ExampleShowcase } from "../../../shared";
import { LineChart } from "@blui-community/bl-charts-components";
import NightlightRoundIcon from "@mui/icons-material/NightlightRound";
import WbSunnyIcon from "@mui/icons-material/WbSunny"; 
import { predictiveData } from "../../data/Linedata";

export const DailyEnergyLineChartExample = (): JSX.Element => (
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
      lineType="monotone"
      startOfRange={"06:00"}
      endOfRange={"18:00"}
      xRefLineValue={"18:00"}
      xRefLabelText="Current Time"
      xRefLineStyle="chip"
      legendType="interactive"
      tooltipType="single"
      yAxisUnit="kW"
      underlays="vertical"
      thresholdOneIcon={<NightlightRoundIcon />}
      thresholdTwoIcon={<WbSunnyIcon />}
      criticalRangeIcon={<NightlightRoundIcon />}
      chartWidth={800}
      thresholds={[
        {ifAbove: '18:00', xRefLabelText: 'Current Time', xRefLineStyle: 'chip'},
      ]}
    />
  </ExampleShowcase>
);
