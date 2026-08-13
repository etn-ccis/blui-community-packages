import { ExampleShowcase } from "../../../shared";
import { LineChart } from "@blui-community/bl-charts-components";
import ShowChartIcon from "@mui/icons-material/ShowChart";

export const EmptyStateLineChartExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <LineChart
      type="standard"
      data={[]}
      xAxisKey="name"
      yAxisUnit="kW"
      lines={[
        { dataKey: "Legend 1" },
        { dataKey: "Legend 2" },
        { dataKey: "Legend 3" },
      ]}
      emptyStateProps={{
        title: "No Data Available",
        description: "There is no data to display for this chart.",
        icon: <ShowChartIcon fontSize='large' />,
      }}
    />
  </ExampleShowcase>
);
