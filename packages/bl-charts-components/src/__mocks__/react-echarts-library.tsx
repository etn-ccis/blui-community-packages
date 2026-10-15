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
            ) => { shape?: { width?: number; height?: number; r?: number }; style?: { text?: string; font?: string } };
        }>;
        tooltip?: { formatter?: (params: unknown) => string };
        visualMap?: { type?: string; hoverLink?: boolean };
        xAxis?: { data?: unknown[]; axisLabel?: { formatter?: (label: string, index: number) => string } };
        yAxis?: {
            data?: unknown[];
            axisLabel?: { formatter?: (label: string, index: number) => string; fontSize?: number };
        };
        grid?: { left?: number; right?: number; height?: number };
        graphic?: { left?: number; right?: number };
    };
    className?: string;
    style?: React.CSSProperties;
    replaceMerge?: string[];
    onEvents?: Record<string, (params: unknown, chart: unknown) => void>;
};

const getLabelText = (label: unknown): string =>
    typeof label === 'string' || typeof label === 'number' ? String(label) : '';

const EChartsReact = ({ option, className, style, replaceMerge, onEvents }: MockEChartsProps): JSX.Element => {
    const firstSeries = option?.series?.[0];
    const firstValue = firstSeries?.data?.[0];
    const renderedItem = firstSeries?.renderItem?.(
        { coordSys: { x: 0, y: 0, width: 400, height: 168 } },
        {
            coord: (): number[] => [50, 40],
            size: (): number[] => [40, 24],
            value: (index: number): unknown => (Array.isArray(firstValue) ? firstValue[index] : undefined),
            visual: (): string => '#005EB8',
        }
    );
    const secondSeries = option?.series?.[1];
    const secondValue = secondSeries?.data?.[0];
    const renderedSecondItem = secondSeries?.renderItem?.(
        { coordSys: { x: 0, y: 0, width: 400, height: 168 } },
        {
            value: (index: number): unknown => (Array.isArray(secondValue) ? secondValue[index] : undefined),
        }
    );
    const tooltipHtml = firstValue ? option?.tooltip?.formatter?.({ value: firstValue }) : undefined;
    const rawXAxisLabel = getLabelText(option?.xAxis?.data?.[0]);
    const rawYAxisLabel = getLabelText(option?.yAxis?.data?.[0]);
    const xAxisLabel = option?.xAxis?.axisLabel?.formatter?.(rawXAxisLabel, 0) ?? rawXAxisLabel;
    const yAxisLabel = option?.yAxis?.axisLabel?.formatter?.(rawYAxisLabel, 0) ?? rawYAxisLabel;

    return (
        <div
            data-testid="echarts-mock"
            className={['echarts-react', className].filter(Boolean).join(' ')}
            style={style}
            data-series-count={firstSeries?.data?.length ?? 0}
            data-render-width={renderedItem?.shape?.width ?? ''}
            data-render-height={renderedItem?.shape?.height ?? ''}
            data-render-radius={renderedItem?.shape?.r ?? ''}
            data-render-style={JSON.stringify(renderedItem?.style ?? null)}
            data-secondary-series-count={secondSeries?.data?.length ?? 0}
            data-secondary-render-text={(renderedSecondItem?.style as { text?: string } | undefined)?.text ?? ''}
            data-secondary-font={(renderedSecondItem?.style as { font?: string } | undefined)?.font ?? ''}
            data-tooltip-html={tooltipHtml ?? ''}
            data-x-label={xAxisLabel ?? ''}
            data-y-label={yAxisLabel ?? ''}
            data-y-font-size={option?.yAxis?.axisLabel?.fontSize ?? ''}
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
            onMouseEnter={() => onEvents?.mouseover?.({ value: firstValue, event: { offsetX: 50, offsetY: 40 } }, {})}
            onMouseLeave={() => onEvents?.mouseout?.({}, {})}
        />
    );
};

export default EChartsReact;
