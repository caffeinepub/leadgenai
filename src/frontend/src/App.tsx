import { Toaster } from "@/components/ui/sonner";
import {
  Navigate,
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import LandingPage from "./pages/LandingPage";
import PaymentFailurePage from "./pages/PaymentFailurePage";
import PaymentSuccessPage from "./pages/PaymentSuccessPage";
import AIAgentPage from "./pages/app/AIAgentPage";
import AppLayout from "./pages/app/AppLayout";
import BillingPage from "./pages/app/BillingPage";
import CampaignsPage from "./pages/app/CampaignsPage";
import DashboardPage from "./pages/app/DashboardPage";
import EnrichmentPage from "./pages/app/EnrichmentPage";
import ICPBuilderPage from "./pages/app/ICPBuilderPage";
import IntegrationsPage from "./pages/app/IntegrationsPage";
import LeadsPage from "./pages/app/LeadsPage";

const rootRoute = createRootRoute({
  component: () => (
    <>
      <Outlet />
      <Toaster />
    </>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: LandingPage,
});

const paymentSuccessRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/payment-success",
  component: PaymentSuccessPage,
});

const paymentFailureRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/payment-failure",
  component: PaymentFailurePage,
});

const appLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/app",
  component: AppLayout,
});

const appIndexRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/",
  component: () => <Navigate to="/app/dashboard" />,
});

const dashboardRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/dashboard",
  component: DashboardPage,
});

const leadsRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/leads",
  component: LeadsPage,
});

const icpRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/icp",
  component: ICPBuilderPage,
});

const enrichmentRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/enrichment",
  component: EnrichmentPage,
});

const campaignsRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/campaigns",
  component: CampaignsPage,
});

const agentRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/agent",
  component: AIAgentPage,
});

const integrationsRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/integrations",
  component: IntegrationsPage,
});

const billingRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/billing",
  component: BillingPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  paymentSuccessRoute,
  paymentFailureRoute,
  appLayoutRoute.addChildren([
    appIndexRoute,
    dashboardRoute,
    leadsRoute,
    icpRoute,
    enrichmentRoute,
    campaignsRoute,
    agentRoute,
    integrationsRoute,
    billingRoute,
  ]),
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
