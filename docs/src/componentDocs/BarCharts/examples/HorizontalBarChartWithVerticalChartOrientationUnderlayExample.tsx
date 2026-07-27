import { ExampleShowcase } from "../../../shared";
import { data } from "../../data/data";
import { BarChart, BarChartUnderlay } from "@blui-community/bl-charts-components";
import NightlightRoundIcon from "@mui/icons-material/NightlightRound";
import WbSunnyIcon from "@mui/icons-material/WbSunny";

export const HorizontalBarChartWithVerticalChartOrientationUnderlayExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <BarChart
      size="large"
      data={data}
      xAxisKey="name"
      yAxisUnit="W"
      orientation="horizontal"
      bars={[{ dataKey: "Battery" }]}
      underlay={
        <BarChartUnderlay
          chartOrientation="vertical"
          orientation="vertical"
          thresholds={[2000, 3000]}
          lowerIcon={<NightlightRoundIcon fontSize="small" />}
          middleIcon={<WbSunnyIcon fontSize="small" />}
          upperIcon={<NightlightRoundIcon fontSize="small" />}
        />
      }
      tooltip
      legend
    />
  </ExampleShowcase>
);
