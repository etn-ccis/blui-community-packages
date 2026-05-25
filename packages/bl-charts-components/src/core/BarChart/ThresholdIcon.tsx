import React from 'react';

export const ThresholdIcon = ({ color }: { color: string }): JSX.Element => (
    <svg width="12" height="14" viewBox="0 0 14 14">
        <path
            strokeWidth={2}
            fill="none"
            stroke={color}
            d={`M0,7h${14 / 4}A${14 / 4},${14 / 4},0,1,1,${(3 * 14) / 4},7H14M${(3 * 14) / 4},7A${14 / 4},${14 / 4},0,1,1,${14 / 4},7`}
        />
    </svg>
);
