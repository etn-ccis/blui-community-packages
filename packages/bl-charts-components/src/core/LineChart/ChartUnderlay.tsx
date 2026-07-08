import React from 'react';
import { ReferenceArea } from 'recharts';
import { Box } from '@mui/material';
import { CheckCircle, Warning, NotificationImportant, NightlightRound, WbSunny } from '@mui/icons-material';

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

// Builds the recharts <ReferenceArea> bands for a chart underlay
export const renderChartUnderlay = ({
    orientation,
    thresholds,
    lowerIcon,
    middleIcon,
    upperIcon,
}: ChartUnderlayProps): JSX.Element => {
    const [first, second] = thresholds;

    if (first === undefined || second === undefined) return <></>;

    if (orientation === 'horizontal') {
        return (
            <>
                <ReferenceArea
                    fill="#CA3C3D1A"
                    fillOpacity="1"
                    y2={second}
                    label={iconLabel('#CA3C3D', upperIcon ?? <NotificationImportant fontSize="small" />)}
                />
                <ReferenceArea
                    fill="#F0CB2F1A"
                    fillOpacity="1"
                    y1={first}
                    y2={second}
                    label={iconLabel('#F0CB2F', middleIcon ?? <Warning fontSize="small" />)}
                />
                <ReferenceArea
                    fill="#39B6201A"
                    fillOpacity="1"
                    y1={first}
                    label={iconLabel('#39B620', lowerIcon ?? <CheckCircle fontSize="small" />)}
                />
            </>
        );
    }

    return (
        <>
            <ReferenceArea
                fill="rgba(85, 144, 239, 0.10)"
                fillOpacity="1"
                x2={first}
                label={iconLabel('#005EB8', upperIcon ?? <NightlightRound fontSize="small" />)}
            />
            <ReferenceArea
                fill="rgba(242, 183, 65, 0.10)"
                fillOpacity="1"
                x1={first}
                x2={second}
                label={iconLabel('#F0A920', middleIcon ?? <WbSunny fontSize="small" />)}
            />
            <ReferenceArea
                fill="rgba(85, 144, 239, 0.10)"
                fillOpacity="1"
                x1={second}
                label={iconLabel('#005EB8', lowerIcon ?? <NightlightRound fontSize="small" />)}
            />
        </>
    );
};

// Declarative configuration element for a LineChart underlay
export const ChartUnderlay = (props: ChartUnderlayProps): JSX.Element => renderChartUnderlay(props);
