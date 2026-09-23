import { generateUtilityClass, generateUtilityClasses } from '@mui/material';

export type CalenderHeatmapChartClasses = {
    root: string;
    chartContainer: string;
    legend: string;
    tooltip: string;
    emptyState: string;
};

export type CalenderHeatmapChartClassKey = keyof CalenderHeatmapChartClasses;

export const getCalenderHeatmapChartUtilityClass = (slot: string): string =>
    generateUtilityClass('BluiCalenderHeatmapChart', slot);

const calenderHeatmapChartClasses: CalenderHeatmapChartClasses = generateUtilityClasses('BluiCalenderHeatmapChart', [
    'root',
    'chartContainer',
    'legend',
    'tooltip',
    'emptyState',
]);

export default calenderHeatmapChartClasses;
