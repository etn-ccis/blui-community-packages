import React from 'react';
import { RouteProps, Outlet } from 'react-router';
import { ComponentPreviewPage, HomePage, MarkdownPage } from '../components/pages';

// Site markdown docs
import AllComponents from '../componentDocs/allComponents.mdx';

// Examples markdown
import ChannelValueExamples from '../componentDocs/ChannelValue/markdown/ChannelValueExamples.mdx';
import BarChartExamples from '../componentDocs/BarCharts/markdown/BarChartExamples.mdx';
import LineChartExamples from '../componentDocs/LineCharts/markdown/LineChartExamples.mdx';
import PieChartExamples from '../componentDocs/PieCharts/markdown/PieChartExamples.mdx';
import TimeSelectorExamples from '../componentDocs/DataGranularity/markdown/TimeSelectorExamples.mdx';
import DynamicDataSelectorExamples from '../componentDocs/DataGranularity/markdown/DynamicDataSelectorExamples.mdx';

// API Docs markdown
import ChannelValueAPIDocs from '../componentDocs/ChannelValue/markdown/ChannelValueAPIDocs.mdx';

// Playground components
import { ChannelValuePlaygroundComponent } from '../componentDocs/ChannelValue/playground';

export type RouteConfig = Omit<RouteProps, 'children'> & {
    title: string;
    icon?: JSX.Element;
    pages?: RouteConfig[];
    children?: RouteConfig[];
    hidden?: boolean;
};

export const pageDefinitions: RouteConfig[] = [
    {
        title: 'Home',
        path: '/',
        element: <HomePage />,
        hidden: true,
    },
    {
        title: 'Overview',
        path: '/overview/',
        element: <Outlet />,
        pages: [
            {
                title: 'Brightlayer Charts',
                path: 'bl-charts',
                element: <MarkdownPage title={'Brightlayer Charts'} markdown={AllComponents} />,
            },
        ]
    },
    {
        title: 'Components',
        path: '/components/',
        element: <Outlet />,
        pages: [
            {
                title: 'All Components',
                path: 'component-catalog',
                element: <MarkdownPage title={'Components'} markdown={AllComponents} />,
            },
            {
                title: 'Bar Charts',
                path: '',
                pages: [
                    {
                        title: 'Simple Bar Chart',
                        path: 'simplebarchart/',
                        element: <ComponentPreviewPage title={'Simple Bar Chart'} />,
                        children: [
                            {
                                title: 'examples',
                                path: 'examples',
                                element: <BarChartExamples />,
                            },
                            {
                                title: 'API Docs',
                                path: 'api-docs',
                                element: <ChannelValueAPIDocs />,
                            },
                            {
                                title: 'playground',
                                path: 'playground',
                                element: <ChannelValuePlaygroundComponent />,
                            },
                        ],
                    },
                    {
                        title: 'Paired Bar Chart',
                        path: 'pairedbarchart/',
                        element: <ComponentPreviewPage title={'Paired Bar Chart'} />,
                        children: [
                            {
                                title: 'examples',
                                path: 'examples',
                                element: <BarChartExamples />,
                            },
                            {
                                title: 'API Docs',
                                path: 'api-docs',
                                element: <ChannelValueAPIDocs />,
                            },
                            {
                                title: 'playground',
                                path: 'playground',
                                element: <ChannelValuePlaygroundComponent />,
                            },
                        ],
                    },
                    {
                        title: 'Stacked Bar Chart',
                        path: 'stackedbarchart/',
                        element: <ComponentPreviewPage title={'Stacked Bar Chart'} />,
                        children: [
                            {
                                title: 'examples',
                                path: 'examples',
                                element: <BarChartExamples />,
                            },
                            {
                                title: 'API Docs',
                                path: 'api-docs',
                                element: <ChannelValueAPIDocs />,
                            },
                            {
                                title: 'playground',
                                path: 'playground',
                                element: <ChannelValuePlaygroundComponent />,
                            },
                        ],
                    },
                    {
                        title: 'Negative Stacked Bar Chart',
                        path: 'negativebarchart/',
                        element: <ComponentPreviewPage title={'Negative Stacked Bar Chart'} />,
                        children: [
                            {
                                title: 'examples',
                                path: 'examples',
                                element: <BarChartExamples />,
                            },
                            {
                                title: 'API Docs',
                                path: 'api-docs',
                                element: <ChannelValueAPIDocs />,
                            },
                            {
                                title: 'playground',
                                path: 'playground',
                                element: <ChannelValuePlaygroundComponent />,
                            },
                        ],
                    },
                    {
                        title: 'Interactive Legend',
                        path: 'interactivelegendbar/',
                        element: <ComponentPreviewPage title={'With Interactive Legend'} />,
                        children: [
                            {
                                title: 'examples',
                                path: 'examples',
                                element: <BarChartExamples />,
                            },
                            {
                                title: 'API Docs',
                                path: 'api-docs',
                                element: <ChannelValueAPIDocs />,
                            },
                            {
                                title: 'playground',
                                path: 'playground',
                                element: <ChannelValuePlaygroundComponent />,
                            },
                        ],
                    },
                    {
                        title: 'Reference Line',
                        path: 'referenceline/',
                        element: <ComponentPreviewPage title={'With Reference Line'} />,
                        children: [
                            {
                                title: 'examples',
                                path: 'examples',
                                element: <BarChartExamples />,
                            },
                            {
                                title: 'API Docs',
                                path: 'api-docs',
                                element: <ChannelValueAPIDocs />,
                            },
                            {
                                title: 'playground',
                                path: 'playground',
                                element: <ChannelValuePlaygroundComponent />,
                            },
                        ],
                    },
                    {
                        title: 'Full Configuration',
                        path: 'fullconfigbar/',
                        element: <ComponentPreviewPage title={'With Full Configuration'} />,
                        children: [
                            {
                                title: 'examples',
                                path: 'examples',
                                element: <BarChartExamples />,
                            },
                            {
                                title: 'API Docs',
                                path: 'api-docs',
                                element: <ChannelValueAPIDocs />,
                            },
                            {
                                title: 'playground',
                                path: 'playground',
                                element: <ChannelValuePlaygroundComponent />,
                            },
                        ],
                    },
                ]
            },
            {
                title: 'Line Charts',
                path: '',
                pages: [
                    {
                        title: 'Simple Line Chart',
                        path: 'simplelinechart/',
                        element: <ComponentPreviewPage title={'Simple Line Chart'} />,
                        children: [
                            {
                                title: 'examples',
                                path: 'examples',
                                element: <LineChartExamples />,
                            },
                            {
                                title: 'API Docs',
                                path: 'api-docs',
                                element: <ChannelValueAPIDocs />,
                            },
                            {
                                title: 'playground',
                                path: 'playground',
                                element: <ChannelValuePlaygroundComponent />,
                            },
                        ],
                    },
                    {
                        title: 'Interactive Legend',
                        path: 'interactivelegendline/',
                        element: <ComponentPreviewPage title={'With Interactive Legend'} />,
                        children: [
                            {
                                title: 'examples',
                                path: 'examples',
                                element: <ChannelValueExamples />,
                            },
                            {
                                title: 'API Docs',
                                path: 'api-docs',
                                element: <ChannelValueAPIDocs />,
                            },
                            {
                                title: 'playground',
                                path: 'playground',
                                element: <ChannelValuePlaygroundComponent />,
                            },
                        ],
                    },
                    {
                        title: 'Horizontal Underlay',
                        path: 'horizontalunderlay/',
                        element: <ComponentPreviewPage title={'With Horizontal Underlay'} />,
                        children: [
                            {
                                title: 'examples',
                                path: 'examples',
                                element: <ChannelValueExamples />,
                            },
                            {
                                title: 'API Docs',
                                path: 'api-docs',
                                element: <ChannelValueAPIDocs />,
                            },
                            {
                                title: 'playground',
                                path: 'playground',
                                element: <ChannelValuePlaygroundComponent />,
                            },
                        ],
                    },
                    {
                        title: 'Vertical Underlay',
                        path: 'verticalunderlay/',
                        element: <ComponentPreviewPage title={'With Vertical Underlay'} />,
                        children: [
                            {
                                title: 'examples',
                                path: 'examples',
                                element: <ChannelValueExamples />,
                            },
                            {
                                title: 'API Docs',
                                path: 'api-docs',
                                element: <ChannelValueAPIDocs />,
                            },
                            {
                                title: 'playground',
                                path: 'playground',
                                element: <ChannelValuePlaygroundComponent />,
                            },
                        ],
                    },
                    {
                        title: 'Full Configuration',
                        path: 'fullconfigline/',
                        element: <ComponentPreviewPage title={'With Full Configuration'} />,
                        children: [
                            {
                                title: 'examples',
                                path: 'examples',
                                element: <ChannelValueExamples />,
                            },
                            {
                                title: 'API Docs',
                                path: 'api-docs',
                                element: <ChannelValueAPIDocs />,
                            },
                            {
                                title: 'playground',
                                path: 'playground',
                                element: <ChannelValuePlaygroundComponent />,
                            },
                        ],
                    },
                    {
                        title: 'Predictive Line Chart',
                        path: 'predictivelinechart/',
                        element: <ComponentPreviewPage title={'Predictive Line Chart'} />,
                        children: [
                            {
                                title: 'examples',
                                path: 'examples',
                                element: <ChannelValueExamples />,
                            },
                            {
                                title: 'API Docs',
                                path: 'api-docs',
                                element: <ChannelValueAPIDocs />,
                            },
                            {
                                title: 'playground',
                                path: 'playground',
                                element: <ChannelValuePlaygroundComponent />,
                            },
                        ],
                    },
                    {
                        title: 'Predictive Line Chart With Full Config',
                        path: 'predictivelinechart/',
                        element: <ComponentPreviewPage title={'Predictive Line Chart'} />,
                        children: [
                            {
                                title: 'examples',
                                path: 'examples',
                                element: <ChannelValueExamples />,
                            },
                            {
                                title: 'API Docs',
                                path: 'api-docs',
                                element: <ChannelValueAPIDocs />,
                            },
                            {
                                title: 'playground',
                                path: 'playground',
                                element: <ChannelValuePlaygroundComponent />,
                            },
                        ],
                    },
                ]
            },
            {
                title: 'Pie Charts',
                path: '',
                pages: [
                    {
                        title: 'Simple Pie Chart',
                        path: 'simplepiechart/',
                        element: <ComponentPreviewPage title={'Simple Pie Chart'} />,
                        children: [
                            {
                                title: 'examples',
                                path: 'examples',
                                element: <PieChartExamples />,
                            },
                            {
                                title: 'API Docs',
                                path: 'api-docs',
                                element: <ChannelValueAPIDocs />,
                            },
                            {
                                title: 'playground',
                                path: 'playground',
                                element: <ChannelValuePlaygroundComponent />,
                            },
                        ],
                    },
                ]
            },
        ],
    },
    {
        title: 'Shared',
        path: '/shared/',
        element: <Outlet />,
        pages: [
            {
                title: 'Data Granularity',
                path: '',
                pages: [
                    {
                        title: 'Time Selector',
                        path: 'timeselector/',
                        element: <ComponentPreviewPage title={'Time Selector'} />,
                        children: [
                            {
                                title: 'examples',
                                path: 'examples',
                                element: <TimeSelectorExamples />,
                            },
                            {
                                title: 'API Docs',
                                path: 'api-docs',
                                element: <ChannelValueAPIDocs />,
                            },
                            {
                                title: 'playground',
                                path: 'playground',
                                element: <ChannelValuePlaygroundComponent />,
                            },
                        ],
                    },
                    {
                        title: 'Dynamic Data Selector',
                        path: 'dynamicdataselector/',
                        element: <ComponentPreviewPage title={'Dynamic Data Selector'} />,
                        children: [
                            {
                                title: 'examples',
                                path: 'examples',
                                element: <DynamicDataSelectorExamples />,
                            },
                            {
                                title: 'API Docs',
                                path: 'api-docs',
                                element: <ChannelValueAPIDocs />,
                            },
                            {
                                title: 'playground',
                                path: 'playground',
                                element: <ChannelValuePlaygroundComponent />,
                            },
                        ],
                    },
                ]
            },
        ],
    }
];
