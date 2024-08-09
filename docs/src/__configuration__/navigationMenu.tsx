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
// import ChipExamples from '../componentDocs/Chip/markdown/ChipExamples.mdx';
// import CollapsibleHeaderLayoutExamples from '../componentDocs/CollapsibleHeaderLayout/markdown/CollapsibleHeaderLayoutExamples.mdx';
// import DrawerExamples from '../componentDocs/Drawer/markdown/DrawerExamples.mdx';
// import DrawerHeaderExamples from '../componentDocs/DrawerHeader/markdown/DrawerHeaderExamples.mdx';
// import DrawerSubheaderExamples from '../componentDocs/DrawerSubheader/markdown/DrawerSubheaderExamples.mdx';
// import DrawerBodyExamples from '../componentDocs/DrawerBody/markdown/DrawerBodyExamples.mdx';
// import DrawerNavGroupExamples from '../componentDocs/DrawerNavGroup/markdown/DrawerNavGroupExamples.mdx';
// import DrawerFooterExamples from '../componentDocs/DrawerFooter/markdown/DrawerFooterExamples.mdx';
// import DrawerNavItemExamples from '../componentDocs/DrawerNavItem/markdown/DrawerNavItemExamples.mdx';
// import EmptyStateExamples from '../componentDocs/EmptyState/markdown/EmptyStateExamples.mdx';
// import GradeExamples from '../componentDocs/Grade/markdown/GradeExamples.mdx';
// import HeaderExamples from '../componentDocs/Header/markdown/HeaderExamples.mdx';
// import HeroExamples from '../componentDocs/Hero/markdown/HeroExamples.mdx';
// import IconsExamples from '../componentDocs/Icons/markdown/IconsExamples.mdx';
// import IconSwitchExamples from '../componentDocs/IconSwitch/markdown/IconSwitchExamples.mdx';
// import InfoListItemExamples from '../componentDocs/InfoListItem/markdown/InfoListItemExamples.mdx';
// import ListItemTagExamples from '../componentDocs/ListItemTag/markdown/ListItemTagExamples.mdx';
// import MobileStepperExamples from '../componentDocs/MobileStepper/markdown/MobileStepperExamples.mdx';
// import OverlineExamples from '../componentDocs/Overline/markdown/OverlineExamples.mdx';
// import ScoreCardExamples from '../componentDocs/ScoreCard/markdown/ScoreCardExamples.mdx';
// import SpacerExamples from '../componentDocs/Spacer/markdown/SpacerExamples.mdx';
// import UserMenuExamples from '../componentDocs/UserMenu/markdown/UserMenuExamples.mdx';

// API Docs markdown
import ChannelValueAPIDocs from '../componentDocs/ChannelValue/markdown/ChannelValueAPIDocs.mdx';
// import ChipAPIDocs from '../componentDocs/Chip/markdown/ChipAPIDocs.mdx';
// import CollapsibleHeaderAPIDocs from '../componentDocs/CollapsibleHeaderLayout/markdown/CollapsibleHeaderLayoutAPIDocs.mdx';
// import DrawerAPIDocs from '../componentDocs/Drawer/markdown/DrawerAPIDocs.mdx';
// import DrawerHeaderAPIDocs from '../componentDocs/DrawerHeader/markdown/DrawerHeaderAPIDocs.mdx';
// import DrawerSubheaderAPIDocs from '../componentDocs/DrawerSubheader/markdown/DrawerSubheaderAPIDocs.mdx';
// import DrawerBodyAPIDocs from '../componentDocs/DrawerBody/markdown/DrawerBodyAPIDocs.mdx';
// import DrawerNavGroupAPIDocs from '../componentDocs/DrawerNavGroup/markdown/DrawerNavGroupAPIDocs.mdx';
// import DrawerFooterAPIDocs from '../componentDocs/DrawerFooter/markdown/DrawerFooterAPIDocs.mdx';
// import DrawerNavItemAPIDocs from '../componentDocs/DrawerNavItem/markdown/DrawerNavItemAPIDocs.mdx';
// import EmptyStateAPIDocs from '../componentDocs/EmptyState/markdown/EmptyStateAPIDocs.mdx';
// import GradeAPIDocs from '../componentDocs/Grade/markdown/GradeAPIDocs.mdx';
// import HeaderAPIDocs from '../componentDocs/Header/markdown/HeaderAPIDocs.mdx';
// import HeroAPIDocs from '../componentDocs/Hero/markdown/HeroAPIDocs.mdx';
// import IconsAPIDocs from '../componentDocs/Icons/markdown/IconsAPIDocs.mdx';
// import IconSwitchAPIDocs from '../componentDocs/IconSwitch/markdown/IconSwitchAPIDocs.mdx';
// import InfoListItemAPIDocs from '../componentDocs/InfoListItem/markdown/InfoListItemAPIDocs.mdx';
// import ListItemTagAPIDocs from '../componentDocs/ListItemTag/markdown/ListItemTagAPIDocs.mdx';
// import MobileStepperAPIDocs from '../componentDocs/MobileStepper/markdown/MobileStepperAPIDocs.mdx';
// import OverlineAPIDocs from '../componentDocs/Overline/markdown/OverlineAPIDocs.mdx';
// import ScoreCardAPIDocs from '../componentDocs/ScoreCard/markdown/ScoreCardAPIDocs.mdx';
// import SpacerAPIDocs from '../componentDocs/Spacer/markdown/SpacerAPIDocs.mdx';
// import UserMenuAPIDocs from '../componentDocs/UserMenu/markdown/UserMenuAPIDocs.mdx';

// Playground components
import { ChannelValuePlaygroundComponent } from '../componentDocs/ChannelValue/playground';
// import { DrawerPlaygroundComponent } from '../componentDocs/Drawer/playground';
// import { EmptyStatePlaygroundComponent } from '../componentDocs/EmptyState/playground';
// import { HeroPlaygroundComponent } from '../componentDocs/Hero/playground';
// import { GradePlaygroundComponent } from '../componentDocs/Grade/playground';
// import { ChipPlaygroundComponent } from '../componentDocs/Chip/playground/PlaygroundPage';
// import { DrawerHeaderPlaygroundComponent } from '../componentDocs/DrawerHeader/playground/PlaygroundPage';
// import { ScoreCardPlaygroundComponent } from '../componentDocs/ScoreCard/playground';
// import { ListItemTagPlaygroundComponent } from '../componentDocs/ListItemTag/playground';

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
                        title: 'Stacked Bar Chart',
                        path: 'stackedbarchart/',
                        element: <ComponentPreviewPage title={'Stacked Bar Chart'} />,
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
                        title: 'Negative Stacked Bar Chart',
                        path: 'negativebarchart/',
                        element: <ComponentPreviewPage title={'Negative Stacked Bar Chart'} />,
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
                        title: 'Interactive Legend',
                        path: 'interactivelegendbar/',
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
                        title: 'Custom Y-Axis',
                        path: 'customyaxis/',
                        element: <ComponentPreviewPage title={'With Custom Y-Axis'} />,
                        children: [
                            {
                                title: 'examples',
                                path: 'examples',
                                // element: <ChannelValueExamples />,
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
                        path: 'fullconfigbar/',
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
                        title: 'Custom Axis',
                        path: 'customaxis/',
                        element: <ComponentPreviewPage title={'With Custom Axis'} />,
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
                        title: 'Custom Underlay',
                        path: 'customunderlay/',
                        element: <ComponentPreviewPage title={'With Custom Underlay'} />,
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
                ]
            },
        ],
    }
];
