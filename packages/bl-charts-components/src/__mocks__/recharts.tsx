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

// Minimal stubs for recharts components used by PieChart.
// They render lightweight DOM nodes so React does not throw on missing exports.
export const PieChart = ({ children }: { children?: React.ReactNode }): JSX.Element => (
    <svg data-testid="recharts-pie-chart">{children}</svg>
);

export const Pie = ({
    children,
    data,
}: {
    children?: React.ReactNode;
    data?: unknown[];
}): JSX.Element => <g data-testid="recharts-pie" data-items={(data as any[])?.length ?? 0}>{children}</g>;

export const Cell = ({ fill }: { fill?: string }): JSX.Element => (
    <rect data-testid="recharts-cell" fill={fill} />
);

export const Tooltip = (): null => null;

export const Sector = (props: Record<string, unknown>): JSX.Element => (
    <path data-testid="recharts-sector" {...(props as React.SVGProps<SVGPathElement>)} />
);
