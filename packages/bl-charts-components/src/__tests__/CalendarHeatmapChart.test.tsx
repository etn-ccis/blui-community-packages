import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { createTheme, ThemeProvider } from '@mui/material';
import { CalendarHeatmapChart } from '../core/CalendarHeatmapChart';
import { getMonthGeometry, getMonthWeekCounts } from '../core/CalendarHeatmapChart/calendarUtils';

const theme = createTheme();
const data = [
    { date: '2026-01-01', value: 200 },
    { date: '2026-04-20', value: 1820 },
    { date: '2026-12-31', value: 900 },
];

const wrap = (ui: React.ReactElement): ReturnType<typeof render> =>
    render(<ThemeProvider theme={theme}>{ui}</ThemeProvider>);

describe('CalendarHeatmapChart', () => {
    it.each([0, 8])('adds a default week-column only at non-overlapping boundaries plus %s px', (extraGap) => {
        const year = 2026;
        const plotWidth = 1200;
        const weekCounts = getMonthWeekCounts(year);
        const defaultGapCount = Array.from({ length: 11 }, (_, boundary) =>
            new Date(year, boundary + 1, 1).getDay() === 1 ? 1 : 0
        ).reduce<number>((sum, count) => sum + count, 0);
        const weekColumnWidth =
            (plotWidth - extraGap * 11) / (weekCounts.reduce((sum, weeks) => sum + weeks, 0) + defaultGapCount);

        for (let month = 0; month < 11; month += 1) {
            const currentMonth = getMonthGeometry(month, year, plotWidth, weekCounts, extraGap);
            const nextMonth = getMonthGeometry(month + 1, year, plotWidth, weekCounts, extraGap);
            const defaultGap = new Date(year, month + 1, 1).getDay() === 1 ? weekColumnWidth : 0;

            expect(nextMonth.x - (currentMonth.x + currentMonth.width)).toBeCloseTo(defaultGap + extraGap);
        }
    });

    it.each([
        ['chart', 2026],
        ['empty state', 2025],
    ])('merges the caller className with the root utility class for the %s', (_renderType, year) => {
        const { container } = wrap(
            <CalendarHeatmapChart
                data={data}
                year={year}
                legendCount={4}
                tooltipValueLabel="Value"
                className="custom-calendar-root"
            />
        );

        expect(container.firstElementChild).toHaveClass('custom-calendar-root', 'BluiCalendarHeatmapChart-root');
    });

    it('renders dated cells, weekday labels, and all month labels', () => {
        wrap(<CalendarHeatmapChart data={data} year={2026} legendCount={4} unit="kW" tooltipValueLabel="Power" />);
        const chart = screen.getByTestId('echarts-mock');
        expect(chart).toHaveAttribute('data-series-count', String(data.length));
        expect(chart).toHaveAttribute('data-secondary-series-count', '12');
        expect(chart).toHaveAttribute('data-y-label', 'Monday');
        expect(chart).toHaveAttribute('data-secondary-render-text', 'Jan');
        expect(chart).toHaveAttribute('data-secondary-font', expect.stringMatching(/^600 14px/));
        expect(chart).toHaveAttribute('data-y-font-size', '14');
    });

    it('formats visible month and weekday axis labels', () => {
        wrap(
            <CalendarHeatmapChart
                data={data}
                year={2026}
                legendCount={4}
                tooltipValueLabel="Value"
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
            <CalendarHeatmapChart
                data={data}
                year={2026}
                legendCount={4}
                tooltipValueLabel="Value"
                color="#C2130E"
                cornerRadius={4}
                legendLabels={['Critical', 'High', 'Medium', 'Low']}
            />
        );
        const rowLegend = view.container.querySelector('.BluiCalendarHeatmapChart-legend');
        expect(rowLegend).toHaveStyle({ paddingBottom: '8px', marginBottom: '4px' });
        expect(screen.getByText('Critical')).toHaveStyle({ fontSize: '16px', fontWeight: '400' });
        expect(screen.getByText('Low')).toBeInTheDocument();
        expect(screen.getByTestId('echarts-mock')).toHaveAttribute('data-render-radius', '4');
    });

    it('moves only the gradient legend when gradientGap changes', () => {
        const { container, rerender } = wrap(
            <CalendarHeatmapChart
                data={data}
                year={2026}
                legendCount={4}
                legendStyle="gradient"
                gradientBarWidth={21}
                gradientGap={16}
                unit="kW"
                tooltipValueLabel="Power"
            />
        );
        const legend = container.querySelector('.BluiCalendarHeatmapChart-legend');
        expect(legend).toHaveTextContent('1,820');
        expect(legend).toHaveTextContent('200');
        const channelValues = container.querySelectorAll('[data-testid="channel-value"]');
        expect(channelValues).toHaveLength(2);
        channelValues.forEach((channelValue) => expect(channelValue).toHaveAttribute('data-font-size', '14'));
        expect(legend).toHaveStyle({ height: 'calc(100% - 23px)' });
        expect(legend).toHaveStyle({ width: '109.5px', left: '16px', overflow: 'hidden' });
        expect(legend?.firstElementChild).toHaveStyle({ width: '20px', flexShrink: '0', borderRadius: '10px' });
        expect(legend?.parentElement).toHaveStyle({ width: '125.5px', flex: '0 0 125.5px' });

        rerender(
            <ThemeProvider theme={theme}>
                <CalendarHeatmapChart
                    data={data}
                    year={2026}
                    legendCount={4}
                    legendStyle="gradient"
                    gradientBarWidth={21}
                    gradientGap={40}
                    unit="kW"
                    tooltipValueLabel="Power"
                />
            </ThemeProvider>
        );

        expect(legend).toHaveStyle({ width: '85.5px', left: '40px' });
        expect(legend?.parentElement).toHaveStyle({ width: '125.5px', flex: '0 0 125.5px' });
    });

    it.each(['left', 'right'] as const)('uses ellipsis for shrinking gradient labels on the %s', (gradientPosition) => {
        const { container } = wrap(
            <CalendarHeatmapChart
                data={data}
                year={2026}
                legendCount={4}
                legendStyle="gradient"
                gradientPosition={gradientPosition}
                gradientGap={68}
                unit="kW"
                tooltipValueLabel="Power"
            />
        );
        const legend = container.querySelector('.BluiCalendarHeatmapChart-legend');
        expect(legend).toHaveStyle({
            width: '45.5px',
            [gradientPosition === 'right' ? 'left' : 'right']: '68px',
        });
        const labels = container.querySelectorAll('[data-testid="channel-value"]');
        labels.forEach((label) =>
            expect(label.parentElement).toHaveStyle({
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
            })
        );
    });

    it('shows the matching date and value in the tooltip', () => {
        wrap(<CalendarHeatmapChart data={data} year={2026} legendCount={4} tooltipValueLabel="Power" unit="kW" />);
        const tooltipHtml = screen.getByTestId('echarts-mock').getAttribute('data-tooltip-html');
        expect(tooltipHtml).toContain('1st January');
        expect(tooltipHtml).toContain('Thursday');
        expect(tooltipHtml).toContain('Power');
        expect(tooltipHtml).toContain('200');
    });

    it('uses a custom HTML tooltip formatter', () => {
        wrap(
            <CalendarHeatmapChart
                data={data}
                year={2026}
                legendCount={4}
                tooltipValueLabel="Value"
                tooltipFormatter={({ dateLabel, formattedValue }) => `<strong>${dateLabel}: ${formattedValue}</strong>`}
            />
        );
        expect(screen.getByTestId('echarts-mock')).toHaveAttribute(
            'data-tooltip-html',
            '<strong>1st January: 200</strong>'
        );
    });

    it('renders the empty state when no values exist for the selected year', () => {
        wrap(<CalendarHeatmapChart data={data} year={2025} legendCount={4} tooltip={false} />);
        expect(screen.getByText('No Data Available')).toBeInTheDocument();
    });
});
