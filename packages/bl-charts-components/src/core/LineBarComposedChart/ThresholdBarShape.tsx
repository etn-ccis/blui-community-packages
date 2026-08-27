import React from 'react';
import { GlobalStyles } from '@mui/material';
import { getRoundedRectPath } from './LineBarComposedChartUtils';
import { LineBarComposedChartThreshold } from './types';
import { chartMotion } from '../../tokens';

export const BAR_GROW_VERTICAL = 'blui-line-bar-grow-vertical';
export const BAR_GROW_HORIZONTAL = 'blui-line-bar-grow-horizontal';

export const barEntryKeyframes = (
    <GlobalStyles
        styles={{
            [`@keyframes ${BAR_GROW_VERTICAL}`]: {
                from: { transform: 'scaleY(0)' },
                to: { transform: 'scaleY(1)' },
            },
            [`@keyframes ${BAR_GROW_HORIZONTAL}`]: {
                from: { transform: 'scaleX(0)' },
                to: { transform: 'scaleX(1)' },
            },
        }}
    />
);

type ThresholdBarShapeProps = {
    x: number;
    y: number;
    width: number;
    height: number;
    fill: string;
    thresholds?: LineBarComposedChartThreshold[];
    value: number;
    stackStartValue?: number;
    stackEndValue?: number;
    radius?: [number, number, number, number];
    isHorizontal?: boolean;
    strokeWidth?: number;
    animationDelay?: number;
    animationDuration?: number;
    animationEasing?: string;
    animate?: boolean;
    onAnimationComplete?: () => void;
    opacity?: number;
};

const BarEntryMotion = ({
    x,
    y,
    width,
    height,
    value,
    isHorizontal,
    animationDelay = 0,
    animationDuration = chartMotion.duration.barEntry,
    animationEasing = chartMotion.easing.dataEntry,
    animate = true,
    onAnimationComplete,
    opacity = 1,
    children,
}: ThresholdBarShapeProps & { children: React.ReactNode }): JSX.Element => {
    if (!animate) {
        return <g opacity={opacity}>{children}</g>;
    }

    const normalizedX = width < 0 ? x + width : x;
    const normalizedY = height < 0 ? y + height : y;
    const isNegativeValue = Number(value) < 0;
    const originX = isHorizontal && isNegativeValue ? normalizedX + Math.abs(width) : normalizedX;
    const originY = !isHorizontal && !isNegativeValue ? normalizedY + Math.abs(height) : normalizedY;

    return (
        <g
            opacity={opacity}
            onAnimationEnd={onAnimationComplete}
            style={{
                transformOrigin: `${originX}px ${originY}px`,
                animation: `${isHorizontal ? BAR_GROW_HORIZONTAL : BAR_GROW_VERTICAL} ${animationDuration}ms ${animationEasing} ${animationDelay}ms both`,
            }}
        >
            {children}
        </g>
    );
};

export const ThresholdBarShape = (props: ThresholdBarShapeProps): JSX.Element => {
    const {
        x,
        y,
        width,
        height,
        fill,
        thresholds,
        value,
        stackStartValue,
        stackEndValue,
        radius,
        isHorizontal,
        strokeWidth,
    } = props;

    const topRadius = isHorizontal ? radius?.[1] || 0 : radius?.[0] || 0;
    const gap = strokeWidth || 0;
    const adjustedHeight = isHorizontal ? height : Math.max(0, height - gap);
    const adjustedWidth = isHorizontal ? Math.max(0, width - gap) : width;
    const adjustedY = isHorizontal ? y : y + gap;

    const numericValue = Number(value);
    const sortedThresholds = [...(thresholds ?? [])]
        .filter((item) => !Number.isNaN(Number(item.ifAbove)))
        .sort((a, b) => Number(a.ifAbove) - Number(b.ifAbove));

    if (sortedThresholds.length === 0 || Number.isNaN(numericValue)) {
        if (topRadius === 0) {
            return (
                <BarEntryMotion {...props}>
                    <rect
                        x={x}
                        y={adjustedY}
                        width={adjustedWidth}
                        height={adjustedHeight}
                        fill={fill}
                        style={{ cursor: 'pointer' }}
                    />
                </BarEntryMotion>
            );
        }
        return (
            <BarEntryMotion {...props}>
                <path
                    d={getRoundedRectPath(
                        x,
                        adjustedY,
                        adjustedWidth,
                        adjustedHeight,
                        topRadius,
                        isHorizontal ?? false
                    )}
                    fill={fill}
                    style={{ cursor: 'pointer' }}
                />
            </BarEntryMotion>
        );
    }

    const getColorAtValue = (numericPoint: number): string => {
        let currentColor = fill;
        sortedThresholds.forEach((item) => {
            if (numericPoint >= Number(item.ifAbove)) {
                currentColor = item.color ?? currentColor;
            }
        });
        return currentColor;
    };

    const segmentStartValue = stackStartValue ?? (numericValue >= 0 ? 0 : numericValue);
    const segmentEndValue = stackEndValue ?? (numericValue >= 0 ? numericValue : 0);
    const barStart = Math.min(segmentStartValue, segmentEndValue);
    const barEnd = Math.max(segmentStartValue, segmentEndValue);
    const totalSpan = barEnd - barStart;

    if (totalSpan <= 0) {
        return (
            <BarEntryMotion {...props}>
                <rect
                    x={x}
                    y={adjustedY}
                    width={adjustedWidth}
                    height={adjustedHeight}
                    fill={fill}
                    style={{ cursor: 'pointer' }}
                />
            </BarEntryMotion>
        );
    }

    const boundaries = [
        barStart,
        ...sortedThresholds
            .map((item) => Number(item.ifAbove))
            .filter((numericThreshold) => numericThreshold > barStart && numericThreshold < barEnd),
        barEnd,
    ];

    const mergedSegments = boundaries
        .slice(0, -1)
        .map((segmentStart, index) => {
            const segmentEnd = boundaries[index + 1];
            const sampleValue = (segmentStart + segmentEnd) / 2;
            return {
                start: segmentStart,
                end: segmentEnd,
                color: getColorAtValue(sampleValue),
            };
        })
        .filter((segment) => segment.end > segment.start)
        .reduce<Array<{ start: number; end: number; color: string }>>((acc, segment) => {
            const last = acc[acc.length - 1];
            if (last && last.color === segment.color) {
                last.end = segment.end;
                return acc;
            }
            acc.push(segment);
            return acc;
        }, []);

    if (mergedSegments.length === 1 && mergedSegments[0].color === fill) {
        if (topRadius === 0) {
            return (
                <BarEntryMotion {...props}>
                    <rect
                        x={x}
                        y={adjustedY}
                        width={adjustedWidth}
                        height={adjustedHeight}
                        fill={fill}
                        style={{ cursor: 'pointer' }}
                    />
                </BarEntryMotion>
            );
        }
        return (
            <BarEntryMotion {...props}>
                <path
                    d={getRoundedRectPath(
                        x,
                        adjustedY,
                        adjustedWidth,
                        adjustedHeight,
                        topRadius,
                        isHorizontal ?? false
                    )}
                    fill={fill}
                    style={{ cursor: 'pointer' }}
                />
            </BarEntryMotion>
        );
    }

    if (isHorizontal) {
        return (
            <BarEntryMotion {...props}>
                <g style={{ cursor: 'pointer' }}>
                    {mergedSegments.map((segment, index) => {
                        const segmentX = x + ((segment.start - barStart) / totalSpan) * adjustedWidth;
                        const segmentWidth = ((segment.end - segment.start) / totalSpan) * adjustedWidth;
                        const isTerminalSegment = index === mergedSegments.length - 1;

                        if (isTerminalSegment && topRadius !== 0) {
                            return (
                                <path
                                    key={`segment-${index}`}
                                    d={getRoundedRectPath(segmentX, y, segmentWidth, height, topRadius, true)}
                                    fill={segment.color}
                                />
                            );
                        }

                        return (
                            <rect
                                key={`segment-${index}`}
                                x={segmentX}
                                y={y}
                                width={segmentWidth}
                                height={height}
                                fill={segment.color}
                            />
                        );
                    })}
                </g>
            </BarEntryMotion>
        );
    }

    return (
        <BarEntryMotion {...props}>
            <g style={{ cursor: 'pointer' }}>
                {mergedSegments.map((segment, index) => {
                    const segmentY = adjustedY + ((barEnd - segment.end) / totalSpan) * adjustedHeight;
                    const segmentHeight = ((segment.end - segment.start) / totalSpan) * adjustedHeight;
                    const isTerminalSegment = index === mergedSegments.length - 1;

                    if (isTerminalSegment && topRadius !== 0) {
                        return (
                            <path
                                key={`segment-${index}`}
                                d={getRoundedRectPath(x, segmentY, width, segmentHeight, topRadius, false)}
                                fill={segment.color}
                            />
                        );
                    }

                    return (
                        <rect
                            key={`segment-${index}`}
                            x={x}
                            y={segmentY}
                            width={width}
                            height={segmentHeight}
                            fill={segment.color}
                        />
                    );
                })}
            </g>
        </BarEntryMotion>
    );
};
