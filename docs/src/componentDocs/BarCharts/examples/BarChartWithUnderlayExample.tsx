import { ExampleShowcase } from "../../../shared";
import {
  BarChart,
  ChartUnderlay,
} from "@blui-community/bl-charts-components";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import WarningIcon from "@mui/icons-material/Warning";
import NotificationImportantIcon from "@mui/icons-material/NotificationImportant";

const data = [
  { name: "00:00", Battery: 3490 },
  { name: "04:00", Battery: 3000 },
  { name: "08:00", Battery: 2780 },
  { name: "12:00", Battery: 2390 },
  { name: "16:00", Battery: 4000 },
  { name: "20:00", Battery: 2000 },
  { name: "24:00", Battery: 1890 },
];

export const BarChartWithUnderlayExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <BarChart
      size="large"
      data={data}
      xAxisKey="name"
      yAxisUnit="W"
      bars={[{ dataKey: "Battery" }]}
      underlay={
        <ChartUnderlay
          orientation="horizontal"
          thresholds={[2000, 3000]}
          lowerIcon={<CheckCircleIcon fontSize="small" />}
          middleIcon={<WarningIcon fontSize="small" />}
          upperIcon={<NotificationImportantIcon fontSize="small" />}
          chartType="line"
        />
      }
      tooltip
    />
  </ExampleShowcase>
);
