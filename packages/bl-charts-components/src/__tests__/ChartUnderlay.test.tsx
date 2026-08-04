import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

jest.mock('recharts', (): Record<string, unknown> => ({
    ReferenceArea: ({
        y1,
        y2,
        x1,
        x2,
        fill,
        label,
    }: {
        y1?: number;
        y2?: number;
        x1?: number;
        x2?: number;
        fill?: string;
        label?: (props: { viewBox: { x: number; y: number } }) => React.ReactNode;
    }): JSX.Element => {
        const labelNode = typeof label === 'function' ? label({ viewBox: { x: 10, y: 20 } }) : null;

        return (
            <g
                data-testid="recharts-reference-area"
                data-y1={y1}
                data-y2={y2}
                data-x1={x1}
                data-x2={x2}
                data-fill={fill}
            >
                {labelNode}
            </g>
        );
    },
}));

import { ChartUnderlay } from '../components/ChartUnderlay/ChartUnderlay';

const customLowerIcon = <svg data-testid="custom-lower-icon" />;
const customMiddleIcon = <svg data-testid="custom-middle-icon" />;
const customUpperIcon = <svg data-testid="custom-upper-icon" />;

describe('ChartUnderlay', () => {
    it('renders nothing when fewer than two thresholds are provided', () => {
        const { container } = render(<ChartUnderlay orientation="horizontal" thresholds={[30]} />);

        expect(container).toBeEmptyDOMElement();
    });

    it('renders horizontal bands and custom icons', () => {
        render(
            <ChartUnderlay
                orientation="horizontal"
                thresholds={[30, 60]}
                lowerIcon={customLowerIcon}
                middleIcon={customMiddleIcon}
                upperIcon={customUpperIcon}
            />
        );

        const referenceAreas = screen.getAllByTestId('recharts-reference-area');

        expect(referenceAreas).toHaveLength(3);
        expect(referenceAreas[0]).toHaveAttribute('data-y2', '60');
        expect(referenceAreas[1]).toHaveAttribute('data-y1', '30');
        expect(referenceAreas[1]).toHaveAttribute('data-y2', '60');
        expect(referenceAreas[2]).toHaveAttribute('data-y1', '30');
        expect(screen.getByTestId('custom-lower-icon')).toBeInTheDocument();
        expect(screen.getByTestId('custom-middle-icon')).toBeInTheDocument();
        expect(screen.getByTestId('custom-upper-icon')).toBeInTheDocument();
    });

    it('renders vertical bands with default icons', () => {
        render(<ChartUnderlay orientation="vertical" thresholds={['Feb', 'Apr']} />);

        const referenceAreas = screen.getAllByTestId('recharts-reference-area');

        expect(referenceAreas).toHaveLength(3);
        expect(referenceAreas[0]).toHaveAttribute('data-x2', 'Feb');
        expect(referenceAreas[1]).toHaveAttribute('data-x1', 'Feb');
        expect(referenceAreas[1]).toHaveAttribute('data-x2', 'Apr');
        expect(referenceAreas[2]).toHaveAttribute('data-x1', 'Apr');
    });
});
