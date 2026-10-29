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
import LineChartAPIDocs from "../componentDocs/LineCharts/markdown/LineChartAPIDocs.mdx";
import PieChartAPIDocs from "../componentDocs/PieCharts/markdown/PieChartAPIDocs.mdx";
import LineBarComposedChartExamples from "../componentDocs/LineBarComposedCharts/markdown/LineBarComposedChartExamples.mdx";
import LineBarComposedChartAPIDocs from "../componentDocs/LineBarComposedCharts/markdown/LineBarComposedChartAPIDocs.mdx";
import GaugeChartExamples from "../componentDocs/GaugeCharts/markdown/GaugeChartExamples.mdx";
import GaugeChartAPIDocs from "../componentDocs/GaugeCharts/markdown/GaugeChartAPIDocs.mdx";
import LineChartExamples from "../componentDocs/LineCharts/markdown/LineChartExamples.mdx";
import PieChartExamples from "../componentDocs/PieCharts/markdown/PieChartExamples.mdx";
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
import { BarChartPlaygroundComponent } from "../componentDocs/BarCharts/playground";
import { LineChartPlaygroundComponent } from "../componentDocs/LineCharts/playground";
import { LineBarComposedChartPlaygroundComponent } from "../componentDocs/LineBarComposedCharts/playground";
import { PieChartPlaygroundComponent } from "../componentDocs/PieCharts/playground";
import { GaugePlaygroundComponent } from "../componentDocs/GaugeCharts/playground";
import { TimeSelectorPlaygroundComponent } from "../componentDocs/DataGranularity/playground/TimeSelectorPlayground";
import SankeyDiagramExamples from "../componentDocs/SankeyDiagram/markdown/SankeyDiagramExamples.mdx";
import SankeyDiagramAPIDocs from "../componentDocs/SankeyDiagram/markdown/SankeyDiagramAPIDocs.mdx";
import { SankeyDiagramPlaygroundComponent } from "../componentDocs/SankeyDiagram/playground";
import BarColumnHeatmapExamples from "../componentDocs/BarColumnHeatmap/markdown/BarColumnHeatmapExamples.mdx";
import BarColumnHeatmapAPIDocs from "../componentDocs/BarColumnHeatmap/markdown/BarColumnHeatmapAPIDocs.mdx";
import { BarColumnHeatmapPlayground } from "../componentDocs/BarColumnHeatmap/playground";
import CalendarHeatmapExamples from "../componentDocs/CalendarHeatmap/markdown/CalendarHeatmapExamples.mdx";
import CalendarHeatmapAPIDocs from "../componentDocs/CalendarHeatmap/markdown/CalendarHeatmapAPIDocs.mdx";
import { CalendarHeatmapPlayground } from "../componentDocs/CalendarHeatmap/playground";
import ChartUnderlayExamples from "../componentDocs/DataGranularity/markdown/ChartUnderlayExamples.mdx";
import { ChartUnderlayPlayground } from "../componentDocs/DataGranularity/playground/ChartUnderlayPlayground";
import ChartUnderlayAPIDocs from "../componentDocs/DataGranularity/markdown/ChartUnderlayAPIDocs.mdx";

import InstallationGuide from "../componentDocs/InstallationGuide.mdx";

export type RouteConfig = Omit<RouteProps, "children"> & {
  title: string;
  icon?: JSX.Element;
  pages?: RouteConfig[];
  children?: RouteConfig[];
  hidden?: boolean;
  /** Rendered at the route's own path instead of redirecting to the first sub-page. */
  indexElement?: JSX.Element;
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
        element: <Outlet />,
        indexElement: (
          <MarkdownPage
            title={"Installation Guide"}
            markdown={InstallationGuide}
          />
        ),
        pages: [
          {
            title: "Bar Charts",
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
          {
            title: "Line Charts",
            path: "line-charts/",
            element: <ComponentPreviewPage title={"Line Chart"} />,
            children: [
              {
                title: "examples",
                path: "examples",
                element: <LineChartExamples />,
              },
              {
                title: "API Docs",
                path: "api-docs",
                element: <LineChartAPIDocs />,
              },
              {
                title: "playground",
                path: "playground",
                element: <LineChartPlaygroundComponent />,
              },
            ],
          },
          {
            title: "Pie Charts",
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
            title: "Gauge Charts",
            path: "gauge-charts/",
            element: <ComponentPreviewPage title={"Gauge Chart"} />,
            children: [
              {
                title: "examples",
                path: "examples",
                element: <GaugeChartExamples />,
              },
              {
                title: "API Docs",
                path: "api-docs",
                element: <GaugeChartAPIDocs />,
              },
              {
                title: "playground",
                path: "playground",
                element: <GaugePlaygroundComponent />,
              },
            ],
          },
          {
            title: "Sankey Diagrams",
            path: "sankey-diagram/",
            element: <ComponentPreviewPage title={"Sankey Diagram"} />,
            children: [
              {
                title: "examples",
                path: "examples",
                element: <SankeyDiagramExamples />,
              },
              {
                title: "API Docs",
                path: "api-docs",
                element: <SankeyDiagramAPIDocs />,
              },
              {
                title: "playground",
                path: "playground",
                element: <SankeyDiagramPlaygroundComponent />,
              },
            ],
          },
          {
            title: "Heatmap",
            path: "heatmap/",
            pages: [
              {
                title: "Bar Column Heatmap",
                path: "bar-column-heatmap/",
                element: <ComponentPreviewPage title={"Bar Column Heatmap"} />,
                children: [
                  {
                    title: "examples",
                    path: "examples",
                    element: <BarColumnHeatmapExamples />,
                  },
                  {
                    title: "API Docs",
                    path: "api-docs",
                    element: <BarColumnHeatmapAPIDocs />,
                  },
                  {
                    title: "playground",
                    path: "playground",
                    element: <BarColumnHeatmapPlayground />,
                  },
                ],
              },
              {
                title: "Calendar Heatmap",
                path: "calendar-heatmap/",
                element: <ComponentPreviewPage title={"Calendar Heatmap"} />,
                children: [
                  {
                    title: "examples",
                    path: "examples",
                    element: <CalendarHeatmapExamples />,
                  },
                  {
                    title: "API Docs",
                    path: "api-docs",
                    element: <CalendarHeatmapAPIDocs />,
                  },
                  {
                    title: "playground",
                    path: "playground",
                    element: <CalendarHeatmapPlayground />,
                  },
                ],
              },
            ],
          },
          {
            title: "Combo Charts",
            path: "combo-charts/",
            element: <ComponentPreviewPage title={"Combo Charts"} />,
            children: [
              {
                title: "examples",
                path: "examples",
                element: <LineBarComposedChartExamples />,
              },
              {
                title: "API Docs",
                path: "api-docs",
                element: <LineBarComposedChartAPIDocs />,
              },
              {
                title: "playground",
                path: "playground",
                element: <LineBarComposedChartPlaygroundComponent />,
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
                    title: "Time Selector",
                    path: "timeselector/",
                    element: <ComponentPreviewPage title={"Time Selector"} />,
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
                        element: <TimeSelectorPlaygroundComponent />,
                      },
                    ],
                  },
                ],
              },
              {
                title: "Chart Underlay",
                path: "chartunderlay/",
                element: <ComponentPreviewPage title={"Chart Underlay"} />,
                children: [
                  {
                    title: "examples",
                    path: "examples",
                    element: <ChartUnderlayExamples />,
                  },
                  {
                    title: "API Docs",
                    path: "api-docs",
                    element: <ChartUnderlayAPIDocs />,
                  },
                  {
                    title: "playground",
                    path: "playground",
                    element: <ChartUnderlayPlayground />,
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
