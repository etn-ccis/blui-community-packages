import React from "react";
import { RouteProps, Outlet } from "react-router";
import {
  ComponentPreviewPage,
  HomePage,
  MarkdownPage,
} from "../components/pages";

// Site markdown docs
import Overview from "../componentDocs/overview.mdx";

// Examples markdown
import BarChartExamples from "../componentDocs/BarCharts/markdown/BarChartExamples.mdx";
import BarChartAPIDocs from "../componentDocs/BarCharts/markdown/BarChartAPIDocs.mdx";
// import LineChartAPIDocs from "../componentDocs/LineCharts/markdown/LineChartAPIDocs.mdx";
import PieChartAPIDocs from "../componentDocs/PieCharts/markdown/PieChartAPIDocs.mdx";
// import LineChartExamples from "../componentDocs/LineCharts/markdown/LineChartExamples.mdx";
import PieChartExamples from "../componentDocs/PieCharts/markdown/PieChartExamples.mdx";
import DynamicDataSelectorExamples from "../componentDocs/DataGranularity/markdown/DynamicDataSelectorExamples.mdx";
import DynamicDataSelectorAPIDocs from "../componentDocs/DataGranularity/markdown/DynamicDataSelectorAPIDocs.mdx";
import TimeSelectorExamples from "../componentDocs/DataGranularity/markdown/TimeSelectorExamples.mdx";
import TimeSelectorAPIDocs from "../componentDocs/DataGranularity/markdown/TimeSelectorAPIDocs.mdx";
import AccountVerification from "../emailTemplateDocs/AccountVerification.mdx";
import InviteUsers from "../emailTemplateDocs/InviteUsers.mdx";
import Validation from "../emailTemplateDocs/Validation.mdx";
import ForgotPassword from "../emailTemplateDocs/ForgotPassword.mdx";
import EmailVerification from "../emailTemplateDocs/EmailVerification.mdx";
import EventClearedNotification from "../emailTemplateDocs/EventClearedNotification.mdx";
import EventStartNotification from "../emailTemplateDocs/EventStartNotification.mdx";
import ServiceRequestNotification from "../emailTemplateDocs/ServiceRequestNotification.mdx";
import PredictionEvent from "../emailTemplateDocs/PredictionEvent.mdx";
import Registration from "../emailTemplateDocs/Registration.mdx";
// API Docs markdown
import APIDocs from "../componentDocs/markdown/APIDocs.mdx";

// Playground components
import { PlaygroundComponent } from "../componentDocs/playground";
import { BarChartPlaygroundComponent } from "../componentDocs/BarCharts/playground";
// import { LineChartPlaygroundComponent } from '../componentDocs/LineCharts/playground';
import { PieChartPlaygroundComponent } from "../componentDocs/PieCharts/playground";
import { DynamicDataSelectorPlaygroundComponent } from "../componentDocs/DataGranularity/playground/DynamicDataSelectorPlayground";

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
        title: "About BLUI Community",
        path: "about-blui-community",
        element: <MarkdownPage title={"Overview"} markdown={Overview} />,
      },
    ],
  },
  {
    title: "Packages",
    path: "/packages/",
    element: <Outlet />,
    pages: [
      {
        title: "Brightlayer Charts",
        path: "brightlayer-charts/",
        pages: [
          {
            title: "Bar Chart",
            path: "bar-charts/",
            element: <ComponentPreviewPage title={"Bar Chart"} />,
            children: [
              {
                title: "examples",
                path: "examples",
                element: <BarChartExamples />,
              },
              {
                title: "API Docs",
                path: "api-docs",
                element: <BarChartAPIDocs />,
              },
              {
                title: "playground",
                path: "playground",
                element: <BarChartPlaygroundComponent />,
              },
            ],
          },
          // {
          //   title: "Line Chart",
          //   path: "line-charts/",
          //   element: <ComponentPreviewPage title={"Line Chart"} />,
          //   children: [
          //     {
          //       title: "examples",
          //       path: "examples",
          //       element: <LineChartExamples />,
          //     },
          //     {
          //       title: "API Docs",
          //       path: "api-docs",
          //       element: <LineChartAPIDocs />,
          //     },
          //     {
          //       title: "playground",
          //       path: "playground",
          //       element: <LineChartPlaygroundComponent />,
          //     },
          //   ],
          // },
          {
            title: "Pie Chart",
            path: "pie-charts/",
            element: <ComponentPreviewPage title={"Pie Chart"} />,
            children: [
              {
                title: "examples",
                path: "examples",
                element: <PieChartExamples />,
              },
              {
                title: "API Docs",
                path: "api-docs",
                element: <PieChartAPIDocs />,
              },
              {
                title: "playground",
                path: "playground",
                element: <PieChartPlaygroundComponent />,
              },
            ],
          },
          {
            title: "Shared",
            path: "shared/",
            pages: [
              {
                title: "Data Granularity",
                path: "data-granularity/",
                pages: [
                  {
                    title: "Dynamic Data Selector",
                    path: "dynamicdataselector/",
                    element: (
                      <ComponentPreviewPage title={"Dynamic Data Selector"} />
                    ),
                    children: [
                      {
                        title: "examples",
                        path: "examples",
                        element: <DynamicDataSelectorExamples />,
                      },
                      {
                        title: "API Docs",
                        path: "api-docs",
                        element: <DynamicDataSelectorAPIDocs />,
                      },
                      {
                        title: "playground",
                        path: "playground",
                        element: <DynamicDataSelectorPlaygroundComponent />,
                      },
                    ],
                  },
                  {
                    title: "Time Selector",
                    path: "timeselector/",
                    element: (
                      <ComponentPreviewPage title={"Time Selector"} />
                    ),
                    children: [
                      {
                        title: "examples",
                        path: "examples",
                        element: <TimeSelectorExamples />,
                      },
                      {
                        title: "API Docs",
                        path: "api-docs",
                        element: <TimeSelectorAPIDocs />,
                      },
                      {
                        title: "playground",
                        path: "playground",
                        element: <PlaygroundComponent />,
                      },
                    ],
                  },
                ],
              },
              
            ],
          },
        ],
      },
      {
        title: "Email Templates",
        path: "email-templates/",
        pages: [
          {
            title: "Account Verification",
            path: "account-verification",
            element: (
              <MarkdownPage
                title={"Account Verficaton"}
                markdown={AccountVerification}
              />
            ),
          },
          {
            title: "Invite Users",
            path: "invite-users",
            element: (
              <MarkdownPage title={"Invite Users"} markdown={InviteUsers} />
            ),
          },
          {
            title: "Validation",
            path: "validation",
            element: (
              <MarkdownPage title={"Validation"} markdown={Validation} />
            ),
          },
          {
            title: "Registration",
            path: "registration",
            element: (
              <MarkdownPage title={"Registration"} markdown={Registration} />
            ),
          },
          {
            title: "Forgot Password",
            path: "forgot-password",
            element: (
              <MarkdownPage
                title={"Forgot Password"}
                markdown={ForgotPassword}
              />
            ),
          },
          {
            title: "Email Verification",
            path: "email-verification",
            element: (
              <MarkdownPage
                title={"Email Verification"}
                markdown={EmailVerification}
              />
            ),
          },
          {
            title: "Prediction Event",
            path: "prediction-event",
            element: (
              <MarkdownPage
                title={"Prediction Event"}
                markdown={PredictionEvent}
              />
            ),
          },
          {
            title: "Service Request Notification",
            path: "service-request-notification",
            element: (
              <MarkdownPage
                title={"Service Request Notification"}
                markdown={ServiceRequestNotification}
              />
            ),
          },
          {
            title: "Event Cleared Notification",
            path: "cleared-event",
            element: (
              <MarkdownPage
                title={"Event Cleared Notification"}
                markdown={EventClearedNotification}
              />
            ),
          },
          {
            title: "Event Started Notification",
            path: "started-event",
            element: (
              <MarkdownPage
                title={"Event Start Notification"}
                markdown={EventStartNotification}
              />
            ),
          },
        ],
      },
    ],
  },
];
