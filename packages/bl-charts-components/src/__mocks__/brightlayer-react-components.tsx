import React from 'react';

// Manual mock for @brightlayer-ui/react-components — the package is a peer
// dependency that is not installed in this workspace, so tests map its imports
// here. Only ChannelValue is used by the chart components; it renders the value
// (with optional unit) as plain text, which is enough for jsdom assertions.
export const ChannelValue = ({
    value,
    units,
    prefix,
}: {
    value?: React.ReactNode;
    units?: string;
    prefix?: boolean;
    [key: string]: unknown;
}): JSX.Element => (
    <span data-testid="channel-value">
        {prefix && units ? units : null}
        {value}
        {!prefix && units ? units : null}
    </span>
);

export const EmptyState = ({
    title,
    description,
    icon,
}: {
    title?: React.ReactNode;
    description?: React.ReactNode;
    icon?: React.ReactNode;
}): JSX.Element => (
    <div data-testid="empty-state">
        {icon}
        <span>{title}</span>
        <span>{description}</span>
    </div>
);
