import React from 'react';
import { RouteProps, Outlet } from 'react-router';
import { ComponentPreviewPage, HomePage, MarkdownPage } from '../components/pages';

// Site markdown docs
import Overview from '../componentDocs/overview.mdx';


// Examples markdown
import BarChartExamples from '../componentDocs/BarCharts/markdown/BarChartExamples.mdx';
import BarChartAPIDocs from '../componentDocs/BarCharts/markdown/BarChartAPIDocs.mdx';
import LineChartAPIDocs from '../componentDocs/LineCharts/markdown/LineChartAPIDocs.mdx';
import PieChartAPIDocs from '../componentDocs/PieCharts/markdown/PieChartAPIDocs.mdx';
import LineChartExamples from '../componentDocs/LineCharts/markdown/LineChartExamples.mdx';
import PieChartExamples from '../componentDocs/PieCharts/markdown/PieChartExamples.mdx';
import DynamicDataSelectorExamples from '../componentDocs/DataGranularity/markdown/DynamicDataSelectorExamples.mdx';
import AccountVerification from '../emailTemplateDocs/AccountVerification.mdx';
import InviteUsers from '../emailTemplateDocs/InviteUsers.mdx';
import Validation from '../emailTemplateDocs/Validation.mdx';
import ForgotPassword from '../emailTemplateDocs/ForgotPassword.mdx';   
import EmailVerification from '../emailTemplateDocs/EmailVerification.mdx';
import EventClearedNotification from '../emailTemplateDocs/EventClearedNotification.mdx';
import EventStartNotification from '../emailTemplateDocs/EventStartNotification.mdx';
import ServiceRequestNotification from '../emailTemplateDocs/ServiceRequestNotification.mdx';
import PredictionEvent from '../emailTemplateDocs/PredictionEvent.mdx';
import Registration from '../emailTemplateDocs/Registration.mdx';   
// API Docs markdown
import APIDocs from '../componentDocs/markdown/APIDocs.mdx';

// Playground components
import { PlaygroundComponent } from '../componentDocs/playground';
import { BarChartPlaygroundComponent } from '../componentDocs/BarCharts/playground';
import { LineChartPlaygroundComponent } from '../componentDocs/LineCharts/playground';
import { PieChartPlaygroundComponent } from '../componentDocs/PieCharts/playground';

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
                title: 'About BLUI Community',
                path: 'about-blui-community',
                element: <MarkdownPage title={'Overview'} markdown={Overview} />,
            },
        ]
    },
    {
        title: 'Packages',
        path: '/packages/',
        element: <Outlet />,
        pages: [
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
                                        element: <BarChartAPIDocs />,
                                    },
                                    {
                                        title: 'playground',
                                        path: 'playground',
                                        element: <BarChartPlaygroundComponent />,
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
                                        element: <BarChartAPIDocs />,
                                    },
                                    {
                                        title: 'playground',
                                        path: 'playground',
                                        element: <BarChartPlaygroundComponent />,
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
                                        element: <BarChartAPIDocs />,
                                    },
                                    {
                                        title: 'playground',
                                        path: 'playground',
                                        element: <BarChartPlaygroundComponent />,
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
                                        element: <BarChartAPIDocs />,
                                    },
                                    {
                                        title: 'playground',
                                        path: 'playground',
                                        element: <BarChartPlaygroundComponent />,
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
                                        element: <BarChartAPIDocs />,
                                    },
                                    {
                                        title: 'playground',
                                        path: 'playground',
                                        element: <BarChartPlaygroundComponent />,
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
                                        element: <BarChartAPIDocs />,
                                    },
                                    {
                                        title: 'playground',
                                        path: 'playground',
                                        element: <BarChartPlaygroundComponent />,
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
                                        element: <BarChartAPIDocs />,
                                    },
                                    {
                                        title: 'playground',
                                        path: 'playground',
                                        element: <BarChartPlaygroundComponent />,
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
                                        element: <LineChartAPIDocs />,
                                    },
                                    {
                                        title: 'playground',
                                        path: 'playground',
                                        element: <LineChartPlaygroundComponent />,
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
                                        element: <LineChartAPIDocs />,
                                    },
                                    {
                                        title: 'playground',
                                        path: 'playground',
                                        element: <LineChartPlaygroundComponent />,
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
                                        element: <LineChartAPIDocs />,
                                    },
                                    {
                                        title: 'playground',
                                        path: 'playground',
                                        element: <LineChartPlaygroundComponent />,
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
                                        element: <LineChartAPIDocs />,
                                    },
                                    {
                                        title: 'playground',
                                        path: 'playground',
                                        element: <LineChartPlaygroundComponent />,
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
                                        element: <LineChartAPIDocs />,
                                    },
                                    {
                                        title: 'playground',
                                        path: 'playground',
                                        element: <LineChartPlaygroundComponent />,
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
                                        element: <LineChartAPIDocs />,
                                    },
                                    {
                                        title: 'playground',
                                        path: 'playground',
                                        element: <LineChartPlaygroundComponent />,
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
                                        element: <LineChartAPIDocs />,
                                    },
                                    {
                                        title: 'playground',
                                        path: 'playground',
                                        element: <LineChartPlaygroundComponent />,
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
                                        element: <PieChartAPIDocs />,
                                    },
                                    {
                                        title: 'playground',
                                        path: 'playground',
                                        element: <PieChartPlaygroundComponent />,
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
            {
                 title:'Email Templates',
                 path:'email-templates/',
                 pages:[
                    {
                        title:'Account Verification',
                        path:'account-verification',
                        element:<MarkdownPage title={'Account Verficaton'} markdown={AccountVerification} />,
                    },
                    {
                        title:'Invite Users',
                        path:'invite-users',
                        element:<MarkdownPage title={'Invite Users'} markdown={InviteUsers} />,
                    },
                    {
                        title:'Validation',
                        path:'validation',
                        element:<MarkdownPage title={'Validation'} markdown={Validation} />,
                    },
                    {
                        title:'Registration',
                        path:'registration',
                        element:<MarkdownPage title={'Registration'} markdown={Registration} />,
                    },
                    {
                        title:'Forgot Password',
                        path:'forgot-password',
                        element:<MarkdownPage title={'Forgot Password'} markdown={ForgotPassword} />,
                    },
                    {
                        title:'Email Verification',
                        path:'email-verification',
                        element:<MarkdownPage title={'Email Verification'} markdown={EmailVerification} />,
                    },
                    {
                        title:'Prediction Event',
                        path:'prediction-event',
                        element:<MarkdownPage title={'Prediction Event'} markdown={PredictionEvent} />,
                    },
                    {
                        title:'service Request Notification',
                        path:'service-request-notification',
                        element:<MarkdownPage title={'Service Request Notification'} markdown={ServiceRequestNotification} />,
                    },
                    {
                        title:'Event Cleared Notification',
                        path:'cleared-event',
                        element:<MarkdownPage title={'Event Cleared Notification'} markdown={EventClearedNotification} />,
                    },
                    {
                        title:'Event Started Notification',
                        path:'started-event',
                        element:<MarkdownPage title={'Event Start Notification'} markdown={EventStartNotification} />,
                    }
                 ]
            },
        ],
    },
    
];