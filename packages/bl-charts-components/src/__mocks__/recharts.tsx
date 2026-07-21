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

export const Tooltip = ({ content }: { content?: React.ReactElement }): JSX.Element => {
    const payload = [
        {
            dataKey: 'usage',
            name: 'Usage',
            value: 40,
            color: '#005EB8',
            payload: { month: 'Jan' },
            stroke: '#005EB8',
        },
    ];

    if (!content || !React.isValidElement(content)) {
        return <g data-testid="recharts-tooltip" />;
    }

    return (
        <g data-testid="recharts-tooltip">
            {React.cloneElement(content, {
                active: true,
                payload,
            } as Record<string, unknown>)}
        </g>
    );
};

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

export const Line = ({
    dataKey,
    name,
    stroke,
    data,
    activeDot,
}: {
    dataKey?: string;
    name?: string;
    stroke?: string;
    data?: Array<Record<string, unknown>>;
    activeDot?: React.SVGProps<SVGCircleElement> | ((props: Record<string, unknown>) => React.ReactElement | null);
}): JSX.Element => {
    let activeDotNode: React.ReactNode = null;

    if (typeof activeDot === 'function') {
        const first = data?.[0] ?? {};
        const dotValue = typeof dataKey === 'string' ? (first[dataKey] ?? 0) : 0;
        activeDotNode = activeDot({
            cx: 0,
            cy: 0,
            payload: dataKey ? { [dataKey]: dotValue } : {},
        });
    } else if (activeDot && typeof activeDot === 'object') {
        activeDotNode = <circle data-testid="recharts-active-dot" {...activeDot} />;
    }

    return (
        <g data-testid="recharts-line" data-datakey={dataKey} data-name={name} data-stroke={stroke}>
            {activeDotNode}
        </g>
    );
};

export const XAxis = ({
    tick,
    scale,
    interval,
    minTickGap,
    strokeDasharray,
}: {
    tick?: (props: Record<string, unknown>) => React.ReactNode;
    scale?: string;
    interval?: string | number;
    minTickGap?: number;
    strokeDasharray?: string;
}): JSX.Element => (
    <g
        data-testid="recharts-x-axis"
        data-scale={scale}
        data-interval={String(interval)}
        data-min-tick-gap={String(minTickGap)}
        data-stroke-dasharray={strokeDasharray}
    >
        {tick?.({ x: '10', y: '20', payload: { value: 'Jan' }, index: 0, visibleTicksCount: 4 })}
    </g>
);

export const YAxis = ({
    tick,
    tickCount,
    domain,
}: {
    tick?: (props: Record<string, unknown>) => React.ReactNode;
    tickCount?: number;
    domain?: unknown;
}): JSX.Element => (
    <g data-testid="recharts-y-axis" data-tick-count={String(tickCount)} data-domain={JSON.stringify(domain)}>
        {tick?.({ y: '30', payload: { value: 25 } })}
    </g>
);

export const CartesianGrid = (): JSX.Element => <g data-testid="recharts-cartesian-grid" />;

export const ReferenceLine = ({
    x,
    y,
    label,
}: {
    x?: unknown;
    y?: unknown;
    label?: React.ReactElement;
}): JSX.Element => (
    <g data-testid="recharts-reference-line" data-x={x as string} data-y={y as string}>
        {React.isValidElement(label)
            ? React.cloneElement(label, {
                  viewBox: { x: 10, y: 20, width: 100, height: 50 },
                  isOutside: false,
              } as Record<string, unknown>)
            : null}
    </g>
);

export const Dot = (props: Record<string, unknown>): JSX.Element => (
    <circle data-testid="recharts-dot" {...(props as React.SVGProps<SVGCircleElement>)} />
);
