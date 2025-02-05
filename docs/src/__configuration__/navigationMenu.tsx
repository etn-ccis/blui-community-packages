import React from "react";
import { RouteProps, Outlet } from "react-router";
import {
  ComponentPreviewPage,
  HomePage,
  MarkdownPage,
} from "../components/pages";

// Site markdown docs
import AllComponents from '../componentDocs/allComponents.mdx';
import Overview from '../componentDocs/overview.mdx';


// Examples markdown
import BarChartExamples from "../componentDocs/BarCharts/markdown/BarChartExamples.mdx";
import LineChartExamples from "../componentDocs/LineCharts/markdown/LineChartExamples.mdx";
import PieChartExamples from "../componentDocs/PieCharts/markdown/PieChartExamples.mdx";
import DynamicDataSelectorExamples from "../componentDocs/DataGranularity/markdown/DynamicDataSelectorExamples.mdx";

// API Docs markdown
import APIDocs from '../componentDocs/markdown/APIDocs.mdx';

// Playground components
import { PlaygroundComponent } from '../componentDocs/playground';

export type RouteConfig = Omit<RouteProps, "children"> & {
  title: string;
  icon?: JSX.Element;
  pages?: RouteConfig[];
  children?: RouteConfig[];
  hidden?: boolean;
};

export const pageDefinitions: RouteConfig[] = [
  {
    title: "Home",
    path: "/",
    element: <HomePage />,
    hidden: true,
  },
  {
    title: "Overview",
    path: "/overview/",
    element: <Outlet />,
    pages: [
      {
        title: "Brightlayer Charts",
        path: "bl-charts",
        element: (
          <MarkdownPage title={"Brightlayer Charts"} markdown={AllComponents} />
        ),
      },
    ],
  },
  {
    title: "Components",
    path: "/components/",
    element: <Outlet />,
    pages: [
      {
        title: "All Components",
        path: "component-catalog",
        element: <MarkdownPage title={"Components"} markdown={AllComponents} />,
      },
      {
        title: "Bar Charts",
        path: "",
        pages: [
            {
                title: 'About BLUI Community',
                path: 'about-blui-community',
                element: <MarkdownPage title={'Overview'} markdown={Overview} />,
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
                title: 'Brightlayer Charts',
                path: 'charts/',
                pages: [
                    {
                        title: 'Bar Charts',
                        path: 'bar-charts/',
                        pages: [
                            {
                                title: 'Simple Bar Chart',
                                path: 'simplebarchart',
                                element: <ComponentPreviewPage title={'Simple Bar Chart'} />,
                                children: [
                                    {
                                        title: 'examples',
                                        path: 'examples',
                                        element: <BarChartExamples section="Simple_Bar_Chart"/>,
                                    },
                                    {
                                        title: 'API Docs',
                                        path: 'api-docs',
                                        element: <APIDocs />,
                                    },
                                    {
                                        title: 'playground',
                                        path: 'playground',
                                        element: <PlaygroundComponent />,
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
                                        element: <BarChartExamples section="Paired_Bar_Chart"/>,
                                    },
                                    {
                                        title: 'API Docs',
                                        path: 'api-docs',
                                        element: <APIDocs />,
                                    },
                                    {
                                        title: 'playground',
                                        path: 'playground',
                                        element: <PlaygroundComponent />,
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
                                        element: <BarChartExamples section="Stacked_Bar_Chart"/>,
                                    },
                                    {
                                        title: 'API Docs',
                                        path: 'api-docs',
                                        element: <APIDocs />,
                                    },
                                    {
                                        title: 'playground',
                                        path: 'playground',
                                        element: <PlaygroundComponent />,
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
                                        element: <BarChartExamples section="Negative_Stacked_Bar_Chart"/>,
                                    },
                                    {
                                        title: 'API Docs',
                                        path: 'api-docs',
                                        element: <APIDocs />,
                                    },
                                    {
                                        title: 'playground',
                                        path: 'playground',
                                        element: <PlaygroundComponent />,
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
                                        element: <BarChartExamples section="Interactive_Legend_Bar_Chart"/>,
                                    },
                                    {
                                        title: 'API Docs',
                                        path: 'api-docs',
                                        element: <APIDocs />,
                                    },
                                    {
                                        title: 'playground',
                                        path: 'playground',
                                        element: <PlaygroundComponent />,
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
                                        element: <BarChartExamples section="Bar_Chart_with_Reference_Line"/>,
                                    },
                                    {
                                        title: 'API Docs',
                                        path: 'api-docs',
                                        element: <APIDocs />,
                                    },
                                    {
                                        title: 'playground',
                                        path: 'playground',
                                        element: <PlaygroundComponent />,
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
                                        element: <BarChartExamples section="Bar_Chart_with_Full_Configuration"/>,
                                    },
                                    {
                                        title: 'API Docs',
                                        path: 'api-docs',
                                        element: <APIDocs />,
                                    },
                                    {
                                        title: 'playground',
                                        path: 'playground',
                                        element: <PlaygroundComponent />,
                                    },
                                ],
                            },
                        ]
                    },
                    {
                        title: 'Line Charts',
                        path: 'line-charts/',
                        pages: [
                            {
                                title: 'Simple Line Chart',
                                path: 'simplelinechart/',
                                element: <ComponentPreviewPage title={'Simple Line Chart'} />,
                                children: [
                                    {
                                        title: 'examples',
                                        path: 'examples',
                                        element: <LineChartExamples section="Simple_Line_Chart"/>,
                                    },
                                    {
                                        title: 'API Docs',
                                        path: 'api-docs',
                                        element: <APIDocs />,
                                    },
                                    {
                                        title: 'playground',
                                        path: 'playground',
                                        element: <PlaygroundComponent />,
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
                                        element: <LineChartExamples section="Interactive_Legend_Line_Chart"/>,
                                    },
                                    {
                                        title: 'API Docs',
                                        path: 'api-docs',
                                        element: <APIDocs />,
                                    },
                                    {
                                        title: 'playground',
                                        path: 'playground',
                                        element: <PlaygroundComponent />,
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
                                        element: <LineChartExamples section="Line_Chart_with_Horizontal_Underlay"/>,
                                    },
                                    {
                                        title: 'API Docs',
                                        path: 'api-docs',
                                        element: <APIDocs />,
                                    },
                                    {
                                        title: 'playground',
                                        path: 'playground',
                                        element: <PlaygroundComponent />,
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
                                        element: <LineChartExamples section="Line_Chart_with_Vertical_Underlay"/>,
                                    },
                                    {
                                        title: 'API Docs',
                                        path: 'api-docs',
                                        element: <APIDocs />,
                                    },
                                    {
                                        title: 'playground',
                                        path: 'playground',
                                        element: <PlaygroundComponent />,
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
                                        element: <LineChartExamples section="Line_Chart_with_Full_Configuration"/>,
                                    },
                                    {
                                        title: 'API Docs',
                                        path: 'api-docs',
                                        element: <APIDocs />,
                                    },
                                    {
                                        title: 'playground',
                                        path: 'playground',
                                        element: <PlaygroundComponent />,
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
                                        element: <LineChartExamples section="Predictive_Line_Chart"/>,
                                    },
                                    {
                                        title: 'API Docs',
                                        path: 'api-docs',
                                        element: <APIDocs />,
                                    },
                                    {
                                        title: 'playground',
                                        path: 'playground',
                                        element: <PlaygroundComponent />,
                                    },
                                ],
                            },
                            {
                                title: 'Predictive Line Chart With Full Config',
                                path: 'predictivelinechartfullconfig/',
                                element: <ComponentPreviewPage title={'Predictive Line Chart With Full Configuration'} />,
                                children: [
                                    {
                                        title: 'examples',
                                        path: 'examples',
                                        element: <LineChartExamples section="Predictive_Line_Chart_with_Full_Configuration"/>,
                                    },
                                    {
                                        title: 'API Docs',
                                        path: 'api-docs',
                                        element: <APIDocs />,
                                    },
                                    {
                                        title: 'playground',
                                        path: 'playground',
                                        element: <PlaygroundComponent />,
                                    },
                                ],
                            },
                        ]
                    },
                    {
                        title: 'Pie Charts',
                        path: 'pie-charts/',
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
                                        element: <APIDocs />,
                                    },
                                    {
                                        title: 'playground',
                                        path: 'playground',
                                        element: <PlaygroundComponent />,
                                    },
                                ],
                            },
                        ]
                    },
                    {
                        title: 'Shared',
                        path: 'shared/',
                        pages: [
                            {
                                title: 'Data Granularity',
                                path: 'data-granularity/',
                                pages: [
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
                                                element: <APIDocs />,
                                            },
                                            {
                                                title: 'playground',
                                                path: 'playground',
                                                element: <PlaygroundComponent />,
                                            },
                                        ],
                                    },
                                ]
                            },
                        ],
                    }
                ],
            },
        ],
    },
    
];
