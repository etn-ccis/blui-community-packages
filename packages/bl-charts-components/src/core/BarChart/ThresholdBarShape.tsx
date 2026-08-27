import React from 'react';
import { GlobalStyles } from '@mui/material';
import { ThresholdBarShapeProps } from './types';
import { chartMotion } from '../../tokens';
import { ThresholdBarSegments } from './ThresholdBarSegments';

export const BAR_GROW_VERTICAL = 'blui-bar-grow-vertical';
export const BAR_GROW_HORIZONTAL = 'blui-bar-grow-horizontal';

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

/**
 * Wraps a bar shape in its own entry animation so each bar grows from the axis
 * baseline after the configured stagger delay.
 */
export const ThresholdBarShape = (props: ThresholdBarShapeProps): JSX.Element => {
    const {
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
    } = props;

    const normalizedX = width < 0 ? x + width : x;
    const normalizedY = height < 0 ? y + height : y;
    const isNegativeValue = Number(value) < 0;

    if (!animate) {
        return (
            <g opacity={opacity}>
                <ThresholdBarSegments {...props} />
            </g>
        );
    }

    // Anchor the scale transform on the baseline edge of the bar.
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
            <ThresholdBarSegments {...props} />
        </g>
    );
};
