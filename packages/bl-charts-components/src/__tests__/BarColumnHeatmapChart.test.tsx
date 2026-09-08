/**
 * BarColumnHeatmapChart unit tests
 *
 * react-echarts-library is redirected to src/__mocks__/react-echarts-library.tsx
 * via jest moduleNameMapper, so assertions target the lightweight stub DOM
 * (data-testid="echarts-mock") and its data-* attributes.
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { createTheme, ThemeProvider } from '@mui/material';
import { BarColumnHeatmapChart } from '../core/BarColumnHeatmapChart/BarColumnHeatmapChart';
import type { BarColumnHeatmapDataPoint } from '../core/BarColumnHeatmapChart/types';
import { Description } from '@mui/icons-material';
import {
    buildHeatmapVisualMap,
    clampGradientBarWidth,
    formatHeatmapValue,
    getHeatmapBucketColors,
    getHeatmapColorForValue,
    getHeatmapGradientColors,
    isHexColor,
    normalizeHeatmapBucketCount,
    withAlpha,
} from '../core/shared/heatmap';

const theme = createTheme();

const wrap = (ui: React.ReactElement): void => {
    render(<ThemeProvider theme={theme}>{ui}</ThemeProvider>);
};

const days = ['Sunday', 'Monday', 'Tuesday'];
const hours = ['12 AM', '2 AM'];
const data: BarColumnHeatmapDataPoint[] = hours.flatMap((hour) =>
    days.map((day, index) => ({ x: day, y: hour, value: (index + 1) * 500 }))
);

describe('BarColumnHeatmapChart', () => {
    it('renders the chart with the expected cell/axis counts', () => {
        wrap(<BarColumnHeatmapChart data={data} xAxisLabels={days} yAxisLabels={hours} tooltipValueLabel="Power" />);
        const chart = screen.getByTestId('echarts-mock');
        expect(chart).toBeInTheDocument();
        expect(chart).toHaveAttribute('data-series-count', String(days.length * hours.length));
        expect(chart).toHaveAttribute('data-x-count', String(days.length));
        expect(chart).toHaveAttribute('data-y-count', String(hours.length));
    });

    it('uses a piecewise visualMap for the row legend', () => {
        wrap(
            <BarColumnHeatmapChart
                data={data}
                xAxisLabels={days}
                yAxisLabels={hours}
                legendStyle="row"
                tooltipValueLabel="Power"
            />
        );
        expect(screen.getByTestId('echarts-mock')).toHaveAttribute('data-visualmap-type', 'piecewise');
    });

    it('uses a continuous visualMap for the gradient legend', () => {
        wrap(
            <BarColumnHeatmapChart
                data={data}
                xAxisLabels={days}
                yAxisLabels={hours}
                legendStyle="gradient"
                tooltipValueLabel="Power"
            />
        );
        const chart = screen.getByTestId('echarts-mock');
        expect(chart).toHaveAttribute('data-visualmap-type', 'continuous');
        expect(chart).toHaveAttribute('data-replace-merge', 'visualMap,graphic');
    });

    it('moves only the gradient legend when gradientGap changes', () => {
        const { rerender } = render(
            <ThemeProvider theme={theme}>
                <BarColumnHeatmapChart
                    data={data}
                    xAxisLabels={days}
                    yAxisLabels={hours}
                    legendStyle="gradient"
                    gradientGap={40}
                    tooltipValueLabel="Power"
                />
            </ThemeProvider>
        );
        const chart = screen.getByTestId('echarts-mock');
        const gridRight = chart.getAttribute('data-grid-right');
        const initialLegendOffset = Number(chart.getAttribute('data-graphic-right'));

        rerender(
            <ThemeProvider theme={theme}>
                <BarColumnHeatmapChart
                    data={data}
                    xAxisLabels={days}
                    yAxisLabels={hours}
                    legendStyle="gradient"
                    gradientGap={16}
                    tooltipValueLabel="Power"
                />
            </ThemeProvider>
        );

        expect(chart).toHaveAttribute('data-grid-right', gridRight ?? '');
        expect(Number(chart.getAttribute('data-graphic-right'))).toBe(initialLegendOffset + 24);
    });

    it('derives axis labels from data when not provided', () => {
        wrap(<BarColumnHeatmapChart data={data} tooltipValueLabel="Power" />);
        const chart = screen.getByTestId('echarts-mock');
        expect(chart).toHaveAttribute('data-x-count', String(days.length));
        expect(chart).toHaveAttribute('data-y-count', String(hours.length));
    });

    it('uses fixed cell geometry and grows the chart height from row count', () => {
        wrap(<BarColumnHeatmapChart data={data} cellHeight={10} cellGap={14} tooltipValueLabel="Power" />);
        const chart = screen.getByTestId('echarts-mock');
        expect(chart).toHaveAttribute('data-grid-height', '68');
        expect(screen.getByTestId('echarts-mock').parentElement).toHaveStyle({ height: '120px' });
    });

    it('honors an explicit chart height and width', () => {
        wrap(<BarColumnHeatmapChart data={data} height={420} width={640} tooltipValueLabel="Power" />);
        const root = screen.getByTestId('echarts-mock').parentElement;
        expect(root).toHaveStyle({ width: '640px', height: '420px' });
    });

    it('applies custom classes to the root and ECharts container', () => {
        wrap(
            <BarColumnHeatmapChart
                data={data}
                classes={{ root: 'custom-root', chartContainer: 'custom-chart' }}
                tooltipValueLabel="Power"
            />
        );
        expect(screen.getByTestId('echarts-mock')).toHaveClass('custom-chart');
        expect(screen.getByTestId('echarts-mock').parentElement).toHaveClass('custom-root');
    });

    it('passes custom empty-state props over the default values', () => {
        wrap(
            <BarColumnHeatmapChart
                data={[]}
                tooltipValueLabel="Power"
                emptyStateProps={{ title: 'No readings', description: 'Try another range.', icon: <span>icon</span> }}
            />
        );
        expect(screen.getByText('No readings')).toBeInTheDocument();
        expect(screen.getByText('Try another range.')).toBeInTheDocument();
        expect(screen.getByText('icon')).toBeInTheDocument();
    });

    it('renders the default empty state when data is empty', () => {
        wrap(<BarColumnHeatmapChart data={[]} tooltipValueLabel="Power" />);
        expect(screen.queryByTestId('echarts-mock')).not.toBeInTheDocument();
        expect(screen.getByText('No Data Available')).toBeInTheDocument();
    });

    it('renders custom empty-state props', () => {
        wrap(
            <BarColumnHeatmapChart
                data={[]}
                tooltipValueLabel="Power"
                emptyStateProps={{ title: 'Custom Title', description: 'Custom description', icon: <Description /> }}
            />
        );
        expect(screen.getByText('Custom Title')).toBeInTheDocument();
        expect(screen.getByText('Custom description')).toBeInTheDocument();
    });
});

describe('shared heatmap helpers', () => {
    it('builds evenly-spaced bucket colors (lightest → darkest)', () => {
        const colors = getHeatmapBucketColors('#005EB8', 4);
        expect(colors).toEqual([
            'rgba(0, 94, 184, 0.25)',
            'rgba(0, 94, 184, 0.5)',
            'rgba(0, 94, 184, 0.75)',
            'rgba(0, 94, 184, 1)',
        ]);
    });

    it('converts hex to rgba', () => {
        expect(withAlpha('#2D71D2', 0.5)).toBe('rgba(45, 113, 210, 0.5)');
    });

    it('accepts only three- or six-digit hex colors for generated scales', () => {
        expect(isHexColor('#abc')).toBe(true);
        expect(isHexColor('#005EB8')).toBe(true);
        expect(isHexColor('rgb(0, 94, 184)')).toBe(false);
        expect(isHexColor('var(--heatmap-color)')).toBe(false);
    });

    it('clamps the gradient bar width to 8–24 (multiple of 4)', () => {
        expect(clampGradientBarWidth(3)).toBe(8);
        expect(clampGradientBarWidth(30)).toBe(24);
        expect(clampGradientBarWidth(14)).toBe(16);
    });

    it('falls back to four buckets for invalid bucket counts', () => {
        expect(normalizeHeatmapBucketCount(-4)).toBe(4);
        expect(normalizeHeatmapBucketCount(0)).toBe(4);
        expect(normalizeHeatmapBucketCount(Number.NaN)).toBe(4);
        expect(normalizeHeatmapBucketCount(Number.POSITIVE_INFINITY)).toBe(4);
        expect(normalizeHeatmapBucketCount(5.9)).toBe(5);
    });

    it('builds row-legend pieces (low → high) with default labels', () => {
        const visualMap = buildHeatmapVisualMap({
            legendStyle: 'row',
            min: 0,
            max: 1600,
            baseColor: '#005EB8',
            bucketCount: 4,
            thresholds: [400, 800, 1200],
            textColor: '#353C44',
            fontFamily: 'Open Sans',
            valueFormat: { unit: 'kW' },
        }) as { inverse?: boolean; pieces: Array<{ label?: string }> };
        const labels = visualMap.pieces.map((piece) => piece.label);
        expect(labels).toEqual(['<400kW', '400-800kW', '800-1200kW', '>1200kW']);
        // Rendered high → low (darkest first) to match the Figma legend.
        expect(visualMap.inverse).toBe(true);
    });

    it('places a prefixed unit before row-legend values', () => {
        const visualMap = buildHeatmapVisualMap({
            legendStyle: 'row',
            min: 0,
            max: 1600,
            baseColor: '#005EB8',
            bucketCount: 4,
            thresholds: [400, 800, 1200],
            textColor: '#353C44',
            fontFamily: 'Open Sans',
            valueFormat: { unit: '$', unitPrefix: true },
        }) as { pieces: Array<{ label?: string }> };
        expect(visualMap.pieces.map((piece) => piece.label)).toEqual(['<$400', '$400-800', '$800-1200', '>$1200']);
    });

    it('falls back to valid evenly-spaced labels when thresholds do not match bucketCount', () => {
        const visualMap = buildHeatmapVisualMap({
            legendStyle: 'row',
            min: 0,
            max: 2000,
            baseColor: '#005EB8',
            bucketCount: 6,
            thresholds: [400, 800, 1200],
            textColor: '#353C44',
            fontFamily: 'Open Sans',
            valueFormat: { unit: 'kW' },
        }) as { pieces: Array<{ label?: string }> };

        expect(visualMap.pieces).toHaveLength(6);
        expect(visualMap.pieces.every((piece) => piece.label?.includes('undefined') === false)).toBe(true);
        expect(visualMap.pieces.map((piece) => piece.label)).toEqual([
            '<333kW',
            '333-667kW',
            '667-1000kW',
            '1000-1333kW',
            '1333-1667kW',
            '>1667kW',
        ]);
    });

    it('uses the requested row legend count, custom text, and cell-derived colors', () => {
        const visualMap = buildHeatmapVisualMap({
            legendStyle: 'row',
            min: 0,
            max: 2000,
            baseColor: '#00998F',
            bucketCount: 3,
            thresholds: [600, 1400],
            legendLabels: ['High', 'Medium', 'Low'],
            textColor: '#353C44',
            fontFamily: 'Open Sans',
        }) as { pieces: Array<{ color: string; label: string }> };

        expect(visualMap.pieces).toHaveLength(3);
        expect(visualMap.pieces.map((piece) => piece.label)).toEqual(['Low', 'Medium', 'High']);
        expect(visualMap.pieces.map((piece) => piece.color)).toEqual(getHeatmapBucketColors('#00998F', 3));
    });

    it('configures gradient position, range, unit, color, and normalized width', () => {
        const visualMap = buildHeatmapVisualMap({
            legendStyle: 'gradient',
            min: 100,
            max: 2100,
            baseColor: '#00998F',
            bucketCount: 4,
            textColor: '#353C44',
            fontFamily: 'Open Sans',
            valueFormat: { unit: '$', unitPrefix: true },
            gradientPosition: 'left',
            gradientBarWidth: 14,
        }) as {
            left?: number;
            right?: number;
            min: number;
            max: number;
            itemWidth: number;
            text: string[];
            inRange: { color: string[] };
        };

        expect(visualMap.left).toBe(0);
        expect(visualMap.right).toBeUndefined();
        expect([visualMap.min, visualMap.max]).toEqual([100, 2100]);
        expect(visualMap.text).toEqual(['$ 2,100', '$ 100']);
        expect(visualMap.itemWidth).toBe(16);
        expect(visualMap.inRange.color).toEqual(getHeatmapGradientColors('#00998F'));
    });

    it('maps a value to its bucket color for the row legend', () => {
        const config = {
            legendStyle: 'row' as const,
            min: 0,
            max: 1600,
            baseColor: '#005EB8',
            bucketCount: 4,
            thresholds: [400, 800, 1200],
        };
        expect(getHeatmapColorForValue(300, config)).toBe('rgba(0, 94, 184, 0.25)');
        expect(getHeatmapColorForValue(1000, config)).toBe('rgba(0, 94, 184, 0.75)');
        expect(getHeatmapColorForValue(1500, config)).toBe('rgba(0, 94, 184, 1)');
    });

    it('interpolates a value to its gradient color', () => {
        const config = {
            legendStyle: 'gradient' as const,
            min: 0,
            max: 2000,
            baseColor: '#005EB8',
            bucketCount: 4,
        };
        expect(getHeatmapColorForValue(0, config)).toBe('rgba(0, 94, 184, 0.25)');
        expect(getHeatmapColorForValue(2000, config)).toBe('rgba(0, 94, 184, 1)');
        expect(getHeatmapColorForValue(1000, config)).toBe('rgba(0, 94, 184, 0.625)');
    });

    it('formats values with custom formatters and unit placement', () => {
        expect(
            formatHeatmapValue(1234.56, { unit: '$', unitPrefix: true, formatter: (value) => value.toFixed(1) })
        ).toBe('$ 1234.6');
        expect(formatHeatmapValue(1234.56, { unit: 'kW', formatter: (value) => String(Math.round(value)) })).toBe(
            '1235 kW'
        );
    });
});
