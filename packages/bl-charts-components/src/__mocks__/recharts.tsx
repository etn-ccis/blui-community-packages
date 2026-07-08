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
}): JSX.Element => <div style={{ width: 800, height: height ?? 400 }}>{children}</div>;

// Minimal stubs for recharts components used by PieChart.
// They render lightweight DOM nodes so React does not throw on missing exports.
export const PieChart = ({ children }: { children?: React.ReactNode }): JSX.Element => (
    <svg data-testid="recharts-pie-chart">{children}</svg>
);

export const Pie = ({ children, data }: { children?: React.ReactNode; data?: unknown[] }): JSX.Element => (
    <g data-testid="recharts-pie" data-items={(data as any[])?.length ?? 0}>
        {children}
    </g>
);

export const Cell = ({ fill }: { fill?: string }): JSX.Element => <rect data-testid="recharts-cell" fill={fill} />;

export const Tooltip = (): null => null;

export const Sector = (props: Record<string, unknown>): JSX.Element => (
    <path data-testid="recharts-sector" {...(props as React.SVGProps<SVGPathElement>)} />
);

// -------------------------------------------------------------------------
// Minimal stubs for recharts components used by LineChart.
// ResponsiveContainer above already gives children a real size. These stubs
// render lightweight DOM nodes (and expose a few props via data-* attributes)
// so tests can assert what LineChart rendered without pulling in real recharts
// layout/animation which does not run in jsdom.
// -------------------------------------------------------------------------

export const LineChart = ({ children, data }: { children?: React.ReactNode; data?: unknown[] }): JSX.Element => (
    <svg data-testid="recharts-line-chart" data-items={(data as any[])?.length ?? 0}>
        {children}
    </svg>
);

export const Line = ({ dataKey, name, stroke }: { dataKey?: string; name?: string; stroke?: string }): JSX.Element => (
    <g data-testid="recharts-line" data-datakey={dataKey} data-name={name} data-stroke={stroke} />
);

export const XAxis = (): JSX.Element => <g data-testid="recharts-x-axis" />;

export const YAxis = (): JSX.Element => <g data-testid="recharts-y-axis" />;

export const CartesianGrid = (): JSX.Element => <g data-testid="recharts-cartesian-grid" />;

export const ReferenceLine = ({ x, y }: { x?: unknown; y?: unknown }): JSX.Element => (
    <g data-testid="recharts-reference-line" data-x={x as string} data-y={y as string} />
);

export const Dot = (props: Record<string, unknown>): JSX.Element => (
    <circle data-testid="recharts-dot" {...(props as React.SVGProps<SVGCircleElement>)} />
);
