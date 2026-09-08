import type { ComponentType } from "react";
import Box from "@mui/material/Box";
import {
    CheckCircle,
    NotificationImportant,
    Warning,
    NightlightRound,
    WbSunny,
} from "@mui/icons-material";
import {
    ChartUnderlay,
    LineChart,
    type ChartUnderlayProps,
} from "@blui-community/bl-charts-components";
import {
    CodeSnippetFunction,
    InputConfig,
    Playground,
    PreviewComponent,
} from "@brightlayer-ui/react-doc-components";

type IconName = "default" | "check" | "warning" | "critical" | "night" | "day";

type PlaygroundUnderlayProps = ChartUnderlayProps & {
    chartType?: "bar";
    categories?: Array<number | string>;
};

type ChartUnderlayPlaygroundData = {
    orientation: ChartUnderlayProps["orientation"];
    thresholdOne: number | string;
    thresholdTwo: number | string;
    chartType?: "bar";
    categories: string;
    lowerIcon: IconName;
    middleIcon: IconName;
    upperIcon: IconName;
};

const data = [
    { name: "Jan", value: 30 },
    { name: "Feb", value: 90 },
    { name: "Mar", value: 60 },
    { name: "Apr", value: 150 },
    { name: "May", value: 30 },
    { name: "Jun", value: 70 },
];

const icons = {
    default: undefined,
    check: <CheckCircle fontSize="small" />,
    warning: <Warning fontSize="small" />,
    critical: <NotificationImportant fontSize="small" />,
    night: <NightlightRound fontSize="small" />,
    day: <WbSunny fontSize="small" />,
} satisfies Record<IconName, JSX.Element | undefined>;

const iconComponentNames: Record<Exclude<IconName, "default">, string> = {
    check: "CheckCircle",
    warning: "Warning",
    critical: "NotificationImportant",
    night: "NightlightRound",
    day: "WbSunny",
};

const inputConfig: InputConfig = [
    {
        id: "orientation",
        type: "select",
        typeLabel: `'horizontal', 'vertical'`,
        description: "Direction of the threshold bands",
        required: true,
        initialValue: "horizontal",
        options: [
            { label: "horizontal", value: "horizontal" },
            { label: "vertical", value: "vertical" },
        ],
        category: "Required Props",
    },
    {
        id: "thresholdOne",
        type: "string",
        typeLabel: "number | string",
        description: "First threshold boundary",
        required: true,
        initialValue: "60",
        category: "Required Props",
    },
    {
        id: "thresholdTwo",
        type: "string",
        typeLabel: "number | string",
        description: "Second threshold boundary",
        required: true,
        initialValue: "120",
        category: "Required Props",
    },
    ...(["lowerIcon", "middleIcon", "upperIcon"] as const).map((id) => ({
        id,
        type: "select" as const,
        typeLabel: "JSX.Element",
        description: `${id.replace("Icon", "")} zone icon`,
        required: false,
        initialValue: "default",
        options: [
            { label: "default", value: "default" },
            { label: "check", value: "check" },
            { label: "warning", value: "warning" },
            { label: "critical", value: "critical" },
            { label: "night", value: "night" },
            { label: "day", value: "day" },
        ],
        category: "Optional Props",
    })),
];

const ChartUnderlayPreview: PreviewComponent = ({ data: previewData }) => {
    const playgroundData = previewData as ChartUnderlayPlaygroundData;
    const underlayProps: PlaygroundUnderlayProps = {
        orientation: playgroundData.orientation,
        thresholds: [playgroundData.thresholdOne, playgroundData.thresholdTwo],
        chartType: playgroundData.chartType || undefined,
        lowerIcon: icons[playgroundData.lowerIcon],
        middleIcon: icons[playgroundData.middleIcon],
        upperIcon: icons[playgroundData.upperIcon],
    };

    return (
        <Box sx={{ width: "100%", p: 2 }}>
            <LineChart
                type="standard"
                data={data}
                xAxisKey="name"
                chartWidth={900}
                legendType="none"
                tooltipType='none'
                yAxisUnit="kW"
                gridLineCount={7}
                lineWidth={2}
                yAxisUnitPrefix={false}
                yAxisDomain={[0, 180]}
                lines={[{ dataKey: "value" }]}
                underlay={<ChartUnderlay {...underlayProps} />}
            />
        </Box>
    );
};

const generateSnippet: CodeSnippetFunction = (data) => {
    const previewData = data as ChartUnderlayPlaygroundData;
    const props = [
        `orientation="${previewData.orientation}"`,
        `thresholds={[${previewData.thresholdOne}, ${previewData.thresholdTwo}]}`,
        previewData.chartType ? `chartType="${previewData.chartType}"` : undefined,
        previewData.lowerIcon !== "default"
            ? `lowerIcon={<${iconComponentNames[previewData.lowerIcon]} />}`
            : undefined,
        previewData.middleIcon !== "default"
            ? `middleIcon={<${iconComponentNames[previewData.middleIcon]} />}`
            : undefined,
        previewData.upperIcon !== "default"
            ? `upperIcon={<${iconComponentNames[previewData.upperIcon]} />}`
            : undefined,
    ].filter(Boolean);

    return `<ChartUnderlay\n  ${props.join("\n  ")}\n/>`;
};

export const ChartUnderlayPlayground = (): JSX.Element => (
    <Box sx={{ width: "100%", height: { xs: "calc(100vh - 105px)", sm: "calc(100vh - 113px)" } }}>
        <Playground
            inputConfig={inputConfig}
            codeSnippet={generateSnippet}
            previewComponent={ChartUnderlayPreview}
        />
    </Box>
);
