import { Badge } from "@/components/ui/badge";
import { Link, Outlet, useNavigate } from "@tanstack/react-router";
import { useLocation } from "@tanstack/react-router";
import {
  Bot,
  CreditCard,
  LayoutDashboard,
  Link2,
  LogOut,
  Mail,
  Target,
  Users,
  Zap,
} from "lucide-react";
import { useInternetIdentity } from "../../hooks/useInternetIdentity";
import { useGetPlan } from "../../hooks/useQueries";

const NAV_ITEMS = [
  { to: "/app/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/app/leads", icon: Users, label: "Leads" },
  { to: "/app/icp", icon: Target, label: "ICP Builder" },
  { to: "/app/enrichment", icon: Zap, label: "Enrichment" },
  { to: "/app/campaigns", icon: Mail, label: "Campaigns" },
  { to: "/app/agent", icon: Bot, label: "AI Agent" },
  { to: "/app/integrations", icon: Link2, label: "CRM Integrations" },
  { to: "/app/billing", icon: CreditCard, label: "Billing" },
];

export default function AppLayout() {
  const { identity, clear } = useInternetIdentity();
  const navigate = useNavigate();
  const { data: planData } = useGetPlan();
  const location = useLocation();

  const handleLogout = async () => {
    await clear();
    navigate({ to: "/" });
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar */}
      <aside
        className="w-56 flex-shrink-0 flex flex-col"
        style={{ background: "#0B1120" }}
      >
        {/* Logo */}
        <div
          className="flex items-center gap-2.5 px-5 py-5 border-b"
          style={{ borderColor: "#1e293b" }}
        >
          <div
            className="w-7 h-7 rounded-md flex items-center justify-center"
            style={{ background: "#1D6FEA" }}
          >
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-white text-sm">LeadGenAI</span>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 px-3 overflow-y-auto">
          <div className="space-y-0.5">
            {NAV_ITEMS.map(({ to, icon: Icon, label }) => {
              const isActive =
                location.pathname === to ||
                location.pathname.startsWith(`${to}/`);
              return (
                <Link
                  key={to}
                  to={to}
                  data-ocid={`nav.${label.toLowerCase().replace(/\s+/g, "_")}.link`}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                    isActive
                      ? "text-white font-medium"
                      : "text-gray-400 hover:text-gray-200"
                  }`}
                  style={
                    isActive ? { background: "rgba(29,111,234,0.18)" } : {}
                  }
                >
                  <Icon
                    className={`w-4 h-4 ${isActive ? "text-blue-400" : ""}`}
                  />
                  {label}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* User info */}
        <div className="px-4 py-4 border-t" style={{ borderColor: "#1e293b" }}>
          <div className="flex items-center gap-2 mb-3">
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white"
              style={{ background: "#1D6FEA" }}
            >
              {identity
                ? identity.getPrincipal().toString().slice(0, 2).toUpperCase()
                : "U"}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-xs font-medium truncate">
                {identity
                  ? `${identity.getPrincipal().toString().slice(0, 12)}...`
                  : "Guest"}
              </p>
              <Badge
                className="text-xs px-1.5 py-0"
                style={{
                  background: "rgba(29,111,234,0.2)",
                  color: "#60a5fa",
                  border: "none",
                }}
              >
                {planData?.plan ?? "Starter"}
              </Badge>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="text-gray-500 hover:text-gray-300"
              data-ocid="nav.logout.button"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-auto bg-gray-50">
        <Outlet />
      </main>
    </div>
  );
}
