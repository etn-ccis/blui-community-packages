import {
  AccountTree,
  Dashboard,
  Inventory,
  WebStories,
} from "@mui/icons-material";
import { SitemapOutline } from "@brightlayer-ui/icons-mui";

import { DashboardPage } from "../pages/Dashboard/DashboardPage";
import { ArchivePage } from "../pages/Archive/ArchivePage";
import { DiagramPage } from "../pages/Diagram/DiagramPage";
import { DiagramListPage } from "../pages/DiagramsList/DiagramListPage";

export const routesArray = [
  {
    title: "Dashboard",
    route: "dashboard",
    component: DashboardPage,
    icon: Dashboard,
  },
  {
    title: "Recent Diagrams",
    route: "recent-diagrams",
    component: DiagramListPage,
    icon: WebStories,
  },
  {
    title: "Archive",
    route: "archive",
    component: ArchivePage,
    icon: Inventory,
  },
  {
    title: "Diagram",
    route: "diagram/:id",
    component: DiagramPage,
    icon: AccountTree,
  },
  {
    title: "Group",
    route: "group/:id",
    component: DiagramListPage,
    icon: SitemapOutline,
  },
];
