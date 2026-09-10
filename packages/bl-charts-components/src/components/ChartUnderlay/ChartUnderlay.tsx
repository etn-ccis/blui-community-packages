import React from 'react';
import { ReferenceArea, useXAxisScale, useYAxisScale, usePlotArea } from 'recharts';
import { Box } from '@mui/material';
import { CheckCircle, Warning, NotificationImportant, NightlightRound, WbSunny } from '@mui/icons-material';
import { dataVisUnderlay } from '../../tokens';

type threshold = {
    value: number | string;
    color?: string;
    icon?: JSX.Element;
    iconColor?: string;
};

export type ChartUnderlayProps = {
    // Direction of the threshold bands
    orientation: 'horizontal' | 'vertical';

    // The two boundary values that define the three zones
    thresholds: Array<number | string>;

    // Icon for the first zone (below the first threshold / before the first boundary).
    // Defaults: horizontal -> check-circle, vertical -> night icon.
    lowerIcon?: JSX.Element;

    // Icon for the middle zone (between the two thresholds).
    // Defaults: horizontal -> warning triangle, vertical -> sun icon.
    middleIcon?: JSX.Element;

    // Icon for the last zone (above the second threshold / after the second boundary).
    // Defaults: horizontal -> notification bell, vertical -> night icon.
    upperIcon?: JSX.Element;

    // The type of chart that the underlay is being used with. If 'bar' is specified, the underlay will use a different color scheme and icon defaults for horizontal bar charts.
    chartType?: 'bar';

    // The categories of the chart's x-axis, if applicable. Used to align the underlay zones with the chart's categories.
    categories?: Array<number | string>;

    // The thresholds with optional icons for each zone
    thresholdsWithIcons: threshold[];
};

// Builds the small icon shown in a zone's top-left corner
const iconLabel =
    (color: string, icon: JSX.Element) =>
    ({ viewBox }: { viewBox?: { x?: number; y?: number } }): JSX.Element => (
        <foreignObject x={(viewBox?.x || 0) + 4} y={(viewBox?.y || 0) + 4} width={16} height={16}>
            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color,
                    '& svg': { width: 14, height: 14 },
                }}
            >
                {icon}
            </Box>
        </foreignObject>
    );

// Builds the small icon shown in a zone's top-left corner
const refAreaIcon =
    (iconColor: string, icon: JSX.Element) =>
    ({ viewBox }: { viewBox?: { x?: number; y?: number } }): JSX.Element => (
        <foreignObject x={(viewBox?.x || 0) + 4} y={(viewBox?.y || 0) + 4} width={16} height={16}>
            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: iconColor,
                    '& svg': { width: 14, height: 14 },
                }}
            >
                {icon}
            </Box>
        </foreignObject>
    );

// const renderAreas = ({
//     orientation,
//     first,
//     second,
//     lowerIcon,
//     middleIcon,
//     upperIcon,
// }: {
//     orientation: 'horizontal' | 'vertical';
//     first: number | string;
//     second: number | string;
//     lowerIcon?: JSX.Element;
//     middleIcon?: JSX.Element;
//     upperIcon?: JSX.Element;
// }): JSX.Element => {
//     if (orientation === 'horizontal') {
//         return (
//             <>
//                 <ReferenceArea
//                     fill="#CA3C3D1A"
//                     fillOpacity="1"
//                     y2={second}
//                     label={iconLabel('#CA3C3D', upperIcon ?? <NotificationImportant fontSize="small" />)}
//                 />
//                 <ReferenceArea
//                     fill="#F0CB2F1A"
//                     fillOpacity="1"
//                     y1={first}
//                     y2={second}
//                     label={iconLabel('#F0CB2F', middleIcon ?? <Warning fontSize="small" />)}
//                 />
//                 <ReferenceArea
//                     fill="#39B6201A"
//                     fillOpacity="1"
//                     y1={first}
//                     label={iconLabel('#39B620', lowerIcon ?? <CheckCircle fontSize="small" />)}
//                 />
//             </>
//         );
//     }

//     const isVerticalUnderlay = orientation === 'vertical';

//     return (
//         <>
//             <ReferenceArea
//                 fill={isVerticalUnderlay ? 'rgba(85, 144, 239, 0.10)' : '#CA3C3D1A'}
//                 fillOpacity="1"
//                 x2={first}
//                 label={iconLabel(
//                     isVerticalUnderlay ? '#005EB8' : '#CA3C3D',
//                     upperIcon ??
//                         (isVerticalUnderlay ? (
//                             <NightlightRound fontSize="small" />
//                         ) : (
//                             <NotificationImportant fontSize="small" />
//                         ))
//                 )}
//             />
//             <ReferenceArea
//                 fill={isVerticalUnderlay ? 'rgba(242, 183, 65, 0.10)' : '#F0CB2F1A'}
//                 fillOpacity="1"
//                 x1={first}
//                 x2={second}
//                 label={iconLabel(
//                     isVerticalUnderlay ? '#F0A920' : '#F0CB2F',
//                     middleIcon ?? (isVerticalUnderlay ? <WbSunny fontSize="small" /> : <Warning fontSize="small" />)
//                 )}
//             />
//             <ReferenceArea
//                 fill={isVerticalUnderlay ? 'rgba(85, 144, 239, 0.10)' : '#39B6201A'}
//                 fillOpacity="1"
//                 x1={second}
//                 label={iconLabel(
//                     isVerticalUnderlay ? '#005EB8' : '#39B620',
//                     lowerIcon ??
//                         (isVerticalUnderlay ? <NightlightRound fontSize="small" /> : <CheckCircle fontSize="small" />)
//                 )}
//             />
//         </>
//     );
// };


// Renders ReferenceArea zones dynamically from the thresholdsWithIcons prop. Entries are
// sorted by value, and each entry colors/icons the zone from its value down to the previous
// entry's value (the lowest entry is open below), so a single entry renders one zone from
// its value to the bottom of the chart, and any number of entries can be provided.
const renderRefAreas = ({
    orientation,
    thresholdsWithIcons,
}: {
    orientation: 'horizontal' | 'vertical';
    thresholdsWithIcons: threshold[];
}): JSX.Element => {
    const sorted = [...thresholdsWithIcons].sort((a, b) => Number(a.value) - Number(b.value));

    return (
        <>
            {sorted.map((zone, index) => {
                const lowerBound = index === 0 ? undefined : sorted[index - 1].value;
                const upperBound = zone.value;
                const icon = zone.icon ?? <CheckCircle fontSize="small" />;

                return orientation === 'horizontal' ? (
                    <ReferenceArea
                        key={`ref-area-${index}`}
                        fill={zone.color}
                        fillOpacity="1"
                        y1={upperBound}
                        y2={lowerBound}
                        label={refAreaIcon(zone.iconColor ?? '', icon)}
                    />
                ) : (
                    <ReferenceArea
                        key={`ref-area-${index}`}
                        fill={zone.color}
                        fillOpacity="1"
                        x1={lowerBound}
                        x2={upperBound}
                        label={refAreaIcon(zone.iconColor ?? '', icon)}
                    />
                );
            })}
        </>
    );
};

// Renders the BarChart underlay zones so their boundaries sit at the CENTER of the
// threshold categories — the same spot where a recharts <ReferenceLine> at that
// category is drawn. recharts' <ReferenceArea> can only anchor to the left/right
// edge of a band (it hardcodes position 'start'/'end'), so to get a centred edge we
// read the band scale directly (`useXAxisScale` exposes `scale.map`, which supports
// `{ position: 'middle' }`) and draw the zone rectangles ourselves.
const BarChartCenteredZones = ({
    firstCategory,
    secondCategory,
    lowerIcon,
    middleIcon,
    upperIcon,
    chartIsHorizontal,
}: {
    firstCategory: number | string;
    secondCategory: number | string;
    lowerIcon?: JSX.Element;
    middleIcon?: JSX.Element;
    upperIcon?: JSX.Element;
    chartIsHorizontal?: boolean;
}): JSX.Element | null => {
    const mapX = useXAxisScale();
    const plotArea = usePlotArea();

    if (!mapX || !plotArea) return null;

    const firstCenter = mapX(firstCategory, { position: 'middle' });
    const secondCenter = mapX(secondCategory, { position: 'middle' });

    if (firstCenter === undefined || secondCenter === undefined) return null;

    const { x: left, y: top, width: plotWidth, height } = plotArea;
    if (left === undefined || top === undefined || plotWidth === undefined || height === undefined) return null;
    const right = left + plotWidth;

    // For a horizontal BarChart with a vertically-oriented underlay, use the
    // danger/warning/normal scheme instead of the default night/sun/night scheme.
    const verticalBarFill = chartIsHorizontal
        ? { lower: '#39B6201A', middle: '#F0CB2F1A', upper: '#CA3C3D1A' }
        : {
              lower: 'rgba(85, 144, 239, 0.10)',
              middle: 'rgba(242, 183, 65, 0.10)',
              upper: 'rgba(85, 144, 239, 0.10)',
          };

    const zones = chartIsHorizontal
        ? [
              {
                  key: 'lower',
                  iconColor: '#CA3C3D',
                  fillColor: verticalBarFill.lower,
                  start: left,
                  end: firstCenter,
                  icon: upperIcon ?? <NotificationImportant fontSize="small" />,
              },
              {
                  key: 'middle',
                  iconColor: '#F0CB2F',
                  fillColor: verticalBarFill.middle,
                  start: firstCenter,
                  end: secondCenter,
                  icon: middleIcon ?? <Warning fontSize="small" />,
              },
              {
                  key: 'upper',
                  iconColor: '#39B620',
                  fillColor: verticalBarFill.upper,
                  start: secondCenter,
                  end: right,
                  icon: lowerIcon ?? <CheckCircle fontSize="small" />,
              },
          ]
        : [
              {
                  key: 'lower',
                  iconColor: '#005EB8',
                  fillColor: verticalBarFill.lower,
                  start: left,
                  end: firstCenter,
                  icon: upperIcon ?? <CheckCircle fontSize="small" />,
              },
              {
                  key: 'middle',
                  iconColor: '#F0A920',
                  fillColor: verticalBarFill.middle,
                  start: firstCenter,
                  end: secondCenter,
                  icon: middleIcon ?? <Warning fontSize="small" />,
              },
              {
                  key: 'upper',
                  iconColor: '#005EB8',
                  fillColor: verticalBarFill.upper,
                  start: secondCenter,
                  end: right,
                  icon: lowerIcon ?? <NotificationImportant fontSize="small" />,
              },
          ];

    return (
        <>
            {zones.map((zone) => {
                const width = zone.end - zone.start;
                if (width <= 0) return null;
                return (
                    <g key={zone.key}>
                        <rect
                            x={zone.start}
                            y={top}
                            width={width}
                            height={height}
                            fill={zone.fillColor}
                            fillOpacity="1"
                        />
                        {iconLabel(zone.iconColor, zone.icon)({ viewBox: { x: zone.start, y: top } })}
                    </g>
                );
            })}
        </>
    );
};

// Renders centered underlay zones for horizontal BarChart when the y-axis is a
// category/band scale. This keeps threshold boundaries aligned to category
// centers, matching where a <ReferenceLine> at the same category is drawn.
const HorizontalBarChartCenteredZones = ({
    firstCategory,
    secondCategory,
    lowerIcon,
    middleIcon,
    upperIcon,
}: {
    firstCategory: number | string;
    secondCategory: number | string;
    lowerIcon?: JSX.Element;
    middleIcon?: JSX.Element;
    upperIcon?: JSX.Element;
}): JSX.Element | null => {
    const mapY = useYAxisScale();
    const plotArea = usePlotArea();

    if (!mapY || !plotArea) return null;

    const firstCenter = mapY(firstCategory, { position: 'middle' });
    const secondCenter = mapY(secondCategory, { position: 'middle' });

    if (firstCenter === undefined || secondCenter === undefined) return null;

    const { x: left, y: top, width, height: plotHeight } = plotArea;
    if (left === undefined || top === undefined || width === undefined || plotHeight === undefined) return null;
    const bottom = top + plotHeight;

    const zones = [
        {
            key: 'upper',
            iconColor: '#005EB8',
            fillColor: 'rgba(85, 144, 239, 0.10)',
            start: top,
            end: secondCenter,
            icon: upperIcon ?? <NightlightRound fontSize="small" />,
        },
        {
            key: 'middle',
            iconColor: '#F0A920',
            fillColor: 'rgba(242, 183, 65, 0.10)',
            start: firstCenter,
            end: secondCenter,
            icon: middleIcon ?? <WbSunny fontSize="small" />,
        },
        {
            key: 'lower',
            iconColor: '#005EB8',
            fillColor: 'rgba(85, 144, 239, 0.10)',
            start: firstCenter,
            end: bottom,
            icon: lowerIcon ?? <NightlightRound fontSize="small" />,
        },
    ];

    return (
        <>
            {zones.map((zone) => {
                const y = Math.min(zone.start, zone.end);
                const height = Math.abs(zone.end - zone.start);
                if (height <= 0) return null;
                return (
                    <g key={zone.key}>
                        <rect x={left} y={y} width={width} height={height} fill={zone.fillColor} fillOpacity="1" />
                        {iconLabel(zone.iconColor, zone.icon)({ viewBox: { x: left, y } })}
                    </g>
                );
            })}
        </>
    );
};

const renderBarChartAreas = ({
    first,
    second,
    lowerIcon,
    middleIcon,
    upperIcon,
    categories,
    orientation,
}: {
    orientation: 'horizontal' | 'vertical';
    first: number | string;
    second: number | string;
    lowerIcon?: JSX.Element;
    middleIcon?: JSX.Element;
    upperIcon?: JSX.Element;
    categories?: Array<number | string>;
}): JSX.Element => {
    const chartIsHorizontal = orientation === 'horizontal';
    if (chartIsHorizontal) {
        // For a horizontal BarChart with a horizontally-oriented underlay, use the
        // night/sun/night scheme instead of the default danger/warning/normal scheme.
        if (chartIsHorizontal) {
            const normalize = (value: number | string): string => String(value).toLowerCase();
            const firstIndex = categories
                ? categories.findIndex((category) => normalize(category) === normalize(first))
                : -1;
            const secondIndex = categories
                ? categories.findIndex((category) => normalize(category) === normalize(second))
                : -1;

            if (categories && firstIndex >= 0 && secondIndex >= 0) {
                return (
                    <HorizontalBarChartCenteredZones
                        firstCategory={categories[firstIndex]}
                        secondCategory={categories[secondIndex]}
                        lowerIcon={lowerIcon}
                        middleIcon={middleIcon}
                        upperIcon={upperIcon}
                    />
                );
            }

            const resolvedLowerIcon = lowerIcon ?? <NightlightRound fontSize="small" />;
            const resolvedMiddleIcon = middleIcon ?? <WbSunny fontSize="small" />;
            const resolvedUpperIcon = upperIcon ?? <NightlightRound fontSize="small" />;

            return (
                <>
                    <ReferenceArea
                        fill="rgba(85, 144, 239, 0.10)"
                        fillOpacity="1"
                        y2={second}
                        label={iconLabel('#005EB8', resolvedUpperIcon)}
                    />
                    <ReferenceArea
                        fill="rgba(242, 183, 65, 0.10)"
                        fillOpacity="1"
                        y1={first}
                        y2={second}
                        label={iconLabel('#F0A920', resolvedMiddleIcon)}
                    />
                    <ReferenceArea
                        fill="rgba(85, 144, 239, 0.10)"
                        fillOpacity="1"
                        y1={first}
                        label={iconLabel('#005EB8', resolvedLowerIcon)}
                    />
                </>
            );
        }

        return (
            <>
                <ReferenceArea
                    fill={dataVisUnderlay.danger}
                    fillOpacity={0.1}
                    y2={second}
                    label={iconLabel(dataVisUnderlay.danger, upperIcon ?? <NotificationImportant fontSize="small" />)}
                />
                <ReferenceArea
                    fill={dataVisUnderlay.warning}
                    fillOpacity={0.1}
                    y1={first}
                    y2={second}
                    label={iconLabel(dataVisUnderlay.warning, middleIcon ?? <Warning fontSize="small" />)}
                />
                <ReferenceArea
                    fill={dataVisUnderlay.normal}
                    fillOpacity={0.1}
                    y1={first}
                    label={iconLabel(dataVisUnderlay.normal, lowerIcon ?? <CheckCircle fontSize="small" />)}
                />
            </>
        );
    }

    // The x-axis of a bar chart is a band (category) axis. Threshold values are
    // matched to the chart categories case-insensitively. When both thresholds
    // resolve to real categories we draw the zones so their shared edges sit at the
    // CENTRE of the threshold bands (see BarChartCenteredZones) — the same place a
    // <ReferenceLine> at that category renders. When a threshold does not resolve to
    // a category (e.g. numeric thresholds, or no category info) we fall back to the
    // original three <ReferenceArea> bands using the raw threshold values.
    // For vertical BarChart underlay (axis 'x') on a vertical BarChart, use the
    // Night/Sun/Night defaults; on a horizontal BarChart, use the
    // CheckCircle/Warning/NotificationImportant (normal/warning/danger) defaults.
    const resolvedLowerIcon =
        lowerIcon ??
        (chartIsHorizontal ? <NotificationImportant fontSize="small" /> : <NightlightRound fontSize="small" />);
    const resolvedMiddleIcon =
        middleIcon ?? (chartIsHorizontal ? <Warning fontSize="small" /> : <WbSunny fontSize="small" />);
    const resolvedUpperIcon =
        upperIcon ?? (chartIsHorizontal ? <CheckCircle fontSize="small" /> : <NightlightRound fontSize="small" />);
    const verticalBarFill = chartIsHorizontal
        ? { lower: '#39B6201A', middle: '#F0CB2F1A', upper: '#CA3C3D1A' }
        : {
              lower: 'rgba(85, 144, 239, 0.10)',
              middle: 'rgba(242, 183, 65, 0.10)',
              upper: 'rgba(85, 144, 239, 0.10)',
          };
    const lowerIconColor = chartIsHorizontal ? '#CA3C3D' : '#005EB8';
    const middleIconColor = chartIsHorizontal ? '#F0CB2F' : '#F0A920';
    const upperIconColor = chartIsHorizontal ? '#39B620' : '#005EB8';

    const normalize = (value: number | string): string => String(value).toLowerCase();
    const firstIndex = categories ? categories.findIndex((category) => normalize(category) === normalize(first)) : -1;
    const secondIndex = categories ? categories.findIndex((category) => normalize(category) === normalize(second)) : -1;
    if (categories && firstIndex >= 0 && secondIndex >= 0) {
        return (
            <BarChartCenteredZones
                firstCategory={categories[firstIndex]}
                secondCategory={categories[secondIndex]}
                lowerIcon={resolvedLowerIcon}
                middleIcon={resolvedMiddleIcon}
                upperIcon={resolvedUpperIcon}
                chartIsHorizontal={chartIsHorizontal}
            />
        );
    }

    // At this point at least one threshold did not resolve to a category. If the
    // thresholds are numeric they map to positions on a numeric x-axis (e.g. a
    // horizontal bar chart), so the bands can still be drawn. Otherwise they are
    // category values that do not match any band — treat that as invalid input and
    // render nothing rather than drawing misplaced zones.
    if (typeof first !== 'number' || typeof second !== 'number') {
        return <></>;
    }

    return (
        <>
            <ReferenceArea
                fill={verticalBarFill.lower}
                fillOpacity="1"
                x2={first}
                label={iconLabel(upperIconColor, resolvedUpperIcon)}
            />
            <ReferenceArea
                fill={verticalBarFill.middle}
                fillOpacity="1"
                x1={first}
                x2={second}
                label={iconLabel(middleIconColor, resolvedMiddleIcon)}
            />
            <ReferenceArea
                fill={verticalBarFill.upper}
                fillOpacity="1"
                x1={second}
                label={iconLabel(lowerIconColor, resolvedLowerIcon)}
            />
        </>
    );
};

// Builds the recharts <ReferenceArea> bands for generic chart underlay usage.
export const renderChartUnderlay = ({
    orientation,
    thresholds,
    lowerIcon,
    middleIcon,
    upperIcon,
    chartType,
    categories,
    thresholdsWithIcons,
}: ChartUnderlayProps): JSX.Element => {
    // if (thresholdsWithIcons && thresholdsWithIcons.length > 0) {
    //     return renderRefAreas({ orientation, thresholdsWithIcons });
    // }

    const [first, second] = thresholds;

    if (first === undefined || second === undefined) return <></>;

    if (chartType === 'bar') {
        return renderBarChartAreas({
            orientation,
            first,
            second,
            lowerIcon,
            middleIcon,
            upperIcon,
            categories: categories,
        });
    }

    // return renderAreas({
    //     orientation,
    //     first,
    //     second,
    //     lowerIcon,
    //     middleIcon,
    //     upperIcon,
    // });

    return renderRefAreas({ orientation, thresholdsWithIcons });
};

// Declarative configuration element for generic charts
export const ChartUnderlay = (props: ChartUnderlayProps): JSX.Element => renderChartUnderlay(props);
