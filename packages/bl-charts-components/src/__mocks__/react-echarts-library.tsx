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
        series?: Array<{
            data?: unknown[];
            renderItem?: (
                params: unknown,
                api: unknown
            ) => { shape?: { width?: number; height?: number }; style?: unknown };
        }>;
        tooltip?: { formatter?: (params: unknown) => string };
        visualMap?: { type?: string; hoverLink?: boolean };
        xAxis?: { data?: unknown[]; axisLabel?: { formatter?: (label: string, index: number) => string } };
        yAxis?: { data?: unknown[]; axisLabel?: { formatter?: (label: string, index: number) => string } };
        grid?: { left?: number; right?: number; height?: number };
        graphic?: { left?: number; right?: number };
    };
    className?: string;
    style?: React.CSSProperties;
    replaceMerge?: string[];
};

const getLabelText = (label: unknown): string =>
    typeof label === 'string' || typeof label === 'number' ? String(label) : '';

const EChartsReact = ({ option, className, style, replaceMerge }: MockEChartsProps): JSX.Element => {
    const firstSeries = option?.series?.[0];
    const firstValue = firstSeries?.data?.[0];
    const renderedItem = firstSeries?.renderItem?.(
        {},
        {
            coord: (): number[] => [50, 40],
            size: (): number[] => [40, 24],
            value: (index: number): unknown => (Array.isArray(firstValue) ? firstValue[index] : undefined),
            visual: (): string => '#005EB8',
        }
    );
    const tooltipHtml = firstValue ? option?.tooltip?.formatter?.({ value: firstValue }) : undefined;
    const xAxisLabel = option?.xAxis?.axisLabel?.formatter?.(getLabelText(option.xAxis.data?.[0]), 0);
    const yAxisLabel = option?.yAxis?.axisLabel?.formatter?.(getLabelText(option.yAxis.data?.[0]), 0);

    return (
        <div
            data-testid="echarts-mock"
            className={className}
            style={style}
            data-series-count={firstSeries?.data?.length ?? 0}
            data-render-width={renderedItem?.shape?.width ?? ''}
            data-render-height={renderedItem?.shape?.height ?? ''}
            data-render-style={JSON.stringify(renderedItem?.style ?? null)}
            data-tooltip-html={tooltipHtml ?? ''}
            data-x-label={xAxisLabel ?? ''}
            data-y-label={yAxisLabel ?? ''}
            data-visualmap-type={option?.visualMap?.type ?? ''}
            data-visualmap-hover-link={String(option?.visualMap?.hoverLink)}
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
};

export default EChartsReact;
