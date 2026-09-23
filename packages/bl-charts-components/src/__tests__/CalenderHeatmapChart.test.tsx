import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { createTheme, ThemeProvider } from '@mui/material';
import { CalenderHeatmapChart } from '../core/CalenderHeatmapChart';

const theme = createTheme();
const data = [
    { date: '2026-01-01', value: 200 },
    { date: '2026-04-20', value: 1820 },
    { date: '2026-12-31', value: 900 },
];

const wrap = (ui: React.ReactElement): void => {
    render(<ThemeProvider theme={theme}>{ui}</ThemeProvider>);
};

describe('CalenderHeatmapChart', () => {
    it('renders dated cells, weekday labels, and all month labels', () => {
        wrap(<CalenderHeatmapChart data={data} year={2026} unit="kW" />);
        expect(screen.getAllByRole('button')).toHaveLength(data.length);
        expect(screen.getByText('Monday')).toBeInTheDocument();
        expect(screen.getByText('Jan')).toBeInTheDocument();
        expect(screen.getByText('Dec')).toBeInTheDocument();
    });

    it('formats visible month and weekday axis labels', () => {
        wrap(
            <CalenderHeatmapChart
                data={data}
                year={2026}
                xAxisLabelFormatter={(label) => `${label}.`}
                yAxisLabelFormatter={(label) => label.slice(0, 3)}
            />
        );
        expect(screen.getByText('Jan.')).toBeInTheDocument();
        expect(screen.getByText('Mon')).toBeInTheDocument();
        expect(screen.getAllByRole('button', { name: /^Thursday,/ })).toHaveLength(2);
    });

    it('renders a custom row legend and applies cell appearance overrides', () => {
        wrap(
            <CalenderHeatmapChart
                data={data}
                year={2026}
                color="#C2130E"
                cornerRadius={4}
                legendLabels={['Critical', 'High', 'Medium', 'Low']}
            />
        );
        const rowLegend = document.querySelector('.BluiCalenderHeatmapChart-legend');
        expect(rowLegend).toHaveStyle({ paddingBottom: '8px', marginBottom: '4px' });
        expect(screen.getByText('Critical')).toHaveStyle({ fontSize: '16px', fontWeight: '400' });
        expect(screen.getByText('Low')).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /1\/1\/2026/ })).toHaveStyle({
            width: '100%',
            height: '100%',
            borderRadius: '4px',
        });
    });

    it('renders a clamped gradient legend and configured value range', () => {
        wrap(
            <CalenderHeatmapChart
                data={data}
                year={2026}
                legendStyle="gradient"
                valueRange={[0, 2000]}
                gradientBarWidth={21}
                unit="kW"
            />
        );
        const legend = document.querySelector('.BluiCalenderHeatmapChart-legend');
        expect(legend).toHaveTextContent('2,000');
        expect(legend).toHaveTextContent('0');
        expect(legend).toHaveStyle({ height: 'calc(100% - 23px)' });
        expect(legend?.firstElementChild).toHaveStyle({ width: '20px', borderRadius: '10px' });
        expect(legend?.parentElement).toHaveStyle({ gap: '40px' });
    });

    it('shows the matching date and value in the tooltip', () => {
        wrap(<CalenderHeatmapChart data={data} year={2026} tooltipValueLabel="Power" unit="kW" />);
        fireEvent.mouseEnter(screen.getByRole('button', { name: /4\/20\/2026/ }));
        expect(screen.getByRole('tooltip')).toHaveTextContent('20th April');
        expect(screen.getByRole('tooltip')).toHaveTextContent('Monday');
        expect(screen.getByRole('tooltip')).toHaveTextContent('Power');
        expect(screen.getByRole('tooltip')).toHaveTextContent('1,820');
    });

    it('renders the empty state when no values exist for the selected year', () => {
        wrap(<CalenderHeatmapChart data={data} year={2025} />);
        expect(screen.getByText('No Data Available')).toBeInTheDocument();
    });
});
