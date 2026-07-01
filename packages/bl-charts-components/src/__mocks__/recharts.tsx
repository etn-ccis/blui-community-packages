import React from 'react';

// Manual mock for recharts used in tests.
// ResponsiveContainer in jsdom never fires ResizeObserver, so children
// always get width=0. This mock passes a real size so layout runs properly.
export const ResponsiveContainer = ({
    children,
    height,
}: {
    children: React.ReactNode;
    height?: number;
}): JSX.Element => (
    <div style={{ width: 800, height: height ?? 400 }}>{children}</div>
);
