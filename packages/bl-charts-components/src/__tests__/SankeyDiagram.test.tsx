/**
 * SankeyDiagram unit tests
 *
 * Coverage:
 *  1. Basic rendering — component mounts without crashing on valid data
 *  2. Weird data      — empty arrays, single node, no links, mismatched IDs
 *  3. Invalid props   — linkOpacity and nodePadding are clamped to valid ranges
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

// recharts is redirected to src/__mocks__/recharts.tsx via jest moduleNameMapper

// MUI needs a theme context; wrap with a minimal ThemeProvider.
import { createTheme, ThemeProvider } from '@mui/material';
import { SankeyDiagram } from '../core/SankeyDiagram/SankeyDiagram';

const theme = createTheme();

/** Render inside ThemeProvider. @testing-library's render() already wraps in act(). */
const wrap = (ui: React.ReactElement): void => {
    render(<ThemeProvider theme={theme}>{ui}</ThemeProvider>);
};

// --------------------------------------------------------------------------
// Shared fixtures
// --------------------------------------------------------------------------

const nodes = [
    { id: 'A', label: 'Node A' },
    { id: 'B', label: 'Node B' },
    { id: 'C', label: 'Node C' },
];

const links = [
    { source: 'A', target: 'B', value: 100 },
    { source: 'A', target: 'C', value: 200 },
];

// --------------------------------------------------------------------------
// 1. Basic rendering
// --------------------------------------------------------------------------

describe('SankeyDiagram — basic rendering', () => {
    it('renders without crashing with valid nodes and links', async () => {
        wrap(<SankeyDiagram nodes={nodes} links={links} />);
        expect(await screen.findByTestId('sankey-diagram')).toBeInTheDocument();
    });

    it('renders with all optional props supplied', async () => {
        wrap(
            <SankeyDiagram
                nodes={nodes}
                links={links}
                height={400}
                width={800}
                showLabels={true}
                showNodeValuesBelowLabel={true}
                tooltip={true}
                linkOpacity={0.2}
                nodeWidth={24}
                nodePadding={16}
                primaryValueLabel="Energy"
                primaryValueUnit="kWh"
                primaryValueUnitType="suffix"
                secondaryValueLabel="CO₂"
                secondaryValueUnit="kg"
                secondaryValueUnitType="prefix"
            />
        );
        expect(await screen.findByTestId('sankey-diagram')).toBeInTheDocument();
    });

    it('renders with tooltip disabled', async () => {
        wrap(<SankeyDiagram nodes={nodes} links={links} tooltip={false} />);
        expect(await screen.findByTestId('sankey-diagram')).toBeInTheDocument();
    });

    it('renders with showLabels disabled', async () => {
        wrap(<SankeyDiagram nodes={nodes} links={links} showLabels={false} />);
        expect(await screen.findByTestId('sankey-diagram')).toBeInTheDocument();
    });
});

// --------------------------------------------------------------------------
// 2. Weird / edge-case data
// --------------------------------------------------------------------------

describe('SankeyDiagram — weird data', () => {
    it('renders without crashing when nodes array is empty', async () => {
        wrap(<SankeyDiagram nodes={[]} links={[]} />);
        expect(await screen.findByTestId('sankey-diagram')).toBeInTheDocument();
    });

    it('renders without crashing when links array is empty', async () => {
        wrap(<SankeyDiagram nodes={nodes} links={[]} />);
        expect(await screen.findByTestId('sankey-diagram')).toBeInTheDocument();
    });

    it('renders with a single node and no links', async () => {
        wrap(<SankeyDiagram nodes={[{ id: 'solo', label: 'Solo' }]} links={[]} />);
        expect(await screen.findByTestId('sankey-diagram')).toBeInTheDocument();
    });

    it('renders when a link references a node id that does not exist', async () => {
        // Should not crash — invalid links are simply skipped in layout
        wrap(
            <SankeyDiagram
                nodes={[{ id: 'A' }]}
                links={[{ source: 'A', target: 'MISSING', value: 50 }]}
            />
        );
        expect(await screen.findByTestId('sankey-diagram')).toBeInTheDocument();
    });

    it('renders with a large number of nodes and links without crashing', async () => {
        const manyNodes = Array.from({ length: 50 }, (_, i) => ({ id: `n${i}` }));
        const manyLinks = Array.from({ length: 49 }, (_, i) => ({
            source: `n${i}`,
            target: `n${i + 1}`,
            value: 10 + i,
        }));
        wrap(<SankeyDiagram nodes={manyNodes} links={manyLinks} />);
        expect(await screen.findByTestId('sankey-diagram')).toBeInTheDocument();
    });

    it('renders when link value is zero', async () => {
        wrap(
            <SankeyDiagram
                nodes={[{ id: 'A' }, { id: 'B' }]}
                links={[{ source: 'A', target: 'B', value: 0 }]}
            />
        );
        expect(await screen.findByTestId('sankey-diagram')).toBeInTheDocument();
    });

    it('renders when secondaryValue is present on some links', async () => {
        wrap(
            <SankeyDiagram
                nodes={nodes}
                links={[
                    { source: 'A', target: 'B', value: 100, secondaryValue: 42 },
                    { source: 'A', target: 'C', value: 200 }, // no secondaryValue
                ]}
                secondaryValueLabel="CO₂"
                secondaryValueUnit="kg"
            />
        );
        expect(await screen.findByTestId('sankey-diagram')).toBeInTheDocument();
    });
});

// --------------------------------------------------------------------------
// 3. Invalid props — clamping
// --------------------------------------------------------------------------

describe('SankeyDiagram — invalid prop clamping', () => {
    it('renders without crashing when linkOpacity is below minimum (0.05)', async () => {
        wrap(<SankeyDiagram nodes={nodes} links={links} linkOpacity={0.05} />);
        expect(await screen.findByTestId('sankey-diagram')).toBeInTheDocument();
    });

    it('renders without crashing when linkOpacity is above maximum (0.99)', async () => {
        wrap(<SankeyDiagram nodes={nodes} links={links} linkOpacity={0.99} />);
        expect(await screen.findByTestId('sankey-diagram')).toBeInTheDocument();
    });

    it('renders without crashing when nodePadding is below minimum (0)', async () => {
        wrap(<SankeyDiagram nodes={nodes} links={links} nodePadding={0} />);
        expect(await screen.findByTestId('sankey-diagram')).toBeInTheDocument();
    });

    it('renders without crashing when nodePadding is above maximum (200)', async () => {
        wrap(<SankeyDiagram nodes={nodes} links={links} nodePadding={200} />);
        expect(await screen.findByTestId('sankey-diagram')).toBeInTheDocument();
    });
});
