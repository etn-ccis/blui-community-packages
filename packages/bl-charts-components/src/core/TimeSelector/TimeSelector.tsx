import React from 'react';
import { ToggleButton, ToggleButtonGroup, Box } from '@mui/material';
import { TimeSelectorProps } from './types';

export const TimeSelector: React.FC<TimeSelectorProps> = (props) => {
    const { graphWidth = 900, searchCurrent = false, setSearchCurrent, granularity, setGranularity } = props;

    const handleGranularityChange = (
        _: React.MouseEvent<HTMLElement>,
        newGranularity: 'day' | 'week' | 'month' | 'year' | null
    ): void => {
        if (newGranularity !== null) {
            setGranularity?.(newGranularity);
        }
    };

    const handleCurrentChange = (_: React.MouseEvent<HTMLElement>, newCurrent: boolean | null): void => {
        if (newCurrent !== null) {
            setSearchCurrent?.(newCurrent);
        }
    };

    const renderToggleButton = (value: string | boolean, label: string, isLast = false): JSX.Element => (
        <ToggleButton
            value={value}
            aria-label={label.toLowerCase()}
            sx={{
                padding: '8.5px 12px',
                textTransform: 'capitalize',
                fontFamily: 'Open Sans',
                fontStyle: 'normal',
                fontWeight: 400,
                fontSize: '14px',
                lineHeight: '19px',
                border: '1px solid #007BC1',
                borderWidth: isLast ? '0 0 0 1px' : '0 1px 0 0',
                borderRadius: '0',
                // Use doubled `&&` specificity so the custom colors win over
                // MUI's ToggleButton defaults — otherwise MUI overrides the
                // unselected text color in dark mode (gray) instead of blue.
                '&&': {
                    borderColor: '#007BC1',
                    color: '#007BC1',
                },
                '&&.Mui-selected': {
                    backgroundColor: '#007BC1',
                    color: '#FFFFFF',
                },
                '&&.Mui-selected:hover': {
                    backgroundColor: '#005f91',
                    color: '#FFFFFF',
                },
            }}
        >
            {label}
        </ToggleButton>
    );

    return (
        <Box sx={{ display: 'flex' }}>
            <Box>
                <ToggleButtonGroup
                    value={searchCurrent}
                    exclusive
                    onChange={handleCurrentChange}
                    aria-label="current selection"
                    sx={{
                        border: '1px solid #007BC1',
                        borderRadius: '4px',
                        boxSizing: 'border-box',
                        height: '40px',
                        overflow: 'hidden',
                    }}
                >
                    {renderToggleButton(false, 'Full')}
                    {renderToggleButton(true, 'Partial', true)}
                </ToggleButtonGroup>
            </Box>
            <Box
                sx={{
                    width: graphWidth - 315,
                    display: 'flex',
                    justifyContent: 'flex-end',
                }}
            >
                <ToggleButtonGroup
                    value={granularity}
                    exclusive
                    onChange={handleGranularityChange}
                    aria-label="granularity selection"
                    sx={{
                        border: '1px solid #007BC1',
                        borderRadius: '4px',
                        boxSizing: 'border-box',
                        height: '40px',
                        overflow: 'hidden',
                    }}
                >
                    {['day', 'week', 'month', 'year'].map((value, index, array) =>
                        renderToggleButton(
                            value,
                            value.charAt(0).toUpperCase() + value.slice(1),
                            index === array.length - 1
                        )
                    )}
                </ToggleButtonGroup>
            </Box>
        </Box>
    );
};
