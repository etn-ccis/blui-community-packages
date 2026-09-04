import React from 'react';

/**
 * Manual mock for `react-echarts-library`.
 *
 * The real component renders to a canvas/SVG via ECharts, which jsdom cannot
 * paint. This lightweight stub instead exposes the key parts of the resolved
 * ECharts `option` as `data-*` attributes so tests can assert what the chart
 * was configured to render without pulling in the real library.
 */

type MockEChartsProps = {
    option?: {
        series?: Array<{ data?: unknown[] }>;
        visualMap?: { type?: string };
        xAxis?: { data?: unknown[] };
        yAxis?: { data?: unknown[] };
        grid?: { left?: number; right?: number; height?: number };
        graphic?: { left?: number; right?: number };
    };
    className?: string;
    style?: React.CSSProperties;
    replaceMerge?: string[];
};

const EChartsReact = ({ option, className, style, replaceMerge }: MockEChartsProps): JSX.Element => (
    <div
        data-testid="echarts-mock"
        className={className}
        style={style}
        data-series-count={option?.series?.[0]?.data?.length ?? 0}
        data-visualmap-type={option?.visualMap?.type ?? ''}
        data-x-count={option?.xAxis?.data?.length ?? 0}
        data-y-count={option?.yAxis?.data?.length ?? 0}
        data-grid-left={option?.grid?.left ?? ''}
        data-grid-right={option?.grid?.right ?? ''}
        data-grid-height={option?.grid?.height ?? ''}
        data-graphic-left={option?.graphic?.left ?? ''}
        data-graphic-right={option?.graphic?.right ?? ''}
        data-replace-merge={replaceMerge?.join(',') ?? ''}
    />
);

export default EChartsReact;
