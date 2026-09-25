import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { createTheme, ThemeProvider } from '@mui/material';
import { CalenderHeatmapChart } from '../core/CalenderHeatmapChart';

const theme = createTheme();
const data = [
    { date: '2026-01-01', value: 200 },
    { date: '2026-04-20', value: 1820 },
    { date: '2026-12-31', value: 900 },
];

const wrap = (ui: React.ReactElement): ReturnType<typeof render> =>
    render(<ThemeProvider theme={theme}>{ui}</ThemeProvider>);

describe('CalenderHeatmapChart', () => {
    it('renders dated cells, weekday labels, and all month labels', () => {
        wrap(<CalenderHeatmapChart data={data} year={2026} legendCount={4} unit="kW" />);
        const chart = screen.getByTestId('echarts-mock');
        expect(chart).toHaveAttribute('data-series-count', String(data.length));
        expect(chart).toHaveAttribute('data-secondary-series-count', '12');
        expect(chart).toHaveAttribute('data-y-label', 'Monday');
        expect(chart).toHaveAttribute('data-secondary-render-text', 'Jan');
    });

    it('formats visible month and weekday axis labels', () => {
        wrap(
            <CalenderHeatmapChart
                data={data}
                year={2026}
                legendCount={4}
                xAxisLabelFormatter={(label) => `${label}.`}
                yAxisLabelFormatter={(label) => label.slice(0, 3)}
            />
        );
        const chart = screen.getByTestId('echarts-mock');
        expect(chart).toHaveAttribute('data-secondary-render-text', 'Jan.');
        expect(chart).toHaveAttribute('data-y-label', 'Mon');
    });

    it('renders a custom row legend and applies cell appearance overrides', () => {
        const view = wrap(
            <CalenderHeatmapChart
                data={data}
                year={2026}
                legendCount={4}
                color="#C2130E"
                cornerRadius={4}
                legendLabels={['Critical', 'High', 'Medium', 'Low']}
            />
        );
        const rowLegend = view.container.querySelector('.BluiCalenderHeatmapChart-legend');
        expect(rowLegend).toHaveStyle({ paddingBottom: '8px', marginBottom: '4px' });
        expect(screen.getByText('Critical')).toHaveStyle({ fontSize: '16px', fontWeight: '400' });
        expect(screen.getByText('Low')).toBeInTheDocument();
        expect(screen.getByTestId('echarts-mock')).toHaveAttribute('data-render-radius', '4');
    });

    it('moves only the gradient legend when gradientGap changes', () => {
        const { container, rerender } = wrap(
            <CalenderHeatmapChart
                data={data}
                year={2026}
                legendCount={4}
                legendStyle="gradient"
                gradientBarWidth={21}
                gradientGap={16}
                unit="kW"
            />
        );
        const legend = container.querySelector('.BluiCalenderHeatmapChart-legend');
        expect(legend).toHaveTextContent('1,820');
        expect(legend).toHaveTextContent('200');
        expect(legend).toHaveStyle({ height: 'calc(100% - 23px)' });
        expect(legend).toHaveStyle({ width: '109.5px', left: '16px', overflow: 'hidden' });
        expect(legend?.firstElementChild).toHaveStyle({ width: '20px', flexShrink: '0', borderRadius: '10px' });
        expect(legend?.parentElement).toHaveStyle({ width: '125.5px', flex: '0 0 125.5px' });

        rerender(
            <ThemeProvider theme={theme}>
                <CalenderHeatmapChart
                    data={data}
                    year={2026}
                    legendCount={4}
                    legendStyle="gradient"
                    gradientBarWidth={21}
                    gradientGap={40}
                    unit="kW"
                />
            </ThemeProvider>
        );

        expect(legend).toHaveStyle({ width: '85.5px', left: '40px' });
        expect(legend?.parentElement).toHaveStyle({ width: '125.5px', flex: '0 0 125.5px' });
    });

    it('shows the matching date and value in the tooltip', () => {
        wrap(
            <CalenderHeatmapChart
                data={data}
                year={2026}
                legendCount={4}
                tooltipValueLabel="Power"
                unit="kW"
            />
        );
        const tooltipHtml = screen.getByTestId('echarts-mock').getAttribute('data-tooltip-html');
        expect(tooltipHtml).toContain('1st January');
        expect(tooltipHtml).toContain('Thursday');
        expect(tooltipHtml).toContain('Power');
        expect(tooltipHtml).toContain('200');
    });

    it('uses a custom HTML tooltip formatter', () => {
        wrap(
            <CalenderHeatmapChart
                data={data}
                year={2026}
                legendCount={4}
                tooltipFormatter={({ dateLabel, formattedValue }) => `<strong>${dateLabel}: ${formattedValue}</strong>`}
            />
        );
        expect(screen.getByTestId('echarts-mock')).toHaveAttribute(
            'data-tooltip-html',
            '<strong>1st January: 200</strong>'
        );
    });

    it('renders the empty state when no values exist for the selected year', () => {
        wrap(<CalenderHeatmapChart data={data} year={2025} legendCount={4} />);
        expect(screen.getByText('No Data Available')).toBeInTheDocument();
    });
});
